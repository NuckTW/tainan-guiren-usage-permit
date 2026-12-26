/* ==========================================================
   建商專用｜臺南歸仁區 6 樓華廈（簡易消防）使照申請精簡資料
   現況起點：結構外觀完成・室內公設完成・住戶內電箱配線完成
   ========================================================== */

window.GUIREN_STEPS = [
  {
    id: 1,
    phase: '階段1・立刻並行',
    shortTitle: '歸仁戶政編門牌',
    fullTitle: '歸仁戶政「門牌初編」（外觀已完成，馬上可辦）',
    days: '3～7 天',
    owner: '建築師／行政',
    critical: false,
    parallel: true,
    brief: '外觀已完工，立刻拿「門牌編訂證明書」並釘牌',
    points: [
      '備妥建照影本、各層平面圖、起造人印章送歸仁戶政（中正南路一段1205號）。',
      '領取「門牌編訂證明書」正本，門牌鐵牌立刻釘在大門方便後續會勘。'
    ],
    bossNote: '外觀已完成，這關最快最無痛，今天就能先送。'
  },
  {
    id: 2,
    phase: '階段1・立刻並行',
    shortTitle: '★簡易消防竣工查驗',
    fullTitle: '★ 簡易消防設備測試 ＆ 消防局查驗（核心關鍵）',
    days: '約 10 工作天',
    owner: '消防承商／消防師',
    critical: true,
    parallel: true,
    brief: '公設與配線已就位，快裝測器材報消防局拿合格證明',
    points: [
      '公設與電箱已完工：立刻確認滅火器、火警總機＆偵煙器、緊急照明燈、出口/方向標示燈、緩降機、防火門自動閉合全部就位。',
      '消防設備師測試出報告 → 線上向臺南市消防局報驗 → 歸仁現場實測合格，領「消防竣工查驗合格證明」。'
    ],
    bossNote: '沒消防合格證絕對不發使照！查驗前梯間禁堆料、安全門不可用物卡住；消防尾款建議綁合格證放行。'
  },
  {
    id: 3,
    phase: '階段1・立刻並行',
    shortTitle: '★電梯報檢拿許可證',
    fullTitle: '★ 電梯（昇降設備）協會報檢拿使用許可證',
    days: '約 2～3 週',
    owner: '電梯廠／營造',
    critical: true,
    parallel: true,
    brief: '通電試車後立刻排檢查協會，免排隊拖工期',
    points: [
      '公設完成且配電就位後，請電梯公司完成試車並向內政部指定檢查機構報驗。',
      '檢驗合格取得「昇降設備使用許可證」正本交建築師彙整。'
    ],
    bossNote: '檢查協會常須排隊，電梯只要一通電試車就要立刻催廠商掛號！'
  },
  {
    id: 4,
    phase: '階段1・立刻並行',
    shortTitle: '管線・現場收尾・報告',
    fullTitle: '五大管線查驗 ＋ 外部環境復原 ＋ 環保結構報告',
    days: '約 2～3 週',
    owner: '營造／水電廠',
    critical: false,
    parallel: true,
    brief: '電信/水電/污水查驗、拆清門口補路、空污與試體報告',
    points: [
      '五大管線：台電（內線已配完可推進送審接電）、台水、電信（NCC 合格證明或切結）、污水／雨污分流查驗。',
      '外部清場：清光圍籬雜物、修補門口壓壞道路與水溝、種好核准植栽、劃好停車格與無障礙設施。',
      '收齊單據：營建空污費繳清、廢棄物處理證明、RC 混凝土抗壓＆氯離子報告。'
    ],
    bossNote: '會勘前嚴禁先做二工、陽台外推或頂樓加蓋，也務必把門口道路水溝補平。'
  },
  {
    id: 5,
    phase: '階段2・繳款送件會勘',
    shortTitle: '★繳公共基金＋送永華領照',
    fullTitle: '★ 繳公寓大廈公共基金 ＋ 送工務局永華中心會勘領照',
    days: '約 8～20 工作天',
    owner: '建商繳款／建築師送件',
    critical: true,
    parallel: false,
    brief: '先繳公庫基金拿證明 → 送安平永華中心會勘發使照',
    points: [
      '繳公共基金：多戶銷售華廈強制依建照「工程造價」比例繳入市府公庫並附代收證明（單一產權免附）。',
      '建築師彙整全部 12 項文件與竣工圖光碟，送安平「永華市政中心」工務局建管科（歸仁案免跑新營）。',
      '工務局承辦至歸仁現場會勘核對，合格繳交規費後正式核發「建築物使用執照」。'
    ],
    bossNote: '財務提早備妥公共基金現金；會勘當天工地主任提早 30 分鐘備齊機房／頂樓鑰匙陪看。'
  },
  {
    id: 6,
    phase: '階段3・領照結案交屋',
    shortTitle: '保存登記・永久水電・交屋',
    fullTitle: '領照後收尾：歸仁地政辦權狀、轉正式水電、交屋',
    days: '約 2～4 週',
    owner: '建商／代書／營造',
    critical: false,
    parallel: false,
    brief: '辦權狀、接永久水電、報稅籍；日後公庫撥還基金給管委會',
    points: [
      '代書持使照赴歸仁地政（中正南路一段1203號）辦建物第一次測量與保存登記（權狀）。',
      '憑使照向台電、台水申請永久水電，並向財稅局申報房屋稅籍。',
      '日後社區成立管委會並完成公設點交後，市府公庫即把當初繳的公共基金全數撥入社區專戶。'
    ],
    bossNote: '交屋時書面提醒買方／管委會：6 樓華廈以後須「每年消防申報＋每 4 年建築公安申報」。'
  }
];

/* 精簡 4 大類・12 項必備送件清單（一眼看懂找誰拿） */
window.GUIREN_CHECKLIST = [
  { group: 'dev', id: 'd1', text: '公寓大廈公共基金「市府公庫代收繳款證明」（多戶華廈強制；單一產權免附）', critical: true },
  { group: 'dev', id: 'd2', text: '原核准「建造執照」正本 ＆ 起造人（公司）大小章', critical: false },
  { group: 'dev', id: 'd3', text: '使用執照規費（證照工本費等）', critical: false },

  { group: 'special', id: 's1', text: '臺南市政府消防局「消防安全設備竣工查驗合格證明」', critical: true },
  { group: 'special', id: 's2', text: '電梯「昇降設備使用許可證」（內政部指定檢查機構核發）', critical: true },

  { group: 'builder', id: 'b1', text: '五大管線查驗文件（台電、台水、電信 NCC 合格或切結、污水／雨污分流）', critical: false },
  { group: 'builder', id: 'b2', text: '營建空污費繳清證明 ＆ 營建廢棄物處理證明', critical: false },
  { group: 'builder', id: 'b3', text: 'RC 混凝土抗壓強度 ＆ 氯離子檢測報告（含鄰損結案證明，如有）', critical: false },
  { group: 'builder', id: 'b4', text: '營造廠大小章 ＆ 專任工程人員簽章', critical: false },

  { group: 'arch', id: 'a1', text: '歸仁戶政事務所「門牌編訂證明書」正本', critical: false },
  { group: 'arch', id: 'a2', text: '使用執照申請書、審查表、起／承／監三方自主檢查表', critical: false },
  { group: 'arch', id: 'a3', text: '建築竣工圖說（多份裝訂用印）、電子光碟 ＆ 全棟竣工照片', critical: false }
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

  try { localStorage.setItem('guiren_v3_font', sizeClass); } catch (e) {}
}

function cycleFontSize() {
  var idx = FONT_ORDER.indexOf(currentFont);
  var next = FONT_ORDER[(idx + 1) % FONT_ORDER.length];
  setFontSize(next);
  showToast('字體已切換：' + FONT_NAMES[next]);
}

/* === 紅綠燈步驟狀態（todo / doing / done） === */
function getStepStatuses() {
  try {
    var raw = localStorage.getItem('guiren_v3_steps');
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
  try { localStorage.setItem('guiren_v3_steps', JSON.stringify(map)); } catch (e) {}
  var labelMap = { todo: '🔴 未開始', doing: '🟡 進行中', done: '🟢 已完成' };
  showToast('步驟 ' + stepId + ' 已設為 ' + labelMap[status]);
  if (typeof window.onGuirenStateChange === 'function') window.onGuirenStateChange();
}

function cycleStepStatus(stepId) {
  var cur = getStepStatus(stepId);
  var next = cur === 'todo' ? 'doing' : (cur === 'doing' ? 'done' : 'todo');
  setStepStatus(stepId, next);
}

function resetStepStatuses() {
  if (confirm('確定要將 6 項使照步驟燈號全部重設為「未開始」嗎？')) {
    try { localStorage.removeItem('guiren_v3_steps'); } catch (e) {}
    if (typeof window.onGuirenStateChange === 'function') window.onGuirenStateChange();
    showToast('已重設全部步驟燈號');
  }
}

/* === 12 項送件必備清單狀態 === */
function getChecklistMap() {
  try {
    var raw = localStorage.getItem('guiren_v3_checklist');
    return raw ? JSON.parse(raw) : {};
  } catch (e) { return {}; }
}

function setChecklistItem(id, checked) {
  var map = getChecklistMap();
  map[id] = Boolean(checked);
  try { localStorage.setItem('guiren_v3_checklist', JSON.stringify(map)); } catch (e) {}
  if (typeof window.onGuirenStateChange === 'function') window.onGuirenStateChange();
}

function resetChecklistMap() {
  if (confirm('確定要清空 12 項必備文件的打勾紀錄嗎？')) {
    try { localStorage.removeItem('guiren_v3_checklist'); } catch (e) {}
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

/* === 公寓大廈公共基金自動試算機（施行細則第5條） === */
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
  var lines = [
    '【歸仁區 6 樓華廈（簡易消防）使照申請進度】',
    '✅ 已達起點：結構外觀／室內公設／戶內電箱配線完成',
    '────────────'
  ];

  window.GUIREN_STEPS.forEach(function (s) {
    var st = getStepStatus(s.id);
    if (st === 'done') doneSteps++;
    lines.push(iconMap[st] + '｜' + s.id + '. ' + s.shortTitle);
  });

  var chk = getChecklistStats();
  lines.push('────────────');
  lines.push('使照流程：' + doneSteps + ' / 6 步｜應備文件：' + chk.done + ' / ' + chk.total + ' 項');
  var text = lines.join('\n');

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function () {
      showToast('✅ 已複製進度摘要！可直接貼上 LINE');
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
    showToast('✅ 已複製進度摘要！可直接貼上 LINE');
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
    btn.textContent = active ? '⏹️ 停止唸讀' : '🔊 語音唸重點';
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
  u.rate = 0.94;
  if (onEnd) { u.onend = onEnd; u.onerror = onEnd; }
  window.speechSynthesis.speak(u);
}

function speakStepById(stepId) {
  stopSpeech();
  var s = window.GUIREN_STEPS.find(function (x) { return x.id === stepId; });
  if (!s) return;
  var msg = '步驟 ' + s.id + '，' + s.fullTitle + '，時間 ' + s.days + '，負責：' + s.owner + '。' +
    s.points.join('。') + '。提醒：' + s.bossNote;
  speakText(msg);
  showToast('🔊 正在唸步驟 ' + stepId + '...');
}

function toggleSpeakAll() {
  if (isSpeakingAll) {
    stopSpeech();
    showToast('已停止語音');
    return;
  }
  isSpeakingAll = true;
  updateSpeakUI(true);

  var script = '臺南歸仁區 6 樓華廈簡易消防，建商使照申請精簡指引。目前結構外觀、室內公共空間裝修與住戶電箱配線皆已完成，現在立刻四線並行最省時間：第一編門牌、第二簡易消防報消防局查驗、第三電梯報檢拿許可證、第四五大管線查驗與外部收尾。四線齊備後，第五步建商先繳交公寓大廈公共基金至市府公庫拿證明，由建築師送安平永華中心工務局會勘領使照。第六步領照後去歸仁地政辦保存登記、轉永久水電與交屋。';
  speakText(script, function () {
    isSpeakingAll = false;
    updateSpeakUI(false);
  });
}

function initCommon() {
  var savedFont = 'font-large';
  try { savedFont = localStorage.getItem('guiren_v3_font') || 'font-large'; } catch (e) {}
  setFontSize(savedFont);
  calcPublicFund();
}
