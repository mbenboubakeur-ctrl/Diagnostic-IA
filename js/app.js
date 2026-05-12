/* ================================================================
   app.js — Diagnostic IA responsable PME
   Printemps numérique — Forum RH PME 2026
================================================================ */

'use strict';

// ── State global ─────────────────────────────────────────────────
const state = {
  currentScreen: 1,
  // Écran 2 — Contact
  consent: false,
  first_name: '',
  last_name: '',
  organization: '',
  email: '',
  organization_size: '',
  sector: '',
  // Écran 3
  ai_adoption_level: '',
  // Écran 4
  ai_use_cases: [],
  // Écran 5
  main_barriers: [],
  // Écran 6
  perceived_risks: [],
  // Écran 7
  concrete_needs_text: '',
  useful_tools: [],
  // Écran 8
  priority_action: '',
  // Résultat
  generated_profile: '',
  wants_guide: false,
  wants_charter_news: false,
  submitted_id: null,
};

// ── Profils ───────────────────────────────────────────────────────
const PROFILES = {
  'Découverte': {
    label: '🌱 Profil — Découverte',
    title: 'Votre organisation est en phase de découverte.',
    text: 'La priorité est d\'identifier un premier cas d\'usage simple, à faible risque, et de sensibiliser votre équipe aux principes de base d\'une IA responsable.',
    reco: [
      'Choisir une tâche répétitive à tester avec l\'IA',
      'Former les personnes clés aux bases de l\'IA',
      'Éviter de saisir des données sensibles dans les outils',
      'Définir 3 règles simples d\'utilisation pour votre équipe',
    ],
  },
  'Expérimentation': {
    label: '🔬 Profil — Expérimentation',
    title: 'Votre organisation est en phase d\'expérimentation.',
    text: 'La priorité est maintenant de structurer les usages pour éviter les pratiques dispersées et sécuriser les apprentissages.',
    reco: [
      'Cartographier les outils d\'IA déjà utilisés dans votre organisation',
      'Identifier les principaux risques liés à ces usages',
      'Mettre en place une mini-charte interne d\'utilisation de l\'IA',
      'Documenter et partager les bons usages entre équipes',
    ],
  },
  'Structuration': {
    label: '🏗️ Profil — Structuration',
    title: 'Votre organisation est en phase de structuration.',
    text: 'La priorité est d\'encadrer les usages, de clarifier les responsabilités et de développer une culture commune de l\'IA responsable.',
    reco: [
      'Définir des règles claires par type d\'usage de l\'IA',
      'Former les gestionnaires à la gouvernance de l\'IA',
      'Mettre en place des mesures de protection des données sensibles',
      'Instituer un processus de validation humaine pour les décisions assistées',
    ],
  },
  'Passage à l\'échelle': {
    label: '🚀 Profil — Passage à l\'échelle',
    title: 'Votre organisation est prête à passer à l\'échelle.',
    text: 'La priorité est de renforcer la gouvernance, de mesurer les impacts et d\'assurer une adoption responsable dans la durée.',
    reco: [
      'Mesurer le retour sur investissement de vos projets IA',
      'Mettre à jour vos politiques internes et votre charte IA',
      'Conduire une évaluation formelle des risques éthiques',
      'Documenter systématiquement les décisions assistées par IA',
    ],
  },
};

// ── Utilitaires DOM ───────────────────────────────────────────────
function $(id) { return document.getElementById(id); }

// ── Navigation entre écrans ───────────────────────────────────────
function goToScreen(n) {
  const current = $(`screen-${state.currentScreen}`);
  if (current) current.classList.remove('screen-active');
  const next = $(`screen-${n}`);
  if (next) {
    next.classList.add('screen-active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    state.currentScreen = n;
  }
}

// ── Génération du profil ──────────────────────────────────────────
function computeProfile() {
  const level = state.ai_adoption_level;
  if (level === 'Nous ne l\'utilisons pas encore' || level === 'Je ne sais pas') {
    return 'Découverte';
  } else if (level === 'Nous testons quelques outils') {
    return 'Expérimentation';
  } else if (level === 'Certaines équipes l\'utilisent régulièrement') {
    return 'Structuration';
  } else if (level === 'L\'IA est déjà intégrée à certains processus') {
    return 'Passage à l\'échelle';
  }
  return 'Découverte';
}

// ── Validation des écrans ─────────────────────────────────────────
async function validateAndNext(fromScreen, toScreen) {
  let valid = true;

  if (fromScreen === 2) {
    valid = validateScreen2();
    if (valid) {
      // Vérifier l'unicité du courriel via Supabase
      const duplicate = await checkEmailDuplicate(state.email);
      if (duplicate) {
        const emailEl = $('email');
        const dupErr  = $('error-email-duplicate');
        emailEl.classList.add('error');
        dupErr.classList.add('visible');
        emailEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
    }
  } else if (fromScreen === 3) {
    valid = validateRequired('ai_adoption_level', 'error-ai_adoption_level');
  } else if (fromScreen === 4) {
    valid = validateMultiRequired('ai_use_cases', 'error-ai_use_cases');
  } else if (fromScreen === 5) {
    valid = validateMultiRequired('main_barriers', 'error-main_barriers');
  } else if (fromScreen === 6) {
    valid = validateMultiRequired('perceived_risks', 'error-perceived_risks');
  } else if (fromScreen === 7) {
    valid = validateMultiRequired('useful_tools', 'error-useful_tools');
  }

  if (valid) {
    goToScreen(toScreen);
  } else {
    const firstError = document.querySelector('.field-error.visible');
    if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

function validateRequired(field, errorId) {
  const val = state[field];
  const errEl = $(errorId);
  if (!val) { errEl && errEl.classList.add('visible'); return false; }
  errEl && errEl.classList.remove('visible');
  return true;
}

function validateMultiRequired(field, errorId) {
  const arr = state[field];
  const errEl = $(errorId);
  if (!arr || arr.length === 0) { errEl && errEl.classList.add('visible'); return false; }
  errEl && errEl.classList.remove('visible');
  return true;
}

function validateScreen2() {
  let valid = true;

  // Consentement
  const consentEl = $('consent');
  if (!consentEl.checked) {
    $('error-consent').classList.add('visible');
    valid = false;
  } else {
    state.consent = true;
    $('error-consent').classList.remove('visible');
  }

  // Champs texte obligatoires
  ['first_name', 'last_name', 'organization'].forEach(f => {
    const el = $(f);
    const errEl = $(`error-${f}`);
    if (!el.value.trim()) {
      el.classList.add('error');
      errEl && errEl.classList.add('visible');
      valid = false;
    } else {
      state[f] = el.value.trim();
      el.classList.remove('error');
      errEl && errEl.classList.remove('visible');
    }
  });

  // Courriel
  const emailEl  = $('email');
  const emailErr = $('error-email');
  const dupErr   = $('error-email-duplicate');
  const emailVal = emailEl.value.trim();
  dupErr && dupErr.classList.remove('visible');
  if (!emailVal || !isValidEmail(emailVal)) {
    emailEl.classList.add('error');
    emailErr && emailErr.classList.add('visible');
    valid = false;
  } else {
    state.email = emailVal;
    emailEl.classList.remove('error');
    emailErr && emailErr.classList.remove('visible');
  }

  // Taille organisation
  if (!state.organization_size) {
    $('error-organization_size').classList.add('visible');
    valid = false;
  } else {
    $('error-organization_size').classList.remove('visible');
  }

  // Secteur
  if (!state.sector) {
    $('error-sector').classList.add('visible');
    valid = false;
  } else {
    $('error-sector').classList.remove('visible');
  }

  return valid;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ── Vérification unicité courriel (Supabase) ──────────────────────
async function checkEmailDuplicate(email) {
  try {
    return await sbEmailExists(email);
  } catch (err) {
    console.warn('Vérification courriel échouée (non-bloquant) :', err);
    return false;
  }
}

// ── Sélections interactives ───────────────────────────────────────
document.addEventListener('click', function(e) {
  const btn = e.target.closest('.pill-btn');
  if (!btn) return;
  const group = btn.dataset.group;
  const value = btn.dataset.value;
  if (!group || !value) return;
  document.querySelectorAll(`.pill-btn[data-group="${group}"]`).forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  state[group] = value;
  const errEl = $(`error-${group}`);
  if (errEl) errEl.classList.remove('visible');
});

document.addEventListener('click', function(e) {
  const btn = e.target.closest('.choice-btn');
  if (!btn) return;
  const group = btn.dataset.group;
  const value = btn.dataset.value;
  if (!group || !value) return;
  document.querySelectorAll(`.choice-btn[data-group="${group}"]`).forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  state[group] = value;
  const errEl = $(`error-${group}`);
  if (errEl) errEl.classList.remove('visible');
});

document.addEventListener('click', function(e) {
  const chip = e.target.closest('.choice-chip');
  if (!chip) return;
  const group  = chip.dataset.group;
  const value  = chip.dataset.value;
  const isMulti = chip.dataset.multi === 'true';
  if (!group || !value) return;
  if (isMulti) {
    if (chip.classList.contains('selected')) {
      chip.classList.remove('selected');
      state[group] = state[group].filter(v => v !== value);
    } else {
      chip.classList.add('selected');
      if (!Array.isArray(state[group])) state[group] = [];
      state[group].push(value);
    }
  } else {
    document.querySelectorAll(`.choice-chip[data-group="${group}"]`).forEach(b => b.classList.remove('selected'));
    chip.classList.add('selected');
    state[group] = value;
  }
  const errEl = $(`error-${group}`);
  if (errEl) errEl.classList.remove('visible');
});

// ── Textarea avec compteur de caractères ─────────────────────────
const textareaEl = $('concrete_needs_text');
const charCount  = $('char-count');
if (textareaEl && charCount) {
  textareaEl.addEventListener('input', () => {
    const len = textareaEl.value.length;
    charCount.textContent = `${len} / 1000`;
    state.concrete_needs_text = textareaEl.value;
  });
}

// ── Soumission du formulaire (Supabase) ───────────────────────────
async function submitDiagnostic() {
  if (!validateRequired('priority_action', 'error-priority_action')) {
    $('error-priority_action').scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }

  state.generated_profile   = computeProfile();
  state.concrete_needs_text = ($('concrete_needs_text') || {}).value || state.concrete_needs_text;

  // Afficher loading
  $('loading-overlay').style.display = 'flex';
  const submitBtn     = $('submit-btn');
  const submitIcon    = $('submit-btn-icon');
  const submitSpinner = $('submit-spinner');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitIcon.style.display    = 'none';
    submitSpinner.style.display = 'inline-block';
  }

  try {
    const payload = {
      first_name:          state.first_name,
      last_name:           state.last_name,
      organization:        state.organization,
      email:               state.email,
      organization_size:   state.organization_size,
      sector:              state.sector,
      ai_adoption_level:   state.ai_adoption_level,
      ai_use_cases:        state.ai_use_cases,
      main_barriers:       state.main_barriers,
      perceived_risks:     state.perceived_risks,
      concrete_needs_text: state.concrete_needs_text,
      useful_tools:        state.useful_tools,
      priority_action:     state.priority_action,
      generated_profile:   state.generated_profile,
      consent_given:       state.consent,
      wants_guide:         false,
      wants_charter_news:  false,
    };

    // ← Appel Supabase au lieu de tables/responses
    const record = await sbInsert(payload);
    state.submitted_id = record.id;

    renderFeedback();
    $('loading-overlay').style.display = 'none';
    goToScreen(9);

  } catch (err) {
    console.error('Erreur lors de la soumission :', err);
    $('loading-overlay').style.display = 'none';
    if (submitBtn) {
      submitBtn.disabled = false;
      submitIcon.style.display    = 'inline';
      submitSpinner.style.display = 'none';
    }
    alert('Une erreur est survenue lors de l\'enregistrement de vos réponses. Veuillez réessayer.');
  }
}

// ── Rendu du feedback ─────────────────────────────────────────────
function renderFeedback() {
  const profile = PROFILES[state.generated_profile];
  if (!profile) return;
  const tagEl    = $('feedback-profile-tag');
  const titleEl  = $('feedback-title');
  const textEl   = $('feedback-text');
  const recoList = $('feedback-reco-list');
  if (tagEl)   tagEl.textContent   = profile.label;
  if (titleEl) titleEl.textContent = profile.title;
  if (textEl)  textEl.textContent  = profile.text;
  if (recoList) {
    recoList.innerHTML = '';
    profile.reco.forEach(item => {
      const li = document.createElement('li');
      li.textContent = item;
      recoList.appendChild(li);
    });
  }
}

// ── Boutons CTA feedback (Supabase PATCH) ────────────────────────
async function signupAction(type) {
  if (!state.submitted_id) return;
  const modal   = $('signup-modal');
  const titleEl = $('modal-title');
  const msgEl   = $('modal-message');

  try {
    const patchData = {};
    if (type === 'guide') {
      state.wants_guide   = true;
      patchData.wants_guide = true;
      titleEl.textContent = 'Super !';
      msgEl.textContent   = 'Votre demande pour le guide express IA a bien été enregistrée. Nous vous le ferons parvenir dès qu\'il sera disponible.';
    } else if (type === 'charter') {
      state.wants_charter_news   = true;
      patchData.wants_charter_news = true;
      titleEl.textContent = 'Parfait !';
      msgEl.textContent   = 'Vous serez informé(e) du lancement de la Charte IA PME. Merci pour votre intérêt !';
    }
    // ← Appel Supabase au lieu de tables/responses/{id}
    await sbPatch(state.submitted_id, patchData);
  } catch (err) {
    console.warn('Mise à jour abonnement échouée (non-bloquant) :', err);
  }

  modal.style.display = 'flex';
}

function closeModal() {
  const modal = $('signup-modal');
  if (modal) modal.style.display = 'none';
}

// ── Réinitialisation kiosque ──────────────────────────────────────
function resetKiosk() {
  Object.assign(state, {
    currentScreen: 1,
    consent: false,
    first_name: '', last_name: '', organization: '',
    email: '', organization_size: '', sector: '',
    ai_adoption_level: '',
    ai_use_cases: [],
    main_barriers: [],
    perceived_risks: [],
    concrete_needs_text: '',
    useful_tools: [],
    priority_action: '',
    generated_profile: '',
    wants_guide: false,
    wants_charter_news: false,
    submitted_id: null,
  });

  const form = $('form-contact');
  if (form) form.reset();

  const ta = $('concrete_needs_text');
  if (ta) ta.value = '';
  const cc = $('char-count');
  if (cc) cc.textContent = '0 / 1000';

  const consentEl = $('consent');
  if (consentEl) consentEl.checked = false;

  document.querySelectorAll('.pill-btn.selected, .choice-btn.selected, .choice-chip.selected')
    .forEach(el => el.classList.remove('selected'));

  document.querySelectorAll('.field-error.visible')
    .forEach(el => el.classList.remove('visible'));

  document.querySelectorAll('input.error, textarea.error')
    .forEach(el => el.classList.remove('error'));

  const submitBtn     = $('submit-btn');
  const submitIcon    = $('submit-btn-icon');
  const submitSpinner = $('submit-spinner');
  if (submitBtn) {
    submitBtn.disabled = false;
    if (submitIcon)    submitIcon.style.display    = 'inline';
    if (submitSpinner) submitSpinner.style.display = 'none';
  }

  closeModal();
  goToScreen(1);
}

// ── Init ──────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  goToScreen(1);
});
