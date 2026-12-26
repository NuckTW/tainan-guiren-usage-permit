/* ==========================================================
   共用資料與互動邏輯（介面一：流程圖海報版 ＆ 介面二：進度控管版同步）
   ========================================================== */

window.GUIREN_STEPS = [
  {
    id: 1,
    shortTitle: '工地清場復原',
    fullTitle: '工地收尾清場、復原周邊道路水溝',
    days: '約 1～2 週',
    owner: '營造現場',
    critical: false,
    parallel: false,
    brief: '拆鷹架清垃圾、補平門口水溝道路',
    points: [
      '拆光外牆鷹架、圍籬、工務所，建築廢棄物全數清運。',
      '疏通基地排水溝，壓壞門口柏油路、人行道或水溝蓋務必補平復原。',
      '綠化植栽、停車格畫線、無障礙坡道照圖施作，營造＋建築師先自主檢查。'
    ],
    bossNote: '拿照前絕不可先做二工或加蓋，會勘拍到違建直接卡死。'
  },
  {
    id: 2,
    shortTitle: '歸仁戶政編門牌',
    fullTitle: '歸仁戶政事務所申請「門牌初編」',
    days: '約 3～7 天',
    owner: '建築師／行政',
    critical: false,
    parallel: true,
    brief: '領門牌編訂證明書並釘上鐵牌',
    points: [
      '備妥建照影本、各層平面圖、起造人印章，送歸仁戶政（中正南路一段1205號）。',
      '領取「門牌編訂證明書」正本交建築師彙整。',
      '鐵門牌領回立刻釘上大門，方便消防局與工務局會勘找路。'
    ],
    bossNote: '最簡單最快，主體外觀完工就可先辦，別拖到最後。'
  },
  {
    id: 3,
    shortTitle: '簡易消防查驗',
    fullTitle: '★ 核心關卡：簡易消防報驗 ＆ 消防局查驗',
    days: '約 10 工作天',
    owner: '消防承商主導',
    critical: true,
    parallel: true,
    brief: '必拿消防竣工查驗合格證明',
    points: [
      '消防設備師現場自測滅火器、警報器、緊急照明、標示燈、緩降機並出測試報告。',
      '透過消防署線上系統向臺南市政府消防局掛號報驗，並配合到歸仁現場實測。',
      '過關核發「消防竣工查驗合格證明」（沒這張工務局絕不發使照）。'
    ],
    bossNote: '消防尾款建議綁定「拿到消防局合格證明才放款」；查驗前梯間淨空、安全門能自動閉合。'
  },
  {
    id: 4,
    shortTitle: '電梯＋五大管線',
    fullTitle: '電梯使用許可 ＋ 五大管線 ＋ 環保結構報告',
    days: '約 2～3 週',
    owner: '營造／電梯廠',
    critical: true,
    parallel: true,
    brief: '電梯許可證、水電電信污水、空污與試體',
    points: [
      '電梯廠向內政部指定檢查機構報驗，取得「昇降設備使用許可證」。',
      '完成水、電、電信（NCC 合格或切結）、瓦斯（若有）及污水排水查驗證明。',
      '備齊空污費繳清證明、廢棄物清理證明、RC 混凝土抗壓及氯離子報告。'
    ],
    bossNote: '電梯檢查協會常需排隊，電梯一裝完通電就要立刻催廠商報檢！'
  },
  {
    id: 5,
    shortTitle: '繳公共基金＋領使照',
    fullTitle: '★ 繳公寓大廈公共基金 ＋ 送永華中心領照',
    days: '約 8～20 工作天',
    owner: '老闆繳款／建築師送件',
    critical: true,
    parallel: false,
    brief: '公庫繳款證明＋安平永華中心會勘發照',
    points: [
      '多戶銷售華廈強制依建照工程造價比例將「公共基金」繳入市府公庫並附證明（單一產權免附）。',
      '建築師彙整全套證明、竣工圖與光碟送安平「永華市政中心」工務局建管科。',
      '承辦約日到歸仁現場會勘核對，合格繳交規費後正式核發使用執照。'
    ],
    bossNote: '財務提早備妥公共基金現金；會勘當天工地主任提早半小時到場，機房與頂樓鑰匙備齊。'
  },
  {
    id: 6,
    shortTitle: '轉水電・保存登記',
    fullTitle: '拿照收尾：轉正式水電、保存登記、交屋',
    days: '約 2～4 週',
    owner: '老闆／代書／營造',
    critical: false,
    parallel: false,
    brief: '歸仁地政辦權狀、轉永久水電、交屋提醒',
    points: [
      '代書持使照赴歸仁地政（中正南路一段1203號）辦理建物第一次測量與保存登記。',
      '憑使照向台電、台水轉正式住家水電，並向財稅局申報房屋稅籍。',
      '日後管委會成立並完成公設點交後，市府公庫會將公共基金全數撥入社區專戶。'
    ],
    bossNote: '交屋書面提醒社區：6 樓華廈以後須「每年消防申報＋每 4 年公安申報」，避免日後糾紛。'
  }
];

window.GUIREN_CHECKLIST = [
  { group: 'builder', id: 'c1', text: '消防局核發「消防安全設備竣工查驗合格證明」', critical: true },
  { group: 'builder', id: 'c2', text: '電梯「昇降設備使用許可證」', critical: true },
  { group: 'builder', id: 'c3', text: '五大管線查驗文件（水、電、電信、污水／排水）', critical: false },
  { group: 'builder', id: 'c4', text: '營建空污費繳清證明 ＆ 廢棄物清理證明', critical: false },
  { group: 'builder', id: 'c5', text: 'RC 混凝土抗壓強度 ＆ 氯離子檢驗報告', critical: false },
  { group: 'builder', id: 'c6', text: '營造廠大小章、專任工程人員簽章', critical: false },
  { group: 'arch', id: 'a0', text: '公寓大廈公共基金繳交市府公庫代收證明（多戶華廈必備；單一產權免附）', critical: true },
  { group: 'arch', id: 'a1', text: '原核准「建造執照」正本與副本圖說', critical: false },
  { group: 'arch', id: 'a2', text: '歸仁戶政核發「門牌編訂證明書」正本', critical: false },
  { group: 'arch', id: 'a3', text: '使用執照申請書、審查表、自主檢查表', critical: false },
  { group: 'arch', id: 'a4', text: '竣工圖說（多份裝訂用印）＋ 電子光碟', critical: false },
  { group: 'arch', id: 'a5', text: '外觀立面、停車位、梯間及綠化竣工照片', critical: false },
  { group: 'arch', id: 'a6', text: '起造人（公司／老闆）印章與政府規費', critical: false }
];

var FONT_ORDER = ['font-normal', 'font-large', 'font-xlarge'];
var FONT_NAMES = { 'font-normal': '標準', 'font-large': '大字', 'font-xlarge': '特大字' };
var currentFont = 'font-large';
var isSpeakingAll = false;

function showToast(msg) {
  var el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(function () {
    el.classList.remove('show');
  }, 2400);
}

/* === 字體大小切換（跨頁同步） === */
function setFontSize(sizeClass) {
  currentFont = sizeClass;
  var html = document.documentElement;
  html.classList.remove('font-normal', 'font-large', 'font-xlarge');
  html.classList.add(sizeClass);

  document.querySelectorAll('[data-size]').forEach(function (btn) {
    btn.classList.toggle('active', btn.getAttribute('data-size') === sizeClass);
  });

  var mLabel = document.getElementById('mFontLabel');
  if (mLabel) mLabel.textContent = FONT_NAMES[sizeClass] || '大字';

  try { localStorage.setItem('guiren_v2_font', sizeClass); } catch (e) {}
}

function cycleFontSize() {
  var idx = FONT_ORDER.indexOf(currentFont);
  var next = FONT_ORDER[(idx + 1) % FONT_ORDER.length];
  setFontSize(next);
  showToast('字體已切換：' + FONT_NAMES[next]);
}

/* === 紅綠燈步驟狀態儲存（todo / doing / done） === */
function getStepStatuses() {
  try {
    var raw = localStorage.getItem('guiren_v2_steps');
    return raw ? JSON.parse(raw) : {};
  } catch (e) { return {}; }
}

function getStepStatus(stepId) {
  var map = getStepStatuses();
  return map[stepId] || 'todo';
}

function setStepStatus(stepId, status) {
  var map = getStepStatuses();
  map[stepId] = status;
  try { localStorage.setItem('guiren_v2_steps', JSON.stringify(map)); } catch (e) {}
  var labelMap = { todo: '🔴 未開始', doing: '🟡 進行中', done: '🟢 已完成' };
  showToast('第 ' + stepId + ' 關已設為 ' + labelMap[status]);
  if (typeof window.onGuirenStateChange === 'function') window.onGuirenStateChange();
}

function cycleStepStatus(stepId) {
  var cur = getStepStatus(stepId);
  var next = cur === 'todo' ? 'doing' : (cur === 'doing' ? 'done' : 'todo');
  setStepStatus(stepId, next);
}

function resetStepStatuses() {
  if (confirm('確定要將 6 關紅綠燈狀態全部重設為「未開始」嗎？')) {
    try { localStorage.removeItem('guiren_v2_steps'); } catch (e) {}
    if (typeof window.onGuirenStateChange === 'function') window.onGuirenStateChange();
    showToast('已重設全部關卡狀態');
  }
}

/* === 13 項文件核對表儲存 === */
function getChecklistMap() {
  try {
    var raw = localStorage.getItem('guiren_v2_checklist');
    return raw ? JSON.parse(raw) : {};
  } catch (e) { return {}; }
}

function setChecklistItem(id, checked) {
  var map = getChecklistMap();
  map[id] = Boolean(checked);
  try { localStorage.setItem('guiren_v2_checklist', JSON.stringify(map)); } catch (e) {}
  if (typeof window.onGuirenStateChange === 'function') window.onGuirenStateChange();
}

function resetChecklistMap() {
  if (confirm('確定要清空 13 項文件核對表的打勾紀錄嗎？')) {
    try { localStorage.removeItem('guiren_v2_checklist'); } catch (e) {}
    if (typeof window.onGuirenStateChange === 'function') window.onGuirenStateChange();
    showToast('已清空文件核對紀錄');
  }
}

function getChecklistStats() {
  var map = getChecklistMap();
  var done = 0;
  window.GUIREN_CHECKLIST.forEach(function (item) {
    if (map[item.id]) done++;
  });
  return { done: done, total: window.GUIREN_CHECKLIST.length };
}

/* === 公寓大廈公共基金分段累進試算機（施行細則第5條） === */
function setFundCost(wan) {
  var input = document.getElementById('fundCostInput');
  if (input) {
    input.value = wan;
    calcPublicFund();
  }
}

function calcPublicFund() {
  var input = document.getElementById('fundCostInput');
  var totalEl = document.getElementById('fundTotalText');
  var listEl = document.getElementById('fundBreakdown');
  if (!input || !totalEl || !listEl) return;

  var costWan = parseFloat(input.value);
  if (isNaN(costWan) || costWan <= 0) {
    totalEl.textContent = '請輸入大於 0 的建照工程造價（萬元）';
    listEl.innerHTML = '';
    return;
  }

  var costYuan = costWan * 10000;
  var tiers = [
    { max: 10000000, rate: 0.02, label: '1,000 萬以下（2%）' },
    { max: 100000000, rate: 0.015, label: '逾 1,000 萬～1 億（1.5%）' },
    { max: 1000000000, rate: 0.005, label: '逾 1 億～10 億（0.5%）' },
    { max: Infinity, rate: 0.003, label: '逾 10 億以上（0.3%）' }
  ];

  var prev = 0;
  var total = 0;
  var html = [];

  for (var i = 0; i < tiers.length; i++) {
    if (costYuan <= prev) break;
    var span = Math.min(costYuan, tiers[i].max) - prev;
    var sub = Math.round(span * tiers[i].rate);
    total += sub;
    html.push(
      '<li>' + tiers[i].label + '：' +
      (span / 10000).toLocaleString('zh-TW') + ' 萬 × ' + (tiers[i].rate * 100) + '% ＝ <strong>' +
      sub.toLocaleString('zh-TW') + ' 元</strong></li>'
    );
    prev = tiers[i].max;
  }

  var totalWan = (total / 10000).toLocaleString('zh-TW', { maximumFractionDigits: 2 });
  totalEl.textContent = '應繳公共基金：' + total.toLocaleString('zh-TW') + ' 元（約 ' + totalWan + ' 萬元）';
  listEl.innerHTML = html.join('');
}

/* === 一鍵複製紅綠燈進度貼 LINE === */
function copyLineSummary() {
  var iconMap = { todo: '🔴 未開始', doing: '🟡 進行中', done: '🟢 已完成' };
  var doneSteps = 0;
  var lines = ['【臺南歸仁區 6 樓華廈（簡易消防）使照進度】'];

  window.GUIREN_STEPS.forEach(function (s) {
    var st = getStepStatus(s.id);
    if (st === 'done') doneSteps++;
    lines.push(iconMap[st] + '｜第' + s.id + '關 ' + s.shortTitle);
  });

  var chk = getChecklistStats();
  lines.push('────────────');
  lines.push('關卡完成：' + doneSteps + ' / 6 關｜文件備齊：' + chk.done + ' / ' + chk.total + ' 項');
  var text = lines.join('\n');

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function () {
      showToast('✅ 已複製紅綠燈進度！可直接貼上 LINE');
    }).catch(function () { fallbackCopy(text); });
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  var ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  try {
    document.execCommand('copy');
    showToast('✅ 已複製紅綠燈進度！可直接貼上 LINE');
  } catch (e) {
    alert(text);
  }
  document.body.removeChild(ta);
}

/* === 國語語音朗讀 === */
function updateSpeakUI(active) {
  var btn = document.getElementById('btnSpeakAll');
  var mBtn = document.getElementById('mBtnSpeak');
  var mLabel = document.getElementById('mSpeakLabel');
  if (btn) {
    btn.classList.toggle('speaking', active);
    btn.textContent = active ? '⏹️ 停止唸讀' : '🔊 語音唸流程';
  }
  if (mBtn) mBtn.classList.toggle('speaking', active);
  if (mLabel) mLabel.textContent = active ? '點此停止' : '語音播報';
}

function stopSpeech() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  isSpeakingAll = false;
  updateSpeakUI(false);
}

function speakText(text, onEnd) {
  if (!('speechSynthesis' in window)) {
    showToast('此瀏覽器不支援語音朗讀，建議使用 Chrome 或 Edge');
    return;
  }
  window.speechSynthesis.cancel();
  var u = new SpeechSynthesisUtterance(text);
  u.lang = 'zh-TW';
  u.rate = 0.92;
  if (onEnd) { u.onend = onEnd; u.onerror = onEnd; }
  window.speechSynthesis.speak(u);
}

function speakStepById(stepId) {
  stopSpeech();
  var s = window.GUIREN_STEPS.find(function (x) { return x.id === stepId; });
  if (!s) return;
  var msg = '第 ' + s.id + ' 關，' + s.fullTitle + '，預估 ' + s.days + '，負責單位：' + s.owner + '。' +
    s.points.join('。') + '。老闆盯重點：' + s.bossNote;
  speakText(msg);
  showToast('🔊 正在唸第 ' + stepId + ' 關...');
}

function toggleSpeakAll() {
  if (isSpeakingAll) {
    stopSpeech();
    showToast('已停止語音');
    return;
  }
  isSpeakingAll = true;
  updateSpeakUI(true);

  var script = '臺南市歸仁區 6 樓華廈簡易消防使用執照申請總覽。預估總工期一個半月到三個月，三大必過關卡為簡易消防查驗、電梯許可證，以及多戶華廈強制繳交市府公庫的公寓大廈公共基金。歸仁區案件統一送安平永華市政中心，免跑新營。提醒老闆，第二關編門牌、第三關消防報驗與第四關電梯管線可同步進行最省時間。';
  window.GUIREN_STEPS.forEach(function (s) {
    script += '第 ' + s.id + ' 關，' + s.shortTitle + '，' + s.brief + '。老闆注意：' + s.bossNote + '。';
  });

  speakText(script, function () {
    isSpeakingAll = false;
    updateSpeakUI(false);
  });
}

function initCommon() {
  var savedFont = 'font-large';
  try { savedFont = localStorage.getItem('guiren_v2_font') || 'font-large'; } catch (e) {}
  setFontSize(savedFont);
  calcPublicFund();
}
