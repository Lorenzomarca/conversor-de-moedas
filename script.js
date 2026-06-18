const currencyNames = new Intl.DisplayNames(['pt-BR'], { type: 'currency' });
const flagMap = {
  USD:'🇺🇸',EUR:'🇪🇺',GBP:'🇬🇧',JPY:'🇯🇵',AUD:'🇦🇺',CAD:'🇨🇦',CHF:'🇨🇭',CNY:'🇨🇳',
  ARS:'🇦🇷',MXN:'🇲🇽',CLP:'🇨🇱',COP:'🇨🇴',PEN:'🇵🇪',UYU:'🇺🇾',BOB:'🇧🇴',
  NZD:'🇳🇿',HKD:'🇭🇰',SGD:'🇸🇬',KRW:'🇰🇷',INR:'🇮🇳',ZAR:'🇿🇦',NOK:'🇳🇴',
  SEK:'🇸🇪',DKK:'🇩🇰',PLN:'🇵🇱',CZK:'🇨🇿',HUF:'🇭🇺',RUB:'🇷🇺',TRY:'🇹🇷',
  ILS:'🇮🇱',THB:'🇹🇭',MYR:'🇲🇾',IDR:'🇮🇩',PHP:'🇵🇭',VND:'🇻🇳',EGP:'🇪🇬',
  AED:'🇦🇪',SAR:'🇸🇦',QAR:'🇶🇦',KWD:'🇰🇼',BRL:'🇧🇷',
};

let ratesFromBRL = {};
let baseFrom = 'BRL';
let baseTo = 'USD';
let loaded = false;

const dot = document.getElementById('dot');
const statusTxt = document.getElementById('status-txt');
const selectEl = document.getElementById('currency');
const amountEl = document.getElementById('amount');
const resultEl = document.getElementById('result');
const convBtn = document.getElementById('convert');
const rateLine = document.getElementById('rate-line');
const fromFlag = document.getElementById('from-flag');
const fromCode = document.getElementById('from-code');
const toFlag = document.getElementById('to-flag');
const toCode = document.getElementById('to-code');
const swapBtn = document.getElementById('swap-btn');
const fromLabel = document.getElementById('from-label');

function getFlag(c) { return flagMap[c] || '🌐'; }
function getName(c) { try { return currencyNames.of(c); } catch(e) { return c; } }

function getRate(from, to) {
  if (from === to) return 1;
  const fromBRL = from === 'BRL' ? 1 : (1 / ratesFromBRL[from]);
  return fromBRL * ratesFromBRL[to];
}

async function fetchRates() {
  try {
    const r = await fetch('https://open.er-api.com/v6/latest/BRL');
    const d = await r.json();
    ratesFromBRL = d.rates;
    ratesFromBRL['BRL'] = 1;
    populateSelect();
    dot.className = 'status-dot';
    statusTxt.textContent = 'ao vivo';
    loaded = true;
    convBtn.disabled = false;
  } catch(e) {
    dot.className = 'status-dot error';
    statusTxt.textContent = 'erro de conexão';
    selectEl.innerHTML = '<option>Erro ao carregar</option>';
  }
}

function populateSelect() {
  const preferred = ['USD','EUR','GBP','JPY','ARS','CLP','MXN','CAD','AUD','CHF','CNY'];
  const rest = Object.keys(ratesFromBRL).filter(c => c !== 'BRL' && !preferred.includes(c)).sort();
  const all = [...preferred.filter(c => ratesFromBRL[c]), ...rest];
  selectEl.innerHTML = '';
  all.forEach(c => {
    const opt = document.createElement('option');
    opt.value = c;
    opt.text = `${getFlag(c)} ${c} — ${getName(c)}`;
    selectEl.appendChild(opt);
  });
  selectEl.value = 'USD';
  baseTo = 'USD';
  updateToUI();
}

function updateToUI() {
  const c = selectEl.value || baseTo;
  baseTo = c;
  toFlag.textContent = getFlag(c);
  toCode.textContent = c;
}

function updateFromUI() {
  fromFlag.textContent = getFlag(baseFrom);
  fromCode.textContent = baseFrom;
  fromLabel.textContent = `De · ${getName(baseFrom)}`;
}

function doConvert() {
  if (!loaded) return;
  const raw = parseFloat(amountEl.value);
  if (isNaN(raw) || raw <= 0) { resultEl.value = ''; rateLine.textContent = ''; return; }
  const rate = getRate(baseFrom, baseTo);
  const converted = raw * rate;
  const fmt = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 4 });
  resultEl.value = fmt.format(converted);
  rateLine.textContent = `1 ${baseFrom} = ${getRate(baseFrom, baseTo).toFixed(4)} ${baseTo}  ·  1 ${baseTo} = ${getRate(baseTo, baseFrom).toFixed(4)} ${baseFrom}`;
}

convBtn.addEventListener('click', doConvert);
amountEl.addEventListener('input', () => { if (loaded) doConvert(); });
selectEl.addEventListener('change', () => { updateToUI(); if (amountEl.value) doConvert(); });

swapBtn.addEventListener('click', () => {
  const prevFrom = baseFrom;
  const prevTo = baseTo;
  const prevResult = resultEl.value;
  baseFrom = prevTo;
  baseTo = prevFrom;
  if (ratesFromBRL[baseTo]) selectEl.value = baseTo;
  updateFromUI();
  updateToUI();
  if (prevResult) {
    const num = parseFloat(prevResult.replace(/\./g,'').replace(',','.'));
    if (!isNaN(num)) amountEl.value = num;
  }
  doConvert();
});

document.querySelector('.quick-chips').addEventListener('click', e => {
  if (e.target.classList.contains('chip')) {
    amountEl.value = e.target.dataset.val;
    doConvert();
  }
});

updateFromUI();
fetchRates();
