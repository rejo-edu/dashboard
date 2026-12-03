// 1. Veilige geheugen + localStorage opslag (crasht nooit in iframes)
var memoryStore = {};

function readStore(key) {
  try {
    return window.localStorage.getItem(key);
  } catch (err) {
    return memoryStore[key] || null;
  }
}

function writeStore(key, val) {
  memoryStore[key] = val;
  try {
    window.localStorage.setItem(key, val);
  } catch (err) {}
}

// 2. Standaard configuratie
var STORAGE_KEY = 'rejo_edu_portal_v4';
var defaultConfig = {
  planningUrl: 'jaarplanner.html',
  skilltrackUrl: 'https://rejo-edu.github.io/skilltrack/',
  keuzedelenUrl: 'https://rejo-edu.github.io/',
  pinCode: '',
  tools: [
    { name: 'Noorderportal', url: 'https://www.noorderportal.nl/', color: '#8CC63F' },
    { name: 'Gemini', url: 'https://gemini.google.com/', color: '#2BB6A8' },
    { name: 'Itslearning', url: 'https://noorderpoort.itslearning.com/', color: '#F59E0B' },
    { name: 'LessonUp', url: 'https://www.lessonup.com/', color: '#8CC63F' },
    { name: 'Microsoft Teams', url: 'https://teams.microsoft.com/', color: '#4F46E5' },
    { name: 'Outlook Mail', url: 'https://outlook.office.com/', color: '#0284C7' },
    { name: 'GitHub ReJo', url: 'https://github.com/rejo-edu', color: '#1B2A4A' }
  ],
  quotes: [
    { text: 'Leren gebeurt pas echt wanneer studenten zelf keuzes durven maken in de praktijk.', author: 'Praktijkwijsheid MBO' },
    { text: 'Een goede ondernemer wacht niet tot de klant binnenloopt, maar verdiept zich eerst in wat die klant zoekt.', author: 'Ondernemer Handel' },
    { text: 'Fouten maken tijdens een project op school is de beste en goedkoopste voorbereiding op de werkvloer.', author: 'BPV & Praktijk' },
    { text: 'Heldere structuur in de les geeft studenten de ruimte om zelfstandig aan de slag te gaan.', author: 'Didactiek in het MBO' },
    { text: 'Kleine stappen vooruit elke lesweek leveren aan het einde van het jaar het grootste resultaat op.', author: 'ReJo Edu' },
    { text: 'Goede vragen stellen aan een ondernemer levert meer inzicht op dan tien pagina’s theorie lezen.', author: 'Projectonderwijs' }
  ]
};

var config = JSON.parse(JSON.stringify(defaultConfig));
var draftTools = [];
var quoteIndex = 0;
var quoteInterval = null;
var calDate = new Date();

function loadConfig() {
  var raw = readStore(STORAGE_KEY);
  if (raw) {
    try {
      var parsed = JSON.parse(raw);
      if (parsed.planningUrl) config.planningUrl = parsed.planningUrl;
      if (parsed.skilltrackUrl) config.skilltrackUrl = parsed.skilltrackUrl;
      if (parsed.keuzedelenUrl) config.keuzedelenUrl = parsed.keuzedelenUrl;
      if (typeof parsed.pinCode === 'string') config.pinCode = parsed.pinCode;
      if (Array.isArray(parsed.tools) && parsed.tools.length) config.tools = parsed.tools;
      if (Array.isArray(parsed.quotes) && parsed.quotes.length) config.quotes = parsed.quotes;
    } catch (e) {}
  }
}

// 3. Logo achtergrond-check (toont ReJo Edu.jpeg alleen als het bestand echt bestaat)
function loadAvatarImage() {
  var paths = ['ReJo Edu.jpeg', 'ReJo%20Edu.jpeg', './ReJo Edu.jpeg'];
  var idx = 0;
  function tryNext() {
    if (idx >= paths.length) return;
    var path = paths[idx++];
    var img = new Image();
    img.onload = function() {
      var lockImg = document.getElementById('lock-avatar-img');
      var headImg = document.getElementById('header-avatar-img');
      var lockSvg = document.getElementById('lock-avatar-svg');
      var headSvg = document.getElementById('header-avatar-svg');
      if (lockImg) { lockImg.src = path; lockImg.style.display = 'block'; }
      if (headImg) { headImg.src = path; headImg.style.display = 'block'; }
      if (lockSvg) lockSvg.style.display = 'none';
      if (headSvg) headSvg.style.display = 'none';
    };
    img.onerror = tryNext;
    img.src = path;
  }
  tryNext();
}

// 4. Ontgrendelen & Vergrendelen
function syncPinVisibility() {
  var pinBox = document.getElementById('pin-box');
  if (!pinBox) return;
  if (config.pinCode && config.pinCode.trim() !== '') {
    pinBox.classList.remove('hidden');
  } else {
    pinBox.classList.add('hidden');
  }
}

function unlockPortal() {
  if (config.pinCode && config.pinCode.trim() !== '') {
    var pinBox = document.getElementById('pin-box');
    var pinInp = document.getElementById('pin-input');
    if (pinBox) pinBox.classList.remove('hidden');
    if (pinInp) pinInp.focus();
    return;
  }
  var lockEl = document.getElementById('lock-screen');
  if (lockEl) lockEl.classList.add('hidden');
}

function checkPin(e) {
  if (e) e.preventDefault();
  var val = (document.getElementById('pin-input').value || '').trim();
  var err = document.getElementById('pin-error');
  if (val === config.pinCode.trim()) {
    err.style.display = 'none';
    document.getElementById('lock-screen').classList.add('hidden');
  } else {
    err.style.display = 'block';
  }
}

function lockPortal() {
  document.getElementById('pin-input').value = '';
  document.getElementById('pin-error').style.display = 'none';
  syncPinVisibility();
  document.getElementById('lock-screen').classList.remove('hidden');
}

// 5. Render Project Links & Snelle Tools
function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderLinksAndTools() {
  document.getElementById('card-link-planning').href = config.planningUrl;
  document.getElementById('card-link-skilltrack').href = config.skilltrackUrl;
  document.getElementById('card-link-keuzedelen').href = config.keuzedelenUrl;

  var container = document.getElementById('tools-container');
  container.innerHTML = config.tools.map(function(t) {
    return '<a class="tool-btn" href="' + esc(t.url) + '" target="_blank" rel="noopener noreferrer">' +
      '<span class="tool-dot" style="background:' + esc(t.color || '#2BB6A8') + ';"></span>' +
      '<span>' + esc(t.name) + '</span>' +
      '</a>';
  }).join('');
}

// 6. Klok & Lesdag Status
function getISOWeek(date) {
  var d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  var dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  var yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
}

function pad2(n) {
  return n < 10 ? '0' + n : '' + n;
}

function updateClock() {
  var now = new Date();
  var h = now.getHours();
  var m = now.getMinutes();
  var s = now.getSeconds();

  document.getElementById('digital-clock').textContent = pad2(h) + ':' + pad2(m) + ':' + pad2(s);

  var months = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
  var days = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
  document.getElementById('digital-date').textContent = days[now.getDay()] + ' ' + now.getDate() + ' ' + months[now.getMonth()] + ' ' + now.getFullYear();

  var wk = getISOWeek(now);
  document.getElementById('clock-week').textContent = 'Week ' + wk;

  var dow = now.getDay();
  var scheduleMap = {
    1: 'Lesdag • B6OH4 / B6VSO',
    3: 'Lesdag • O4OH4 / O5OH4 / O6VSO / O6OH4',
    5: 'Lesdag • O5OH4 / O6OH4 / O6VSO'
  };
  var statusText = scheduleMap[dow] || (dow === 0 || dow === 6 ? 'Weekend' : 'Voorbereiding & Ontwikkeling');

  document.getElementById('clock-status').innerHTML = '<span class="dot-green"></span><span>' + statusText + '</span>';
  document.getElementById('header-day-pill').innerHTML = '<span class="dot-green"></span><span>Wk ' + wk + ' • ' + statusText + '</span>';

  document.getElementById('hand-sec').setAttribute('transform', 'rotate(' + (s * 6) + ' 50 50)');
  document.getElementById('hand-min').setAttribute('transform', 'rotate(' + (m * 6 + s * 0.1) + ' 50 50)');
  document.getElementById('hand-hour').setAttribute('transform', 'rotate(' + ((h % 12) * 30 + m * 0.5) + ' 50 50)');
}

// 7. Compacte Maandkalender
function renderCalendar() {
  var y = calDate.getFullYear();
  var m = calDate.getMonth();
  var today = new Date();
  var months = ['Januari', 'Februari', 'Maart', 'April', 'Mei', 'Juni', 'Juli', 'Augustus', 'September', 'Oktober', 'November', 'December'];

  document.getElementById('cal-title').textContent = months[m] + ' ' + y;

  var first = new Date(y, m, 1);
  var offset = first.getDay() - 1;
  if (offset < 0) offset = 6;
  var daysInMonth = new Date(y, m + 1, 0).getDate();

  var html = '';
  var dayNum = 1 - offset;

  for (var r = 0; r < 6; r++) {
    if (dayNum > daysInMonth) break;
    var rowMonday = new Date(y, m, dayNum);
    var wk = getISOWeek(rowMonday);

    html += '<div class="cal-row">';
    html += '<div class="cal-wk-num">' + wk + '</div>';

    for (var c = 0; c < 7; c++) {
      var cell = new Date(y, m, dayNum);
      var inMonth = cell.getMonth() === m;
      var isToday = cell.toDateString() === today.toDateString();
      var isTeaching = inMonth && (c === 0 || c === 2 || c === 4);

      var cls = 'cal-day';
      if (!inMonth) cls += ' other-month';
      else if (isToday) cls += ' today';
      else if (isTeaching) cls += ' teaching-day';

      html += '<div class="' + cls + '">' + cell.getDate() + '</div>';
      dayNum++;
    }
    html += '</div>';
  }

  document.getElementById('cal-body').innerHTML = html;
}

function moveMonth(delta) {
  calDate.setMonth(calDate.getMonth() + delta);
  renderCalendar();
}

function resetMonth() {
  calDate = new Date();
  renderCalendar();
}

// 8. Roterende Educatieve Spreuken
function renderQuote() {
  if (!config.quotes.length) return;
  var q = config.quotes[quoteIndex % config.quotes.length];
  document.getElementById('quote-text').textContent = q.text;
  document.getElementById('quote-author').textContent = '— ' + q.author;
}

function nextQuote(resetTimer) {
  quoteIndex = (quoteIndex + 1) % config.quotes.length;
  renderQuote();
  if (resetTimer) startQuoteLoop();
}

function startQuoteLoop() {
  if (quoteInterval) clearInterval(quoteInterval);
  quoteInterval = setInterval(function() { nextQuote(false); }, 15000);
}

// 9. Instellingen Modal
function openSettings() {
  document.getElementById('inp-planning').value = config.planningUrl;
  document.getElementById('inp-skilltrack').value = config.skilltrackUrl;
  document.getElementById('inp-keuzedelen').value = config.keuzedelenUrl;
  document.getElementById('inp-pin').value = config.pinCode || '';
  draftTools = JSON.parse(JSON.stringify(config.tools));
  renderDraftTools();
  document.getElementById('settings-modal').classList.remove('hidden');
}

function closeSettings() {
  document.getElementById('settings-modal').classList.add('hidden');
}

function renderDraftTools() {
  var wrap = document.getElementById('settings-tools-container');
  wrap.innerHTML = draftTools.map(function(t, i) {
    return '<div class="tool-edit-row">' +
      '<input type="text" value="' + esc(t.name) + '" onchange="draftTools[' + i + '].name=this.value" style="width:35%;">' +
      '<input type="text" value="' + esc(t.url) + '" onchange="draftTools[' + i + '].url=this.value" style="flex:1;">' +
      '<button type="button" class="btn-danger-sm" onclick="removeDraftTool(' + i + ')">✕</button>' +
      '</div>';
  }).join('');
}

function removeDraftTool(idx) {
  draftTools.splice(idx, 1);
  renderDraftTools();
}

function addToolFromSettings() {
  var name = document.getElementById('new-tool-title').value.trim();
  var url = document.getElementById('new-tool-link').value.trim();
  if (!name || !url) return;
  if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
  draftTools.push({ name: name, url: url, color: '#2BB6A8' });
  document.getElementById('new-tool-title').value = '';
  document.getElementById('new-tool-link').value = '';
  renderDraftTools();
}

function addQuoteFromSettings() {
  var qText = document.getElementById('new-quote-inp').value.trim();
  if (!qText) return;
  config.quotes.unshift({ text: qText, author: 'René de Jonge' });
  document.getElementById('new-quote-inp').value = '';
  quoteIndex = 0;
  renderQuote();
  showToast('Spreuk toegevoegd');
}

function saveSettings() {
  config.planningUrl = document.getElementById('inp-planning').value.trim() || 'jaarplanner.html';
  config.skilltrackUrl = document.getElementById('inp-skilltrack').value.trim() || 'https://rejo-edu.github.io/skilltrack/';
  config.keuzedelenUrl = document.getElementById('inp-keuzedelen').value.trim() || 'https://rejo-edu.github.io/';
  config.pinCode = document.getElementById('inp-pin').value.trim();
  config.tools = draftTools.filter(function(t) { return t.name && t.url; });

  writeStore(STORAGE_KEY, JSON.stringify(config));
  renderLinksAndTools();
  syncPinVisibility();
  closeSettings();
  showToast('Instellingen opgeslagen');
}

function showToast(msg) {
  var el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(function() { el.classList.remove('show'); }, 2400);
}

// 9B. Snelle Takenlijst
var TODO_STORAGE_KEY = 'rejo_edu_todos_v1';
var todos = [];

function loadTodos() {
  var raw = readStore(TODO_STORAGE_KEY);
  if (raw) {
    try {
      var parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) todos = parsed;
    } catch (e) {}
  }
}

function saveTodos() {
  writeStore(TODO_STORAGE_KEY, JSON.stringify(todos));
}

function renderTodos() {
  var listEl = document.getElementById('todo-list');
  var counterEl = document.getElementById('todo-counter');
  var footerEl = document.getElementById('todo-footer');
  if (!listEl) return;

  var openCount = todos.filter(function(t) { return !t.done; }).length;
  var doneCount = todos.length - openCount;

  counterEl.textContent = openCount + ' open';
  footerEl.style.display = doneCount > 0 ? 'flex' : 'none';

  if (!todos.length) {
    listEl.innerHTML = '<li class="todo-empty">Geen openstaande taken. Lekker bezig!</li>';
    return;
  }

  listEl.innerHTML = todos.map(function(t, idx) {
    return '<li class="todo-item' + (t.done ? ' done' : '') + '">' +
      '<label class="todo-label">' +
      '<input type="checkbox" class="todo-checkbox" ' + (t.done ? 'checked' : '') + ' onchange="toggleTodo(' + idx + ')">' +
      '<span class="todo-text">' + esc(t.text) + '</span>' +
      '</label>' +
      '<button type="button" class="todo-del-btn" onclick="deleteTodo(' + idx + ')" title="Verwijderen">✕</button>' +
      '</li>';
  }).join('');
}

function addTodo(e) {
  if (e) e.preventDefault();
  var inp = document.getElementById('todo-input');
  var text = (inp.value || '').trim();
  if (!text) return;

  todos.unshift({ text: text, done: false });
  inp.value = '';
  saveTodos();
  renderTodos();
}

function toggleTodo(idx) {
  if (!todos[idx]) return;
  todos[idx].done = !todos[idx].done;
  saveTodos();
  renderTodos();
}

function deleteTodo(idx) {
  todos.splice(idx, 1);
  saveTodos();
  renderTodos();
}

function clearCompletedTodos() {
  todos = todos.filter(function(t) { return !t.done; });
  saveTodos();
  renderTodos();
  showToast('Afgevinkte taken gewist');
}

// 10. Opstarten
loadConfig();
loadTodos();
loadAvatarImage();
syncPinVisibility();
renderLinksAndTools();
renderTodos();
updateClock();
setInterval(updateClock, 1000);
renderCalendar();
renderQuote();
startQuoteLoop();
