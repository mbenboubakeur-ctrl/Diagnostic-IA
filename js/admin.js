/* ================================================================
   admin.js — Tableau de bord Admin
   Diagnostic IA responsable PME — Printemps numérique
================================================================ */

'use strict';

// ── Configuration ─────────────────────────────────────────────────
const ADMIN_PASSWORD = 'pnum2026!';  // Mot de passe admin
const PAGE_SIZE      = 15;

// ── State admin ───────────────────────────────────────────────────
let allData        = [];
let filteredData   = [];
let currentPage    = 1;
let charts         = {};
let searchTimeout  = null;

// ── Auth ──────────────────────────────────────────────────────────
function handleLogin(e) {
  e.preventDefault();
  const pw  = document.getElementById('login-password').value;
  const err = document.getElementById('login-error');

  if (pw === ADMIN_PASSWORD) {
    sessionStorage.setItem('admin_auth', '1');
    document.getElementById('login-screen').style.display    = 'none';
    document.getElementById('admin-dashboard').style.display = 'flex';
    initDashboard();
  } else {
    err.textContent = 'Mot de passe incorrect. Veuillez réessayer.';
    document.getElementById('login-password').value = '';
  }
}

function logout() {
  sessionStorage.removeItem('admin_auth');
  document.getElementById('admin-dashboard').style.display = 'none';
  document.getElementById('login-screen').style.display    = 'flex';
  document.getElementById('login-password').value = '';
  document.getElementById('login-error').textContent = '';
}

function togglePw() {
  const input = document.getElementById('login-password');
  const icon  = document.getElementById('pw-eye');
  if (input.type === 'password') {
    input.type = 'text';
    icon.className = 'fas fa-eye-slash';
  } else {
    input.type = 'password';
    icon.className = 'fas fa-eye';
  }
}

// ── Init ──────────────────────────────────────────────────────────
async function initDashboard() {
  await loadAllData();
  applyFilters();
}

async function loadAllData() {
  try {
    // ← Appel Supabase au lieu de tables/responses
    allData = await sbGetAll();
  } catch (err) {
    console.error('Erreur de chargement :', err);
    showToast('Erreur lors du chargement des données.');
  }
}

// ── Filtres ───────────────────────────────────────────────────────
function applyFilters() {
  const size     = document.getElementById('filter-size').value;
  const sector   = document.getElementById('filter-sector').value;
  const adoption = document.getElementById('filter-adoption').value;

  filteredData = allData.filter(r => {
    if (size     && r.organization_size !== size)    return false;
    if (sector   && r.sector !== sector)             return false;
    if (adoption && r.ai_adoption_level !== adoption) return false;
    return true;
  });

  currentPage = 1;
  renderAll();
}

function resetFilters() {
  document.getElementById('filter-size').value     = '';
  document.getElementById('filter-sector').value   = '';
  document.getElementById('filter-adoption').value = '';
  applyFilters();
}

async function refreshData() {
  showToast('Actualisation en cours…');
  await loadAllData();
  applyFilters();
  showToast('Données actualisées ✓');
}

// ── Rendu global ──────────────────────────────────────────────────
function renderAll() {
  renderKPIs();
  renderCharts();
  renderFreqLists();
  renderOpenResponses();
  renderResponsesTable();
}

// ── KPIs ──────────────────────────────────────────────────────────
function renderKPIs() {
  const total     = filteredData.length;
  const discovery = filteredData.filter(r => r.generated_profile === 'Découverte').length;
  const experiment= filteredData.filter(r => r.generated_profile === 'Expérimentation').length;
  const advanced  = filteredData.filter(r =>
    r.generated_profile === 'Structuration' ||
    r.generated_profile === 'Passage à l\'échelle'
  ).length;

  setText('kpi-total',      total);
  setText('kpi-discovery',  discovery);
  setText('kpi-experiment', experiment);
  setText('kpi-scaling',    advanced);
}

// ── Charts ────────────────────────────────────────────────────────
const CHART_COLORS = {
  green:   '#6FBF4A',
  dark:    '#0B0D0C',
  blue:    '#4A9EBF',
  orange:  '#BF8A4A',
  purple:  '#9A4ABF',
  red:     '#BF4A4A',
  teal:    '#4ABFB0',
  yellow:  '#BFB74A',
  pink:    '#BF4A8A',
};

const PROFILE_COLORS = {
  'Découverte':         '#4A9EBF',
  'Expérimentation':    '#6FBF4A',
  'Structuration':      '#BF8A4A',
  'Passage à l\'échelle': '#9A4ABF',
};

function countBy(data, key) {
  const counts = {};
  data.forEach(r => {
    const val = r[key] || 'Non précisé';
    counts[val] = (counts[val] || 0) + 1;
  });
  return counts;
}

function countArrayField(data, key) {
  const counts = {};
  data.forEach(r => {
    const arr = r[key];
    if (!Array.isArray(arr)) return;
    arr.forEach(v => {
      counts[v] = (counts[v] || 0) + 1;
    });
  });
  return counts;
}

function destroyChart(id) {
  if (charts[id]) {
    charts[id].destroy();
    delete charts[id];
  }
}

function renderCharts() {
  renderAdoptionChart();
  renderSectorChart();
  renderSizeChart();
  renderPriorityChart();
  renderProfilesChart();
  renderProfileSectorChart();
}

function renderAdoptionChart() {
  destroyChart('adoption');
  const counts = countBy(filteredData, 'ai_adoption_level');
  const labels = Object.keys(counts);
  const values = Object.values(counts);
  const ctx = document.getElementById('chart-adoption');
  if (!ctx) return;
  charts['adoption'] = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{
        data: values,
        backgroundColor: [
          CHART_COLORS.blue, CHART_COLORS.green, CHART_COLORS.orange,
          CHART_COLORS.purple, CHART_COLORS.teal
        ],
        borderWidth: 2,
        borderColor: '#fff',
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom', labels: { font: { size: 11 }, padding: 12 } }
      }
    }
  });
}

function renderSectorChart() {
  destroyChart('sector');
  const counts = countBy(filteredData, 'sector');
  const sorted = sortCounts(counts);
  const ctx = document.getElementById('chart-sector');
  if (!ctx) return;
  charts['sector'] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: sorted.map(s => truncate(s[0], 20)),
      datasets: [{
        data: sorted.map(s => s[1]),
        backgroundColor: CHART_COLORS.green,
        borderRadius: 6,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: 'y',
      plugins: { legend: { display: false } },
      scales: {
        x: { beginAtZero: true, ticks: { stepSize: 1 } },
        y: { ticks: { font: { size: 11 } } }
      }
    }
  });
}

function renderSizeChart() {
  destroyChart('size');
  const order = [
    '1 à 5 employés', '6 à 19 employés', '20 à 49 employés',
    '50 à 99 employés', '100 employés et plus'
  ];
  const counts = countBy(filteredData, 'organization_size');
  const labels = order.filter(o => counts[o] !== undefined);
  const values = labels.map(l => counts[l] || 0);
  const ctx = document.getElementById('chart-size');
  if (!ctx) return;
  charts['size'] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels.map(l => truncate(l, 18)),
      datasets: [{
        data: values,
        backgroundColor: CHART_COLORS.teal,
        borderRadius: 6,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, ticks: { stepSize: 1 } },
        x: { ticks: { font: { size: 11 } } }
      }
    }
  });
}

function renderPriorityChart() {
  destroyChart('priority');
  const counts = countBy(filteredData, 'priority_action');
  const sorted = sortCounts(counts);
  const ctx = document.getElementById('chart-priority');
  if (!ctx) return;
  charts['priority'] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: sorted.map(s => truncate(s[0], 22)),
      datasets: [{
        data: sorted.map(s => s[1]),
        backgroundColor: CHART_COLORS.orange,
        borderRadius: 6,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: 'y',
      plugins: { legend: { display: false } },
      scales: {
        x: { beginAtZero: true, ticks: { stepSize: 1 } },
        y: { ticks: { font: { size: 11 } } }
      }
    }
  });
}

function renderProfilesChart() {
  destroyChart('profiles');
  const counts = countBy(filteredData, 'generated_profile');
  const labels = Object.keys(counts);
  const values = Object.values(counts);
  const ctx = document.getElementById('chart-profiles');
  if (!ctx) return;
  charts['profiles'] = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{
        data: values,
        backgroundColor: labels.map(l => PROFILE_COLORS[l] || CHART_COLORS.green),
        borderWidth: 2,
        borderColor: '#fff',
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom', labels: { font: { size: 12 }, padding: 14 } }
      }
    }
  });
}

function renderProfileSectorChart() {
  destroyChart('profile-sector');
  const profileKeys = ['Découverte', 'Expérimentation', 'Structuration', 'Passage à l\'échelle'];
  const sectors     = [...new Set(filteredData.map(r => r.sector).filter(Boolean))].slice(0, 10);

  const datasets = profileKeys.map(pk => ({
    label: pk,
    data: sectors.map(s => filteredData.filter(r => r.sector === s && r.generated_profile === pk).length),
    backgroundColor: PROFILE_COLORS[pk] || '#ccc',
    borderRadius: 4,
  }));

  const ctx = document.getElementById('chart-profile-sector');
  if (!ctx) return;
  charts['profile-sector'] = new Chart(ctx, {
    type: 'bar',
    data: { labels: sectors.map(s => truncate(s, 18)), datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom', labels: { font: { size: 11 }, padding: 10 } }
      },
      scales: {
        x: { stacked: false, ticks: { font: { size: 10 } } },
        y: { beginAtZero: true, ticks: { stepSize: 1 } }
      }
    }
  });
}

// ── Frequency lists ───────────────────────────────────────────────
function renderFreqLists() {
  renderFreqList('barriers-list',  countArrayField(filteredData, 'main_barriers'),    10);
  renderFreqList('risks-list',     countArrayField(filteredData, 'perceived_risks'),  10);
  renderFreqList('tools-list',     countArrayField(filteredData, 'useful_tools'),     10);
  renderFreqList('usecases-list',  countArrayField(filteredData, 'ai_use_cases'),     10);
}

function renderFreqList(containerId, counts, topN) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const sorted = sortCounts(counts).slice(0, topN);
  const max    = sorted.length > 0 ? sorted[0][1] : 1;

  if (sorted.length === 0) {
    el.innerHTML = '<div class="empty-state">Aucune donnée disponible.</div>';
    return;
  }

  el.innerHTML = sorted.map(([label, count]) => {
    const pct = Math.round((count / max) * 100);
    const total = filteredData.length || 1;
    return `
      <div class="freq-item">
        <div class="freq-header">
          <span class="freq-label">${escHtml(label)}</span>
          <span class="freq-count">${count} (${Math.round(count/total*100)}%)</span>
        </div>
        <div class="freq-bar-wrap">
          <div class="freq-bar" style="width:${pct}%"></div>
        </div>
      </div>`;
  }).join('');
}

// ── Open responses ────────────────────────────────────────────────
let allOpenResponses = [];

function renderOpenResponses() {
  allOpenResponses = filteredData.filter(r => r.concrete_needs_text && r.concrete_needs_text.trim());
  displayOpenResponses(allOpenResponses);
}

function displayOpenResponses(data) {
  const el = document.getElementById('open-responses-list');
  if (!el) return;
  if (data.length === 0) {
    el.innerHTML = '<div class="empty-state">Aucune réponse ouverte disponible.</div>';
    return;
  }
  el.innerHTML = data.map(r => `
    <div class="open-response-item">
      <div class="open-response-meta">
        ${escHtml(r.first_name || '')} ${escHtml(r.last_name || '')} — ${escHtml(r.organization || '')} 
        · ${escHtml(r.sector || '')} · ${formatDate(r.created_at)}
      </div>
      <div class="open-response-text">${escHtml(r.concrete_needs_text)}</div>
    </div>`
  ).join('');
}

function filterOpenResponses() {
  const q = document.getElementById('search-open').value.toLowerCase();
  const filtered = allOpenResponses.filter(r =>
    (r.concrete_needs_text || '').toLowerCase().includes(q) ||
    (r.organization || '').toLowerCase().includes(q)
  );
  displayOpenResponses(filtered);
}

// ── Responses table ───────────────────────────────────────────────
let tableData = [];

function renderResponsesTable() {
  tableData = [...filteredData];
  currentPage = 1;
  displayTablePage();
}

function filterResponsesTable() {
  const q = document.getElementById('search-responses').value.toLowerCase();
  tableData = filteredData.filter(r =>
    (r.first_name    || '').toLowerCase().includes(q) ||
    (r.last_name     || '').toLowerCase().includes(q) ||
    (r.organization  || '').toLowerCase().includes(q) ||
    (r.email         || '').toLowerCase().includes(q) ||
    (r.sector        || '').toLowerCase().includes(q)
  );
  currentPage = 1;
  displayTablePage();
}

function displayTablePage() {
  const start  = (currentPage - 1) * PAGE_SIZE;
  const end    = start + PAGE_SIZE;
  const page   = tableData.slice(start, end);
  const tbody  = document.getElementById('responses-tbody');
  const label  = document.getElementById('response-count-label');

  if (label) label.textContent = `${tableData.length} réponse${tableData.length !== 1 ? 's' : ''}`;

  if (!tbody) return;
  if (page.length === 0) {
    tbody.innerHTML = '<tr><td colspan="9" style="text-align:center;color:#8E9490;padding:32px;">Aucune réponse.</td></tr>';
    renderPagination();
    return;
  }

  tbody.innerHTML = page.map(r => `
    <tr>
      <td>${formatDate(r.created_at)}</td>
      <td>${escHtml(r.first_name || '')}</td>
      <td>${escHtml(r.last_name  || '')}</td>
      <td title="${escHtml(r.organization || '')}">${escHtml(truncate(r.organization || '', 18))}</td>
      <td>${escHtml(r.sector || '')}</td>
      <td>${escHtml(r.organization_size || '')}</td>
      <td title="${escHtml(r.ai_adoption_level || '')}">${escHtml(truncate(r.ai_adoption_level || '', 22))}</td>
      <td>${profileBadge(r.generated_profile)}</td>
      <td title="${escHtml(r.priority_action || '')}">${escHtml(truncate(r.priority_action || '', 22))}</td>
    </tr>`
  ).join('');

  renderPagination();
}

function renderPagination() {
  const totalPages = Math.ceil(tableData.length / PAGE_SIZE);
  const el = document.getElementById('table-pagination');
  if (!el || totalPages <= 1) { if (el) el.innerHTML = ''; return; }

  let html = '';
  for (let i = 1; i <= totalPages; i++) {
    html += `<button class="page-btn${i === currentPage ? ' active' : ''}" onclick="gotoPage(${i})">${i}</button>`;
  }
  el.innerHTML = html;
}

function gotoPage(n) {
  currentPage = n;
  displayTablePage();
}

// ── Profile badge ─────────────────────────────────────────────────
function profileBadge(profile) {
  const map = {
    'Découverte':           'badge-discovery',
    'Expérimentation':      'badge-experiment',
    'Structuration':        'badge-structure',
    'Passage à l\'échelle': 'badge-scale',
  };
  const cls = map[profile] || '';
  return `<span class="profile-badge ${cls}">${escHtml(profile || '—')}</span>`;
}

// ── Sections navigation ───────────────────────────────────────────
function showSection(name, navEl) {
  document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  const el = document.getElementById(`section-${name}`);
  if (el) el.classList.add('active');
  if (navEl) navEl.classList.add('active');

  document.getElementById('section-title').textContent = navEl ? navEl.textContent.trim() : '';

  // Prevent default navigation
  event && event.preventDefault();

  // Close sidebar on mobile
  document.getElementById('sidebar').classList.remove('open');
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

// ── Export CSV ────────────────────────────────────────────────────
function exportFullCSV() {
  if (filteredData.length === 0) { showToast('Aucune donnée à exporter.'); return; }

  const headers = [
    'ID', 'Date', 'Prénom', 'Nom', 'Organisation', 'Fonction', 'Courriel', 'Téléphone',
    'Taille organisation', 'Secteur', 'Niveau adoption IA', 'Usages IA', 'Freins principaux',
    'Risques perçus', 'Besoins (texte libre)', 'Outils utiles', 'Priorité action',
    'Profil généré', 'Consentement', 'Veut le guide', 'Veut infos charte'
  ];

  const rows = filteredData.map(r => [
    r.id || '',
    formatDate(r.created_at),
    r.first_name || '',
    r.last_name  || '',
    r.organization || '',
    r.role || '',
    r.email || '',
    r.phone || '',
    r.organization_size || '',
    r.sector || '',
    r.ai_adoption_level || '',
    arrayToCSV(r.ai_use_cases),
    arrayToCSV(r.main_barriers),
    arrayToCSV(r.perceived_risks),
    r.concrete_needs_text || '',
    arrayToCSV(r.useful_tools),
    r.priority_action || '',
    r.generated_profile || '',
    r.consent_given ? 'Oui' : 'Non',
    r.wants_guide ? 'Oui' : 'Non',
    r.wants_charter_news ? 'Oui' : 'Non',
  ]);

  downloadCSV([headers, ...rows], 'diagnostic-ia-pme-complet.csv');
  showToast('Export CSV téléchargé ✓');
}

function exportSummaryCSV() {
  const rows = [];
  rows.push(['Indicateur', 'Valeur', 'Nombre', 'Pourcentage']);
  rows.push(['Total répondants', '', filteredData.length, '100%']);
  rows.push([]);

  // Profils
  rows.push(['=== PROFILS GÉNÉRÉS ===']);
  const profileCounts = countBy(filteredData, 'generated_profile');
  sortCounts(profileCounts).forEach(([k, v]) => {
    rows.push(['Profil', k, v, pct(v, filteredData.length)]);
  });
  rows.push([]);

  // Secteurs
  rows.push(['=== SECTEURS ===']);
  sortCounts(countBy(filteredData, 'sector')).forEach(([k, v]) => {
    rows.push(['Secteur', k, v, pct(v, filteredData.length)]);
  });
  rows.push([]);

  // Tailles
  rows.push(['=== TAILLES ORGANISATION ===']);
  sortCounts(countBy(filteredData, 'organization_size')).forEach(([k, v]) => {
    rows.push(['Taille', k, v, pct(v, filteredData.length)]);
  });
  rows.push([]);

  // Adoption IA
  rows.push(['=== ADOPTION IA ===']);
  sortCounts(countBy(filteredData, 'ai_adoption_level')).forEach(([k, v]) => {
    rows.push(['Niveau adoption', k, v, pct(v, filteredData.length)]);
  });
  rows.push([]);

  // Freins
  rows.push(['=== FREINS PRINCIPAUX ===']);
  sortCounts(countArrayField(filteredData, 'main_barriers')).forEach(([k, v]) => {
    rows.push(['Frein', k, v, pct(v, filteredData.length)]);
  });
  rows.push([]);

  // Risques
  rows.push(['=== RISQUES PERÇUS ===']);
  sortCounts(countArrayField(filteredData, 'perceived_risks')).forEach(([k, v]) => {
    rows.push(['Risque', k, v, pct(v, filteredData.length)]);
  });
  rows.push([]);

  // Outils
  rows.push(['=== OUTILS DEMANDÉS ===']);
  sortCounts(countArrayField(filteredData, 'useful_tools')).forEach(([k, v]) => {
    rows.push(['Outil', k, v, pct(v, filteredData.length)]);
  });
  rows.push([]);

  // Priorités
  rows.push(['=== PRIORITÉS D\'ACTION ===']);
  sortCounts(countBy(filteredData, 'priority_action')).forEach(([k, v]) => {
    rows.push(['Priorité', k, v, pct(v, filteredData.length)]);
  });

  downloadCSV(rows, 'diagnostic-ia-pme-resume-stats.csv');
  showToast('Résumé statistique téléchargé ✓');
}

function exportOpenResponsesCSV() {
  const open = filteredData.filter(r => r.concrete_needs_text && r.concrete_needs_text.trim());
  if (open.length === 0) { showToast('Aucune réponse ouverte à exporter.'); return; }

  const headers = ['Date', 'Prénom', 'Nom', 'Organisation', 'Secteur', 'Profil', 'Besoins (texte libre)'];
  const rows = open.map(r => [
    formatDate(r.created_at),
    r.first_name || '',
    r.last_name  || '',
    r.organization || '',
    r.sector || '',
    r.generated_profile || '',
    r.concrete_needs_text || '',
  ]);

  downloadCSV([headers, ...rows], 'diagnostic-ia-pme-reponses-ouvertes.csv');
  showToast('Réponses ouvertes téléchargées ✓');
}

function exportSubscribersCSV() {
  const subs = filteredData.filter(r => r.wants_guide || r.wants_charter_news);
  if (subs.length === 0) { showToast('Aucun abonné pour l\'instant.'); return; }

  const headers = ['Date', 'Prénom', 'Nom', 'Courriel', 'Organisation', 'Secteur', 'Guide demandé', 'Infos charte'];
  const rows = subs.map(r => [
    formatDate(r.created_at),
    r.first_name || '',
    r.last_name  || '',
    r.email || '',
    r.organization || '',
    r.sector || '',
    r.wants_guide ? 'Oui' : 'Non',
    r.wants_charter_news ? 'Oui' : 'Non',
  ]);

  downloadCSV([headers, ...rows], 'diagnostic-ia-pme-abonnes.csv');
  showToast('Liste des abonnés téléchargée ✓');
}

// ── CSV helpers ───────────────────────────────────────────────────
function downloadCSV(rows, filename) {
  const BOM     = '\uFEFF'; // UTF-8 BOM pour Excel
  const content = BOM + rows.map(row =>
    row.map(cell => {
      const str = String(cell === null || cell === undefined ? '' : cell);
      // Échapper les guillemets et entourer de guillemets si nécessaire
      if (str.includes(',') || str.includes('"') || str.includes('\n') || str.includes('\r')) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    }).join(',')
  ).join('\r\n');

  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function arrayToCSV(arr) {
  if (!Array.isArray(arr)) return '';
  return arr.join(' | ');
}

// ── Utilitaires ───────────────────────────────────────────────────
function sortCounts(countsObj) {
  return Object.entries(countsObj).sort((a, b) => b[1] - a[1]);
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function formatDate(ts) {
  if (!ts) return '—';
  const d = new Date(typeof ts === 'number' ? ts : ts);
  if (isNaN(d)) return '—';
  return d.toLocaleDateString('fr-CA', { year: 'numeric', month: '2-digit', day: '2-digit' });
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function truncate(str, n) {
  if (!str) return '';
  return str.length > n ? str.slice(0, n) + '…' : str;
}

function pct(n, total) {
  if (!total) return '0%';
  return `${Math.round(n / total * 100)}%`;
}

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.style.display = 'block';
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => { t.style.display = 'none'; }, 3000);
}

// ── Démarrage ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  if (sessionStorage.getItem('admin_auth') === '1') {
    document.getElementById('login-screen').style.display    = 'none';
    document.getElementById('admin-dashboard').style.display = 'flex';
    initDashboard();
  }
});
