var SUPABASE_URL = 'https://zusxpspppahpnnwehyly.supabase.co';
var SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp1c3hwc3BwcGFocG5ud2VoeWx5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU1NDA3MzgsImV4cCI6MjExMTExNjczOH0.HPSdk62AiHW6N2OL0d6O31taAecip4Lx1BntG8o6NTQ';

var sbClient = (window.supabase && window.supabase.createClient)
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

var currentUser = null;
var currentProfile = { full_name: '', role: 'docent' };
var authMode = 'login';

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

var STORAGE_KEY = 'rejo_edu_portal_v5';
var defaultConfig = {
  planningUrl: 'jaarplanner.html',
  skilltrackUrl: 'https://rejo-edu.github.io/skilltrack/',
  keuzedelenUrl: 'https://rejo-edu.github.io/',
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
      if (Array.isArray(parsed.tools) && parsed.tools.length) config.tools = parsed.tools;
      if (Array.isArray(parsed.quotes) && parsed.quotes.length) config.quotes = parsed.quotes;
    } catch (e) {}
  }
}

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

function showAuthMessage(msg, type) {
  var el = document.getElementById('auth-message');
  if (!el) return;
  if (!msg) {
    el.classList.add('hidden');
    el.textContent = '';
    return;
  }
  el.textContent = msg;
  el.className = 'auth-message ' + (type || 'error');
}

function switchAuthTab(mode) {
  authMode = mode;
  var tabLogin = document.getElementById('tab-login');
  var tabSignup = document.getElementById('tab-signup');
  var nameGroup = document.getElementById('signup-name-group');
  var submitBtn = document.getElementById('btn-auth-submit');

  if (mode === 'signup') {
    tabLogin.classList.remove('active');
    tabSignup.classList.add('active');
    nameGroup.classList.remove('hidden');
    submitBtn.innerHTML = '<span>Account aanmaken</span>';
  } else {
    tabSignup.classList.remove('active');
    tabLogin.classList.add('active');
    nameGroup.classList.add('hidden');
    submitBtn.innerHTML = '<span>Inloggen</span>';
  }
  showAuthMessage('');
}

function applyUserRoleUI() {
  var isAdmin = currentProfile && currentProfile.role === 'super_admin';
  document.querySelectorAll('.admin-only').forEach(function(el) {
    if (isAdmin) el.classList.remove('hidden');
    else el.classList.add('hidden');
  });

  var displayName = (currentProfile && currentProfile.full_name)
    ? currentProfile.full_name
    : (currentUser && currentUser.email ? currentUser.email.split('@')[0] : 'Docent');

  var heading = document.getElementById('welcome-heading');
  if (heading) {
    heading.textContent = 'Welkom, ' + displayName;
  }

  var sub = document.getElementById('header-user-sub');
  if (sub) {
    sub.textContent = isAdmin
      ? displayName + ' • Super Admin • Noorderpoort Stadskanaal'
      : displayName + ' • Docent • Noorderpoort Stadskanaal';
  }
}

async function loadProfileForUser(user) {
  currentUser = user;
  currentProfile = {
    full_name: (user && user.user_metadata && user.user_metadata.full_name) ? user.user_metadata.full_name : '',
    role: 'docent'
  };

  if (!sbClient || !user) return;

  try {
    var res = await sbClient
      .from('profiles')
      .select('full_name, role, email')
      .eq('id', user.id)
      .maybeSingle();

    if (res && res.data) {
      currentProfile.full_name = res.data.full_name || currentProfile.full_name;
      currentProfile.role = res.data.role || 'docent';
    }
  } catch (e) {}
}

async function handleAuthSubmit(e) {
  e.preventDefault();
  if (!sbClient) {
    showAuthMessage('Databaseverbinding niet beschikbaar.', 'error');
    return;
  }

  var email = (document.getElementById('auth-email').value || '').trim();
  var password = document.getElementById('auth-password').value || '';
  var fullName = (document.getElementById('auth-name').value || '').trim();
  var btn = document.getElementById('btn-auth-submit');

  showAuthMessage('');
  btn.disabled = true;

  try {
    if (authMode === 'signup') {
      var signUpRes = await sbClient.auth.signUp({
        email: email,
        password: password,
        options: {
          data: { full_name: fullName }
        }
      });

      if (signUpRes.error) {
        showAuthMessage(signUpRes.error.message, 'error');
        return;
      }

      if (signUpRes.data && signUpRes.data.session && signUpRes.data.user) {
        await loadProfileForUser(signUpRes.data.user);
        applyUserRoleUI();
        await loadTodos();
        document.getElementById('lock-screen').classList.add('hidden');
        showToast('Account aangemaakt');
      } else {
        showAuthMessage('Account aangemaakt. Controleer je mail om je account te bevestigen en log daarna in.', 'success');
      }
    } else {
      var loginRes = await sbClient.auth.signInWithPassword({
        email: email,
        password: password
      });

      if (loginRes.error) {
        showAuthMessage('Inloggen mislukt. Controleer je e-mailadres en wachtwoord.', 'error');
        return;
      }

      if (loginRes.data && loginRes.data.user) {
        await loadProfileForUser(loginRes.data.user);
        applyUserRoleUI();
        await loadTodos();
        document.getElementById('lock-screen').classList.add('hidden');
        showToast('Welkom terug');
      }
    }
  } finally {
    btn.disabled = false;
  }
}

async function logoutPortal() {
  if (sbClient) {
    await sbClient.auth.signOut();
  }
  currentUser = null;
  currentProfile = { full_name: '', role: 'docent' };
  applyUserRoleUI();
  document.getElementById('lock-screen').classList.remove('hidden');
}

function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

}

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
  var statusText = (dow === 1 || dow === 3 || dow === 5)
    ? 'Lesdag'
    : (dow === 0 || dow === 6 ? 'Weekend' : 'Werkdag');

  document.getElementById('clock-status').innerHTML = '<span class="dot-green"></span><span>' + statusText + '</span>';
  document.getElementById('header-day-pill').innerHTML = '<span class="dot-green"></span><span>Wk ' + wk + ' • ' + statusText + '</span>';

  document.getElementById('hand-sec').setAttribute('transform', 'rotate(' + (s * 6) + ' 50 50)');
  document.getElementById('hand-min').setAttribute('transform', 'rotate(' + (m * 6 + s * 0.1) + ' 50 50)');
  document.getElementById('hand-hour').setAttribute('transform', 'rotate(' + ((h % 12) * 30 + m * 0.5) + ' 50 50)');
}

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

function openSettings() {
  document.getElementById('inp-planning').value = config.planningUrl;
  document.getElementById('inp-skilltrack').value = config.skilltrackUrl;
  var keuzInp = document.getElementById('inp-keuzedelen');
  if (keuzInp) keuzInp.value = config.keuzedelenUrl;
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
  var authorName = (currentProfile && currentProfile.full_name) ? currentProfile.full_name : 'Docent';
  config.quotes.unshift({ text: qText, author: authorName });
  document.getElementById('new-quote-inp').value = '';
  quoteIndex = 0;
  renderQuote();
  showToast('Spreuk toegevoegd');
}

function saveSettings() {
  config.planningUrl = document.getElementById('inp-planning').value.trim() || 'jaarplanner.html';
  config.skilltrackUrl = document.getElementById('inp-skilltrack').value.trim() || 'https://rejo-edu.github.io/skilltrack/';
  var keuzInp = document.getElementById('inp-keuzedelen');
  if (keuzInp && keuzInp.value.trim()) {
    config.keuzedelenUrl = keuzInp.value.trim();
  }
  config.tools = draftTools.filter(function(t) { return t.name && t.url; });

  writeStore(STORAGE_KEY, JSON.stringify(config));
  renderLinksAndTools();
  closeSettings();
  showToast('Instellingen opgeslagen');
}

function showToast(msg) {
  var el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(function() { el.classList.remove('show'); }, 2400);
}

var TODO_STORAGE_KEY = 'rejo_edu_todos_v2';
var todos = [];

function todoStoreKey() {
  return currentUser ? TODO_STORAGE_KEY + '_' + currentUser.id : TODO_STORAGE_KEY;
}

async function loadTodos() {
  if (sbClient && currentUser) {
    try {
      var res = await sbClient
        .from('portal_todos')
        .select('id, text, done, created_at')
        .eq('user_id', currentUser.id)
        .order('created_at', { ascending: false });

      if (!res.error && Array.isArray(res.data)) {
        todos = res.data.map(function(row) {
          return { id: row.id, text: row.text, done: Boolean(row.done) };
        });
        writeStore(todoStoreKey(), JSON.stringify(todos));
        renderTodos();
        return;
      }
    } catch (e) {}
  }

  var raw = readStore(todoStoreKey());
  todos = [];
  if (raw) {
    try {
      var parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) todos = parsed;
    } catch (e) {}
  }
  renderTodos();
}

function saveLocalTodos() {
  writeStore(todoStoreKey(), JSON.stringify(todos));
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

async function addTodo(e) {
  if (e) e.preventDefault();
  var inp = document.getElementById('todo-input');
  var text = (inp.value || '').trim();
  if (!text) return;

  var item = { id: 'todo-' + Date.now(), text: text, done: false };
  todos.unshift(item);
  inp.value = '';
  saveLocalTodos();
  renderTodos();

  if (sbClient && currentUser) {
    await sbClient.from('portal_todos').insert({
      id: item.id,
      user_id: currentUser.id,
      text: item.text,
      done: false
    });
  }
}

async function toggleTodo(idx) {
  var item = todos[idx];
  if (!item) return;
  item.done = !item.done;
  saveLocalTodos();
  renderTodos();

  if (sbClient && currentUser && item.id) {
    await sbClient.from('portal_todos').update({ done: item.done }).eq('id', item.id).eq('user_id', currentUser.id);
  }
}

async function deleteTodo(idx) {
  var item = todos[idx];
  if (!item) return;
  todos.splice(idx, 1);
  saveLocalTodos();
  renderTodos();

  if (sbClient && currentUser && item.id) {
    await sbClient.from('portal_todos').delete().eq('id', item.id).eq('user_id', currentUser.id);
  }
}

async function clearCompletedTodos() {
  var removedIds = todos.filter(function(t) { return t.done; }).map(function(t) { return t.id; });
  todos = todos.filter(function(t) { return !t.done; });
  saveLocalTodos();
  renderTodos();
  showToast('Afgevinkte taken gewist');

  if (sbClient && currentUser && removedIds.length) {
    await sbClient.from('portal_todos').delete().in('id', removedIds).eq('user_id', currentUser.id);
  }
}

async function initPortal() {
  loadConfig();
  loadAvatarImage();
  renderLinksAndTools();
  renderTodos();
  updateClock();
  setInterval(updateClock, 1000);
  renderCalendar();
  renderQuote();
  startQuoteLoop();

  if (sbClient) {
    var sessionRes = await sbClient.auth.getSession();
    var session = sessionRes && sessionRes.data ? sessionRes.data.session : null;
    if (session && session.user) {
      await loadProfileForUser(session.user);
      applyUserRoleUI();
      await loadTodos();
      document.getElementById('lock-screen').classList.add('hidden');
    } else {
      applyUserRoleUI();
      document.getElementById('lock-screen').classList.remove('hidden');
    }
  }
}

initPortal();
function renderProjectsGrid() {
  var grid = document.getElementById('projects-grid');
  if (!grid) return;

  var isAdmin = currentProfile && currentProfile.role === 'super_admin';

  var html = '' +
    '<a id="card-link-planning" href="' + esc(config.planningUrl) + '" class="project-card card-green">' +
      '<div>' +
        '<div class="card-top">' +
          '<div class="card-icon">' +
            '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
              '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>' +
              '<line x1="16" y1="2" x2="16" y2="6"/>' +
              '<line x1="8" y1="2" x2="8" y2="6"/>' +
              '<line x1="3" y1="10" x2="21" y2="10"/>' +
            '</svg>' +
          '</div>' +
          '<span class="card-tag">Lesrooster &amp; Weken</span>' +
        '</div>' +
        '<h3>Jaarplanning 2026 2027</h3>' +
        '<p>Overzicht van alle lesweken, vakanties, lessen en agendapunten.</p>' +
      '</div>' +
      '<div class="card-footer">' +
        '<span>Open planning</span>' +
        '<span class="card-arrow">→</span>' +
      '</div>' +
    '</a>' +

    '<a id="card-link-skilltrack" href="' + esc(config.skilltrackUrl) + '" target="_blank" rel="noopener noreferrer" class="project-card card-teal">' +
      '<div>' +
        '<div class="card-top">' +
          '<div class="card-icon">' +
            '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
              '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>' +
              '<polyline points="17 6 23 6 23 12"/>' +
            '</svg>' +
          '</div>' +
          '<span class="card-tag">Voortgang &amp; SLB</span>' +
        '</div>' +
        '<h3>SkillTrack</h3>' +
        '<p>Studentvoortgang, afgevinkte mijlpalen en SLB overzicht volgen.</p>' +
      '</div>' +
      '<div class="card-footer">' +
        '<span>Open SkillTrack</span>' +
        '<span class="card-arrow">↗</span>' +
      '</div>' +
    '</a>';

  if (isAdmin) {
    html += '' +
      '<a id="card-link-keuzedelen" href="' + esc(config.keuzedelenUrl) + '" target="_blank" rel="noopener noreferrer" class="project-card card-amber">' +
        '<div>' +
          '<div class="card-top">' +
            '<div class="card-icon">' +
              '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
                '<polygon points="12 2 2 7 12 12 22 7 12 2"/>' +
                '<polyline points="2 17 12 22 22 17"/>' +
                '<polyline points="2 12 12 17 22 12"/>' +
              '</svg>' +
            '</div>' +
            '<span class="card-tag">Super Admin</span>' +
          '</div>' +
          '<h3>Keuzedelen Platform</h3>' +
          '<p>Jouw eigen beheeromgeving voor keuzedelen en nieuwe onderdelen.</p>' +
        '</div>' +
        '<div class="card-footer">' +
          '<span>Open Keuzedelen</span>' +
          '<span class="card-arrow">↗</span>' +
        '</div>' +
      '</a>';
  }

  grid.innerHTML = html;
}

function applyUserRoleUI() {
  var isAdmin = currentProfile && currentProfile.role === 'super_admin';
  document.querySelectorAll('.admin-only').forEach(function(el) {
    if (isAdmin) el.classList.remove('hidden');
    else el.classList.add('hidden');
  });

  renderProjectsGrid();

  var displayName = (currentProfile && currentProfile.full_name)
    ? currentProfile.full_name
    : (currentUser && currentUser.email ? currentUser.email.split('@')[0] : 'Docent');

  var heading = document.getElementById('welcome-heading');
  if (heading) {
    heading.textContent = 'Welkom, ' + displayName;
  }

  var sub = document.getElementById('header-user-sub');
  if (sub) {
    sub.textContent = isAdmin
      ? displayName + ' • Super Admin • Noorderpoort Stadskanaal'
      : displayName + ' • Docent • Noorderpoort Stadskanaal';
  }
}

function renderLinksAndTools() {
  renderProjectsGrid();

  var container = document.getElementById('tools-container');
  container.innerHTML = config.tools.map(function(t) {
    return '<a class="tool-btn" href="' + esc(t.url) + '" target="_blank" rel="noopener noreferrer">' +
      '<span class="tool-dot" style="background:' + esc(t.color || '#2BB6A8') + ';"></span>' +
      '<span>' + esc(t.name) + '</span>' +
      '</a>';
  }).join('');
}
