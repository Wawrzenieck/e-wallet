package br.com.ewallet;

import android.app.Activity;
import android.app.LocaleManager;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.Intent;
import android.content.res.Configuration;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Matrix;
import android.media.ExifInterface;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.LocaleList;
import android.provider.MediaStore;
import android.speech.RecognizerIntent;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import androidx.core.content.FileProvider;

import com.google.android.gms.tasks.Tasks;
import com.google.mlkit.vision.common.InputImage;
import com.google.mlkit.vision.text.TextRecognition;
import com.google.mlkit.vision.text.TextRecognizer;
import com.google.mlkit.vision.text.latin.TextRecognizerOptions;

import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.Collections;
import java.util.ArrayList;
import java.util.Locale;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;

public final class MainActivity extends Activity {
    private static final String ASSET_HOST = "appassets.androidplatform.net";
    private static final String START_URL = "https://" + ASSET_HOST + "/index.html";
    private static final int OPEN_CSV = 11;
    private static final int OPEN_BACKUP = 12;
    private static final int SAVE_FILE = 13;
    private static final int OPEN_RECEIPT = 21;
    private static final int TAKE_RECEIPT = 22;
    private static final int DICTATE = 23;
    private static final int MAX_FILE_BYTES = 8 * 1024 * 1024;
    private final ExecutorService fileWorker = Executors.newSingleThreadExecutor();
    private WebView web;
    private byte[] pendingExport;
    private boolean pickerActive;
    private File pendingCamera;
    private boolean webReady;
    private String pendingResult;
    private String currentLanguage;
    private final Runnable languageReload = () -> {
        if (web == null) return;
        currentLanguage = effectiveLanguage();
        webReady = false;
        web.loadUrl(START_URL);
    };

    @Override
    public void onCreate(Bundle state) {
        super.onCreate(state);
        if (state != null && state.getString("receiptName") != null) {
            pendingCamera = new File(new File(getCacheDir(), "receipts"), state.getString("receiptName"));
        }
        web = new WebView(this);
        web.setBackgroundColor(getColor(R.color.ewallet_background));
        web.setOverScrollMode(WebView.OVER_SCROLL_NEVER);
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setBlockNetworkLoads(true);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return !START_URL.equals(request.getUrl().toString());
            }

            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                return localResource(request.getUrl());
            }
        });
        web.addJavascriptInterface(new Files(), "AndroidFiles");
        setContentView(web);
        currentLanguage = effectiveLanguage();
        web.loadUrl(START_URL);
    }

    private String systemLanguage() {
        LocaleList list = Build.VERSION.SDK_INT >= 33 ? getSystemService(LocaleManager.class).getSystemLocales() :
            getResources().getConfiguration().getLocales();
        return list.isEmpty() ? "en" : list.get(0).toLanguageTag();
    }

    private String languageOverride() {
        if (Build.VERSION.SDK_INT >= 33) {
            LocaleList list = getSystemService(LocaleManager.class).getApplicationLocales();
            if (list.isEmpty()) return "system";
            switch (list.get(0).getLanguage()) {
                case "en": return "en";
                case "es": return "es";
                case "pt": return "pt-BR";
                default: return "system";
            }
        }
        return getPreferences(MODE_PRIVATE).getString("appLanguage", "system");
    }

    private String effectiveLanguage() {
        String setting = languageOverride();
        if (!"system".equals(setting)) return setting;
        String tag = systemLanguage();
        String language = Locale.forLanguageTag(tag).getLanguage();
        return "pt".equals(language) || "en".equals(language) || "es".equals(language) ? tag : "en";
    }

    private String localized(int resource) {
        Locale language = Locale.forLanguageTag(effectiveLanguage());
        Configuration configuration = new Configuration(getResources().getConfiguration());
        configuration.setLocales(new LocaleList(language));
        return createConfigurationContext(configuration).getString(resource);
    }

    @Override
    public void onConfigurationChanged(Configuration configuration) {
        super.onConfigurationChanged(configuration);
        if (!effectiveLanguage().equals(currentLanguage)) refreshLanguage();
    }

    private void refreshLanguage() {
        if (web == null) return;
        web.removeCallbacks(languageReload);
        web.postDelayed(languageReload, 120);
    }

    private WebResourceResponse localResource(Uri uri) {
        if (!"https".equals(uri.getScheme()) || !ASSET_HOST.equals(uri.getAuthority())) return missing();
        String path = uri.getEncodedPath();
        if (path == null) return missing();
        String name = path.substring(path.startsWith("/") ? 1 : 0);
        String mime;
        switch (name) {
            case "index.html": mime = "text/html"; break;
            case "style.css":
            case "liquid-glass.css": mime = "text/css"; break;
            case "app.js":
            case "edition.js":
            case "i18n.js":
            case "translations.js":
            case "temporal.js": mime = "application/javascript"; break;
            case "card-art.webp": mime = "image/webp"; break;
            case "manrope.woff2": mime = "font/woff2"; break;
            default: return missing();
        }
        try {
            String charset = mime.startsWith("text/") || mime.equals("application/javascript") ? "UTF-8" : null;
            return new WebResourceResponse(mime, charset, getAssets().open(name));
        } catch (IOException exception) {
            return missing();
        }
    }

    private WebResourceResponse missing() {
        return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found",
            Collections.emptyMap(), new ByteArrayInputStream(new byte[0]));
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("typeof ewBack === 'function' && ewBack()", handled -> {
            if (!"true".equals(handled)) super.onBackPressed();
        });
    }

    public final class Files {
        @JavascriptInterface
        public String deviceLanguage() { return systemLanguage(); }

        @JavascriptInterface
        public String languageChoice() { return languageOverride(); }

        @JavascriptInterface
        public void setLanguageChoice(String value) {
            if (!"system".equals(value) && !"en".equals(value) && !"es".equals(value) && !"pt-BR".equals(value)) return;
            runOnUiThread(() -> {
                if (Build.VERSION.SDK_INT >= 33) {
                    LocaleList list = "system".equals(value) ? LocaleList.getEmptyLocaleList() : LocaleList.forLanguageTags(value);
                    getSystemService(LocaleManager.class).setApplicationLocales(list);
                } else {
                    getPreferences(MODE_PRIVATE).edit().putString("appLanguage", value).apply();
                }
                refreshLanguage();
            });
        }

        @JavascriptInterface
        public void ready() {
            runOnUiThread(() -> {
                webReady = true;
                if (web != null && pendingResult != null) web.evaluateJavascript(pendingResult, null);
                pendingResult = null;
            });
        }

        @JavascriptInterface
        public void capture(String source) {
            if (source == null) return;
            runOnUiThread(() -> {
                if (pickerActive) {
                    notifyCapture("error", "", localized(R.string.capture_busy));
                    return;
                }
                switch (source) {
                    case "photo":
                        captureIntent(new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                            .setType("image/*"), OPEN_RECEIPT, localized(R.string.image_picker_missing));
                        break;
                    case "camera": launchCamera(); break;
                    case "voice": launchDictation(); break;
                    default: notifyCapture("error", "", localized(R.string.invalid_capture));
                }
            });
        }

        @JavascriptInterface
        public void open(String format) {
            if (!"csv".equals(format) && !"backup".equals(format)) return;
            runOnUiThread(() -> {
                if (pickerActive) return;
                Intent picker = new Intent(Intent.ACTION_OPEN_DOCUMENT)
                    .addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
                launchPicker(picker, "csv".equals(format) ? OPEN_CSV : OPEN_BACKUP);
            });
        }

        @JavascriptInterface
        public void save(String format, String contents) {
            if (!"csv".equals(format) && !"backup".equals(format)) return;
            if (contents == null || contents.length() > MAX_FILE_BYTES) return;
            byte[] data = contents.getBytes(StandardCharsets.UTF_8);
            runOnUiThread(() -> {
                if (pickerActive) return;
                if (data.length > MAX_FILE_BYTES) {
                    notifyWeb("error", "", localized(R.string.file_too_large));
                    return;
                }
                boolean csv = "csv".equals(format);
                pendingExport = data;
                Intent picker = new Intent(Intent.ACTION_CREATE_DOCUMENT)
                    .addCategory(Intent.CATEGORY_OPENABLE)
                    .setType(csv ? "text/csv" : "application/json")
                    .putExtra(Intent.EXTRA_TITLE, csv ? localized(R.string.csv_filename) : "ewallet-backup.json");
                launchPicker(picker, SAVE_FILE);
            });
        }
    }

    private void launchCamera() {
        try {
            File directory = new File(getCacheDir(), "receipts");
            if (!directory.isDirectory() && !directory.mkdirs()) throw new IOException();
            File[] leftovers = directory.listFiles();
            if (leftovers != null) {
                long cutoff = System.currentTimeMillis() - TimeUnit.DAYS.toMillis(1);
                for (File old : leftovers) {
                    if (old.lastModified() < cutoff) old.delete();
                }
            }
            pendingCamera = File.createTempFile("receipt-", ".jpg", directory);
            Uri output = receiptUri(pendingCamera);
            Intent camera = new Intent(MediaStore.ACTION_IMAGE_CAPTURE)
                .putExtra(MediaStore.EXTRA_OUTPUT, output)
                .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION);
            camera.setClipData(ClipData.newRawUri(localized(R.string.receipt_file_label), output));
            captureIntent(camera, TAKE_RECEIPT, localized(R.string.camera_missing));
        } catch (IOException | IllegalArgumentException exception) {
            clearReceipt(pendingCamera);
            pendingCamera = null;
            notifyCapture("error", "", localized(R.string.camera_prepare_failed));
        }
    }

    private Uri receiptUri(File photo) {
        return FileProvider.getUriForFile(this, getPackageName() + ".capture", photo);
    }

    private void clearReceipt(File photo) {
        if (photo == null) return;
        Uri uri = receiptUri(photo);
        revokeUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION);
        photo.delete();
    }

    private void launchDictation() {
        Intent speech = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH)
            .putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
            .putExtra(RecognizerIntent.EXTRA_LANGUAGE, effectiveLanguage())
            .putExtra(RecognizerIntent.EXTRA_PREFER_OFFLINE, true)
            .putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 3)
            .putExtra(RecognizerIntent.EXTRA_PROMPT, localized(R.string.dictation_prompt));
        captureIntent(speech, DICTATE, localized(R.string.dictation_missing));
    }

    private void captureIntent(Intent intent, int operation, String missingMessage) {
        try {
            pickerActive = true;
            startActivityForResult(intent, operation);
        } catch (ActivityNotFoundException | SecurityException exception) {
            pickerActive = false;
            if (operation == TAKE_RECEIPT) {
                clearReceipt(pendingCamera);
                pendingCamera = null;
            }
            notifyCapture("error", "", missingMessage);
        }
    }

    private void launchPicker(Intent picker, int operation) {
        try {
            pickerActive = true;
            startActivityForResult(picker, operation);
        } catch (ActivityNotFoundException exception) {
            pickerActive = false;
            pendingExport = null;
            notifyWeb("error", "", localized(R.string.file_picker_missing));
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent result) {
        super.onActivityResult(requestCode, resultCode, result);
        pickerActive = false;
        if (requestCode == OPEN_RECEIPT || requestCode == TAKE_RECEIPT || requestCode == DICTATE) {
            handleCapture(requestCode, resultCode, result);
            return;
        }
        byte[] export = pendingExport;
        pendingExport = null;
        if (resultCode != RESULT_OK || result == null || result.getData() == null) return;
        Uri file = result.getData();
        if (!"content".equals(file.getScheme())) return;
        fileWorker.execute(() -> {
            try {
                if (requestCode == SAVE_FILE) {
                    if (export == null) {
                        notifyWeb("error", "", localized(R.string.export_expired));
                        return;
                    }
                    try (OutputStream stream = getContentResolver().openOutputStream(file, "wt")) {
                        if (stream == null) throw new IOException();
                        stream.write(export);
                    }
                    notifyWeb("saved", "", localized(R.string.file_saved));
                } else if (requestCode == OPEN_CSV || requestCode == OPEN_BACKUP) {
                    try (InputStream stream = getContentResolver().openInputStream(file);
                         ByteArrayOutputStream bytes = new ByteArrayOutputStream()) {
                        if (stream == null) throw new IOException();
                        byte[] buffer = new byte[8192];
                        int count;
                        while ((count = stream.read(buffer)) != -1) {
                            if (bytes.size() + count > MAX_FILE_BYTES) {
                                notifyWeb("error", "", localized(R.string.file_size_limit));
                                return;
                            }
                            bytes.write(buffer, 0, count);
                        }
                        notifyWeb("loaded", requestCode == OPEN_CSV ? "csv" : "backup",
                            new String(bytes.toByteArray(), StandardCharsets.UTF_8));
                    }
                }
            } catch (IOException | SecurityException exception) {
                notifyWeb("error", "", localized(R.string.file_access_failed));
            }
        });
    }

    private void handleCapture(int requestCode, int resultCode, Intent result) {
        if (requestCode == DICTATE) {
            if (resultCode != RESULT_OK) {
                notifyCapture("cancel", "", "");
                return;
            }
            ArrayList<String> phrases = result == null ? null : result.getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS);
            String phrase = phrases == null || phrases.isEmpty() ? null : phrases.get(0);
            if (phrase == null || phrase.trim().isEmpty()) {
                notifyCapture("error", "", localized(R.string.speech_empty));
            } else {
                notifyCapture("loaded", "voice", phrase.substring(0, Math.min(phrase.length(), 1600)));
            }
            return;
        }
        File camera = requestCode == TAKE_RECEIPT ? pendingCamera : null;
        pendingCamera = null;
        if (resultCode != RESULT_OK) {
            clearReceipt(camera);
            notifyCapture("cancel", "", "");
            return;
        }
        Uri photo = camera == null ? (result == null ? null : result.getData()) : receiptUri(camera);
        if (photo == null || !"content".equals(photo.getScheme())) {
            clearReceipt(camera);
            notifyCapture("error", "", localized(R.string.image_access_failed));
            return;
        }
        fileWorker.execute(() -> readReceipt(photo, camera));
    }

    private void readReceipt(Uri uri, File temporary) {
        try (TextRecognizer recognizer = TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS)) {
            Bitmap bitmap = readBitmap(uri);
            String text = Tasks.await(recognizer.process(InputImage.fromBitmap(bitmap, 0)), 45, TimeUnit.SECONDS).getText().trim();
            if (text.isEmpty()) notifyCapture("error", "", localized(R.string.receipt_empty));
            else notifyCapture("loaded", "ocr", text.substring(0, Math.min(text.length(), 18000)));
        } catch (Exception exception) {
            notifyCapture("error", "", localized(R.string.receipt_failed));
        } finally {
            clearReceipt(temporary);
        }
    }

    private Bitmap readBitmap(Uri uri) throws IOException {
        BitmapFactory.Options bounds = new BitmapFactory.Options();
        bounds.inJustDecodeBounds = true;
        try (InputStream stream = getContentResolver().openInputStream(uri)) {
            BitmapFactory.decodeStream(stream, null, bounds);
        }
        if (bounds.outWidth < 1 || bounds.outHeight < 1) throw new IOException("Invalid image");
        BitmapFactory.Options options = new BitmapFactory.Options();
        options.inSampleSize = 1;
        while (Math.max(bounds.outWidth, bounds.outHeight) / options.inSampleSize > 3600) options.inSampleSize *= 2;
        Bitmap bitmap;
        try (InputStream stream = getContentResolver().openInputStream(uri)) {
            bitmap = BitmapFactory.decodeStream(stream, null, options);
        }
        if (bitmap == null) throw new IOException("Invalid image");
        int orientation = ExifInterface.ORIENTATION_NORMAL;
        try (InputStream stream = getContentResolver().openInputStream(uri)) {
            if (stream != null) orientation = new ExifInterface(stream).getAttributeInt(
                ExifInterface.TAG_ORIENTATION, ExifInterface.ORIENTATION_NORMAL);
        } catch (IOException ignored) { }
        Matrix transform = new Matrix();
        switch (orientation) {
            case ExifInterface.ORIENTATION_FLIP_HORIZONTAL: transform.setScale(-1, 1); break;
            case ExifInterface.ORIENTATION_ROTATE_180: transform.setRotate(180); break;
            case ExifInterface.ORIENTATION_FLIP_VERTICAL: transform.setScale(1, -1); break;
            case ExifInterface.ORIENTATION_TRANSPOSE: transform.setRotate(90); transform.postScale(-1, 1); break;
            case ExifInterface.ORIENTATION_ROTATE_90: transform.setRotate(90); break;
            case ExifInterface.ORIENTATION_TRANSVERSE: transform.setRotate(270); transform.postScale(-1, 1); break;
            case ExifInterface.ORIENTATION_ROTATE_270: transform.setRotate(270); break;
            default: return bitmap;
        }
        Bitmap rotated = Bitmap.createBitmap(bitmap, 0, 0, bitmap.getWidth(), bitmap.getHeight(), transform, true);
        if (rotated != bitmap) bitmap.recycle();
        return rotated;
    }

    @Override
    protected void onSaveInstanceState(Bundle state) {
        if (pendingCamera != null) state.putString("receiptName", pendingCamera.getName());
        super.onSaveInstanceState(state);
    }

    private void notifyCapture(String action, String format, String payload) {
        sendResult("ewCaptureResult", action, format, payload);
    }

    private void notifyWeb(String action, String format, String payload) {
        sendResult("ewFileResult", action, format, payload);
    }

    private void sendResult(String receiver, String action, String format, String payload) {
        runOnUiThread(() -> {
            if (web == null) return;
            String script = receiver + "(" + JSONObject.quote(action) + "," + JSONObject.quote(format)
                + "," + JSONObject.quote(payload) + ")";
            if (webReady) web.evaluateJavascript(script, null);
            else pendingResult = script;
        });
    }

    @Override
    protected void onDestroy() {
        fileWorker.shutdownNow();
        web.removeCallbacks(languageReload);
        web.destroy();
        web = null;
        super.onDestroy();
    }
}
