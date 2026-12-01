# E-Wallet

[Português (Brasil)](README.pt-BR.md)

E-Wallet is a personal finance app for Android. Track your wallets, schedule bills, and add transactions from a receipt or by voice.

![E-Wallet welcome screen, dashboard, and installment schedule](docs/imagens/ewallet-screens-en.png)

## Features

- Track cash, bank accounts, credit cards, and digital wallets. The public edition starts with an empty personal space.
- Record income, expenses, and transfers, search your transaction history, and hide amounts on the dashboard.
- Schedule recurring bills and income, and split a purchase into up to 60 installments. Your balance changes when you record a payment or income.
- Review spending by category, compare six months of cash flow, set monthly budgets, and track savings goals.
- Import and export CSV files in Brazilian reais (BRL). Back up or restore your data as JSON.
- Personalize your dashboard with your name and preferred shortcut.

## Language

E-Wallet follows your device language in Brazilian Portuguese, English, and Spanish. It uses English when the device is set to an unsupported language. To choose your own preference, open **Settings → Language** and select a language or **Device language**. The interface formats dates and amounts for the selected locale. Balances are recorded in BRL.

## Receipts and dictation

![Example transaction forms filled in by receipt scanning and dictation](docs/imagens/ewallet-receipt-and-voice-en.png)

Select **Scan receipt** to take a photo or use an image from your phone. Text recognition runs on the device. Check the amount, date, and wallet before you save the suggested entry.

Select **Dictate entry** and say something like “I spent 25 Brazilian reais on groceries.” Dictation uses the speech service configured on Android. Offline availability depends on your device and speech service.

The images show the public edition with demo data and fictional capture examples.

## Install and build

The public edition uses application ID `br.com.ewallet.community`. It requires Android 8.0 (API 26) or later and an up-to-date Android System WebView. Download the signed APK from [Releases](https://github.com/Wawrzenieck/e-wallet/releases/latest).

Open the project in Android Studio with Android SDK 35 and JDK 17 or later. To build from a terminal, use the included Gradle Wrapper.

```sh
./gradlew assembleDebug
```

On Windows, run `.\gradlew.bat assembleDebug`. Find the development APK under `build/outputs/apk/debug/`. Updates to a distributed APK require the original application ID and signing key.

## Data and privacy

Your name, wallets, transactions, schedule, and settings are stored on your device. E-Wallet does not ask for banking credentials. Exported backups and statements contain your financial records, so keep them somewhere you trust.
