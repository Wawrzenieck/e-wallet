"use strict";

const paths = {
  spark: '<path d="M12 2v0c0 5.5 4.5 10 10 10-5.5 0-10 4.5-10 10 0-5.5-4.5-10-10-10 5.5 0 10-4.5 10-10Z" fill="currentColor" stroke="none"/>',
  brand: '<path d="M6 7V5a2 2 0 0 1 2-2h10a3 3 0 0 1 3 3v8m-2-4h-1" opacity=".66"/><rect x="3" y="7" width="16" height="13" rx="3"/><path d="M13 13h5v3h-5a1.5 1.5 0 1 1 0-3Z" fill="#86efd2" stroke="none"/>',
  home: '<path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 21v-7h6v7"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5v.3a2 2 0 0 1-4 0V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 4.6 15 1.7 1.7 0 0 0 3 14h-.2a2 2 0 0 1 0-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1A2 2 0 1 1 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6 1.7 1.7 0 0 0 10 3v-.2a2 2 0 0 1 4 0V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1A2 2 0 1 1 19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9A1.7 1.7 0 0 0 21 10h.2a2 2 0 0 1 0 4H21a1.7 1.7 0 0 0-1.6 1Z"/>',
  list: '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8m-8 4h8m-8 4h5"/>',
  wallet: '<path d="M21 8V6a2 2 0 0 0-2-2H6a3 3 0 0 0 0 6h14a2 2 0 0 1 2 2v5a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7"/><path d="M22 13h-5a2 2 0 0 0 0 4h5"/>',
  bank: '<path d="m3 9 9-5 9 5M4 10h16M4 20h16M7 11v7m5-7v7m5-7v7"/>',
  card: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18m-14 5h4"/>',
  chart: '<path d="M3 3v16a2 2 0 0 0 2 2h16M8 16v-4m5 4V8m5 8V5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  out: '<path d="M6 18 18 6M8 6h10v10"/>',
  in: '<path d="M18 6 6 18m10 0H6V8"/>',
  transfer: '<path d="M4 8h16m-4-4 4 4-4 4M20 16H4m4-4-4 4 4 4"/>',
  eye: '<path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.4"/>',
  eyeOff: '<path d="m3 3 18 18M10.6 6.1 12 6c6.4 0 10 6 10 6a17 17 0 0 1-2.1 2.6M6.2 7.8A17 17 0 0 0 2 12s3.6 6 10 6c1.1 0 2.1-.2 3-.5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
  food: '<path d="M4 3v5a3 3 0 0 0 6 0V3m-3 0v18m13 0V3c-3 1-5 4-5 8v2h5"/>',
  bag: '<path d="M5 9h14l2 11H3zM8 9V7a4 4 0 0 1 8 0v2"/>',
  car: '<path d="m5 10 1.5-4h11l1.5 4M4 17v2m16-2v2M3 11h18v6H3zm4 3h.01m10 0h.01"/>',
  heart: '<path d="M12 20 4.6 12.6a4.7 4.7 0 0 1 6.6-6.6l.8.8.8-.8a4.7 4.7 0 0 1 6.6 6.6Z"/>',
  study: '<path d="M3 5h6a3 3 0 0 1 3 3 3 3 0 0 1 3-3h6v13h-6a3 3 0 0 0-3 2 3 3 0 0 0-3-2H3zm9 3v12"/>',
  music: '<path d="M9 18V6l11-2v12M9 18a3 2 0 1 1-6 0 3 2 0 0 1 6 0Zm11-2a3 2 0 1 1-6 0 3 2 0 0 1 6 0Z"/>',
  work: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 12a25 25 0 0 0 18 0m-9 0v3"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v2"/>',
  file: '<path d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-9zm0 0v7h7M8 14h8m-8 3h6"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-11 5h4m-2-2v4"/>',
  repeat: '<path d="m17 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4m14-1v2a3 3 0 0 1-3 3H3"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  camera: '<path d="M4 7h4l2-3h4l2 3h4a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="3.5"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m4 18 5-5 4 4 3-4 4 4"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2m-7 9v3m-3 0h6"/>',
  user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20v-1a7 7 0 0 1 14 0v1"/>',
  globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>'
};

const categories = {
  alimentacao: ["Alimentação", "food", "amber", "#f1cb93"],
  compras: ["Compras", "bag", "violet", "#79debd"],
  transporte: ["Transporte", "car", "blue", "#9ccaff"],
  moradia: ["Moradia", "home", "violet", "#6baaa3"],
  lazer: ["Lazer", "music", "violet", "#b6b9f0"],
  saude: ["Saúde", "heart", "rose", "#ffc28e"],
  educacao: ["Educação", "study", "blue", "#b8db92"],
  outros: ["Outros", "wallet", "violet", "#a8bacb"],
  salario: ["Salário", "work", "mint", "#74d5c1"],
  vendas: ["Vendas", "bag", "mint", "#74d5c1"],
  extra: ["Renda extra", "spark", "mint", "#74d5c1"],
  rendimentos: ["Rendimentos", "chart", "mint", "#74d5c1"]
};
const expenseCategories = ["alimentacao", "compras", "transporte", "moradia", "lazer", "saude", "educacao", "outros"];
const incomeCategories = ["salario", "vendas", "extra", "rendimentos", "outros"];
const categoryTitle = code => t(categories[code][0]);
const categoriesFor = type => type === "income" ? incomeCategories : expenseCategories;
const walletTypes = {
  cash: [t("Carteira física"), "wallet", "amber"], bank: [t("Conta bancária"), "bank", "violet"],
  digital: [t("Carteira digital"), "phone", "blue"], credit: [t("Cartão de crédito"), "card", "rose"],
  savings: [t("Poupança / investimentos"), "chart", "mint"], other: [t("Outra carteira"), "wallet", "violet"]
};
const providers = window.ewalletProviders || {};
const hasProviders = Object.keys(providers).length > 0;
const typeNames = { expense: t("Despesa"), income: t("Receita"), transfer: t("Transferência") };
const planNames = { once:t("Único"), monthly:t("Mensal"), installment:t("Parcelado") };
const priorities = {
  spending:[t("Controlar gastos"),t("Veja o que pesa no orçamento"),"chart","violet",t("Analisar gastos"),"reports"],
  bills:[t("Organizar contas"),t("Acompanhe pagamentos e vencimentos"),"calendar","blue",t("Ver vencimentos"),"agenda"],
  goals:[t("Juntar dinheiro"),t("Anote metas e acompanhe seu progresso"),"target","mint",t("Acompanhar metas"),"reports"]
};
const moneyFormat = new Intl.NumberFormat(locale, { style: "currency", currency: "BRL" });
const entryNumberFormat = new Intl.NumberFormat(locale, {useGrouping:false, maximumFractionDigits:2});
const emptyAmountFormat = new Intl.NumberFormat(locale, {useGrouping:false, minimumFractionDigits:2});
const dateFormatter = new Intl.DateTimeFormat(locale, { day: "2-digit", month: "short" });
const monthFormatter = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" });
const monthFirst = new Intl.DateTimeFormat(locale).formatToParts(new Date(2001,10,22))
  .find(part => part.type === "month" || part.type === "day")?.type === "month";
const languageCode = locale.split("-")[0].toLowerCase();
const csvHeaders = {
  pt:["data","descricao","valor","tipo","categoria","carteira","destino","moeda"],
  en:["date","description","amount","type","category","wallet","destination","currency"],
  es:["fecha","descripcion","importe","tipo","categoria","billetera","destino","moneda"]
};
const storeKey = "ewallet-data-v1";
const backupVersion = 2;
const maxAmount = 9_999_999_999;
const $ = selector => document.querySelector(selector);
const main = $("#main");
const sheet = $("#sheet");
const confirmation = $("#confirm");
const welcome = $("#welcome");
const blank = () => ({ wallets: [], transactions: [], budgets: [], goals: [], plans: [] });
const filters = { text: "", type: "", wallet: "" };
let demo = true;
let privacy = false;
let profile = null;
let onboarding = null;
let capturePending = false;
let personal = blank();
let sample;
let calendar;
let page = "home";
let reportMonth = today().slice(0, 7);
let toastTimer;
let pendingConfirmation;
let pendingFile;
let importContext = null;

function icon(name) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (paths[name] || paths.wallet) + '</svg>';
}
function injectIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach(part => { part.innerHTML = icon(part.dataset.icon); });
}
function html(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[ch]);
}
const data = () => demo ? sample : personal;
const money = value => privacy ? "•••••" : moneyFormat.format(value / 100);
const plainMoney = value => entryNumberFormat.format(value / 100);
const positiveAmount = value => Number.isSafeInteger(value) && value > 0 && value <= maxAmount;
const validAmount = value => Number.isSafeInteger(value) && Math.abs(value) <= maxAmount;
const sumAmounts = rows => rows.reduce((total, row) => total + row.amount, 0);
const byDate = (a, b) => b.date.localeCompare(a.date) || (b.created || 0) - (a.created || 0);
const account = key => data().wallets.find(item => item.id === key);

function today(date = new Date()) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}
function parseDay(value, preferMonthFirst = false) {
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  const br = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
  if (!iso && !br) return null;
  const european = !iso && [br[3], br[2], br[1]].join("-");
  const american = !iso && [br[3], br[1], br[2]].join("-");
  const candidates = iso ? [value] : preferMonthFirst ? [american,european] : [european];
  for (const date of candidates) {
    try {
      if (calendar.PlainDate.from(date).year > 0) return date;
    } catch {}
  }
  return null;
}
function parseAmount(value) {
  let normalized = String(value).trim().replace(/^(-?)\s*(?:R\$|BRL)\s*/i, "$1").trim();
  if (/^-?\d{1,3}(?:\.\d{3})+,\d{1,2}$/.test(normalized)) normalized = normalized.replaceAll(".", "");
  if (/^-?\d{1,3}(?:,\d{3})+\.\d{1,2}$/.test(normalized)) normalized = normalized.replaceAll(",", "");
  if (!/^-?\d{1,8}(?:[,.]\d{1,2})?$/.test(normalized)) return NaN;
  const [whole, fraction = ""] = normalized.replace(/^-/, "").split(/[,.]/);
  return (Number(whole) * 100 + Number(fraction.padEnd(2, "0"))) * (normalized.startsWith("-") ? -1 : 1);
}
function newId() {
  return crypto.randomUUID();
}
function balance(wallet) {
  return data().transactions.reduce((total, tx) => {
    if (tx.type === "transfer" && tx.to === wallet.id) return total + tx.amount;
    if (tx.wallet !== wallet.id) return total;
    return total + (tx.type === "income" ? tx.amount : -tx.amount);
  }, wallet.initial);
}
function monthlyEntries(month) {
  return data().transactions.filter(tx => tx.date.slice(0, 7) === month);
}
function planDue(plan, offset) {
  return calendar.PlainDate.from(plan.start).add({ months:offset }, { overflow:"constrain" }).toString();
}
function planAmount(plan, offset) {
  if (plan.mode !== "installment") return plan.amount;
  return Math.floor(plan.amount / plan.count) + (offset < plan.amount % plan.count ? 1 : 0);
}
function occurrenceExists(plan, index) {
  return Number.isInteger(index) && index >= 0 &&
    (plan.mode === "monthly" ? index <= 12000 && planDue(plan, index).length === 10 : index < plan.count);
}
function planSchedule() {
  const links = new Map();
  for (const tx of data().transactions) {
    if (!tx.schedule) continue;
    const { id, index } = tx.schedule;
    if (!links.has(id)) links.set(id, new Set());
    links.get(id).add(index);
  }
  return data().plans.map(plan => {
    const settled = links.get(plan.id) || new Set();
    let index = 0;
    while (settled.has(index)) index++;
    const complete = !occurrenceExists(plan, index);
    return { ...plan, settled, index, complete,
      due:planDue(plan, complete ? Math.max(0, index - 1) : index),
      nextAmount:complete ? 0 : planAmount(plan, index) };
  })
    .sort((a,b) => a.due.localeCompare(b.due) || a.desc.localeCompare(b.desc, locale));
}
function exampleData() {
  const now = new Date();
  const date = index => today(new Date(now.getFullYear(), now.getMonth(), Math.max(1, now.getDate() - index)));
  const raw = [
    [t("Mercado da semana"), 24870, "expense", "alimentacao", "demo-bank", 0],
    [t("Salário"), 750000, "income", "salario", "demo-bank", 1],
    ["Uber", 3890, "expense", "transporte", "demo-credit", 2],
    [t("Compras online"), 30990, "expense", "compras", "demo-credit", 3],
    [t("Restaurante"), 12550, "expense", "alimentacao", "demo-bank", 4],
    [t("Aluguel"), 180000, "expense", "moradia", "demo-bank", 5],
    [t("Projeto freelance"), 85000, "income", "extra", "demo-bank", 6],
    [t("Metrô"), 6200, "expense", "transporte", "demo-cash", 7]
  ];
  const history = [[580000,517000],[490000,523000],[614500,505600],[605000,604200],[691000,570000]];
  const prior = history.flatMap(([income, expense], index) => {
    const period = calendar.PlainDate.from(today()).with({ day:10 }).subtract({ months:5 - index }).toString();
    return [
      { id:"demo-historic-in-" + index, desc:t("Receitas do período"), amount:income, type:"income", category:"salario",
        wallet:"demo-bank", to:"", date:period, created:1 },
      { id:"demo-historic-out-" + index, desc:t("Despesas do período"), amount:expense, type:"expense", category:"outros",
        wallet:"demo-bank", to:"", date:period, created:0 }
    ];
  });
  const priorNet = history.reduce((balance, [income, expense]) => balance + income - expense, 0);
  return {
    wallets: [
      { id:"demo-bank", name:t("Conta principal"), type:"bank", initial:642970 - priorNet, provider:"" },
      { id:"demo-cash", name:t("Dinheiro"), type:"cash", initial:21400, provider:"" },
      { id:"demo-credit", name:t("Cartão de crédito"), type:"credit", initial:-5980, provider:"" },
      { id:"demo-digital", name:t("Carteira digital"), type:"digital", initial:29860, provider:"" }
    ],
    transactions: [...raw.map(([desc, amount, type, category, wallet, days], index) => ({
      id:"demo-tx-" + index, desc, amount, type, category, wallet, to:"", date:date(days), created:100-index
    })), ...prior],
    budgets: [{ id:"demo-b", category:"alimentacao", limit:70000 }],
    goals: [{ id:"demo-g", name:t("Reserva de emergência"), target:500000, saved:187500 }],
    plans: [
      { id:"demo-plan-monthly", desc:t("Internet residencial"), type:"expense", category:"moradia", wallet:"demo-bank",
        start:calendar.PlainDate.from(today()).add({days:4}).toString(), mode:"monthly", amount:12990, count:0 },
      { id:"demo-plan-installment", desc:t("Fone Bluetooth"), type:"expense", category:"compras", wallet:"demo-credit",
        start:calendar.PlainDate.from(today()).add({days:8}).toString(), mode:"installment", amount:39990, count:3 }
    ]
  };
}

function readBackup(input) {
  if (!input?.data || (input.version !== 1 && input.version !== backupVersion)) return null;
  const body = input.version === 1 ? { ...input.data, plans:[] } : input.data;
  if (!hasProviders && Array.isArray(body.wallets)) {
    body.wallets = body.wallets.map(w => w && typeof w.provider === "string" ? { ...w, provider:"" } : w);
  }
  return validLedger(body) ? body : null;
}
function validLedger(body) {
  const capped = (value, limit) => Array.isArray(value) && value.length <= limit;
  if (!body || !capped(body.wallets, 500) || !capped(body.transactions, 50000) ||
      !capped(body.budgets, 8) || !capped(body.goals, 500) || !capped(body.plans, 500)) return false;
  const ids = list => list.every(row => row && typeof row.id === "string" && /^[a-zA-Z0-9-]{1,72}$/.test(row.id)) &&
    new Set(list.map(row => row.id)).size === list.length;
  if (![body.wallets, body.transactions, body.budgets, body.goals, body.plans].every(ids)) return false;
  const text = (value, length) => typeof value === "string" && value.trim() !== "" && value.length <= length;
  if (!body.wallets.every(w => text(w.name, 40) && typeof w.type === "string" && Object.hasOwn(walletTypes, w.type) &&
      validAmount(w.initial) && typeof w.provider === "string" && (w.provider === "" || Object.hasOwn(providers, w.provider)))) return false;
  const walletIds = new Set(body.wallets.map(w => w.id));
  if (!body.transactions.every(t => text(t.desc, 80) && positiveAmount(t.amount) &&
      typeof t.date === "string" && parseDay(t.date) === t.date &&
      Number.isSafeInteger(t.created) && t.created >= 0 && walletIds.has(t.wallet) &&
      (t.sourceKey === undefined || text(t.sourceKey, 300)) &&
      (t.type === "transfer" ? (t.category === "" && walletIds.has(t.to) && t.to !== t.wallet) :
        ((t.type === "income" || t.type === "expense") && categoriesFor(t.type).includes(t.category) && t.to === "")))) return false;
  if (!body.budgets.every(b => expenseCategories.includes(b.category) && positiveAmount(b.limit)) ||
      new Set(body.budgets.map(b => b.category)).size !== body.budgets.length) return false;
  if (!body.plans.every(p => text(p.desc, 68) && positiveAmount(p.amount) && walletIds.has(p.wallet) &&
      (p.type === "expense" || p.type === "income") && categoriesFor(p.type).includes(p.category) &&
      typeof p.start === "string" && parseDay(p.start) === p.start &&
      (p.mode === "once" && p.count === 1 || p.mode === "monthly" && p.count === 0 ||
       p.mode === "installment" && p.type === "expense" && Number.isInteger(p.count) &&
       p.count >= 2 && p.count <= 60 && p.amount >= p.count && planDue(p, p.count - 1).length === 10))) return false;
  const plansById = new Map(body.plans.map(p => [p.id,p]));
  const seen = new Set();
  for (const tx of body.transactions) {
    if (tx.schedule === undefined) continue;
    const plan = plansById.get(tx.schedule?.id);
    const index = tx.schedule?.index;
    if (!plan || plan.type !== tx.type || !occurrenceExists(plan,index)) return false;
    const key = plan.id + "/" + index;
    if (seen.has(key)) return false;
    seen.add(key);
  }
  return body.goals.every(g => text(g.name, 60) && positiveAmount(g.target) && validAmount(g.saved) && g.saved >= 0);
}
function loadData() {
  try {
    const input = JSON.parse(localStorage.getItem(storeKey));
    if (input === null) return;
    const restored = readBackup({ version:input.version ?? 1, data:input.personal });
    if (!restored) throw new Error();
    personal = restored;
    profile = validProfile(input.profile) ? input.profile : null;
    demo = input.demo !== false;
    privacy = input.privacy === true;
  } catch {
    toast(t("Não foi possível ler os dados salvos."));
  }
}
function persist(nextPersonal = personal, nextDemo = demo, nextPrivacy = privacy, nextProfile = profile) {
  try {
    localStorage.setItem(storeKey, JSON.stringify({ version:backupVersion, personal:nextPersonal, demo:nextDemo,
      privacy:nextPrivacy, profile:nextProfile }));
    personal = nextPersonal;
    demo = nextDemo;
    privacy = nextPrivacy;
    profile = nextProfile;
    return true;
  } catch {
    toast(t("Não foi possível salvar. Verifique o espaço disponível."));
    return false;
  }
}
function commit(next) {
  if (!validLedger(next)) {
    toast(t("Não foi possível salvar os dados."));
    return false;
  }
  if (demo) {
    sample = next;
    return true;
  }
  return persist(next);
}
function persistRow(collection, row) {
  const list = data()[collection];
  const index = list.findIndex(existing => existing.id === row.id);
  const updated = index < 0 ? [...list, row] : list.map(existing => existing.id === row.id ? row : existing);
  return commit({ ...data(), [collection]:updated });
}

function tile(name, tone = "violet") {
  return '<span class="tile ' + tone + '">' + icon(name) + '</span>';
}
function row({ name, sub, pictogram, tone, end, action, id = "" }) {
  const content = tile(pictogram, tone) + '<span class="row-copy"><span class="row-title">' + html(name) +
    '</span><span class="row-subtitle">' + html(sub) + '</span></span>' + end;
  return action ? '<li><button class="row" type="button" data-action="' + action + '" data-id="' + html(id) + '">' + content + '</button></li>' : '<li><div class="row">' + content + '</div></li>';
}
function transactionRow(tx) {
  const movement = tx.type === "transfer";
  const [category, pictogram, tone] = movement ? [t("Transferência"), "transfer", "blue"] : categories[tx.category];
  const sign = tx.type === "income" ? "+" : tx.type === "expense" ? "−" : "";
  const toneClass = tx.type === "income" ? " positive" : "";
  const destination = movement ? " → " + account(tx.to).name : "";
  const sub = t(category) + " · " + account(tx.wallet).name + destination + " · " + dateFormatter.format(new Date(tx.date + "T12:00:00"));
  return row({ name:tx.desc, sub, pictogram, tone, end:'<span class="row-value' + toneClass + '">' + (privacy ? "" : sign) + html(money(tx.amount)) + '</span>', action:"edit-tx", id:tx.id });
}
function section(title, extra = "", caption = "") {
  return '<header class="section-header"><div><h2>' + html(title) + '</h2>' + (caption ? '<p>' + html(caption) + '</p>' : '') + '</div>' + extra + '</header>';
}
function empty(title, explanation = "", button = "") {
  return '<div class="empty"><strong>' + html(title) + '</strong>' + (explanation ? '<p>' + html(explanation) + '</p>' : "") + button + '</div>';
}
function button(label, action, className = "link-button", pictogram = "", id = "") {
  return '<button class="' + className + '" type="button" data-action="' + action + '" data-id="' + html(id) + '">' + (pictogram && className !== "link-button" ? icon(pictogram) : "") + html(label) + (pictogram && className === "link-button" ? icon(pictogram) : "") + '</button>';
}
function pageButton(label, target) {
  return '<button class="link-button" type="button" data-page="' + target + '">' + html(label) + icon("chevron") + '</button>';
}
function pagePill(label, target, pictogram) {
  return '<button class="secondary" type="button" data-page="' + target + '">' + icon(pictogram) + html(label) + '</button>';
}
function heading(title, caption, action = "") {
  return '<header class="page-title"><div><h1>' + html(title) + '</h1><p>' + html(caption) + '</p></div>' + action + '</header>';
}
function demoNotice() {
  return demo ? '<aside class="demo">' + icon("info") + ("<span>" + t("Modo demonstração") + "</span>") + button(t("Usar meus dados"), "leave-demo", "link-button", "arrow") + '</aside>' : "";
}
function quick(label, pictogram, tone, action, id = "") {
  return '<button type="button" data-action="' + action + '" data-id="' + id + '">' + tile(pictogram, tone) + '<span>' + html(label) + '</span></button>';
}
function heroMetric(title, value, pictogram, tone) {
  return '<div class="hero-stat">' + tile(pictogram, tone) + '<div><small>' + title + '</small><strong>' + html(money(value)) + '</strong></div></div>';
}
function expensesByCategory(month) {
  const spent = {};
  monthlyEntries(month).filter(t => t.type === "expense").forEach(t => { spent[t.category] = (spent[t.category] || 0) + t.amount; });
  return Object.entries(spent).sort((a, b) => b[1] - a[1]);
}
function expenseChart(month, compact = false) {
  const spent = expensesByCategory(month);
  if (!spent.length) return empty(t("Sem despesas no período"), t("Seus gastos por categoria aparecem aqui."));
  const total = spent.reduce((acc, entry) => acc + entry[1], 0);
  let rotation = 0;
  const shown = compact && spent.length > 4 ? [...spent.slice(0, 3), ["__mais", spent.slice(3).reduce((acc, entry) => acc + entry[1], 0)]] : spent;
  const chartCategory = code => categories[code] || [t("Demais categorias"), "wallet", "violet", "#a8bacb"];
  const stops = shown.map(([code, amount]) => {
    const from = rotation;
    rotation += amount / total * 100;
    return chartCategory(code)[3] + ' ' + from + '% ' + rotation + '%';
  }).join(",");
  const legends = shown.map(([code, amount]) => {
    const [label, , ,color] = chartCategory(code);
    return '<p><span class="swatch" aria-hidden="true" style="background:' + color + '"></span><span>' + t(label) + '</span><strong>' + (privacy ? "•••" : Math.round(amount / total * 100) + "%") + '</strong></p>';
  }).join("");
  const fill = privacy ? "#283b49" : 'conic-gradient(' + stops + ')';
  return '<div class="chart-content"><div class="donut" style="background:' + fill + '" aria-hidden="true"><span>' + (privacy ? "•••" : "100%") + '</span></div><div class="legend">' + legends + '</div></div>';
}
function homePriority() {
  if (!profile) return "";
  const [,detail,pictogram,tone,label,target] = priorities[profile.priority];
  return '<button class="priority-card glass" type="button" data-page="' + target + '"' +
    (profile.priority === "goals" ? ' data-section="report-goals"' : "") + '>' + tile(pictogram,tone) +
    '<span class="row-copy"><strong>' + label + '</strong><small>' + detail + '</small></span>' + icon("chevron") + '</button>';
}
function homeView() {
  const currentMonth = today().slice(0, 7);
  const current = monthlyEntries(currentMonth);
  const walletCount = data().wallets.length;
  const total = data().wallets.reduce((acc, wallet) => acc + balance(wallet), 0);
  const walletNote = walletCount === 1 ? t("1 carteira") : t("{count} carteiras",{count:walletCount});
  const recent = [...data().transactions].sort(byDate).slice(0, 3);
  const recentContent = recent.length ? '<ul class="rows">' + recent.map(transactionRow).join("") + '</ul>' :
    empty(t("Você ainda não tem movimentações"), t("Registre uma receita ou despesa para acompanhar seu saldo."), button(t("Novo lançamento"), "add-tx", "link-button", "arrow"));
  return heading(profile ? t("Olá, {name}",{name:profile.name.split(/\s+/)[0]}) : t("Visão geral"),
    monthFormatter.format(new Date()), pagePill(t("Agenda"), "agenda", "calendar")) + demoNotice() +
    '<section class="hero" aria-label="' + t("Resumo financeiro") + '"><div class="hero-reflection" aria-hidden="true"></div>' +
    '<div class="hero-art"><img src="card-art.webp" alt="" draggable="false"></div><div class="hero-content">' +
    ("<div class=\"hero-top\"><span class=\"hero-label\">" + t("Saldo total") + "</span><button type=\"button\" class=\"eye\" aria-label=\"") + (privacy ? t("Mostrar valores") : t("Ocultar valores")) + '" aria-pressed="' + privacy + '" data-action="privacy">' + icon(privacy ? "eyeOff" : "eye") + '</button></div>' +
    '<strong class="big-money" id="total-balance">' + html(money(total)) + '</strong>' +
    '<span class="hero-note">' + icon("wallet") + html(walletNote) + '</span></div><div class="hero-stats">' +
    heroMetric(t("Receitas do mês"), sumAmounts(current.filter(t => t.type === "income")), "in", "mint") +
    heroMetric(t("Despesas do mês"), sumAmounts(current.filter(t => t.type === "expense")), "out", "rose") +
    ("</div></section><div class=\"quick-actions\" aria-label=\"" + t("Atalhos") + "\">") +
    quick(t("Despesa"), "out", "rose", "add-tx", "expense") + quick(t("Receita"), "in", "mint", "add-tx", "income") +
    quick(t("Transferir"), "transfer", "blue", "add-tx", "transfer") + quick(t("Carteira"), "wallet", "violet", "add-wallet") +
    '</div>' + captureShortcuts() + homePriority() + '<div class="dashboard-grid"><section class="panel glass">' + section(t("Movimentações recentes"), pageButton(t("Ver extrato"), "transactions")) +
    recentContent + '</section><section class="panel glass">' + section(t("Gastos por categoria"), pageButton(t("Ver análise"), "reports"), t("Este mês")) +
    expenseChart(currentMonth, true) + '</section></div>';
}

function options(entries, value) {
  return entries.map(([key, label]) => '<option value="' + html(key) + '"' + (key === value ? " selected" : "") + '>' + html(label) + '</option>').join("");
}
function walletsForSelect() { return data().wallets.map(w => [w.id, w.name]); }
function norm(value) { return String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase(); }
function matchingTransactions() {
  const query = norm(filters.text);
  return data().transactions.filter(t => {
    if (filters.type && filters.type !== t.type) return false;
    if (filters.wallet && filters.wallet !== t.wallet && filters.wallet !== t.to) return false;
    const target = t.to ? account(t.to)?.name : "";
    const category = t.type === "transfer" ? typeNames.transfer : categoryTitle(t.category);
    return norm([t.desc, account(t.wallet)?.name, target, category].join(" ")).includes(query);
  }).sort(byDate);
}
function transactionRows() {
  const rows = matchingTransactions();
  const filtered = filters.text || filters.type || filters.wallet;
  return rows.length ? '<ul class="rows">' + rows.map(transactionRow).join("") + '</ul>' :
    empty(filtered ? t("Nenhuma movimentação encontrada") : t("Seu extrato está vazio"), filtered ? t("Altere a busca ou os filtros.") : t("Adicione uma receita, despesa ou transferência."));
}
function transactionsView() {
  return heading(t("Extrato"), t("Todas as suas movimentações."), button(t("Novo"), "add-tx", "primary", "plus")) + demoNotice() +
    ("<section class=\"panel glass\" aria-label=\"" + t("Extrato e filtros") + "\"><div class=\"filter-grid\">") +
    ("<label class=\"control search\">" + t("Buscar") + "<input id=\"filter-search\" type=\"search\" placeholder=\"" + t("Descrição, carteira ou categoria") + "\" value=\"") + html(filters.text) + '"></label>' +
    ("<label class=\"control\">" + t("Tipo") + "<select id=\"filter-type\">") + options([["", t("Todos os tipos")], ...Object.entries(typeNames)], filters.type) + '</select></label>' +
    ("<label class=\"control\">" + t("Carteira") + "<select id=\"filter-wallet\">") + options([["", t("Todas as carteiras")], ...walletsForSelect()], filters.wallet) + '</select></label>' +
    '</div><div id="results">' + transactionRows() + '</div></section>';
}
function walletsView() {
  const cards = data().wallets.map(w => {
    const [label, pictogram, tone] = w.provider ? providers[w.provider] : walletTypes[w.type];
    const descriptor = w.provider ? walletTypes[w.type][0] + " · " + label : label;
    const walletBalance = balance(w);
    return '<button class="wallet-card glass" type="button" data-action="edit-wallet" data-id="' + html(w.id) + '">' +
      tile(pictogram, tone) + '<span class="row-copy"><span class="row-title">' + html(w.name) + '</span><span class="row-subtitle">' + html(descriptor) +
      '</span></span><span class="row-value' + (walletBalance < 0 ? " negative" : "") + '">' + html(money(walletBalance)) + '</span>' + icon("chevron") + '</button>';
  }).join("");
  return heading(t("Carteiras"), t("Dinheiro, contas e cartões."), button(t("Nova"), "add-wallet", "primary", "plus")) + demoNotice() +
    '<div class="page-stack">' +
    (cards ? ("<section class=\"wallet-list\" aria-label=\"" + t("Minhas carteiras") + "\">") + cards + '</section>' :
      '<section class="panel glass">' + empty(t("Nenhuma carteira cadastrada"), t("Crie uma carteira física, conta bancária, cartão ou carteira digital."), button(t("Adicionar carteira"), "add-wallet", "link-button", "arrow")) + '</section>') +
    (hasProviders ? '<section class="panel glass">' + section(t("Serviços financeiros"), "", t("Registro manual e importação CSV")) +
    '<ul class="rows">' + Object.entries(providers).map(([id,[name,pictogram,tone]]) =>
      row({name, sub: data().wallets.some(w => w.provider === id) ? t("Carteira cadastrada") : t("Configurar carteira"), pictogram, tone, end:icon("chevron"), action:"provider", id})).join("") + '</ul></section>' : "") + '</div>';
}
function formatPlanDate(value) {
  return calendar.PlainDate.from(value).toLocaleString(locale, { day:"2-digit", month:"short", year:"numeric" });
}
function planCaption(plan) {
  if (plan.mode === "installment") return plan.complete ? t("{count} parcelas registradas",{count:plan.count}) :
    t("Parcela {current} de {total}",{current:plan.index + 1,total:plan.count});
  return planNames[plan.mode];
}
function agendaView() {
  const plans = planSchedule();
  const reference = today();
  const late = plans.filter(p => !p.complete && p.due < reference);
  const upcoming = plans.filter(p => !p.complete && p.due >= reference);
  const completed = plans.filter(p => p.complete).reverse();
  const planRow = p => {
    const pictogram = p.complete ? "check" : p.mode === "monthly" ? "repeat" : p.mode === "installment" ? "card" : "calendar";
    const tone = p.complete || p.type === "income" ? "mint" : p.due < reference ? "rose" : "violet";
    const sub = [p.complete ? t("Registrado") : formatPlanDate(p.due), planCaption(p), account(p.wallet).name].join(" · ");
    const end = p.complete ? icon("chevron") : '<span class="row-value ' + (p.type === "income" ? "positive" : "") + '">' + html(money(p.nextAmount)) + '</span>';
    return row({ name:p.desc, sub, pictogram, tone, end, action:"plan-details", id:p.id });
  };
  const group = (label, items) => '<section class="panel glass">' + section(label) +
    '<ul class="rows">' + items.map(planRow).join("") + '</ul></section>';
  const zero = empty(t("Nenhum vencimento pendente"), t("Agende contas, recebimentos ou parcelas para acompanhar por aqui."));
  return heading(t("Agenda"), t("Vencimentos e pagamentos planejados."), button(t("Agendar"), "add-plan", "primary", "plus")) + demoNotice() +
    '<div class="page-stack"><div class="agenda-overview glass">' + tile("calendar") + ("<div><strong>" + t("Em aberto") + "</strong><p>") +
    html(t("{late} em atraso · {upcoming} com vencimento a partir de hoje",{late:late.length,upcoming:upcoming.length})) + '</p></div></div>' +
    (late.length ? group(t("Em atraso"), late) : "") +
    (upcoming.length ? group(t("Próximos vencimentos"), upcoming) : !late.length ? '<section class="panel glass">' + zero + '</section>' : "") +
    (completed.length ? group(t("Concluídos"), completed) : "") + '</div>';
}
function progressCard({ title, value, target, id, action, budget = false }) {
  const percent = target ? Math.round(value / target * 100) : 0;
  return '<div class="progress-card' + (budget && value > target ? " over" : "") + '"><button class="row" type="button" data-action="' + action + '" data-id="' + html(id) + '">' +
    tile(budget ? "chart" : "target", budget ? "violet" : "mint") + '<span class="row-copy"><span class="row-title">' + html(title) +
    '</span><span class="row-subtitle">' + html(t("{amount} de {target}",{amount:money(value),target:money(target)})) + '</span></span><span class="row-value">' +
    (privacy ? "•••" : percent + "%") + '</span></button><progress aria-label="' + html(title) + '" ' +
    (privacy ? "value=\"0\" max=\"1\"" : 'value="' + Math.min(value,target) + '" max="' + target + '"') + '></progress></div>';
}
function metric(label, amount, tone = "") {
  return '<article class="metric glass"><small>' + label + '</small><strong class="' + tone + '">' + html(money(amount)) + '</strong></article>';
}
function cashFlowChart(month) {
  const end = calendar.PlainYearMonth.from(month);
  const periods = Array.from({length:6}, (_,i) => end.subtract({ months:5-i }))
    .filter(period => period.year > 0)
    .map(period => ({ period, income:0, expense:0 }));
  const index = new Map(periods.map(entry => [entry.period.toString(),entry]));
  for (const tx of data().transactions) {
    const entry = index.get(tx.date.slice(0,7));
    if (entry && tx.type !== "transfer") entry[tx.type] += tx.amount;
  }
  const max = Math.max(...periods.flatMap(entry => [entry.income,entry.expense]));
  if (!max) return empty(t("Sem movimentações neste intervalo"), t("Registre receitas ou despesas para comparar os meses."));
  if (privacy) return empty(t("Valores ocultos"), t("Mostre os valores nas Configurações para ver o comparativo."));
  const bar = (amount,tone) => '<span class="flow-bar ' + tone + '" style="--bar-height:' + (amount / max * 100) + '%"></span>';
  const monthName = (period, full = false) => period.toPlainDate({day:1}).toLocaleString(locale, full ?
    { month:"short", year:"numeric" } : { month:"short" }).replace(".", "");
  const columns = periods.map(({period,income,expense}) =>
    '<div class="flow-column"><div class="flow-pair">' + bar(income,"inflow") + bar(expense,"outflow") + '</div><span>' +
    html(monthName(period)) + '</span></div>').join("");
  const rows = periods.map(({period,income,expense}) => '<tr><th scope="row">' + html(monthName(period,true)) + '</th><td>' +
    html(money(income)) + '</td><td>' + html(money(expense)) + '</td></tr>').join("");
  return ("<div class=\"flow-legend\"><span>" + t("Receitas") + "</span><span>" + t("Despesas") + "</span></div>") +
    '<div class="flow-chart" aria-hidden="true">' + columns + ("</div><details class=\"flow-values\"><summary>" + t("Ver valores mês a mês") + "</summary>") +
    ("<table><thead><tr><th scope=\"col\">" + t("Mês") + "</th><th scope=\"col\">" + t("Receitas") + "</th><th scope=\"col\">" + t("Despesas") + "</th></tr></thead>") +
    '<tbody>' + rows + '</tbody></table></details>';
}
function reportsView() {
  const monthly = monthlyEntries(reportMonth);
  const income = sumAmounts(monthly.filter(t => t.type === "income"));
  const out = sumAmounts(monthly.filter(t => t.type === "expense"));
  const chart = expenseChart(reportMonth);
  const spent = Object.fromEntries(expensesByCategory(reportMonth));
  const budgets = data().budgets.map(b => progressCard({ title:categoryTitle(b.category), value:spent[b.category] || 0, target:b.limit, id:b.id, action:"edit-budget", budget:true })).join("");
  const goals = data().goals.map(g => progressCard({ title:g.name, value:g.saved, target:g.target, id:g.id, action:"edit-goal" })).join("");
  const monthLabel = monthFormatter.format(new Date(reportMonth + "-01T12:00:00"));
  return heading(t("Análise"), t("Gastos, orçamentos e metas.")) + demoNotice() +
    ("<div class=\"page-stack\"><label class=\"control\">" + t("Mês de referência") + "<input id=\"report-month\" type=\"month\" aria-label=\"" + t("Mês de referência") + "\" value=\"") + html(reportMonth) + '"></label>' +
    '<div class="ledger">' + metric(t("Receitas"), income, "positive") + metric(t("Despesas"), out, "negative") + metric(t("Resultado do mês"), income - out, income < out ? "negative" : "positive") + '</div>' +
    '<section class="panel glass">' + section(t("Fluxo de caixa"), "", t("Seis meses até o mês selecionado")) + cashFlowChart(reportMonth) + '</section>' +
    '<section class="panel glass">' + section(t("Gastos por categoria"), "", monthLabel) + chart + '</section>' +
    '<section class="panel glass">' + section(t("Orçamentos mensais"), button(t("Novo"), "edit-budget", "link-button", "plus")) +
    (budgets || empty(t("Você ainda não tem orçamentos"), t("Defina limites mensais para categorias de despesas."))) + '</section>' +
    '<section id="report-goals" class="panel glass" tabindex="-1">' + section(t("Metas"), button(t("Nova"), "edit-goal", "link-button", "plus")) +
    (goals || empty(t("Você ainda não tem metas"), t("Defina um valor e acompanhe quanto já guardou."))) + '</section></div>';
}
function settingsView() {
  const preferenceRows = [
    [t("Idioma"), languageChoice === "system" ? t("Idioma do aparelho · {language}",{language:languageNames[languageCode === "pt" ? "pt-BR" : languageCode]}) :
      languageNames[languageChoice], "globe", "language"],
    [t("Meu perfil"), profile?.name || t("Seu nome e prioridade financeira"), "user", "profile"],
    [t("Ocultar valores"), privacy ? t("Valores ocultos") : t("Valores visíveis"), privacy ? "eyeOff" : "eye", "privacy"],
    [demo ? t("Usar meus dados") : t("Abrir demonstração"), demo ? t("Comece seu controle pessoal") : t("Explore com dados de exemplo"), "spark", demo ? "leave-demo" : "demo"]
  ];
  const files = [
    [t("Importar CSV"), t("Adicione receitas e despesas em reais"), "in", "import-csv"],
    [t("Exportar extrato CSV"), t("Salve a lista de movimentações deste espaço"), "out", "export-csv"],
    [t("Salvar backup"), t("Crie um arquivo com todos os seus dados pessoais"), "file", "export-backup"],
    [t("Restaurar backup"), t("Abra um backup do E-Wallet"), "transfer", "import-backup"]
  ];
  const group = rows => '<ul class="rows">' + rows.map(([name,sub,pictogram,action]) => row({name,sub,pictogram,end:icon("chevron"),action})).join("") + '</ul>';
  return heading(t("Configurações"), t("Preferências e arquivos.")) + demoNotice() +
    '<div class="page-stack"><section class="panel glass">' + section(t("Preferências")) + group(preferenceRows) + '</section>' +
    '<section class="panel glass">' + section(t("Arquivos")) + group(files) + '</section>' +
    '<section class="panel glass">' + section(t("Dados no dispositivo")) +
    ("<p class=\"dialog-copy\">" + t("O E-Wallet funciona offline e guarda seus lançamentos no celular. Um backup permite recuperar os dados após trocar de aparelho ou limpar o app.") + "</p></section></div>");
}
const views = { home:homeView, transactions:transactionsView, wallets:walletsView, reports:reportsView, agenda:agendaView, settings:settingsView };

function render() {
  main.innerHTML = '<div class="view">' + views[page]() + '</div>';
  document.querySelectorAll(".nav-button, .settings-button").forEach(item => {
    if (item.dataset.page === page) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });
}

const fluidPointer = matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)");
let reflectionFrame = 0;
main.addEventListener("pointermove", event => {
  if (!fluidPointer.matches || event.pointerType !== "mouse" || reflectionFrame) return;
  const hero = event.target.closest(".hero");
  if (!hero) return;
  reflectionFrame = requestAnimationFrame(() => {
    reflectionFrame = 0;
    if (!hero.isConnected || !hero.matches(":hover")) return;
    const bounds = hero.getBoundingClientRect();
    hero.style.setProperty("--light-x", (event.clientX - bounds.left) + "px");
    hero.style.setProperty("--light-y", (event.clientY - bounds.top) + "px");
  });
});
main.addEventListener("pointerout", event => {
  const hero = event.target.closest(".hero");
  if (hero && !hero.contains(event.relatedTarget)) {
    hero.style.removeProperty("--light-x");
    hero.style.removeProperty("--light-y");
  }
});
function languageEditor() {
  openSheet(t("Idioma"), form("language",
    '<p class="dialog-copy">' + t("Escolha em qual idioma o E-Wallet aparece.") + '</p>' +
    select(t("Idioma"),"language",[["system",t("Idioma do aparelho")],...Object.entries(languageNames)],languageChoice)));
}
function saveLanguage(element, fields) {
  const language = fields.get("language");
  if (language === languageChoice) { sheet.close(); return; }
  if (!setLanguageChoice(language)) showError(element,t("Não foi possível alterar o idioma."));
}
function navigate(target, focus = true) {
  if (page === target && focus) return;
  page = target;
  window.scrollTo(0, 0);
  render();
  if (focus) main.focus({ preventScroll:true });
}
function validProfile(value) {
  return typeof value?.name === "string" && value.name.trim().length > 0 && value.name.length <= 40 &&
    typeof value.priority === "string" && Object.hasOwn(priorities,value.priority);
}
function openOnboarding(edit = false) {
  onboarding = { step:edit ? 1 : 0, edit, name:profile?.name || "",
    priority:profile?.priority || "spending", mode:personal.wallets.length ? (demo ? "demo" : "personal") : "personal" };
  renderOnboarding();
}
function closeOnboarding() {
  onboarding = null;
  welcome.hidden = true;
  $(".app").hidden = false;
}
function optionCard(name,value,label,detail,pictogram,tone,selected) {
  return '<label class="option-card"><input type="radio" name="' + name + '" value="' + value + '"' +
    (value === selected ? " checked" : "") + ' required>' + tile(pictogram,tone) +
    '<span><strong>' + html(label) + '</strong><small>' + html(detail) + '</small></span></label>';
}
function renderOnboarding() {
  const { step,edit,name,priority,mode } = onboarding;
  const pages = edit ? 2 : 3;
  $(".app").hidden = true;
  welcome.hidden = false;
  window.scrollTo(0,0);
  if (step === 0) {
    welcome.innerHTML = '<div class="welcome-wrap welcome-intro view">' +
      '<div class="welcome-brand"><span class="brand-mark">' + icon("brand") + '</span>E-Wallet</div>' +
      '<div class="welcome-scene" aria-hidden="true"><div></div><img src="card-art.webp" alt="" draggable="false"></div>' +
      ("<div class=\"welcome-copy\"><h1 id=\"welcome-title\" tabindex=\"-1\">" + t("Seu dinheiro.") + "<br><em>" + t("Suas escolhas.") + "</em></h1>") +
      ("<p>" + t("Reúna carteiras, organize vencimentos e acompanhe suas metas em um só lugar.") + "</p></div>") +
      ("<button class=\"primary welcome-next\" type=\"button\" data-welcome=\"start\">" + t("Começar") + " ") + icon("arrow") + '</button></div>';
  } else {
    const steps = {
      1:[t("Como podemos te chamar?"),t("Use o nome que você quer ver na tela inicial."),
        control(t("Seu nome"),("name=\"name\" required maxlength=\"40\" autocomplete=\"given-name\" placeholder=\"" + t("Ex. Ana") + "\" value=\"") + html(name) + '"')],
      2:[t("Qual é sua prioridade?"),t("Escolha o atalho que quer destacar no início."),
        Object.entries(priorities).map(([value,[label,detail,pictogram,tone]]) => optionCard("priority",value,label,detail,pictogram,tone,priority)).join("")],
      3:[t("Como quer começar?"),t("Você pode alternar os modos em Configurações."),
        optionCard("mode","personal",t("Usar meus dados"),t("Abra o espaço pessoal para cadastrar suas carteiras."),"wallet","mint",mode) +
        optionCard("mode","demo",t("Explorar demonstração"),t("Conheça o app com movimentações de exemplo."),"spark","violet",mode)]
    };
    const [title,subtitle,body] = steps[step];
    const finalStep = edit ? step === 2 : step === 3;
    welcome.innerHTML = ("<div class=\"welcome-wrap view\"><div class=\"welcome-top\"><button class=\"icon-button welcome-back\" type=\"button\" data-welcome=\"back\" aria-label=\"" + t("Voltar") + "\">") +
      icon("chevron") + '</button><div class="welcome-progress" aria-label="' + html(t("Etapa {step} de {total}",{step,total:pages})) + '">' +
      Array.from({length:pages},(_,i) => '<span' + (i < step ? ' class="on"' : '') + '></span>').join("") + '</div></div>' +
      '<div class="welcome-copy"><span class="brand-mark welcome-step-icon">' + icon(step === 1 ? "user" : step === 2 ? "target" : "wallet") +
      '</span><h1 id="welcome-title" tabindex="-1">' + title + '</h1><p>' + subtitle + '</p></div>' +
      '<form class="welcome-form"><div class="welcome-fields">' + body + '</div><p class="form-error" role="alert"></p>' +
      '<button class="primary welcome-next" type="submit">' + (finalStep ? (edit ? t("Salvar perfil") : t("Entrar no E-Wallet")) : t("Continuar")) +
      icon("arrow") + '</button></form></div>';
  }
  $("#welcome-title").focus({ preventScroll:true });
}
function backOnboarding() {
  if (onboarding.step > (onboarding.edit ? 1 : 0)) {
    onboarding.step--;
    renderOnboarding();
    return true;
  }
  if (onboarding.edit) {
    closeOnboarding();
    render();
    return true;
  }
  return false;
}
welcome.addEventListener("click", event => {
  const action = event.target.closest("button")?.dataset.welcome;
  if (action === "start") {
    onboarding.step = 1;
    renderOnboarding();
  } else if (action === "back") backOnboarding();
});
welcome.addEventListener("submit", event => {
  if (!onboarding) return;
  event.preventDefault();
  const fields = new FormData(event.target);
  if (onboarding.step === 1) {
    onboarding.name = fields.get("name").trim();
    if (!onboarding.name) {
      showError(event.target,t("Informe o nome que você quer usar."));
      return;
    }
  } else if (onboarding.step === 2) onboarding.priority = fields.get("priority");
  else if (onboarding.step === 3) onboarding.mode = fields.get("mode");
  if (onboarding.step < (onboarding.edit ? 2 : 3)) {
    onboarding.step++;
    renderOnboarding();
    return;
  }
  const next = { name:onboarding.name, priority:onboarding.priority };
  const nextDemo = onboarding.edit ? demo : onboarding.mode === "demo";
  if (validProfile(next) && persist(personal,nextDemo,privacy,next)) {
    const editing = onboarding.edit;
    closeOnboarding();
    if (editing) render();
    else navigate("home",false);
    if (editing) toast(t("Perfil atualizado."));
  }
});
function toast(message) {
  clearTimeout(toastTimer);
  $("#toast").textContent = message;
  toastTimer = setTimeout(() => { $("#toast").textContent = ""; }, 3800);
}
function openSheet(title, content) {
  sheet.innerHTML = '<header class="sheet-header"><h1 id="dialog-title">' + html(title) +
    ("</h1><button type=\"button\" class=\"icon-button close-button\" data-action=\"close\" aria-label=\"" + t("Fechar") + "\">") + icon("close") +
    '</button></header>' + (demo ? '<p class="sheet-demo">' + icon("info") + (" " + t("Demonstração · alterações temporárias") + "</p>") : "") + content;
  if (!sheet.open) sheet.showModal();
  sheet.scrollTop = 0;
}
function ask(title, message, label, callback, destructive = true) {
  $("#confirm-title").textContent = title;
  $("#confirm-message").textContent = message;
  const control = $("#confirm-button");
  control.textContent = label;
  control.className = destructive ? "danger" : "primary";
  confirmation.returnValue = "";
  pendingConfirmation = callback;
  confirmation.showModal();
}
confirmation.addEventListener("close", () => {
  const callback = pendingConfirmation;
  pendingConfirmation = undefined;
  if (confirmation.returnValue === "confirm") callback?.();
  confirmation.returnValue = "";
});

function control(label, attrs) {
  return '<label class="control">' + label + '<input ' + attrs + '></label>';
}
function select(label, name, entries, initial = "") {
  const id = 'field-' + name;
  return '<div class="control"><label for="' + id + '">' + label + '</label><select id="' + id +
    '" name="' + name + '" required>' + options(entries, initial) + '</select></div>';
}
function form(kind, content, existing, removeAction = "") {
  const deleteButton = existing && removeAction ? button(t("Excluir"), removeAction, "danger", "", existing.id) : "";
  return '<form class="sheet-form" data-form="' + kind + '" data-id="' + html(existing?.id || "") + '">' +
    content + ("<p class=\"form-error\" role=\"alert\"></p><button class=\"primary\" type=\"submit\">" + t("Salvar") + "</button>") + deleteButton + '</form>';
}
function amountInput(label, name, value = "", required = true) {
  return control(label, 'name="' + name + '" inputmode="decimal" spellcheck="false" maxlength="16" placeholder="' + html(emptyAmountFormat.format(0)) + '" value="' +
    html(value) + '"' + (required ? " required" : ""));
}
function showError(formElement, message) { formElement.querySelector(".form-error").textContent = message; }
function finished(message) {
  sheet.close();
  render();
  toast(message);
}
function transactionEditor(type = "expense", item = null) {
  const walletOptions = walletsForSelect();
  if (walletOptions.length < (type === "transfer" ? 2 : 1)) {
    openSheet(typeNames[type], '<div class="provider-actions"><p class="dialog-copy">' + (type === "transfer" ?
      t("Cadastre duas carteiras para registrar transferências entre elas.") : t("Cadastre uma carteira antes de adicionar um lançamento.")) + '</p>' +
      button(t("Cadastrar carteira"), "add-wallet", "primary", "plus") + '</div>');
    return;
  }
  const selectedWallet = item?.wallet || walletOptions[0][0];
  const selectedDestination = item?.to || walletOptions.find(([id]) => id !== selectedWallet)?.[0];
  const typePicker = ("<div class=\"segmented\" aria-label=\"" + t("Tipo de movimentação") + "\">") + Object.entries(typeNames).map(([key,label]) =>
    '<button type="button" data-action="tx-type" data-id="' + key + '" aria-pressed="' + (type === key) + '"' +
    (item?.schedule && type !== key ? " disabled" : "") + '>' + label + '</button>').join("") + '</div>';
  const descriptionInput = control(t("Descrição"), 'name="desc" placeholder="' +
    (type === "transfer" ? t("Ex. Reserva mensal") : type === "income" ? t("Ex. Salário") : t("Ex. Supermercado")) +
    '" maxlength="80" required value="' + html(item?.desc || "") + '"');
  const group = type === "transfer" ? select(t("Carteira de origem"), "wallet", walletOptions, selectedWallet) +
    select(t("Carteira de destino"), "to", walletOptions, selectedDestination) : select(t("Carteira"), "wallet", walletOptions, selectedWallet) +
    select(t("Categoria"), "category", categoriesFor(type).map(code => [code, categoryTitle(code)]), item?.category);
  const review = item?.captureLabel ? '<div class="capture-review">' + icon("info") +
    '<p><strong>' + html(item.captureLabel) + ("</strong> " + t("Confira os dados e escolha a carteira antes de salvar.") + "</p></div>") : "";
  openSheet(item?.id ? t("Editar movimentação") : t("Nova movimentação"), form("transaction", review + typePicker +
    '<input type="hidden" name="type" value="' + type + '">' + descriptionInput +
    '<div class="fields">' + amountInput(t("Valor (R$)"), "amount", item?.amountInput ?? (item?.amount ? plainMoney(item.amount) : "")) +
    control(t("Data"), 'name="date" type="date" required value="' + html(item?.date || today()) + '"') +
    '</div><div class="fields">' + group + '</div>', item?.id ? item : null, "delete-tx") +
    (!item?.id && !item?.captureLabel && type !== "transfer" ? '<div class="provider-actions">' + captureShortcuts() +
      button(t("Agendar para depois"), "add-plan", "secondary", "calendar", type) + '</div>' : ""));
}
function changeTransactionType(type) {
  const old = sheet.querySelector("form[data-form='transaction']");
  const fields = new FormData(old);
  if (fields.get("type") === type) return;
  if (type === "transfer" && data().wallets.length < 2) {
    showError(old, t("Cadastre duas carteiras para escolher origem e destino."));
    return;
  }
  transactionEditor(type, {
    id:old.dataset.id, desc:fields.get("desc"), date:fields.get("date"), amountInput:fields.get("amount"),
    wallet:fields.get("wallet"), to:fields.get("to"), category:fields.get("category")
  });
  sheet.querySelector('[data-action="tx-type"][data-id="' + type + '"]').focus();
}
function walletEditor(existing, providerId = "") {
  const provider = existing?.provider || providerId;
  const name = existing?.name || providers[provider]?.[0] || "";
  openSheet(existing ? t("Editar carteira") : t("Nova carteira"), form("wallet",
    control(t("Nome da carteira"), ("name=\"name\" maxlength=\"40\" placeholder=\"" + t("Ex. Carteira do dia a dia") + "\" required value=\"") + html(name) + '"') +
    select(t("Tipo de carteira"), "type", Object.entries(walletTypes).map(([key,value]) => [key,value[0]]), existing?.type || (provider ? "digital" : "bank")) +
    (hasProviders ? select(t("Serviço financeiro"), "provider", [["manual",t("Nenhum")], ...Object.entries(providers).map(([key,value]) => [key,value[0]])], provider || "manual") : "") +
    amountInput(t("Saldo inicial (R$)"), "initial", existing ? plainMoney(existing.initial) : "", false) +
    ("<p class=\"dialog-copy\">" + t("Se o cartão já tiver valor em aberto, informe o saldo inicial negativo.") + "</p>"), existing, "delete-wallet") +
    (existing ? '<div class="provider-actions">' + button(t("Ver movimentações"), "wallet-extract", "secondary", "list", existing.id) +
      button(t("Importar CSV para esta carteira"), "import-csv", "secondary", "in", existing.id) + '</div>' : ""));
}
function providerView(code) {
  const [label, , , explanation] = providers[code];
  const wallet = data().wallets.find(w => w.provider === code);
  openSheet(label, '<p class="dialog-copy">' + html(t(explanation)) + (" " + t("A sincronização automática está indisponível nesta versão.") + "</p><div class=\"provider-actions\">") +
    (wallet ? button(t("Abrir {name}",{name:wallet.name}), "edit-wallet", "primary", "wallet", wallet.id) + button(t("Importar CSV"), "import-csv", "secondary", "in", wallet.id) :
      button(t("Criar carteira {name}",{name:label}), "add-provider-wallet", "primary", "plus", code)) + '</div>');
}
function budgetEditor(existing) {
  const entries = expenseCategories.filter(code => existing?.category === code || !data().budgets.some(b => b.category === code));
  if (!entries.length) {
    openSheet(t("Orçamentos mensais"), ("<p class=\"dialog-copy\">" + t("Todas as categorias já possuem um orçamento. Toque em um deles para alterar o limite.") + "</p>"));
    return;
  }
  openSheet(existing ? t("Editar orçamento") : t("Novo orçamento"), form("budget",
    select(t("Categoria"), "category", entries.map(code => [code,categoryTitle(code)]), existing?.category) +
    amountInput(t("Limite mensal (R$)"), "limit", existing ? plainMoney(existing.limit) : ""), existing, "delete-budget"));
}
function goalEditor(existing) {
  openSheet(existing ? t("Editar meta") : t("Nova meta"), form("goal",
    control(t("Nome da meta"), ("name=\"name\" maxlength=\"60\" placeholder=\"" + t("Ex. Reserva de emergência") + "\" required value=\"") + html(existing?.name || "") + '"') +
    amountInput(t("Valor da meta (R$)"), "target", existing ? plainMoney(existing.target) : "") +
    amountInput(t("Já guardado (R$)"), "saved", existing ? plainMoney(existing.saved) : "", false), existing, "delete-goal"));
}
function captureShortcuts() {
  return ("<div class=\"capture-shortcuts\" aria-label=\"" + t("Métodos de lançamento") + "\">") +
    button(t("Pelo comprovante"), "receipt", "secondary", "camera") + button(t("Ditar lançamento"), "capture", "secondary", "mic", "voice") + '</div>';
}
function captureReady() {
  if (data().wallets.length) return true;
  openSheet(t("Adicionar movimentação"), ("<p class=\"dialog-copy\">" + t("Cadastre uma carteira para receber lançamentos por foto e voz.") + "</p><div class=\"provider-actions\">") +
    button(t("Cadastrar carteira"), "add-wallet", "primary", "plus") + '</div>');
  return false;
}
function receiptPicker() {
  if (!captureReady()) return;
  openSheet(t("Ler comprovante"), ("<p class=\"dialog-copy\">" + t("Fotografe o comprovante inteiro ou selecione uma imagem que já esteja no celular.") + "</p>") +
    '<div class="provider-actions">' + button(t("Tirar foto"), "capture", "primary", "camera", "camera") +
    button(t("Escolher imagem"), "capture", "secondary", "image", "photo") + '</div>');
}
function startCapture(source) {
  if (!captureReady() || capturePending) return;
  if (!window.AndroidFiles?.capture) {
    toast(t("A captura está disponível no aplicativo Android."));
    return;
  }
  capturePending = true;
  openSheet(source === "voice" ? t("Aguardando ditado") : t("Lendo comprovante"),
    ("<p class=\"dialog-copy\">" + t("A sugestão será aberta para revisão assim que terminar.") + "</p>"));
  window.AndroidFiles.capture(source);
}
const nonBrl = /(?:\b(?:usd|eur|gbp|mxn|pesos?|dollars?|euros?)\b|us\$|€|£)/i;
function readReceiptText(text) {
  const lines = text.split(/\r?\n/).map(part => part.trim()).filter(Boolean);
  const brazilian = /\b(?:cnpj|cpf|pix|nota fiscal)\b/i.test(text);
  const date = (text.match(/\b(?:\d{2}\/\d{2}\/\d{4}|\d{4}-\d{2}-\d{2})\b/g) || [])
    .map(value => parseDay(value,monthFirst && !brazilian)).find(Boolean);
  const pattern = /(?:R\$\s*)?(\d{1,3}(?:\.\d{3})+,\d{2}|\d{1,3}(?:,\d{3})+\.\d{2}|\d{1,8}[,.]\d{2})\b/gi;
  const values = line => [...line.matchAll(pattern)].map(match => parseAmount(match[1])).filter(positiveAmount);
  let amount;
  let score = 0;
  for (const [index,line] of lines.entries()) {
    const plain = norm(line);
    if (/\b(subtotal|sub total|troco|desconto|tributos|itens|change|discount|taxes|cambio|descuento|impuestos)\b/.test(plain)) continue;
    const rank = /\b(valor a pagar|total a pagar|amount due|total due|importe a pagar)\b/.test(plain) ? 3 :
      /\b(valor total|total geral|valor pago|grand total|amount paid|importe total|total pagado)\b/.test(plain) ? 2 : /\btotal\b/.test(plain) ? 1 : 0;
    if (!rank || rank < score) continue;
    const local = values(line);
    const next = lines[index + 1] || "";
    const candidates = local.length ? local : /^(?:r\$\s*)?[\d.,]+\s*$/i.test(next) ? values(next) : [];
    if (candidates.length && !nonBrl.test(local.length ? line : next)) {
      amount = candidates.at(-1);
      score = rank;
    }
  }
  const vendor = lines.slice(0,6).find(line => /^[\p{L}][\p{L}\d .&'-]{2,69}$/u.test(line) &&
    !/\b(cnpj|cpf|cupom|nota fiscal|documento|extrato|pix|total|comprovante|recibo|data|fiscal|receipt|date|fecha|ticket|invoice|factura)\b/.test(norm(line)));
  return { type:"expense", desc:vendor || "", amount, date,
    captureLabel:amount ? t("Sugestão do comprovante") : t("Confira o total no comprovante") };
}
const wordNumbers = {
  zero:0, um:1, uma:1, dois:2, duas:2, tres:3, quatro:4, cinco:5, seis:6, sete:7, oito:8, nove:9,
  dez:10, onze:11, doze:12, treze:13, quatorze:14, catorze:14, quinze:15, dezesseis:16, dezessete:17, dezoito:18, dezenove:19,
  vinte:20, trinta:30, quarenta:40, cinquenta:50, sessenta:60, setenta:70, oitenta:80, noventa:90,
  cem:100, cento:100, duzentos:200, duzentas:200, trezentos:300, trezentas:300, quatrocentos:400, quatrocentas:400,
  quinhentos:500, quinhentas:500, seiscentos:600, seiscentas:600, setecentos:700, setecentas:700,
  oitocentos:800, oitocentas:800, novecentos:900, novecentas:900
};
const EnglishNumbers = {
  zero:0, one:1, two:2, three:3, four:4, five:5, six:6, seven:7, eight:8, nine:9,
  ten:10, eleven:11, twelve:12, thirteen:13, fourteen:14, fifteen:15, sixteen:16, seventeen:17, eighteen:18, nineteen:19,
  twenty:20, thirty:30, forty:40, fifty:50, sixty:60, seventy:70, eighty:80, ninety:90
};
const SpanishNumbers = {
  cero:0, un:1, una:1, uno:1, dos:2, tres:3, cuatro:4, cinco:5, seis:6, siete:7, ocho:8, nueve:9,
  diez:10, once:11, doce:12, trece:13, catorce:14, quince:15, dieciseis:16, diecisiete:17, dieciocho:18, diecinueve:19,
  veinte:20, veintiun:21, veintiuno:21, veintiuna:21, veintidos:22, veintitres:23, veinticuatro:24, veinticinco:25,
  veintiseis:26, veintisiete:27, veintiocho:28, veintinueve:29, treinta:30, cuarenta:40, cincuenta:50,
  sesenta:60, setenta:70, ochenta:80, noventa:90, cien:100, ciento:100, doscientos:200, doscientas:200,
  trescientos:300, trescientas:300, cuatrocientos:400, cuatrocientas:400, quinientos:500, quinientas:500,
  seiscientos:600, seiscientas:600, setecientos:700, setecientas:700, ochocientos:800, ochocientas:800,
  novecientos:900, novecientas:900
};
const voiceRules = {
  pt:{ words:wordNumbers, conjunction:"e",
    lead:/\b(?:gastei|paguei|comprei|recebi|ganhei|vendi)\b\s*/i, income:/\b(recebi|ganhei|vendi|receita|recebimento)\b/,
    when:/\b(?:hoje|ontem)\b/gi, yesterday:/\bontem\b/,
    currency:/^(.*?)\b(?:reais|real|brl)\b(?:\s+e\s+(.*?)\s+centavos?\b)?/,
    description:/(?:^|\s)(?:no|na|em|de|com|por|para)\s+(.+)$/i },
  en:{ words:EnglishNumbers, conjunction:"and",
    lead:/\b(?:spent|paid|bought|received|earned|sold)\b\s*/i, income:/\b(received|earned|sold|income)\b/,
    when:/\b(?:today|yesterday)\b/gi, yesterday:/\byesterday\b/,
    currency:/^(.*?)\b(?:brazilian\s+)?(?:reais|reals?|brl)\b(?:\s+and\s+(.*?)\s+(?:cents?|centavos?)\b)?/,
    description:/(?:^|\s)(?:on|at|for|from|with|to|in)\s+(.+)$/i },
  es:{ words:SpanishNumbers, conjunction:"y",
    lead:/\b(?:gast[eé]|pagu[eé]|compr[eé]|recib[ií]|gan[eé]|vend[ií])(?=\s|$|[,.!?])\s*/i, income:/\b(recibi|gane|vendi|ingreso|cobro)\b/,
    when:/\b(?:hoy|ayer)\b/gi, yesterday:/\bayer\b/,
    currency:/^(.*?)\b(?:reales|real|brl)\b(?:\s+y\s+(.*?)\s+centavos?\b)?/,
    description:/(?:^|\s)(?:en|de|con|por|para)\s+(.+)$/i }
};
function spokenNumber(words) {
  let total = 0;
  let part = 0;
  let found = false;
  const { words:numbers, conjunction } = voiceRules[languageCode];
  const tokens = words.trim().split(/[\s-]+/).filter(word => word !== conjunction && word !== "a");
  for (const word of tokens) {
    if (word === "mil" || word === "thousand") {
      total += (part || 1) * 1000;
      part = 0;
    } else if (word === "hundred") part = (part || 1) * 100;
    else if (Object.hasOwn(numbers,word)) part += numbers[word];
    else if (/^\d+$/.test(word)) part += Number(word);
    else return null;
    found = true;
  }
  return found ? total + part : null;
}
function readVoiceText(phrase) {
  const plain = norm(phrase);
  const rules = voiceRules[languageCode];
  const lead = rules.lead.exec(phrase);
  const type = rules.income.test(plain) ? "income" : "expense";
  const remainder = lead ? phrase.slice(lead.index + lead[0].length) : phrase;
  const sanitized = norm(remainder).replace(rules.when,"").trim();
  const currency = sanitized.match(rules.currency);
  const numeric = /(?:r\$\s*)?(\d{1,3}(?:\.\d{3})+,\d{1,2}|\d{1,3}(?:,\d{3})+\.\d{1,2}|\d{1,8}(?:[,.]\d{1,2})?)(?=\s|$|[.,?;!])/i;
  let amount;
  if (currency) {
    const whole = spokenNumber(currency[1]);
    const cents = currency[2] ? spokenNumber(currency[2]) : 0;
    if (whole !== null && cents !== null && cents <= 99) amount = whole * 100 + cents;
    else if (currency[1].match(numeric)) amount = parseAmount(currency[1].match(numeric)[1]);
  }
  const number = sanitized.match(numeric);
  if (!positiveAmount(amount) && number) amount = parseAmount(number[1]);
  if (nonBrl.test(plain)) amount = undefined;
  const words = rules.description.exec(remainder);
  const desc = (words?.[1] || (lead || number ? "" : phrase)).replace(rules.when,"")
    .trim().replace(/[.,!?]+$/,"").slice(0,80);
  const date = rules.yesterday.test(plain) ? calendar.PlainDate.from(today()).subtract({days:1}).toString() : today();
  return { type, desc:desc ? desc.charAt(0).toLocaleUpperCase(locale) + desc.slice(1) : "",
    amount:positiveAmount(amount) ? amount : undefined, date, captureLabel:t("Sugestão do ditado") };
}
function ewCaptureResult(action, format, payload) {
  capturePending = false;
  if (action === "cancel") { if (sheet.open) sheet.close(); return; }
  if (action === "error") {
    openSheet(t("Captura indisponível"), '<p class="dialog-copy">' + html(payload) + '</p><div class="provider-actions">' +
      button(t("Adicionar manualmente"), "add-tx", "secondary", "plus") + '</div>');
    return;
  }
  if (action !== "loaded" || (format !== "voice" && format !== "ocr")) return;
  const suggestion = format === "voice" ? readVoiceText(payload) : readReceiptText(payload);
  transactionEditor(suggestion.type,suggestion);
}
function planEditor(existing, preferredType = "expense") {
  if (!data().wallets.length) {
    openSheet(t("Agendar vencimento"), ("<p class=\"dialog-copy\">" + t("Cadastre uma carteira para associar ao vencimento.") + "</p><div class=\"provider-actions\">") +
      button(t("Cadastrar carteira"), "add-wallet", "primary", "plus") + '</div>');
    return;
  }
  const locked = Boolean(existing?.settled.size);
  const type = existing?.type || preferredType;
  const mode = existing?.mode || "once";
  const forms = '<fieldset class="plain-fieldset" ' + (locked ? "disabled" : "") + '><div class="fields">' +
    select(t("Tipo"), "type", [["expense",t("Despesa")],["income",t("Receita")]],type) +
    select(t("Frequência"), "mode", Object.entries(planNames).filter(([key]) => type === "expense" || key !== "installment"),mode) +
    '</div></fieldset>';
  const amountLocked = locked && mode === "installment";
  const fields = control(t("Descrição"), ("name=\"desc\" maxlength=\"68\" required placeholder=\"" + t("Ex. Aluguel ou assinatura") + "\" value=\"") + html(existing?.desc || "") + '"') +
    forms + '<div class="fields">' + select(t("Carteira"), "wallet", walletsForSelect(), existing?.wallet) +
    select(t("Categoria"), "category", categoriesFor(type).map(code => [code,categoryTitle(code)]),existing?.category || "outros") +
    '</div><div class="fields"><fieldset class="plain-fieldset" ' + (amountLocked ? "disabled" : "") + '>' +
    amountInput(mode === "installment" ? t("Valor total (R$)") : t("Valor (R$)"),"amount",existing ? plainMoney(existing.amount) : "") +
    '</fieldset>' + control(mode === "once" ? t("Vencimento") : t("Primeiro vencimento"),'name="start" type="date" required value="' +
      html(existing?.start || today()) + '"' + (locked ? " readonly" : "")) +
    '</div><div id="installment-field"' + (mode !== "installment" ? " hidden" : "") + '>' +
    control(t("Quantidade de parcelas"),'name="count" type="number" inputmode="numeric" min="2" max="60" step="1" value="' +
      (existing?.count || 2) + '"' + (mode === "installment" && !locked ? " required" : " disabled")) + '</div>';
  openSheet(existing ? t("Editar vencimento") : t("Agendar vencimento"), form("plan", fields, existing, "delete-plan") +
    (locked ? ("<p class=\"schedule-note\">" + t("Os dados do parcelamento ficam fixos após o primeiro pagamento registrado.") + "</p>") : ""));
}
function updatePlanFields(element, changed) {
  const type = element.elements.type.value;
  const mode = element.elements.mode;
  if (changed === "type") {
    const previous = mode.value;
    mode.innerHTML = options(Object.entries(planNames).filter(([key]) => type === "expense" || key !== "installment"),
      type === "income" && previous === "installment" ? "once" : previous);
    element.elements.category.innerHTML = options(categoriesFor(type).map(code => [code,categoryTitle(code)]),"outros");
  }
  const installment = mode.value === "installment";
  element.querySelector("#installment-field").hidden = !installment;
  element.elements.count.disabled = !installment;
  element.elements.count.required = installment;
  element.elements.amount.labels[0].firstChild.textContent = installment ? t("Valor total (R$)") : t("Valor (R$)");
  element.elements.start.labels[0].firstChild.textContent = mode.value === "once" ? t("Vencimento") : t("Primeiro vencimento");
}
function savePlan(element, fields) {
  const existing = data().plans.find(p => p.id === element.dataset.id);
  const mode = fields.get("mode") || existing?.mode;
  const type = fields.get("type") || existing?.type;
  const amount = fields.has("amount") ? parseAmount(fields.get("amount")) : existing?.amount;
  const start = parseDay(fields.get("start") || "");
  const desc = fields.get("desc").trim();
  const count = mode === "installment" ? Number(fields.get("count") || existing?.count) : mode === "once" ? 1 : 0;
  if (!desc || !start || !positiveAmount(amount)) {
    showError(element, t("Informe uma descrição, uma data válida e um valor positivo."));
    return;
  }
  const plan = { id:existing?.id || newId(), desc, type, mode, amount, start, count,
    category:fields.get("category"), wallet:fields.get("wallet") };
  if (mode === "installment" && (!Number.isInteger(count) || count < 2 || count > 60 || count > amount ||
      planDue(plan,count - 1).length !== 10)) {
    showError(element, t("Informe de 2 a 60 parcelas válidas, com pelo menos R$ 0,01 em cada uma."));
    return;
  }
  if (persistRow("plans",plan)) {
    if (page === "agenda") finished(t("Vencimento salvo."));
    else {
      sheet.close();
      navigate("agenda");
      toast(t("Vencimento salvo."));
    }
  }
}
function planDetails(id) {
  const plan = planSchedule().find(p => p.id === id);
  if (!plan) return;
  const label = plan.type === "expense" ? t("Registrar pagamento") : t("Registrar recebimento");
  const next = plan.complete ? "" : '<div class="agenda-overview inside">' + tile(plan.type === "expense" ? "out" : "in",plan.type === "expense" ? "rose" : "mint") +
    '<div><strong>' + html(money(plan.nextAmount)) + '</strong><p>' + html(formatPlanDate(plan.due)) + '</p></div></div>';
  const installments = plan.mode !== "installment" ? "" :
    '<details class="flow-values"><summary>' + html(t("Ver {count} parcelas",{count:plan.count})) + '</summary><ol class="installment-list">' +
    Array.from({length:plan.count},(_,i) => '<li><span>' + (i+1) + '/' + plan.count + ' · ' + html(formatPlanDate(planDue(plan,i))) +
      (plan.settled.has(i) ? ("<small>" + t("Registrada") + "</small>") : "") + '</span><strong>' + html(money(planAmount(plan,i))) + '</strong></li>').join("") +
    '</ol></details>';
  openSheet(plan.desc, '<p class="dialog-copy">' + html([typeNames[plan.type],planCaption(plan),account(plan.wallet).name].join(" · ")) + '</p>' +
    next + installments + '<div class="provider-actions">' +
    (plan.complete ? "" : button(label, "settle-plan", "primary", "check", id)) +
    button(t("Editar agendamento"), "edit-plan", "secondary", "", id) + '</div>');
}
function settlePlan(id) {
  const plan = planSchedule().find(p => p.id === id);
  if (!plan || plan.complete) return;
  const label = plan.type === "expense" ? t("Registrar pagamento") : t("Registrar recebimento");
  openSheet(label, form("settle",
    '<p class="dialog-copy">' + html(plan.desc) + ' · ' + html(money(plan.nextAmount)) + '</p>' +
    '<input type="hidden" name="index" value="' + plan.index + '">' +
    control(plan.type === "expense" ? t("Data do pagamento") : t("Data do recebimento"),
      'name="date" type="date" required value="' + today() + '" max="' + today() + '"'),plan));
}
function saveSettlement(element, fields) {
  const plan = planSchedule().find(p => p.id === element.dataset.id);
  const index = Number(fields.get("index"));
  if (!plan || plan.complete || plan.index !== index) {
    showError(element, t("Reabra a agenda para ver o próximo vencimento."));
    return;
  }
  const date = parseDay(fields.get("date") || "");
  if (!date || date > today()) {
    showError(element, t("Informe uma data até hoje."));
    return;
  }
  const desc = plan.desc + (plan.mode === "installment" ? " (" + (index + 1) + "/" + plan.count + ")" : "");
  const tx = { id:newId(), desc, type:plan.type, amount:plan.nextAmount, date,
    created:Date.now(), category:plan.category, wallet:plan.wallet, to:"", schedule:{ id:plan.id, index } };
  if (persistRow("transactions",tx)) finished(plan.type === "expense" ? t("Pagamento registrado.") : t("Recebimento registrado."));
}
function deletePlan(id) {
  ask(t("Excluir agendamento?"), t("As movimentações já registradas continuam no extrato."), t("Excluir"), () => {
    const transactions = data().transactions.map(tx => {
      if (tx.schedule?.id !== id) return tx;
      const { schedule, ...recorded } = tx;
      return recorded;
    });
    if (commit({ ...data(), plans:data().plans.filter(p => p.id !== id), transactions })) finished(t("Agendamento excluído."));
  });
}
function saveTransaction(element, entries) {
  const id = element.dataset.id || newId();
  const existing = data().transactions.find(tx => tx.id === id);
  const type = entries.get("type");
  const desc = entries.get("desc").trim();
  const amount = parseAmount(entries.get("amount"));
  const date = parseDay(entries.get("date"));
  const wallet = entries.get("wallet");
  const to = type === "transfer" ? entries.get("to") : "";
  const category = type === "transfer" ? "" : entries.get("category");
  if (!desc || !positiveAmount(amount) || !date || !account(wallet)) {
    showError(element, t("Preencha a descrição, um valor positivo e uma data válida."));
    return;
  }
  if (type === "transfer" && (!account(to) || to === wallet)) {
    showError(element, t("Escolha carteiras diferentes para origem e destino."));
    return;
  }
  const tx = { ...existing, id, type, desc, amount, date, wallet, to, category, created:existing?.created || Date.now() };
  if (persistRow("transactions", tx)) finished(existing ? t("Movimentação atualizada.") : t("Movimentação registrada."));
}
function saveWallet(element, entries) {
  const id = element.dataset.id || newId();
  const name = entries.get("name").trim();
  const rawAmount = entries.get("initial").trim();
  const initial = rawAmount ? parseAmount(rawAmount) : 0;
  if (!name || !validAmount(initial)) {
    showError(element, t("Informe um nome e um saldo inicial válido."));
    return;
  }
  const provider = Object.hasOwn(providers, entries.get("provider")) ? entries.get("provider") : "";
  if (persistRow("wallets", { id, name, initial, type:entries.get("type"), provider })) {
    if (page !== "wallets") {
      sheet.close();
      navigate("wallets");
      toast(t("Carteira salva."));
    } else finished(t("Carteira salva."));
  }
}
function saveBudget(element, entries) {
  const limit = parseAmount(entries.get("limit"));
  if (!positiveAmount(limit)) {
    showError(element, t("Informe um limite maior que zero."));
    return;
  }
  if (persistRow("budgets", { id:element.dataset.id || newId(), category:entries.get("category"), limit })) finished(t("Orçamento salvo."));
}
function saveGoal(element, entries) {
  const name = entries.get("name").trim();
  const target = parseAmount(entries.get("target"));
  const saved = entries.get("saved").trim() ? parseAmount(entries.get("saved")) : 0;
  if (!name || !positiveAmount(target) || !validAmount(saved) || saved < 0) {
    showError(element, t("Informe um nome, uma meta maior que zero e um valor guardado válido."));
    return;
  }
  if (persistRow("goals", { id:element.dataset.id || newId(), name, target, saved })) finished(t("Meta salva."));
}
function deleteRow(collection, id, title, explanation) {
  ask(title, explanation, t("Excluir"), () => {
    if (commit({ ...data(), [collection]:data()[collection].filter(row => row.id !== id) })) {
      if (collection === "wallets" && filters.wallet === id) filters.wallet = "";
      finished(t("Item excluído."));
    }
  });
}
function deleteWallet(id) {
  if (data().transactions.some(tx => tx.wallet === id || tx.to === id)) {
    showError(sheet.querySelector("form"), t("Esta carteira tem movimentações. Para excluí-la, mova ou exclua os lançamentos vinculados."));
    return;
  }
  if (data().plans.some(plan => plan.wallet === id)) {
    showError(sheet.querySelector("form"), t("Esta carteira tem agendamentos. Mova ou exclua os agendamentos na Agenda."));
    return;
  }
  deleteRow("wallets", id, t("Excluir carteira?"), t("Esta carteira e o saldo inicial serão removidos."));
}
function switchDemo(enabled) {
  if (sheet.open) sheet.close();
  if (!persist(personal, enabled)) return;
  filters.text = filters.type = filters.wallet = "";
  navigate("home", false);
  toast(enabled ? t("Demonstração aberta.") : t("Espaço pessoal aberto."));
}

function moveTemplate() {
  const [date,description,amount,,category] = csvHeaders[languageCode];
  return [ [date,description,amount,category],
    ["2026-01-15",t("Mercado da semana"),plainMoney(-8590),categoryTitle("alimentacao")],
    ["2026-01-20",t("Salário"),plainMoney(150000),categoryTitle("salario")]
  ].map(row => row.join(";")).join("\n");
}
function importEditor(walletId = "") {
  if (!data().wallets.length) {
    openSheet(t("Importar CSV"), ("<p class=\"dialog-copy\">" + t("Crie uma carteira para receber o extrato.") + "</p><div class=\"provider-actions\">") + button(t("Cadastrar carteira"), "add-wallet", "primary", "plus") + '</div>');
    return;
  }
  openSheet(t("Importar CSV"), '<form class="sheet-form" data-form="choose-csv">' +
    select(t("Carteira de destino"), "wallet", walletsForSelect(), walletId) +
    ("<p class=\"dialog-copy\">" + t("Use um CSV UTF-8 em reais com data, descrição e valor. Valores negativos viram despesas e positivos, receitas. A categoria é opcional.") + "</p>") +
    '<pre class="csv-template">' + html(moveTemplate()) + '</pre>' +
    '<p class="form-error" role="alert"></p><button class="primary" type="submit">' + icon("file") + (t("Escolher arquivo") + "</button></form>"));
}
function readCsv(source) {
  const text = source.replace(/^\uFEFF/, "");
  const header = text.split(/\r?\n/, 1)[0];
  const delimiter = header.includes(";") ? ";" : header.includes("\t") ? "\t" : ",";
  const rows = [];
  let cells = [];
  let value = "";
  let quoted = false;
  let closed = false;
  let line = 1;
  let startLine = 1;
  const finishCell = () => { cells.push(value.trim()); value = ""; closed = false; };
  const finishRow = () => {
    finishCell();
    if (cells.some(Boolean)) rows.push({ cells, line:startLine });
    cells = [];
  };
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') { value += '"'; i++; }
      else if (ch === '"') { quoted = false; closed = true; }
      else { value += ch; if (ch === "\n") line++; }
    } else if (ch === delimiter) finishCell();
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      finishRow();
      startLine = ++line;
    } else if (closed ? !/\s/.test(ch) : ch === '"' && value.trim()) {
      throw new Error(t("Aspas inválidas na linha {line}.",{line}));
    } else if (!closed && ch === '"') { value = ""; quoted = true; }
    else if (!closed) value += ch;
  }
  if (quoted) throw new Error(t("Há uma célula com aspas abertas no CSV."));
  finishRow();
  return rows;
}
function buildImport(source, walletId) {
  const rows = readCsv(source);
  if (rows.length < 2 || rows.length > 10001) throw new Error(t("O arquivo precisa ter cabeçalho e de 1 a 10.000 lançamentos."));
  const header = rows[0].cells.map(norm);
  const column = names => header.findIndex(key => names.includes(key));
  const dateIdx = column(["data","date","fecha","data da transacao"]);
  const descIdx = column(["descricao","descripcion","description","historico","title"]);
  const valueIdx = column(["valor","importe","amount","total"]);
  const typeIdx = column(["tipo","type"]);
  const catIdx = column(["categoria","category"]);
  const currencyIdx = column(["moeda","currency","moneda"]);
  const idIdx = column(["id","id da transacao","transaction id","transaction_id"]);
  if ([dateIdx, descIdx, valueIdx].includes(-1)) throw new Error(t("As colunas obrigatórias são data, descricao e valor."));
  const seen = new Set(data().transactions.filter(t => t.wallet === walletId && t.sourceKey).map(t => t.sourceKey));
  const occurrences = new Map();
  const imported = [];
  let duplicates = 0;
  for (const { cells, line } of rows.slice(1)) {
    const date = parseDay(cells[dateIdx] || "",header[dateIdx] === "date" && monthFirst);
    const desc = cells[descIdx];
    const amount = parseAmount(cells[valueIdx] || "");
    const currency = norm(cells[currencyIdx] || "");
    const declared = norm(cells[typeIdx] || "");
    if (declared === "transferencia" || declared === "transfer") throw new Error(t("Linha {line} contém uma transferência. Use um backup para mover transferências entre aparelhos.",{line}));
    if (!date || !desc || desc.length > 80 || !positiveAmount(Math.abs(amount)) || (currency && !["brl", "real", "reais", "r$"].includes(currency))) {
      throw new Error(t("Revise a linha {line}. Use data válida, descrição de até 80 caracteres e valor em reais.",{line}));
    }
    const type = ["despesa","gasto","debit","expense"].includes(declared) ? "expense" :
      ["receita","ingreso","credit","income"].includes(declared) ? "income" : amount < 0 ? "expense" : "income";
    const category = categoriesFor(type).find(code => {
      const original = categories[code][0];
      return [code,original,window.ewalletTranslations.en[original],window.ewalletTranslations.es[original]]
        .filter(Boolean).map(norm).includes(norm(cells[catIdx] || ""));
    }) || "outros";
    const uniqueId = cells[idIdx];
    if (uniqueId && uniqueId.length > 160) throw new Error(t("Identificador muito longo na linha {line}.",{line}));
    const fingerprint = JSON.stringify([date, norm(desc), Math.abs(amount), type]);
    const repetition = (occurrences.get(fingerprint) || 0) + 1;
    occurrences.set(fingerprint, repetition);
    const sourceKey = uniqueId ? "id:" + uniqueId : "row:" + fingerprint + ":" + repetition;
    if (seen.has(sourceKey)) { duplicates++; continue; }
    seen.add(sourceKey);
    imported.push({ id:newId(), date, desc, amount:Math.abs(amount), type, category, wallet:walletId, to:"", created:Date.now() + imported.length, sourceKey });
  }
  return { imported, duplicates };
}
function previewImport(source, context) {
  const { walletId, fromDemo } = context;
  const formElement = sheet.querySelector("[data-form='choose-csv']");
  if (!formElement || !sheet.open || demo !== fromDemo || !account(walletId)) return;
  try {
    const { imported, duplicates } = buildImport(source, walletId);
    if (!imported.length) {
      showError(formElement, t("Todos os lançamentos do arquivo já foram importados para esta carteira."));
      return;
    }
    const details = { count:imported.length, wallet:account(walletId).name };
    const summary = (imported.length === 1 ? t("1 lançamento será adicionado em {wallet}.",details) : t("{count} lançamentos serão adicionados em {wallet}.",details)) +
      (duplicates ? " " + t("Já importados: {count}.",{count:duplicates}) : "");
    ask(t("Importar movimentações?"), summary, t("Importar"), () => {
      if (commit({ ...data(), transactions:[...data().transactions, ...imported] })) finished(t("Extrato importado."));
    }, false);
  } catch (error) {
    showError(formElement, error.message);
  }
}
function restoreBackup(source) {
  try {
    const backup = JSON.parse(source.replace(/^\uFEFF/, ""));
    const restored = readBackup(backup);
    if (!restored) throw new Error();
    ask(t("Restaurar backup?"), t("O arquivo substituirá os dados pessoais deste aparelho."), t("Restaurar"), () => {
      if (persist(restored, false, privacy, validProfile(backup.profile) ? backup.profile : profile)) {
        filters.text = filters.type = filters.wallet = "";
        if (sheet.open) sheet.close();
        navigate("home", false);
        toast(t("Backup restaurado."));
      }
    });
  } catch {
    toast(t("Selecione um backup válido do E-Wallet."));
  }
}
function pickFile(format, context = null) {
  importContext = context;
  if (window.AndroidFiles) {
    window.AndroidFiles.open(format);
    return;
  }
  pendingFile = format;
  const chooser = $("#chooser");
  chooser.accept = format === "csv" ? ".csv,.tsv,text/csv,text/tab-separated-values" : ".json,application/json";
  chooser.value = "";
  chooser.click();
}
function ewFileResult(action, format, text) {
  if (action === "loaded" && format === "csv") {
    if (importContext) previewImport(text, importContext);
    importContext = null;
  } else if (action === "loaded" && format === "backup") restoreBackup(text);
  else if (action === "error" || action === "saved") {
    const dialogForm = sheet.open && sheet.querySelector(".sheet-form");
    if (dialogForm && action === "error") showError(dialogForm, text);
    else toast(text);
  }
}
$("#chooser").addEventListener("change", async event => {
  const file = event.currentTarget.files[0];
  const format = pendingFile;
  if (!file) return;
  if (file.size > 8 * 1024 * 1024) {
    ewFileResult("error", format, t("Selecione um arquivo de até 8 MB."));
    return;
  }
  try {
    ewFileResult("loaded", format, await file.text());
  } catch {
    ewFileResult("error", format, t("Não foi possível ler o arquivo."));
  }
});
function exportFile(format, text) {
  if (window.AndroidFiles) {
    if (new TextEncoder().encode(text).length > 8 * 1024 * 1024) {
      toast(t("O arquivo excede 8 MB."));
      return;
    }
    window.AndroidFiles.save(format, text);
    return;
  }
  const csv = format === "csv";
  const url = URL.createObjectURL(new Blob([text], { type: csv ? "text/csv;charset=utf-8" : "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = csv ? {pt:"ewallet-movimentacoes.csv",en:"ewallet-transactions.csv",es:"ewallet-movimientos.csv"}[languageCode] : "ewallet-backup.json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function csvCell(value) {
  const plain = String(value ?? "");
  const text = /^[\s]*[=+@\-]/.test(plain) ? "'" + plain : plain;
  return '"' + text.replaceAll('"','""') + '"';
}
function exportTransactions() {
  if (privacy) { toast(t("Mostre os valores antes de exportar o extrato.")); return; }
  const rows = [...data().transactions].sort(byDate).map(tx => [
    tx.date, csvCell(tx.desc), plainMoney(tx.type === "expense" ? -tx.amount : tx.amount),
    typeNames[tx.type], tx.category ? categoryTitle(tx.category) : "",
    csvCell(account(tx.wallet).name), tx.to ? csvCell(account(tx.to).name) : "", "BRL"
  ].join(";"));
  exportFile("csv", "\uFEFF" + csvHeaders[languageCode].join(";") + "\r\n" + rows.join("\r\n"));
}

const formActions = {
  transaction:saveTransaction, wallet:saveWallet, budget:saveBudget, goal:saveGoal, plan:savePlan, settle:saveSettlement, language:saveLanguage,
  "choose-csv":(_, entries) => pickFile("csv", { walletId:entries.get("wallet"), fromDemo:demo })
};
const actions = {
  profile:() => openOnboarding(true),
  language:languageEditor,
  "add-tx": id => transactionEditor(Object.hasOwn(typeNames, id) ? id : "expense"),
  "edit-tx": id => { const tx = data().transactions.find(item => item.id === id); if (tx) transactionEditor(tx.type, tx); },
  "tx-type": changeTransactionType,
  "delete-tx": id => deleteRow("transactions", id, t("Excluir movimentação?"), data().transactions.find(t => t.id === id)?.schedule ?
    t("O vencimento volta à agenda e o saldo é recalculado.") : t("O saldo das carteiras e a análise do mês serão atualizados.")),
  "add-wallet": () => walletEditor(),
  "add-provider-wallet": id => walletEditor(null, id),
  "edit-wallet": id => walletEditor(account(id)),
  "delete-wallet": deleteWallet,
  "wallet-extract": id => {
    sheet.close();
    filters.text = filters.type = "";
    filters.wallet = id;
    navigate("transactions", false);
  },
  provider:providerView,
  "edit-budget": id => budgetEditor(data().budgets.find(item => item.id === id)),
  "delete-budget": id => deleteRow("budgets", id, t("Excluir orçamento?"), t("O limite mensal desta categoria será removido.")),
  "edit-goal": id => goalEditor(data().goals.find(item => item.id === id)),
  "delete-goal": id => deleteRow("goals", id, t("Excluir meta?"), t("O valor e o progresso desta meta serão removidos.")),
  "add-plan": type => planEditor(null,type === "income" ? "income" : "expense"),
  "plan-details": planDetails,
  "edit-plan": id => planEditor(planSchedule().find(p => p.id === id)),
  "settle-plan": settlePlan,
  "delete-plan": deletePlan,
  receipt:receiptPicker,
  capture:startCapture,
  "leave-demo": () => switchDemo(false),
  demo: () => switchDemo(true),
  privacy: () => {
    if (!persist(personal, demo, !privacy)) return;
    render();
    main.querySelector('[data-action="privacy"]')?.focus({ preventScroll:true });
  },
  "import-csv": importEditor,
  "export-csv": exportTransactions,
  "export-backup": () => {
    if (privacy) { toast(t("Mostre os valores antes de salvar um backup.")); return; }
    exportFile("backup", JSON.stringify({ version:backupVersion, data:personal, profile }, null, 2));
  },
  "import-backup": () => pickFile("backup"),
  close: () => sheet.close()
};
document.addEventListener("click", event => {
  const target = event.target.closest("button");
  if (!target) return;
  if (target.dataset.page) {
    navigate(target.dataset.page);
    if (target.dataset.section) document.getElementById(target.dataset.section)?.focus();
  }
  else if (target.dataset.action) actions[target.dataset.action]?.(target.dataset.id || "");
});
sheet.addEventListener("submit", event => {
  const kind = event.target.dataset.form;
  if (!kind) return;
  event.preventDefault();
  showError(event.target, "");
  formActions[kind](event.target, new FormData(event.target));
});
sheet.addEventListener("change", event => {
  const formElement = event.target.form;
  if (formElement?.dataset.form === "plan" && ["type","mode"].includes(event.target.name)) {
    updatePlanFields(formElement,event.target.name);
  }
});
main.addEventListener("input", event => {
  if (event.target.id === "filter-search") {
    filters.text = event.target.value;
    $("#results").innerHTML = transactionRows();
  }
});
main.addEventListener("change", event => {
  const { id, value } = event.target;
  if (id === "filter-type" || id === "filter-wallet") {
    filters[id === "filter-type" ? "type" : "wallet"] = value;
    $("#results").innerHTML = transactionRows();
  } else if (id === "report-month" && parseDay(value + "-01")) {
    reportMonth = value;
    render();
    $("#report-month").focus({ preventScroll:true });
  }
});
function ewBack() {
  if (onboarding) return backOnboarding();
  if (confirmation.open) {
    confirmation.close();
    return true;
  }
  if (sheet.open) {
    sheet.close();
    return true;
  }
  if (page !== "home") {
    navigate("home");
    return true;
  }
  return false;
}

async function initialize() {
  if (!globalThis.Temporal) await import("./temporal.js");
  calendar = globalThis.Temporal;
  sample = exampleData();
  loadData();
  page = restoreLanguagePage();
  injectIcons();
  if (profile) render();
  else openOnboarding();
  window.AndroidFiles?.ready?.();
}
initialize().catch(() => { main.textContent = t("Não foi possível iniciar o E-Wallet. Feche e abra o app novamente."); });
