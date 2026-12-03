// =========================================================
// 1. VAKKEN, KLASSEN & ROOSTER
// =========================================================
var SUBJECTS = [
  { id: 'ALL', label: 'Alle vakken', color: '#111827', bg: '#F3F4F6', text: '#111827' },
  { id: 'Ondernemerstheorie', label: 'Ondernemerstheorie', color: '#2563EB', bg: '#DBEAFE', text: '#1E3A8A' },
  { id: 'Ondernemersvaardigheden', label: 'Ondernemersvaardigheden', color: '#059669', bg: '#D1FAE5', text: '#064E3B' },
  { id: 'Businessmodel', label: 'Businessmodel', color: '#7C3AED', bg: '#EDE9FE', text: '#4C1D95' },
  { id: 'Keuzedeel', label: 'Keuzedeel', color: '#EA580C', bg: '#FFEDD5', text: '#7C2D12' },
  { id: 'Project', label: 'Project', color: '#D97706', bg: '#FEF3C7', text: '#78350F' },
  { id: 'Algemeen', label: 'Algemeen', color: '#4B5563', bg: '#E5E7EB', text: '#1F2937' }
];

var CLASSES = ['O6OH4', 'O5OH4', 'O4OH4', 'O6VSO', 'B6OH4', 'B6VSO'];

var TIMETABLE = [
  { slotId: 'ma-1', day: 'ma', time: '12:40 - 13:30', hours: 1, subject: 'Ondernemerstheorie', classes: ['B6OH4', 'B6VSO'] },
  { slotId: 'ma-2', day: 'ma', time: '13:30 - 14:20', hours: 1, subject: 'Ondernemersvaardigheden', classes: ['B6OH4', 'B6VSO'] },
  { slotId: 'wo-1', day: 'wo', time: '09:20 - 11:20', hours: 2, subject: 'Businessmodel', classes: ['O4OH4', 'O5OH4', 'O6VSO'], defaultNote: 'Dubbel uur' },
  { slotId: 'wo-2', day: 'wo', time: '11:20 - 12:10', hours: 1, subject: 'Ondernemerstheorie', classes: ['O6OH4'] },
  { slotId: 'wo-3', day: 'wo', time: '12:40 - 13:30', hours: 1, subject: 'Keuzedeel', classes: ['O4OH4', 'O5OH4', 'O6VSO'] },
  { slotId: 'wo-4', day: 'wo', time: '13:30 - 14:20', hours: 1, subject: 'Ondernemersvaardigheden', classes: ['O6OH4'] },
  { slotId: 'wo-5', day: 'wo', time: '14:35 - 16:15', hours: 2, subject: 'Project', classes: ['O6OH4'] },
  { slotId: 'vr-1', day: 'vr', time: '08:30 - 10:10', hours: 2, subject: 'Project', classes: ['O5OH4'] },
  { slotId: 'vr-2', day: 'vr', time: '10:30 - 12:10', hours: 2, subject: 'Ondernemerstheorie', classes: ['O6OH4'] },
  { slotId: 'vr-3', day: 'vr', time: '12:40 - 13:30', hours: 1, subject: 'Ondernemerstheorie', classes: ['O5OH4', 'O6VSO'] },
  { slotId: 'vr-4', day: 'vr', time: '13:30 - 14:20', hours: 1, subject: 'Ondernemersvaardigheden', classes: ['O6OH4'] }
];

var PROJECT_TOPICS = {
  36: { title: 'Introductie Projecten (samen met Retail)', note: 'Kennismaking O6OH4, O6RM4 en O6RS3.', status: 'prepared' },
  37: { title: 'Gastles Watson Group', note: 'Gastspreker uit de praktijk voor 1e jaars.', status: 'prepared' },
  38: { title: 'Kickstart je stage (deel 1)', note: 'BPV-verplichting Noorderpoort, do’s en don’ts.', status: 'prepared' },
  39: { title: 'Kickstart je stage (deel 2)', note: 'Hoe presenteer ik mezelf richting een leerbedrijf?', status: 'prepared' },
  40: { title: 'Blokstage week 1e jaars', note: 'Geen reguliere projectles op school.', status: 'prepared' },
  41: { title: 'Kickstart je stage (afronding)', note: 'Ervaringen blokstage delen en afronden.', status: 'prepared' },
  43: { title: 'Excursie Assen', note: 'Praktijkbezoek met 1e jaars ondernemer en retail.', status: 'prepared' },
  44: { title: 'De lokale ondernemer (start)', note: 'Goede interviewvragen opstellen voor ondernemer.', status: 'prepared' },
  45: { title: 'De lokale ondernemer (veldwerk)', note: 'Interview afnemen bij een lokale ondernemer.', status: 'prepared' },
  46: { title: 'Startshot Periode 2', note: 'Aftrap periode 2 voor projecten.', status: 'prepared' },
  47: { title: 'Open dag Noorderpoort', note: 'Handen uit de mouwen tijdens de open dag.', status: 'prepared' },
  48: { title: 'De lokale ondernemer (uitwerken)', note: 'Interview verwerken tot een helder verslag.', status: 'prepared' },
  49: { title: 'De lokale ondernemer (presentaties)', note: 'Elkaar vertellen wat je hebt geleerd.', status: 'prepared' },
  50: { title: 'Moonlightshopping', note: 'Praktijkinzet tijdens Moonlightshopping.', status: 'prepared' },
  1:  { title: 'Social media en Stopkracht (1/4)', note: 'Doelgroep en sterke hook voor TikTok/Reel.', status: 'prepared' },
  2:  { title: 'Social media content maken (2/4)', note: 'Short-form video opnemen.', status: 'prepared' },
  3:  { title: 'Statische post en Story interactie (3/4)', note: 'Overtuigende caption en poll/vraagsticker.', status: 'prepared' },
  4:  { title: 'Social media pitch en feedback (4/4)', note: 'Content beoordelen op stopkracht.', status: 'prepared' },
  5:  { title: 'Startshot Periode 3', note: 'Nieuwe periode opstarten.', status: 'prepared' },
  6:  { title: 'Excursie Euroborg Groningen en stad', note: 'Praktijkexcursie samen met Retail.', status: 'prepared' },
  7:  { title: 'De Klantreis (Customer Journey)', note: 'Touchpoints uitwerken na de excursie.', status: 'prepared' },
  9:  { title: 'Circulaire Economie (start)', note: 'Hergebruik en minder verspilling in de praktijk.', status: 'prepared' },
  14: { title: 'Circulaire Economie (afronding)', note: 'Praktijkideeën voor een winkel of bedrijf.', status: 'prepared' },
  15: { title: 'Blokstage week 1e jaars', note: 'Stageweek voor eerstejaars studenten.', status: 'prepared' },
  16: { title: 'Startshot Periode 4 (BOL)', note: 'Aftrap nieuwe periode.', status: 'prepared' },
  19: { title: 'E-commerce (start)', note: 'Werking van een webshop, betalen en retour.', status: 'prepared' },
  20: { title: 'E-commerce (niche en doelgroep)', note: 'Scherpe niche kiezen voor een product.', status: 'prepared' },
  24: { title: 'Voorbereiding excursie Amsterdam', note: 'Programma en groepsindeling doornemen.', status: 'prepared' },
  25: { title: 'Excursie Amsterdam', note: 'Grote afsluitende excursie.', status: 'prepared' },
  27: { title: 'Inhaalweek en afronding', note: 'Openstaande projectopdrachten afronden.', status: 'prepared' },
  28: { title: 'Inhaalweek en jaarafsluiting', note: 'Laatste beoordelingen voor de zomer.', status: 'prepared' }
};

// =========================================================
// 2. KALENDER GENEREREN (2026-2027 REGIO NOORD)
// =========================================================
var MONTHS_NL = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];

function formatShort(d) {
  return d.getDate() + ' ' + MONTHS_NL[d.getMonth()];
}

function getISOWeekNumber(dateObj) {
  var d = new Date(Date.UTC(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate()));
  var dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  var yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
}

function buildSchoolWeeks() {
  var list = [];
  var mon = new Date(2026, 7, 31, 12, 0, 0);
  var lesWeekCount = 0;

  for (var i = 0; i < 53; i++) {
    var curMon = new Date(mon);
    var curWed = new Date(mon); curWed.setDate(curMon.getDate() + 2);
    var curFri = new Date(mon); curFri.setDate(curMon.getDate() + 4);
    var curSun = new Date(mon); curSun.setDate(curMon.getDate() + 6);

    var wkNo = getISOWeekNumber(curMon);
    var yr = curMon.getFullYear();

    if (yr === 2027 && wkNo === 36) break;

    var period = 'P1';
    if (wkNo >= 36 && wkNo <= 45) period = 'P1';
    else if (wkNo >= 46 || wkNo <= 3) period = 'P2';
    else if (wkNo >= 4 && wkNo <= 13) period = 'P3';
    else if (wkNo >= 14 && wkNo <= 23) period = 'P4';
    else period = 'P5';

    var isVacation = false;
    var vacationLabel = '';
    if (yr === 2026 && wkNo === 42) { isVacation = true; vacationLabel = 'Herfstvakantie'; }
    else if (yr === 2026 && (wkNo === 52 || wkNo === 53)) { isVacation = true; vacationLabel = 'Kerstvakantie'; }
    else if (yr === 2027 && wkNo === 8) { isVacation = true; vacationLabel = 'Voorjaarsvakantie'; }
    else if (yr === 2027 && (wkNo === 17 || wkNo === 18)) { isVacation = true; vacationLabel = 'Meivakantie'; }
    else if (yr === 2027 && wkNo >= 29 && wkNo <= 35) { isVacation = true; vacationLabel = 'Zomervakantie'; }

    if (!isVacation) lesWeekCount++;

    var holidays = { ma: null, wo: null, vr: null };
    if (yr === 2027 && wkNo === 12) holidays.vr = 'Vrij (Goede Vrijdag)';
    if (yr === 2027 && wkNo === 13) holidays.ma = 'Vrij (Tweede Paasdag)';
    if (yr === 2027 && wkNo === 20) holidays.ma = 'Vrij (Tweede Pinksterdag)';

    var special = '';
    if (wkNo === 36 && yr === 2026) special = 'Start schooljaar en introductie';
    if (wkNo === 40 && yr === 2026) special = 'Blokstage week 1e jaars';
    if (wkNo === 43 && yr === 2026) special = 'Excursie Assen (19 okt)';
    if (wkNo === 46 && yr === 2026) special = 'Startshot Periode 2';
    if (wkNo === 47 && yr === 2026) special = 'Open dag Noorderpoort (16 nov)';
    if (wkNo === 50 && yr === 2026) special = 'Moonlightshopping (7 dec)';
    if (wkNo === 5 && yr === 2027) special = 'Startshot Periode 3';
    if (wkNo === 6 && yr === 2027) special = 'Excursie Euroborg en stad (8 feb)';
    if (wkNo === 15 && yr === 2027) special = 'Blokstage week 1e jaars';
    if (wkNo === 16 && yr === 2027) special = 'Startshot P4 (Ma BBL / Wo BOL)';
    if (wkNo === 24 && yr === 2027) special = 'Voorbereiding Amsterdam';
    if (wkNo === 25 && yr === 2027) special = 'Excursie Amsterdam (21 jun)';
    if ((wkNo === 27 || wkNo === 28) && yr === 2027) special = 'Inhaalweek en afronding';

    list.push({
      index: i,
      weekNo: wkNo,
      year: yr,
      startDate: curMon,
      endDate: curSun,
      lessonWeek: isVacation ? null : lesWeekCount,
      period: period,
      isVacation: isVacation,
      vacationLabel: vacationLabel,
      holidays: holidays,
      special: special,
      dates: {
        ma: formatShort(curMon),
        wo: formatShort(curWed),
        vr: formatShort(curFri),
        range: formatShort(curMon) + ' – ' + formatShort(curFri) + ' ' + curFri.getFullYear()
      }
    });

    mon.setDate(mon.getDate() + 7);
  }
  return list;
}

var SCHOOL_WEEKS = buildSchoolWeeks();

// =========================================================
// 3. HUIDIGE WEEK DETECTEREN & VASTE SUPABASE OPSLAG
// =========================================================
function findCurrentWeekIndex() {
  var now = new Date();
  var todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0);

  for (var i = 0; i < SCHOOL_WEEKS.length; i++) {
    var w = SCHOOL_WEEKS[i];
    var startMid = new Date(w.startDate.getFullYear(), w.startDate.getMonth(), w.startDate.getDate(), 0, 0, 0);
    var endMid = new Date(w.endDate.getFullYear(), w.endDate.getMonth(), w.endDate.getDate(), 23, 59, 59);
    if (todayMid >= startMid && todayMid <= endMid) {
      return i;
    }
  }

  var currentIso = getISOWeekNumber(todayMid);
  for (var j = 0; j < SCHOOL_WEEKS.length; j++) {
    if (SCHOOL_WEEKS[j].weekNo === currentIso) {
      return j;
    }
  }
  return 0;
}

var DEFAULT_SUPABASE = {
  url: 'https://zusxpspppahpnnwehyly.supabase.co',
  anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp1c3hwc3BwcGFocG5ud2VoeWx5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU1NDA3MzgsImV4cCI6MjExMTExNjczOH0.HPSdk62AiHW6N2OL0d6O31taAecip4Lx1BntG8o6NTQ'
};

var CURRENT_WEEK_INDEX = findCurrentWeekIndex();
var STORAGE_KEY = 'np_jaarplanner_26_27_v3';
var SUPABASE_CONFIG_KEY = 'np_jaarplanner_supabase_cfg_v2';
var SUPABASE_TABLE = 'jaarplanning';
var memFallback = null;
var lessons = [];
var activeSubject = 'ALL';
var activeClass = 'ALL';
var currentView = 'year';
var focusWeekIndex = CURRENT_WEEK_INDEX;
var supabaseConfig = { url: DEFAULT_SUPABASE.url, anonKey: DEFAULT_SUPABASE.anonKey };
var syncState = 'local';

function setSyncStatus(state, customText) {
  syncState = state;
  var badge = document.getElementById('sync-status-badge');
  var label = document.getElementById('sync-status-text');
  if (!badge || !label) return;

  badge.classList.remove('synced', 'local', 'error');
  badge.classList.add(state);

  if (customText) {
    label.textContent = customText;
    return;
  }
  if (state === 'synced') label.textContent = 'Gesynchroniseerd met Supabase';
  else if (state === 'error') label.textContent = 'Foutmelding';
  else label.textContent = 'Alleen lokaal';
}

function loadSupabaseConfig() {
  var raw = null;
  try { raw = window.localStorage.getItem(SUPABASE_CONFIG_KEY); } catch (e) {}
  if (raw) {
    try {
      var parsed = JSON.parse(raw);
      var savedUrl = (parsed && parsed.url ? String(parsed.url) : '').trim().replace(/\/+$/, '');
      var savedKey = (parsed && parsed.anonKey ? String(parsed.anonKey) : '').trim();
      if (savedUrl && savedKey && savedKey.indexOf('eyJ') === 0) {
        supabaseConfig = { url: savedUrl, anonKey: savedKey };
        return;
      }
    } catch (e) {}
  }
  supabaseConfig = { url: DEFAULT_SUPABASE.url, anonKey: DEFAULT_SUPABASE.anonKey };
  persistSupabaseConfig();
}

function persistSupabaseConfig() {
  var payload = JSON.stringify(supabaseConfig);
  try { window.localStorage.setItem(SUPABASE_CONFIG_KEY, payload); } catch (e) {}
}

function hasSupabaseConfigured() {
  return Boolean(supabaseConfig.url && supabaseConfig.anonKey);
}

function getSupabaseHeaders(preferHeader) {
  var headers = {
    'apikey': supabaseConfig.anonKey,
    'Authorization': 'Bearer ' + supabaseConfig.anonKey,
    'Content-Type': 'application/json'
  };
  if (preferHeader) headers['Prefer'] = preferHeader;
  return headers;
}

function toSupabaseRow(lesson) {
  return {
    id: String(lesson.id),
    week_index: Number(lesson.weekIndex) || 0,
    day: String(lesson.day || ''),
    subject: String(lesson.subject || 'Algemeen'),
    payload: lesson,
    updated_at: new Date().toISOString()
  };
}

async function fetchLessonsFromSupabase() {
  if (!hasSupabaseConfigured()) return null;
  var endpoint = supabaseConfig.url + '/rest/v1/' + SUPABASE_TABLE + '?select=id,payload';
  var response = await fetch(endpoint, {
    method: 'GET',
    headers: getSupabaseHeaders()
  });
  if (!response.ok) {
    throw new Error('Supabase HTTP ' + response.status);
  }
  var rows = await response.json();
  if (!Array.isArray(rows)) return [];
  return rows
    .map(function(r) { return r && r.payload ? r.payload : null; })
    .filter(function(item) { return item && item.id; });
}

async function upsertLessonsToSupabase(lessonList) {
  if (!hasSupabaseConfigured()) {
    setSyncStatus('local');
    return;
  }
  var list = Array.isArray(lessonList) ? lessonList : lessons;
  if (!list.length) return;

  var endpoint = supabaseConfig.url + '/rest/v1/' + SUPABASE_TABLE + '?on_conflict=id';
  var rows = list.map(toSupabaseRow);

  try {
    var response = await fetch(endpoint, {
      method: 'POST',
      headers: getSupabaseHeaders('resolution=merge-duplicates,return=minimal'),
      body: JSON.stringify(rows)
    });
    if (!response.ok) {
      throw new Error('Supabase HTTP ' + response.status);
    }
    setSyncStatus('synced');
  } catch (err) {
    setSyncStatus('error');
    showToast('Foutmelding bij synchroniseren met Supabase');
  }
}

async function deleteLessonFromSupabase(lessonId) {
  if (!hasSupabaseConfigured() || !lessonId) return;
  var endpoint = supabaseConfig.url + '/rest/v1/' + SUPABASE_TABLE + '?id=eq.' + encodeURIComponent(String(lessonId));
  try {
    var response = await fetch(endpoint, {
      method: 'DELETE',
      headers: getSupabaseHeaders('return=minimal')
    });
    if (!response.ok) {
      throw new Error('Supabase HTTP ' + response.status);
    }
    setSyncStatus('synced');
  } catch (err) {
    setSyncStatus('error');
    showToast('Foutmelding bij verwijderen in Supabase');
  }
}

function openSupabaseModal() {
  document.getElementById('sb-url').value = supabaseConfig.url || '';
  document.getElementById('sb-key').value = supabaseConfig.anonKey || '';
  document.getElementById('supabase-modal').classList.remove('hidden');
}

function closeSupabaseModal() {
  document.getElementById('supabase-modal').classList.add('hidden');
}

async function saveSupabaseConfig(e) {
  if (e) e.preventDefault();
  supabaseConfig = {
    url: (document.getElementById('sb-url').value || '').trim().replace(/\/+$/, ''),
    anonKey: (document.getElementById('sb-key').value || '').trim()
  };
  persistSupabaseConfig();
  closeSupabaseModal();

  if (!hasSupabaseConfigured()) {
    setSyncStatus('local');
    showToast('Alleen lokale opslag actief');
    return;
  }

  setSyncStatus('local', 'Synchroniseren...');
  try {
    var remoteLessons = await fetchLessonsFromSupabase();
    if (remoteLessons && remoteLessons.length > 0) {
      lessons = remoteLessons;
      writeLocalLessons(lessons);
      renderApp();
      setSyncStatus('synced');
      showToast('Gesynchroniseerd met Supabase');
    } else {
      await upsertLessonsToSupabase(lessons);
      showToast('Lesblokken naar Supabase verzonden');
    }
  } catch (err) {
    setSyncStatus('error');
    showToast('Foutmelding bij verbinden met Supabase');
  }
}

function resetSupabaseConfig() {
  supabaseConfig = { url: DEFAULT_SUPABASE.url, anonKey: DEFAULT_SUPABASE.anonKey };
  persistSupabaseConfig();
  document.getElementById('sb-url').value = supabaseConfig.url;
  document.getElementById('sb-key').value = supabaseConfig.anonKey;
  saveSupabaseConfig();
}

function writeLocalLessons(list) {
  var str = JSON.stringify(list);
  memFallback = str;
  try { window.localStorage.setItem(STORAGE_KEY, str); } catch (e) {}
}

function generateDefaultLessons() {
  var arr = [];
  var seq = 1;
  SCHOOL_WEEKS.forEach(function(w) {
    if (w.isVacation) return;
    TIMETABLE.forEach(function(slot) {
      if (w.holidays[slot.day]) return;
      var title = '';
      var note = slot.defaultNote || '';
      var status = 'open';

      if (slot.slotId === 'wo-5' && PROJECT_TOPICS[w.weekNo]) {
        title = PROJECT_TOPICS[w.weekNo].title;
        note = PROJECT_TOPICS[w.weekNo].note;
        status = PROJECT_TOPICS[w.weekNo].status;
      }
      if (w.weekNo === 16 && w.year === 2027 && slot.slotId === 'ma-1') {
        title = 'Startshot Periode 4 (BBL)';
        status = 'prepared';
      }

      arr.push({
        id: 'les-' + w.index + '-' + slot.slotId + '-' + (seq++),
        weekIndex: w.index,
        slotId: slot.slotId,
        day: slot.day,
        time: slot.time,
        hours: slot.hours,
        subject: slot.subject,
        classes: slot.classes.slice(),
        title: title,
        note: note,
        url: '',
        status: status
      });
    });
  });
  return arr;
}

function loadLessons() {
  var raw = null;
  try { raw = window.localStorage.getItem(STORAGE_KEY); } catch (e) { raw = memFallback; }
  if (raw) {
    try {
      lessons = JSON.parse(raw);
      return;
    } catch (e) {}
  }
  lessons = generateDefaultLessons();
  writeLocalLessons(lessons);
}

function saveLessons(notify, changedItems) {
  writeLocalLessons(lessons);
  if (notify) showToast('Wijzigingen opgeslagen');

  if (hasSupabaseConfigured()) {
    var itemsToSync = Array.isArray(changedItems) && changedItems.length > 0 ? changedItems : lessons;
    upsertLessonsToSupabase(itemsToSync);
  } else {
    setSyncStatus('local');
  }
}

// =========================================================
// 4. SPRING NAAR HUIDIGE WEEK (DIRECT BIJ OPENEN & KNOP)
// =========================================================
function jumpToCurrentWeek(withToast) {
  CURRENT_WEEK_INDEX = findCurrentWeekIndex();
  focusWeekIndex = CURRENT_WEEK_INDEX;

  if (currentView === 'focus') {
    renderFocusView();
  } else {
    var periodSel = document.getElementById('period-select');
    if (periodSel && periodSel.value !== 'all') {
      periodSel.value = 'all';
      renderYearView();
    }
    var el = document.getElementById('week-card-' + CURRENT_WEEK_INDEX);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  if (withToast) {
    var curW = SCHOOL_WEEKS[CURRENT_WEEK_INDEX];
    showToast('In beeld week ' + curW.weekNo + ' (' + curW.dates.range + ')');
  }
}

// =========================================================
// 5. FILTERS & WEERGAVES RENDEREN
// =========================================================
function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getSubjectMeta(id) {
  for (var i = 0; i < SUBJECTS.length; i++) {
    if (SUBJECTS[i].id === id) return SUBJECTS[i];
  }
  return SUBJECTS[SUBJECTS.length - 1];
}

function renderFilterChips() {
  var subjEl = document.getElementById('subject-filters');
  subjEl.innerHTML = SUBJECTS.map(function(s) {
    var active = activeSubject === s.id;
    var style = active
      ? 'background:' + s.color + '; color:#FFFFFF; border-color:' + s.color + ';'
      : '';
    return '<button type="button" class="filter-chip" style="' + style + '" onclick="setSubject(\'' + s.id + '\')">' + esc(s.label) + '</button>';
  }).join('');

  var clsEl = document.getElementById('class-filters');
  var allCls = ['ALL'].concat(CLASSES);
  clsEl.innerHTML = allCls.map(function(c) {
    var label = c === 'ALL' ? 'Alle klassen' : c;
    var clsName = activeClass === c ? 'filter-chip active-class' : 'filter-chip';
    return '<button type="button" class="' + clsName + '" onclick="setClass(\'' + c + '\')">' + esc(label) + '</button>';
  }).join('');
}

function setSubject(id) {
  activeSubject = id;
  renderFilterChips();
  renderApp();
}

function setClass(id) {
  activeClass = id;
  renderFilterChips();
  renderApp();
}

function setView(view) {
  currentView = view;
  document.getElementById('btn-view-year').className = view === 'year' ? 'view-btn active' : 'view-btn';
  document.getElementById('btn-view-focus').className = view === 'focus' ? 'view-btn active' : 'view-btn';
  var focusBar = document.getElementById('focus-bar');
  if (view === 'focus') focusBar.classList.remove('hidden');
  else focusBar.classList.add('hidden');
  renderApp();
}

function jumpToPeriod(period) {
  if (currentView === 'focus') setView('year');
  renderApp();
  if (period !== 'all') {
    var sec = document.getElementById('period-' + period);
    if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function matchesFilter(lesson) {
  var q = (document.getElementById('search-input').value || '').toLowerCase().trim();
  var per = document.getElementById('period-select').value;

  if (per !== 'all') {
    var wk = SCHOOL_WEEKS[lesson.weekIndex];
    if (!wk || wk.period !== per) return false;
  }
  if (activeSubject !== 'ALL' && lesson.subject !== activeSubject) return false;
  if (activeClass !== 'ALL' && (!lesson.classes || lesson.classes.indexOf(activeClass) === -1)) return false;

  if (q) {
    var hay = [lesson.title, lesson.note, lesson.subject, (lesson.classes || []).join(' ')].join(' ').toLowerCase();
    if (hay.indexOf(q) === -1) return false;
  }
  return true;
}

function updateStats() {
  var filtered = lessons.filter(matchesFilter);
  var hrs = 0;
  var filled = 0;
  filtered.forEach(function(l) {
    hrs += Number(l.hours) || 0;
    if ((l.title && l.title.trim() !== '') || l.status === 'prepared' || l.status === 'done') {
      filled++;
    }
  });
  document.getElementById('stat-hours').textContent = hrs + ' uur';
  document.getElementById('stat-progress').textContent = filled + ' / ' + filtered.length;
}

function renderApp() {
  updateStats();
  if (currentView === 'year') renderYearView();
  else renderFocusView();
}

// =========================================================
// 6. JAAROVERZICHT & FOCUS WEERGAVE
// =========================================================
function renderYearView() {
  var container = document.getElementById('planner-container');
  var selectedPeriod = document.getElementById('period-select').value;
  var q = (document.getElementById('search-input').value || '').toLowerCase().trim();

  var periodTitles = {
    P1: 'Periode 1 • Week 36 t/m 45 (Aug – Nov 2026)',
    P2: 'Periode 2 • Week 46 t/m 3 (Nov 2026 – Jan 2027)',
    P3: 'Periode 3 • Week 4 t/m 13 (Jan – Apr 2027)',
    P4: 'Periode 4 • Week 14 t/m 23 (Apr – Jun 2027)',
    P5: 'Periode 5 en Zomer • Week 24 t/m 35 (Jun – Sep 2027)'
  };

  var periods = selectedPeriod === 'all' ? ['P1', 'P2', 'P3', 'P4', 'P5'] : [selectedPeriod];
  var html = '';

  periods.forEach(function(pKey) {
    var weeks = SCHOOL_WEEKS.filter(function(w) { return w.period === pKey; });
    html += '<section id="period-' + pKey + '" class="period-section">';
    html += '<div class="period-header"><span class="period-tag">' + pKey + '</span><h2>' + periodTitles[pKey] + '</h2></div>';
    html += '<div class="weeks-list">';

    weeks.forEach(function(w) {
      var isCurrent = (w.index === CURRENT_WEEK_INDEX);
      var wkLessons = lessons.filter(function(l) { return l.weekIndex === w.index && matchesFilter(l); });

      if (q && wkLessons.length === 0 && !w.isVacation && !isCurrent) return;

      if (w.isVacation) {
        html += '<div id="week-card-' + w.index + '" class="vacation-card' + (isCurrent ? ' is-current-week' : '') + '">' +
          '<div style="display:flex; align-items:center; gap:0.5rem;">' +
            '<span class="wk-num">Week ' + w.weekNo + '</span>' +
            (isCurrent ? '<span class="current-week-pill">Huidige week</span>' : '') +
            '<strong>' + esc(w.vacationLabel) + '</strong>' +
          '</div>' +
          '<span style="font-size:0.78rem; font-weight:700; color:#92400E;">' + esc(w.dates.range) + '</span>' +
        '</div>';
        return;
      }

      html += '<div id="week-card-' + w.index + '" class="week-card' + (isCurrent ? ' is-current-week' : '') + '">';
      html += '<div class="week-card-head">' +
        '<div class="week-badges">' +
          '<span class="wk-num">Wk ' + w.weekNo + '</span>' +
          '<span class="leswk-num">Leswk ' + w.lessonWeek + '</span>' +
          (isCurrent ? '<span class="current-week-pill">Huidige week</span>' : '') +
          '<span class="wk-date-range">' + esc(w.dates.range) + '</span>' +
          (w.special ? '<span class="special-pill">' + esc(w.special) + '</span>' : '') +
        '</div>' +
        '<div class="week-actions">' +
          '<button type="button" class="btn-mini" onclick="openFocusWeek(' + w.index + ')">Weekfocus</button>' +
          '<button type="button" class="btn-mini" onclick="openModal(' + w.index + ', \'wo\')">+ Extra</button>' +
        '</div>' +
      '</div>';

      html += '<div class="days-grid">' +
        renderDayCol(w, 'ma', 'Maandag', w.dates.ma, wkLessons) +
        renderDayCol(w, 'wo', 'Woensdag', w.dates.wo, wkLessons) +
        renderDayCol(w, 'vr', 'Vrijdag', w.dates.vr, wkLessons) +
      '</div>';

      html += '</div>';
    });

    html += '</div></section>';
  });

  container.innerHTML = html;
}

function renderDayCol(week, dayKey, dayName, dateStr, wkLessons) {
  if (week.holidays[dayKey]) {
    return '<div class="day-col holiday-col">' +
      '<div class="day-head"><span>' + dayName + '<span class="day-date">' + esc(dateStr) + '</span></span></div>' +
      '<div class="holiday-notice">' + esc(week.holidays[dayKey]) + '</div>' +
    '</div>';
  }

  var dayLessons = wkLessons
    .filter(function(l) { return l.day === dayKey; })
    .sort(function(a, b) { return (a.time || '').localeCompare(b.time || ''); });

  var cardsHtml = dayLessons.length === 0
    ? '<div style="font-size:0.75rem; color:#9CA3AF; font-style:italic; padding:0.4rem 0;">Geen lessen binnen filter</div>'
    : dayLessons.map(renderLessonCard).join('');

  return '<div class="day-col">' +
    '<div class="day-head">' +
      '<span>' + dayName + '<span class="day-date">' + esc(dateStr) + '</span></span>' +
      '<button type="button" class="icon-btn" onclick="openModal(' + week.index + ', \'' + dayKey + '\')" title="Extra activiteit">+</button>' +
    '</div>' +
    '<div class="lessons-stack">' + cardsHtml + '</div>' +
  '</div>';
}

function renderLessonCard(les) {
  var meta = getSubjectMeta(les.subject);
  var hasTitle = les.title && les.title.trim() !== '';
  var isDone = les.status === 'done';
  var isPrepared = les.status === 'prepared';

  var cardClass = 'lesson-card';
  if (isDone) cardClass += ' status-done';
  else if (isPrepared) cardClass += ' status-prepared';

  var dotColor = isDone ? '#10B981' : ((isPrepared || hasTitle) ? '#FFD100' : '#D1D5DB');
  var statusTag = isDone
    ? '<span class="status-pill-tag done">Gegeven</span>'
    : (isPrepared ? '<span class="status-pill-tag prepared">Voorbereid</span>' : '');

  var clsBadges = (les.classes || []).map(function(c) {
    return '<span class="cls-badge">' + esc(c) + '</span>';
  }).join('');

  var titleHtml = hasTitle
    ? '<div class="lesson-title" onclick="editLesson(\'' + les.id + '\')">' + esc(les.title) + '</div>'
    : '<div class="lesson-placeholder" onclick="editLesson(\'' + les.id + '\')">Klik om onderwerp in te vullen...</div>';

  return '<div class="' + cardClass + '" style="border-left-color:' + meta.color + ';">' +
    '<div class="lesson-top">' +
      '<span><span class="status-dot" style="background:' + dotColor + ';"></span>' + esc(les.time || '') + (les.hours === 2 ? ' (2u)' : '') + statusTag + '</span>' +
      '<div class="lesson-actions">' +
        '<button type="button" class="icon-btn" onclick="copyToNextWeek(\'' + les.id + '\')" title="Zet door naar volgende lesweek">Doorzetten</button>' +
        '<button type="button" class="icon-btn" onclick="editLesson(\'' + les.id + '\')" title="Bewerken">Bewerk</button>' +
      '</div>' +
    '</div>' +
    '<div class="badges-wrap">' +
      '<span class="subj-badge" style="background:' + meta.bg + '; color:' + meta.text + ';">' + esc(les.subject) + '</span>' +
      clsBadges +
    '</div>' +
    titleHtml +
    (les.note ? '<div class="lesson-note">' + esc(les.note) + '</div>' : '') +
    (les.url ? '<a class="lesson-link" href="' + esc(les.url) + '" target="_blank" rel="noopener noreferrer">Open lesmateriaal ↗</a>' : '') +
  '</div>';
}

function renderFocusView() {
  var w = SCHOOL_WEEKS[focusWeekIndex];
  var isCurrent = (w.index === CURRENT_WEEK_INDEX);
  document.getElementById('focus-title').innerHTML = (w.isVacation ? 'Week ' + w.weekNo + ' • ' + esc(w.vacationLabel) : 'Week ' + w.weekNo + ' • Lesweek ' + w.lessonWeek) +
    (isCurrent ? ' <span class="current-week-pill" style="margin-left:0.4rem;">Huidige week</span>' : '');
  document.getElementById('focus-dates').textContent = w.dates.range + ' (' + w.period + ')';
  document.getElementById('focus-week-select').value = focusWeekIndex;

  var container = document.getElementById('planner-container');
  if (w.isVacation) {
    container.innerHTML = '<div class="vacation-card" style="padding:2rem; justify-content:center; text-align:center;"><div><h3>' + esc(w.vacationLabel) + '</h3><p>' + esc(w.dates.range) + '</p></div></div>';
    return;
  }

  var wkLessons = lessons.filter(function(l) { return l.weekIndex === w.index && matchesFilter(l); });
  container.innerHTML = '<div class="week-card' + (isCurrent ? ' is-current-week' : '') + '">' +
    '<div class="days-grid">' +
      renderDayCol(w, 'ma', 'Maandag', w.dates.ma, wkLessons) +
      renderDayCol(w, 'wo', 'Woensdag', w.dates.wo, wkLessons) +
      renderDayCol(w, 'vr', 'Vrijdag', w.dates.vr, wkLessons) +
    '</div>' +
  '</div>';
}

function openFocusWeek(idx) {
  focusWeekIndex = idx;
  setView('focus');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function changeFocusWeek(delta) {
  var next = focusWeekIndex + delta;
  if (next >= 0 && next < SCHOOL_WEEKS.length) {
    focusWeekIndex = next;
    renderFocusView();
  }
}

function selectFocusWeek(idx) {
  focusWeekIndex = idx;
  renderFocusView();
}

// =========================================================
// 7. DOORSCHUIVEN & BEWERKEN MODAL
// =========================================================
function copyToNextWeek(id) {
  var src = lessons.find(function(l) { return l.id === id; });
  if (!src) return;

  var targetIdx = src.weekIndex + 1;
  while (targetIdx < SCHOOL_WEEKS.length) {
    var cand = SCHOOL_WEEKS[targetIdx];
    if (!cand.isVacation && !cand.holidays[src.day]) break;
    targetIdx++;
  }

  if (targetIdx >= SCHOOL_WEEKS.length) {
    showToast('Einde van schooljaar bereikt');
    return;
  }

  var targetLesson = null;
  var existing = lessons.find(function(l) {
    return l.weekIndex === targetIdx && l.day === src.day && (src.slotId ? l.slotId === src.slotId : l.subject === src.subject);
  });

  if (existing) {
    existing.title = src.title;
    existing.note = src.note;
    existing.url = src.url;
    existing.status = src.status === 'done' ? 'prepared' : src.status;
    targetLesson = existing;
  } else {
    targetLesson = {
      id: 'les-' + Date.now(),
      weekIndex: targetIdx,
      day: src.day,
      time: src.time,
      hours: src.hours,
      subject: src.subject,
      classes: src.classes.slice(),
      title: src.title,
      note: src.note,
      url: src.url,
      status: 'prepared'
    };
    lessons.push(targetLesson);
  }

  saveLessons(false, [targetLesson]);
  renderApp();
  showToast('Doorgezet naar week ' + SCHOOL_WEEKS[targetIdx].weekNo);
}

function openModal(wkIdx, dayKey) {
  document.getElementById('lesson-form').reset();
  document.getElementById('edit-id').value = '';
  document.getElementById('modal-title').textContent = 'Extra les of activiteit';
  document.getElementById('btn-delete').style.display = 'none';
  document.getElementById('form-week').value = (wkIdx !== undefined && wkIdx !== null) ? wkIdx : CURRENT_WEEK_INDEX;
  document.getElementById('form-day').value = dayKey || 'wo';
  document.getElementById('form-status').value = 'prepared';

  var cbs = document.querySelectorAll('input[name="cls-cb"]');
  cbs.forEach(function(cb) { cb.checked = (activeClass !== 'ALL' && cb.value === activeClass); });

  document.getElementById('lesson-modal').classList.remove('hidden');
}

function editLesson(id) {
  var les = lessons.find(function(l) { return l.id === id; });
  if (!les) return;

  document.getElementById('edit-id').value = les.id;
  document.getElementById('modal-title').textContent = 'Lesblok bewerken';
  document.getElementById('btn-delete').style.display = 'inline-block';
  document.getElementById('form-week').value = les.weekIndex;
  document.getElementById('form-day').value = les.day;
  document.getElementById('form-subject').value = les.subject;
  document.getElementById('form-time').value = les.time || '';
  document.getElementById('form-hours').value = String(les.hours !== undefined ? les.hours : 1);
  document.getElementById('form-status').value = les.status || 'open';
  document.getElementById('form-title').value = les.title || '';
  document.getElementById('form-note').value = les.note || '';
  document.getElementById('form-url').value = les.url || '';

  var cbs = document.querySelectorAll('input[name="cls-cb"]');
  cbs.forEach(function(cb) { cb.checked = (les.classes || []).indexOf(cb.value) !== -1; });

  document.getElementById('lesson-modal').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('lesson-modal').classList.add('hidden');
}

function saveLesson(e) {
  e.preventDefault();
  var id = document.getElementById('edit-id').value;
  var selectedCls = [];
  document.querySelectorAll('input[name="cls-cb"]:checked').forEach(function(cb) { selectedCls.push(cb.value); });

  var data = {
    weekIndex: parseInt(document.getElementById('form-week').value, 10),
    day: document.getElementById('form-day').value,
    subject: document.getElementById('form-subject').value,
    time: document.getElementById('form-time').value.trim(),
    hours: parseInt(document.getElementById('form-hours').value, 10) || 0,
    status: document.getElementById('form-status').value,
    classes: selectedCls,
    title: document.getElementById('form-title').value.trim(),
    note: document.getElementById('form-note').value.trim(),
    url: document.getElementById('form-url').value.trim()
  };

  var savedRecord = null;
  if (id) {
    var idx = lessons.findIndex(function(l) { return l.id === id; });
    if (idx !== -1) {
      for (var k in data) lessons[idx][k] = data[k];
      savedRecord = lessons[idx];
    }
  } else {
    data.id = 'les-' + Date.now();
    lessons.push(data);
    savedRecord = data;
  }

  saveLessons(true, savedRecord ? [savedRecord] : lessons);
  closeModal();
  renderApp();
}

function deleteLesson() {
  var id = document.getElementById('edit-id').value;
  if (!id) return;
  lessons = lessons.filter(function(l) { return l.id !== id; });
  writeLocalLessons(lessons);
  deleteLessonFromSupabase(id);
  closeModal();
  renderApp();
  showToast('Lesblok verwijderd');
}

function exportBackup() {
  var blob = new Blob([JSON.stringify(lessons, null, 2)], { type: 'application/json' });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url;
  a.download = 'jaarplanner-2026-2027-backup.json';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('Backup gedownload');
}

function showToast(msg) {
  var el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(function() { el.classList.remove('show'); }, 2400);
}

// =========================================================
// 8. INITIALISATIE BIJ LADEN
// =========================================================
async function init() {
  loadSupabaseConfig();
  loadLessons();
  setSyncStatus('local', 'Verbinden...');
  renderFilterChips();

  var opts = SCHOOL_WEEKS.map(function(w) {
    var lbl = w.isVacation
      ? 'Week ' + w.weekNo + ' (' + w.dates.range + ') - ' + w.vacationLabel
      : 'Week ' + w.weekNo + ' - Lesweek ' + w.lessonWeek + ' (' + w.dates.range + ')';
    return '<option value="' + w.index + '">' + esc(lbl) + '</option>';
  }).join('');
  document.getElementById('form-week').innerHTML = opts;
  document.getElementById('focus-week-select').innerHTML = opts;

  document.getElementById('form-classes').innerHTML = CLASSES.map(function(c) {
    return '<label class="cls-check-label"><input type="checkbox" name="cls-cb" value="' + c + '"><span>' + c + '</span></label>';
  }).join('');

  var activeW = SCHOOL_WEEKS[CURRENT_WEEK_INDEX];
  document.getElementById('header-active-week').textContent = 'Actieve week ' + activeW.weekNo + ' (' + activeW.dates.range + ')';

  renderApp();

  if (hasSupabaseConfigured()) {
    try {
      var remoteLessons = await fetchLessonsFromSupabase();
      if (remoteLessons && remoteLessons.length > 0) {
        lessons = remoteLessons;
        writeLocalLessons(lessons);
        renderApp();
      } else if (lessons && lessons.length > 0) {
        await upsertLessonsToSupabase(lessons);
      }
      setSyncStatus('synced');
    } catch (err) {
      setSyncStatus('error');
    }
  }

  setTimeout(function() {
    var el = document.getElementById('week-card-' + CURRENT_WEEK_INDEX);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, 120);
}

init();
