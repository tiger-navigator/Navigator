import {
  PILOT_DISTRICTS,
  WBL_EXPERIENCE_TYPES,
  INDUSTRY_SECTORS,
  ACCELERATED_PATHWAYS,
  GRADE_LEVELS,
  DAYS_OF_WEEK,
  CONFIDENCE_SCALE,
  LIKERT_SCALE,
  PROFESSIONAL_SKILLS,
  TECHNICAL_SKILLS,
  SUPPORT_STATEMENTS,
  SIGNATURE_ROLES,
  REPORTING_TOOL_COLUMNS,
  createEmptyState,
  createSampleStudentState,
  createDemoCohort,
  computeAnalytics,
  buildReportingToolRow,
  toCSV,
  toExcelTSVRow,
  toCohortCSV,
  toCohortExcelTSV
} from './schema.js';
import { buildReportingToolXlsxBlob } from './xlsx-export.js';
import { createTigerNavigatorBridge, buildCoachingContext } from './integration-sdk.js';

const STORAGE_KEY = 'tiger_navigator_wbl_state_v1';
const COHORT_STORAGE_KEY = 'tiger_navigator_wbl_cohort_v2';

const STEPS = [
  { id: 'placement', label: '1. Placement Profile' },
  { id: 'str-plan', label: '2. STR Training Plan' },
  { id: 'skills', label: '3. Skills & Rubrics' },
  { id: 'reflections', label: '4. Student Reflections' },
  { id: 'summary', label: '5. Summary & Export' }
];

const MENTOR_STEPS = [
  { id: 'mentor-overview', label: '1. Emergency & Student Info' },
  { id: 'mentor-plan', label: '2. Training Plan & Safety' },
  { id: 'mentor-eval', label: '3. Skills Evaluation (1–3)' },
  { id: 'mentor-signoff', label: '4. Sign-Off & Export' }
];

const ADMIN_STEPS = [
  { id: 'admin-roster', label: '1. Cohort Roster & Compliance' },
  { id: 'admin-reporting', label: '2. Populated Reporting Tool (A–BP)' },
  { id: 'admin-directory', label: '3. School Directory & Signatures' }
];

const urlParams = new URLSearchParams(window.location.search);
const requestedMode = urlParams.get('mode') || (window.location.hash === '#mentor' ? 'mentor' : window.location.hash === '#admin' ? 'admin' : 'student');
let activeRole = ['mentor', 'admin'].includes(requestedMode) ? requestedMode : 'student';
let isRoleLocked = urlParams.get('lockRole') === 'true';
const isDemoLink = urlParams.get('demo') === 'true';
if (urlParams.get('embed') === 'true') {
  document.body.classList.add('embed-mode');
}

function loadInitialCohort() {
  try {
    const rawCohort = localStorage.getItem(COHORT_STORAGE_KEY);
    if (rawCohort) {
      const parsed = JSON.parse(rawCohort);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((item) => deepMerge(createEmptyState(), item));
      }
    }
  } catch (_) {}
  if (isDemoLink) {
    return createDemoCohort();
  }
  try {
    const rawSingle = localStorage.getItem(STORAGE_KEY);
    if (rawSingle) {
      return [deepMerge(createEmptyState(), JSON.parse(rawSingle))];
    }
  } catch (_) {}
  return createDemoCohort();
}

let cohort = loadInitialCohort();
let activeStudentIdx = 0;
let state = cohort[activeStudentIdx];

let activeStep = 'placement';
let activeMentorStep = 'mentor-overview';
let activeAdminStep = urlParams.get('tab') === 'reporting' ? 'admin-reporting' : urlParams.get('tab') === 'directory' ? 'admin-directory' : 'admin-roster';
let activeReportGroup = 'all'; // 'all' | 'placement' | 'support' | 'prof' | 'tech' | 'relevance'
let activeAssessmentStage = 'midpoint'; // 'midpoint' | 'final' | 'rubric-guide'
let activeReflectionStage = 'pre'; // 'pre' | 'midpoint' | 'final'
let editSchoolDirectory = false;
let activeSignerModal = urlParams.get('mode') === 'sign' ? (urlParams.get('signer') || null) : null;

const els = {
  hero: document.getElementById('wbl-hero'),
  metrics: document.getElementById('wbl-metrics'),
  subnav: document.getElementById('wbl-subnav'),
  main: document.getElementById('app-main'),
  saveStatus: document.getElementById('save-status'),
  roleSwitcher: document.getElementById('role-switcher'),
  btnRoleStudent: document.getElementById('btn-role-student'),
  btnRoleMentor: document.getElementById('btn-role-mentor'),
  btnRoleAdmin: document.getElementById('btn-role-admin'),
  btnReset: document.getElementById('btn-reset'),
  headerAvatar: document.getElementById('header-avatar'),
  headerUserName: document.getElementById('header-user-name'),
  printPacket: document.getElementById('print-packet'),
  importInput: document.getElementById('import-json-input'),
  toast: document.getElementById('toast')
};

function setRole(role, lock = false) {
  activeRole = ['mentor', 'admin'].includes(role) ? role : 'student';
  if (lock) isRoleLocked = true;
  renderAll();
}

function deepMerge(base, incoming) {
  if (!incoming || typeof incoming !== 'object') return base;
  const out = Array.isArray(base) ? [...base] : { ...base };
  Object.keys(incoming).forEach((key) => {
    if (Array.isArray(incoming[key])) out[key] = incoming[key];
    else if (incoming[key] && typeof incoming[key] === 'object' && base[key] && typeof base[key] === 'object') {
      out[key] = deepMerge(base[key], incoming[key]);
    } else if (incoming[key] !== undefined) out[key] = incoming[key];
  });
  return out;
}

const bridge = createTigerNavigatorBridge({
  getState: () => state,
  setState: (next) => {
    state = deepMerge(createEmptyState(), next);
    cohort[activeStudentIdx] = state;
    persistState();
    renderAll();
  },
  getRole: () => activeRole,
  setRole: (role, lock) => setRole(role, lock),
  onImportExternal: (payload) => {
    if (payload.existingState) {
      state = deepMerge(createEmptyState(), payload.existingState);
      cohort[activeStudentIdx] = state;
    }
    if (payload.student) Object.assign(state.profile, payload.student);
    if (payload.hsbp) Object.assign(state.strPlan, payload.hsbp);
    if (payload.role) activeRole = ['mentor', 'admin'].includes(payload.role) ? payload.role : 'student';
    if (payload.lockRole) isRoleLocked = true;
    persistState();
    renderAll();
    showToast('Synced student record from Tiger Navigator');
  }
});

function persistState() {
  state.meta.updatedAt = new Date().toISOString();
  cohort[activeStudentIdx] = state;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    localStorage.setItem(COHORT_STORAGE_KEY, JSON.stringify(cohort));
  } catch (_) {}
  if (els.saveStatus) els.saveStatus.textContent = 'Saved locally';
  renderChrome();
  bridge.notifyStateChanged(state);
}

let toastTimer = null;
function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2800);
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function setByPath(obj, path, value) {
  const parts = path.split('.');
  let cur = obj;
  for (let i = 0; i < parts.length - 1; i++) cur = cur[parts[i]];
  cur[parts[parts.length - 1]] = value;
}

function renderSelectOptions(options, selected, includeBlank = false) {
  const blank = includeBlank ? '<option value="">Select an option…</option>' : '';
  return (
    blank +
    options
      .map((opt) => `<option value="${esc(opt)}" ${selected === opt ? 'selected' : ''}>${esc(opt)}</option>`)
      .join('')
  );
}

function formatDeltaBadge(val) {
  if (val == null) return '<span class="badge badge-navy">—</span>';
  if (val > 0) return `<span class="badge badge-success">+${val}</span>`;
  if (val < 0) return `<span class="badge badge-danger">${val}</span>`;
  return '<span class="badge badge-warning">0</span>';
}

function countMentorScored(stage) {
  const ev = state.assessments[stage];
  const prof = PROFESSIONAL_SKILLS.filter((s) => ev.professional[s.id] != null).length;
  const tech = TECHNICAL_SKILLS.filter((s) => ev.technical[s.id] != null).length;
  return { prof, tech, total: prof + tech };
}

function hasMedicalAlert(text) {
  const cleaned = String(text || '').trim().toLowerCase();
  return cleaned !== '' && !['none', 'none reported', 'n/a', 'na', 'no'].includes(cleaned);
}

/* ========================= CHROME: HEADER, HERO, METRICS, SUBNAV ========================= */
function computeCohortStats() {
  const count = cohort.length;
  let totalHours = 0;
  let signedTotal = 0;
  const sigPossible = count * SIGNATURE_ROLES.length;
  let profSum = 0;
  let profCount = 0;
  let techSum = 0;
  let techCount = 0;
  let suppSum = 0;
  let suppCount = 0;
  let compliantCount = 0;

  cohort.forEach((rec) => {
    const a = computeAnalytics(rec);
    totalHours += a.weeklyHours;
    const recSigned = SIGNATURE_ROLES.filter((r) => (rec.profile.signatures[r.id]?.name || '').trim()).length;
    signedTotal += recSigned;
    if (a.hasProfGrowth) { profSum += a.totalProfGrowth; profCount += 1; }
    if (a.hasTechGrowth) { techSum += a.totalTechGrowth; techCount += 1; }
    if (a.hasSupportGrowth) { suppSum += a.totalSupportGrowth; suppCount += 1; }
    const ok =
      rec.strPlan.safetyTrainingCompleted === 'Yes' &&
      rec.profile.meetsChildLaborLaws === 'Yes' &&
      rec.profile.workersComp === 'Yes' &&
      Boolean((rec.profile.mentorName || '').trim());
    if (ok) compliantCount += 1;
  });

  return {
    count,
    totalHours,
    signedTotal,
    sigPossible,
    compliantCount,
    avgProfGrowth: profCount ? (profSum / profCount).toFixed(1) : '—',
    avgTechGrowth: techCount ? (techSum / techCount).toFixed(1) : '—',
    avgSupportGrowth: suppCount ? (suppSum / suppCount).toFixed(1) : '—'
  };
}

function renderChrome() {
  const a = computeAnalytics(state);
  const p = state.profile;
  const sp = state.strPlan;
  const fullName = `${p.firstName} ${p.lastName}`.trim();
  const displayUser = activeRole === 'admin'
    ? (p.coordinatorName ? p.coordinatorName.split(' ')[0] : 'Coordinator')
    : activeRole === 'mentor'
      ? (p.mentorName ? p.mentorName.split(',')[0] : 'Mentor')
      : (p.firstName || 'Student');

  if (els.headerUserName) els.headerUserName.textContent = displayUser;
  if (els.headerAvatar) els.headerAvatar.textContent = displayUser.charAt(0).toUpperCase();
  if (els.roleSwitcher) els.roleSwitcher.style.display = isRoleLocked ? 'none' : 'inline-flex';
  if (els.btnRoleStudent && els.btnRoleMentor) {
    els.btnRoleStudent.classList.toggle('active', activeRole === 'student');
    els.btnRoleStudent.setAttribute('aria-pressed', String(activeRole === 'student'));
    els.btnRoleMentor.classList.toggle('active', activeRole === 'mentor');
    els.btnRoleMentor.setAttribute('aria-pressed', String(activeRole === 'mentor'));
  }
  if (els.btnRoleAdmin) {
    els.btnRoleAdmin.classList.toggle('active', activeRole === 'admin');
    els.btnRoleAdmin.setAttribute('aria-pressed', String(activeRole === 'admin'));
  }
  if (els.btnReset) els.btnReset.style.display = activeRole === 'mentor' ? 'none' : '';

  if (activeRole === 'admin') {
    const stats = computeCohortStats();
    els.hero.innerHTML = `
      <section class="hero-banner admin-accent">
        <div>
          <div class="hero-eyebrow">WBL COORDINATOR ADMIN PORTAL · ${(p.district || 'UNIVERSITY SCHOOLS OF MEMPHIS').toUpperCase()}</div>
          <h1 class="hero-title">SY 2026–2027 WBL District Pilot &amp; Reporting Hub</h1>
          <p class="hero-subtitle">Oversee all University High School Work-Based Learning placements, track 7-party email signatures, inspect live FutureReadyTN STR growth metrics, and export the official 68-column <strong>WBL Pilot | Data Reporting Tool.xlsx</strong>.</p>
          <div class="hero-actions">
            <span class="badge badge-success">${stats.compliantCount} / ${stats.count} Safety &amp; Compliance Verified</span>
            <button type="button" class="btn btn-primary" id="btn-download-official-xlsx">Download Official TDOE Reporting Tool (.xlsx)</button>
            <button type="button" class="btn btn-outline" id="btn-download-live-xlsx">Export Live Cohort (.xlsx)</button>
            <button type="button" class="btn btn-subtle" id="btn-load-sample">Reset Demo Cohort (3 Students)</button>
          </div>
        </div>
        <img src="./uhs-logo.jpg" alt="UHS Tiger Logo" class="hero-mascot" />
      </section>
    `;

    els.metrics.innerHTML = `
      <div class="metric-card" style="cursor:pointer;" data-nav-admin="admin-roster">
        <div class="metric-label"><span>Active WBL Cohort</span><span class="badge badge-navy">${stats.count} Students</span></div>
        <div class="metric-value">${stats.totalHours} hrs / wk</div>
        <div class="metric-sub">Across ${new Set(cohort.map((c) => c.strPlan.acceleratedPathway).filter(Boolean)).size} HS&amp;B Accelerated Pathways</div>
      </div>
      <div class="metric-card" style="cursor:pointer;" data-nav-admin="admin-directory">
        <div class="metric-label"><span>7-Party Signatures</span><span class="badge ${stats.signedTotal === stats.sigPossible ? 'badge-success' : 'badge-warning'}">${stats.signedTotal} / ${stats.sigPossible}</span></div>
        <div class="metric-value">${Math.round((stats.signedTotal / Math.max(stats.sigPossible, 1)) * 100)}% Signed</div>
        <div class="progress-track"><div class="progress-fill ${stats.signedTotal === stats.sigPossible ? 'success' : ''}" style="width:${Math.round((stats.signedTotal / Math.max(stats.sigPossible, 1)) * 100)}%"></div></div>
      </div>
      <div class="metric-card" style="cursor:pointer;" data-nav-admin="admin-reporting">
        <div class="metric-label"><span>Avg. Skills Growth</span><span class="badge badge-success">Mid → Final</span></div>
        <div class="metric-value">+${stats.avgProfGrowth} / +${stats.avgTechGrowth}</div>
        <div class="metric-sub">Prof. / Tech. Skills (1–3 scale)</div>
      </div>
      <div class="metric-card" style="cursor:pointer;" data-nav-admin="admin-reporting">
        <div class="metric-label"><span>Avg. Social Capital</span><span class="badge badge-success">Pre → Final</span></div>
        <div class="metric-value">+${stats.avgSupportGrowth}</div>
        <div class="metric-sub">4 Support indicators (1–5 Likert)</div>
      </div>
    `;

    const adminPills = {
      'admin-roster': `${stats.count} Students`,
      'admin-reporting': '68 Cols · A–BP',
      'admin-directory': `${stats.signedTotal}/${stats.sigPossible}`
    };

    els.subnav.innerHTML = ADMIN_STEPS.map((st) => `
      <button type="button" class="capstone-subnav-btn ${activeAdminStep === st.id ? 'active' : ''}" data-nav-admin="${st.id}">
        <span>${esc(st.label)}</span>
        <span class="subnav-pill">${esc(adminPills[st.id])}</span>
      </button>
    `).join('');
    return;
  }

  const midCount = countMentorScored('midpoint').total;
  const finCount = countMentorScored('final').total;
  const mentorSigned = Boolean((p.signatures.mentor?.name || '').trim());
  const alertFlag = hasMedicalAlert(p.emergency.medicalAlerts);

  if (activeRole === 'mentor') {
    els.hero.innerHTML = `
      <section class="hero-banner mentor-accent">
        <div>
          <div class="hero-eyebrow">WORKPLACE MENTOR PORTAL · ${esc((p.companyName || 'PLACEMENT SITE').toUpperCase())}</div>
          <h1 class="hero-title">${fullName ? `Mentee: ${esc(fullName)}` : 'Work-Based Learning Mentor Portal'}</h1>
          <p class="hero-subtitle">Review on-site emergency contacts, expected schedule, safety trainings, and complete official FutureReadyTN 1–3 Midpoint and Final Skills Evaluations.</p>
          <div class="hero-actions">
            <span class="badge ${p.emergency.primaryEmergencyContact ? 'badge-success' : 'badge-warning'}">${p.emergency.primaryEmergencyContact ? '✓ Emergency Contact On File' : 'Emergency Contact Pending'}</span>
            <span class="badge badge-navy">${esc(p.wblType)}</span>
            <button type="button" class="btn btn-outline" id="btn-load-sample">Load Demo Student</button>
            <button type="button" class="btn btn-primary" id="btn-print-packet">Print Mentor Assessment &amp; Safety Sheet</button>
          </div>
        </div>
        <img src="./uhs-logo.jpg" alt="UHS Tiger Logo" class="hero-mascot" />
      </section>
    `;

    els.metrics.innerHTML = `
      <div class="metric-card">
        <div class="metric-label"><span>Emergency Contact</span><span class="badge ${p.emergency.primaryEmergencyContact ? 'badge-success' : 'badge-warning'}">${p.emergency.primaryEmergencyContact ? 'On File' : 'Pending'}</span></div>
        <div class="metric-value" style="font-size:1.05rem; margin-top:0.5rem;">${esc(p.emergency.primaryEmergencyContact || 'Not provided yet')}</div>
        <div class="metric-sub">Coordinator: ${esc(p.coordinatorName || 'Not assigned')}</div>
      </div>
      <div class="metric-card">
        <div class="metric-label"><span>Medical Alerts</span><span class="badge ${alertFlag ? 'badge-danger' : 'badge-success'}">${alertFlag ? 'Alert' : 'Clear'}</span></div>
        <div class="metric-value" style="font-size:1.05rem; margin-top:0.5rem;">${esc(p.emergency.medicalAlerts || 'None reported')}</div>
        <div class="metric-sub">DOB: ${esc(p.dob || '—')} · ${esc(p.gradeLevel)} Grade</div>
      </div>
      <div class="metric-card" style="cursor:pointer;" data-nav-mentor="mentor-eval">
        <div class="metric-label"><span>Skills Evaluations</span><span class="badge badge-navy">${midCount + finCount} / 20</span></div>
        <div class="metric-value">Mid ${midCount}/10 · Fin ${finCount}/10</div>
        <div class="progress-track"><div class="progress-fill ${midCount + finCount === 20 ? 'success' : ''}" style="width:${Math.round(((midCount + finCount) / 20) * 100)}%"></div></div>
      </div>
      <div class="metric-card" style="cursor:pointer;" data-nav-mentor="mentor-signoff">
        <div class="metric-label"><span>Mentor Sign-Off</span><span class="badge ${mentorSigned ? 'badge-success' : 'badge-warning'}">${mentorSigned ? 'Signed' : 'Action Needed'}</span></div>
        <div class="metric-value">${a.weeklyHours} hrs / wk</div>
        <div class="metric-sub">${mentorSigned ? `Signed ${esc(p.signatures.mentor.date || '')}` : 'Review & e-sign in Tab 4'}</div>
      </div>
    `;

    const mentorPills = {
      'mentor-overview': p.emergency.primaryEmergencyContact ? 'Ready' : 'Info',
      'mentor-plan': `${TECHNICAL_SKILLS.filter((s) => (sp.technicalObjectives[s.id] || '').trim()).length}/5`,
      'mentor-eval': `${midCount + finCount}/20`,
      'mentor-signoff': mentorSigned ? '✓' : 'Open'
    };

    els.subnav.innerHTML = MENTOR_STEPS.map((st) => `
      <button type="button" class="capstone-subnav-btn ${activeMentorStep === st.id ? 'active' : ''}" data-nav-mentor="${st.id}">
        <span>${esc(st.label)}</span>
        <span class="subnav-pill">${esc(mentorPills[st.id])}</span>
      </button>
    `).join('');
    return;
  }

  // Student Mode Hero, Metrics, and Horizontal Subnav
  els.hero.innerHTML = `
    <section class="hero-banner">
      <div>
        <div class="hero-eyebrow">FUTUREREADYTN SY 2026–2027 · ${esc((sp.acceleratedPathway || 'WORK-BASED LEARNING STR PILOT').toUpperCase())}</div>
        <h1 class="hero-title">${fullName ? `${esc(fullName)} · WBL Portfolio` : 'Work-Based Learning (WBL) Portfolio'}</h1>
        <p class="hero-subtitle">Document your placement profile, Three STR Training Plan (Support, Training, Relevance), workplace mentor evaluations, and Pre/Midpoint/Final reflections.</p>
        <div class="hero-actions">
          <span class="badge ${a.completion.overall >= 90 ? 'badge-success' : 'badge-navy'}">${a.completion.overall}% Packet Ready</span>
          ${p.companyName ? `<span class="badge badge-navy">${esc(p.companyName)}</span>` : ''}
          <button type="button" class="btn btn-outline" id="btn-load-sample">Load Demo Student</button>
          <button type="button" class="btn btn-primary" id="btn-print-packet">Print / Save STR Packet (PDF)</button>
        </div>
      </div>
      <img src="./uhs-logo.jpg" alt="UHS Tiger Logo" class="hero-mascot" />
    </section>
  `;

  els.metrics.innerHTML = `
    <div class="metric-card" style="cursor:pointer;" data-nav-step="placement">
      <div class="metric-label"><span>Packet Readiness</span><span class="badge ${a.completion.overall >= 90 ? 'badge-success' : 'badge-navy'}">${a.completion.overall >= 90 ? 'Ready' : 'In Progress'}</span></div>
      <div class="metric-value">${a.completion.overall}%</div>
      <div class="progress-track"><div class="progress-fill ${a.completion.overall >= 90 ? 'success' : ''}" style="width:${a.completion.overall}%"></div></div>
    </div>
    <div class="metric-card" style="cursor:pointer;" data-nav-step="placement">
      <div class="metric-label"><span>Weekly Placement Hours</span><span class="badge badge-navy">${p.paidPosition === 'Yes' ? 'Paid' : 'Credit-Bearing'}</span></div>
      <div class="metric-value">${a.weeklyHours} hrs / wk</div>
      <div class="metric-sub">${esc(p.wblType)}</div>
    </div>
    <div class="metric-card" style="cursor:pointer;" data-nav-step="skills">
      <div class="metric-label"><span>Skills Assessment Growth</span><span class="badge ${a.hasProfGrowth || a.hasTechGrowth ? 'badge-success' : 'badge-warning'}">${a.hasProfGrowth || a.hasTechGrowth ? 'Mid → Final' : 'Pending'}</span></div>
      <div class="metric-value">${a.hasProfGrowth ? `${a.totalProfGrowth >= 0 ? '+' : ''}${a.totalProfGrowth}` : '—'} / ${a.hasTechGrowth ? `${a.totalTechGrowth >= 0 ? '+' : ''}${a.totalTechGrowth}` : '—'}</div>
      <div class="metric-sub">Prof. Skills / Tech. Skills (1–3 scale)</div>
    </div>
    <div class="metric-card" style="cursor:pointer;" data-nav-step="reflections">
      <div class="metric-label"><span>Social Capital Growth</span><span class="badge ${a.hasSupportGrowth ? 'badge-success' : 'badge-warning'}">${a.hasSupportGrowth ? 'Pre → Final' : 'Pending'}</span></div>
      <div class="metric-value">${a.hasSupportGrowth ? `${a.totalSupportGrowth >= 0 ? '+' : ''}${a.totalSupportGrowth}` : '—'}</div>
      <div class="metric-sub">4 Support indicators (1–5 Likert)</div>
    </div>
  `;

  const stepPills = {
    placement: `${a.completion.step1}%`,
    'str-plan': `${a.completion.step2}%`,
    skills: `${a.completion.step3}%`,
    reflections: `${a.completion.step4}%`,
    summary: 'Export'
  };

  els.subnav.innerHTML = STEPS.map((st) => `
    <button type="button" class="capstone-subnav-btn ${activeStep === st.id ? 'active' : ''}" data-nav-step="${st.id}">
      <span>${esc(st.label)}</span>
      <span class="subnav-pill">${esc(stepPills[st.id])}</span>
    </button>
  `).join('');
}

function renderStepFooter(prevId, nextId, nextLabel, isMentor = false) {
  const attr = isMentor ? 'data-nav-mentor' : 'data-nav-step';
  return `
    <div class="step-footer">
      ${prevId ? `<button type="button" class="btn btn-subtle" ${attr}="${prevId}">← Back</button>` : '<span></span>'}
      ${nextId ? `<button type="button" class="btn btn-primary" ${attr}="${nextId}">${esc(nextLabel)} →</button>` : ''}
    </div>
  `;
}

function getEffectiveSignerEmail(roleId) {
  const sig = state.profile.signatures[roleId] || {};
  if (sig.email && sig.email.trim()) return sig.email.trim();
  if (roleId === 'student') return state.profile.studentEmail || '';
  if (roleId === 'parent') return state.profile.emergency.guardianEmail || '';
  if (roleId === 'mentor') return state.profile.mentorEmail || '';
  if (roleId === 'coordinator') return state.profile.coordinatorEmail || state.schoolDirectory?.coordinator?.email || '';
  return state.schoolDirectory?.[roleId]?.email || '';
}

function getSignatureStatusBadge(sig) {
  if (sig?.name?.trim()) return `<span class="badge badge-success">✓ Signed${sig.date ? ` · ${esc(sig.date)}` : ''}</span>`;
  if (sig?.status === 'sent') return `<span class="badge badge-warning">Sent${sig.sentAt ? ` · ${esc(sig.sentAt.slice(0, 10))}` : ''}</span>`;
  return '<span class="badge badge-navy">Not Sent</span>';
}

/* ========================= STEP 1: PLACEMENT PROFILE ========================= */
function renderPlacementStep() {
  const p = state.profile;
  const a = computeAnalytics(state);
  const studentRoles = SIGNATURE_ROLES.filter((r) => r.emailSource === 'student');
  const schoolRoles = SIGNATURE_ROLES.filter((r) => r.emailSource === 'school');
  const signedCount = SIGNATURE_ROLES.filter((r) => (p.signatures[r.id]?.name || '').trim()).length;

  const renderSigRows = (roles, isSchool) =>
    roles
      .map((r) => {
        const sig = p.signatures[r.id] || { name: '', date: '', email: '', status: 'not_sent' };
        const effectiveEmail = getEffectiveSignerEmail(r.id);
        const locked = isSchool && !editSchoolDirectory;
        return `
          <tr>
            <td>
              <strong>${esc(r.label)}</strong>
              <div style="margin-top:0.2rem;">
                <span class="badge ${isSchool ? 'badge-navy' : 'badge-warning'}" style="font-size:0.68rem;">${esc(r.sourceLabel)}</span>
              </div>
            </td>
            <td>
              <input class="form-control" type="email" data-bind="profile.signatures.${r.id}.email" value="${esc(effectiveEmail)}" placeholder="${isSchool ? 'School default email' : 'Enter signer email'}" ${locked ? 'disabled' : ''} />
            </td>
            <td>${getSignatureStatusBadge(sig)}</td>
            <td>
              <input class="form-control" data-bind="profile.signatures.${r.id}.name" value="${esc(sig.name)}" placeholder="Full name / e-signature" />
            </td>
            <td>
              <input class="form-control" type="date" data-bind="profile.signatures.${r.id}.date" value="${esc(sig.date)}" />
            </td>
            <td style="white-space:nowrap;">
              <div style="display:flex; gap:0.35rem; flex-wrap:wrap;">
                <button type="button" class="btn btn-outline" style="padding:0.35rem 0.6rem; font-size:0.76rem;" data-route-single="${r.id}">${sig.status === 'sent' ? 'Resend' : 'Send'}</button>
                <button type="button" class="btn btn-subtle" style="padding:0.35rem 0.6rem; font-size:0.76rem;" data-preview-signer="${r.id}">Sign View</button>
              </div>
            </td>
          </tr>`;
      })
      .join('');

  return `
    <div class="capstone-form-card">
      <div class="capstone-section-bar">
        <h3>Section 1A · Student &amp; School Information <span class="subprompt">Matches official district records (Reporting Tool cols A–E)</span></h3>
      </div>
      <div class="capstone-section-content">
        <div class="grid-3">
          <div class="form-group"><label for="f-firstName">Student First Name</label><input id="f-firstName" class="form-control" data-bind="profile.firstName" value="${esc(p.firstName)}" placeholder="e.g., Maya" /></div>
          <div class="form-group"><label for="f-lastName">Student Last Name</label><input id="f-lastName" class="form-control" data-bind="profile.lastName" value="${esc(p.lastName)}" placeholder="e.g., Brooks" /></div>
          <div class="form-group"><label for="f-studentEmail">Student Email <span class="field-hint">(routes Student signature)</span></label><input id="f-studentEmail" class="form-control" type="email" data-bind="profile.studentEmail" value="${esc(p.studentEmail)}" placeholder="student@k12.memphis.edu" /></div>
          <div class="form-group"><label for="f-studentId">State Student ID Number</label><input id="f-studentId" class="form-control" data-bind="profile.stateStudentId" value="${esc(p.stateStudentId)}" placeholder="TN-988-XXXXX" /></div>
          <div class="form-group"><label for="f-dob">Student Date of Birth</label><input id="f-dob" class="form-control" type="date" data-bind="profile.dob" value="${esc(p.dob)}" /></div>
          <div class="form-group"><label for="f-grade">Grade Level</label><select id="f-grade" class="form-control" data-bind="profile.gradeLevel">${renderSelectOptions(GRADE_LEVELS, p.gradeLevel)}</select></div>
          <div class="form-group"><label for="f-district">Pilot District</label><select id="f-district" class="form-control" data-bind="profile.district">${renderSelectOptions(PILOT_DISTRICTS, p.district)}</select></div>
          <div class="form-group"><label for="f-highSchool">High School</label><input id="f-highSchool" class="form-control" data-bind="profile.highSchool" value="${esc(p.highSchool)}" /></div>
          <div class="form-group"><label for="f-coordName">WBL Coordinator / Designee</label><input id="f-coordName" class="form-control" data-bind="profile.coordinatorName" value="${esc(p.coordinatorName)}" placeholder="Coordinator name" /></div>
          <div class="form-group"><label for="f-coordEmail">WBL Coordinator Email</label><input id="f-coordEmail" class="form-control" type="email" data-bind="profile.coordinatorEmail" value="${esc(p.coordinatorEmail)}" placeholder="coordinator@k12.memphis.edu" /></div>
        </div>
      </div>
    </div>

    <div class="capstone-form-card">
      <div class="capstone-section-bar">
        <h3>Section 1B · Placement Site, Employer &amp; Workplace Mentor <span class="subprompt">Employer sector, WBL experience type &amp; compliance</span></h3>
      </div>
      <div class="capstone-section-content">
        <div class="grid-3">
          <div class="form-group"><label for="f-companyName">Placement Site / Company Name</label><input id="f-companyName" class="form-control" data-bind="profile.companyName" value="${esc(p.companyName)}" placeholder="Employer organization" /></div>
          <div class="form-group"><label for="f-industrySector">Company Industry Sector</label><select id="f-industrySector" class="form-control" data-bind="profile.industrySector">${renderSelectOptions(INDUSTRY_SECTORS, p.industrySector, true)}</select></div>
          <div class="form-group"><label for="f-wblType">Type of WBL Experience</label><select id="f-wblType" class="form-control" data-bind="profile.wblType">${renderSelectOptions(WBL_EXPERIENCE_TYPES, p.wblType)}</select></div>
          <div class="form-group"><label for="f-companyAddress">Company Address</label><input id="f-companyAddress" class="form-control" data-bind="profile.companyAddress" value="${esc(p.companyAddress)}" /></div>
          <div class="form-group"><label for="f-companyCity">City</label><input id="f-companyCity" class="form-control" data-bind="profile.companyCity" value="${esc(p.companyCity)}" /></div>
          <div class="form-group"><label for="f-companyZip">Zip Code</label><input id="f-companyZip" class="form-control" data-bind="profile.companyZip" value="${esc(p.companyZip)}" /></div>
          <div class="form-group"><label for="f-startDate">Placement Begin Date</label><input id="f-startDate" class="form-control" type="date" data-bind="profile.startDate" value="${esc(p.startDate)}" /></div>
          <div class="form-group"><label for="f-endDate">Placement End Date</label><input id="f-endDate" class="form-control" type="date" data-bind="profile.endDate" value="${esc(p.endDate)}" /></div>
          <div class="form-group"><label for="f-paid">Paid Position?</label><select id="f-paid" class="form-control" data-bind="profile.paidPosition" data-rerender="true">${renderSelectOptions(['Yes', 'No'], p.paidPosition)}</select></div>
          <div class="form-group"><label for="f-wage">Hourly Wage <span class="field-hint">(0 if Unpaid)</span></label><input id="f-wage" class="form-control" type="number" min="0" step="0.25" data-bind="profile.hourlyWage" value="${esc(p.paidPosition === 'Yes' ? p.hourlyWage : '0')}" ${p.paidPosition !== 'Yes' ? 'disabled' : ''} /></div>
          <div class="form-group"><label for="f-workersComp">Workers' Comp Coverage</label><select id="f-workersComp" class="form-control" data-bind="profile.workersComp">${renderSelectOptions(['Yes', 'No'], p.workersComp)}</select></div>
          <div class="form-group"><label for="f-childLabor">Employer Meets Child Labor Laws?</label><select id="f-childLabor" class="form-control" data-bind="profile.meetsChildLaborLaws">${renderSelectOptions(['Yes', 'No'], p.meetsChildLaborLaws)}</select></div>
          <div class="form-group"><label for="f-mentorName">Assigned Workplace Mentor</label><input id="f-mentorName" class="form-control" data-bind="profile.mentorName" value="${esc(p.mentorName)}" placeholder="Mentor name & title" /></div>
          <div class="form-group"><label for="f-mentorPhone">Workplace Mentor Phone</label><input id="f-mentorPhone" class="form-control" type="tel" data-bind="profile.mentorPhone" value="${esc(p.mentorPhone)}" /></div>
          <div class="form-group"><label for="f-mentorEmail">Workplace Mentor Email <span class="field-hint">(routes Mentor signature)</span></label><input id="f-mentorEmail" class="form-control" type="email" data-bind="profile.mentorEmail" value="${esc(p.mentorEmail)}" /></div>
        </div>
      </div>
    </div>

    <div class="capstone-form-card">
      <div class="capstone-section-bar">
        <h3>Typical Weekly Schedule <span class="subprompt">Hours must equate to full-time equivalent course standards</span></h3>
        <span id="weekly-hours-badge" class="badge badge-light">${a.weeklyHours} hrs / week</span>
      </div>
      <div class="capstone-section-content">
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Day</th><th>From</th><th>To</th><th style="width:120px">Hours</th></tr></thead>
            <tbody>
              ${DAYS_OF_WEEK.map((day) => {
                const r = p.schedule[day] || { from: '', to: '', hours: '' };
                return `
                  <tr>
                    <td><strong>${day}</strong></td>
                    <td><input class="form-control" type="time" data-schedule-day="${day}" data-schedule-field="from" value="${esc(r.from)}" /></td>
                    <td><input class="form-control" type="time" data-schedule-day="${day}" data-schedule-field="to" value="${esc(r.to)}" /></td>
                    <td><input class="form-control" type="number" min="0" max="24" step="0.5" data-schedule-day="${day}" data-schedule-field="hours" value="${esc(r.hours)}" placeholder="0" /></td>
                  </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="capstone-form-card">
      <div class="capstone-section-bar">
        <h3>Section 3 · Emergency Information &amp; Medical Consent <span class="subprompt">Shared read-only with your Workplace Mentor for on-site safety</span></h3>
      </div>
      <div class="capstone-section-content">
        <div class="grid-2">
          <div class="form-group"><label for="f-g1">Parent / Guardian 1 Contact</label><input id="f-g1" class="form-control" data-bind="profile.emergency.guardian1" value="${esc(p.emergency.guardian1)}" placeholder="Name, relationship, phone" /></div>
          <div class="form-group"><label for="f-gEmail">Parent / Guardian Email <span class="field-hint">(routes Parent signature)</span></label><input id="f-gEmail" class="form-control" type="email" data-bind="profile.emergency.guardianEmail" value="${esc(p.emergency.guardianEmail)}" placeholder="parent@example.com" /></div>
          <div class="form-group"><label for="f-g2">Parent / Guardian 2 Contact</label><input id="f-g2" class="form-control" data-bind="profile.emergency.guardian2" value="${esc(p.emergency.guardian2)}" placeholder="Name, relationship, phone" /></div>
          <div class="form-group"><label for="f-emerg">Primary Emergency Contact</label><input id="f-emerg" class="form-control" data-bind="profile.emergency.primaryEmergencyContact" value="${esc(p.emergency.primaryEmergencyContact)}" placeholder="Primary emergency contact & phone" /></div>
          <div class="form-group"><label for="f-ins">Insurance Carrier &amp; Policy #</label><input id="f-ins" class="form-control" data-bind="profile.emergency.insuranceInfo" value="${esc(p.emergency.insuranceInfo)}" placeholder="Carrier name & policy #" /></div>
          <div class="form-group"><label for="f-med">Medical Alerts / Allergies</label><input id="f-med" class="form-control" data-bind="profile.emergency.medicalAlerts" value="${esc(p.emergency.medicalAlerts)}" placeholder="List medical alerts, allergies, or enter 'None reported'" /></div>
        </div>
      </div>
    </div>

    <div class="capstone-form-card">
      <div class="capstone-section-bar">
        <h3>Section 4 · Email-Routed Signatures &amp; Authorizations <span class="subprompt">Route e-signature requests to student-entered &amp; school pre-populated emails</span></h3>
        <span class="badge badge-light">${signedCount} / 7 Signed</span>
      </div>
      <div class="capstone-section-content">
        <div class="sso-pill-banner" style="margin-bottom:1rem;">
          <div>
            <strong>Automated Signature Routing Ready</strong>
            <div class="field-hint">Student, Parent/Guardian, and Workplace Mentor emails auto-sync from Sections 1–3. School officials (Coordinator, Endorsed Teacher, Principal, CTE Director) are pre-populated from the UHS directory.</div>
          </div>
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
            <button type="button" class="btn btn-outline" id="btn-toggle-school-dir">${editSchoolDirectory ? 'Lock School Directory' : 'Edit School Pre-Populated Emails'}</button>
            <button type="button" class="btn btn-primary" id="btn-route-all-sigs">Route All Pending Signatures</button>
          </div>
        </div>

        <div class="sig-group-label">
          <span>Student-Specified Signers (Student · Parent / Guardian · Workplace Mentor)</span>
          <span class="field-hint">Auto-synced from Sections 1 &amp; 3 or editable below</span>
        </div>
        <div class="table-wrap" style="margin-bottom:1rem;">
          <table class="data-table">
            <thead><tr><th>Role</th><th style="min-width:210px">Routing Email</th><th>Status</th><th>Typed Signature</th><th style="width:148px">Date</th><th>Actions</th></tr></thead>
            <tbody>${renderSigRows(studentRoles, false)}</tbody>
          </table>
        </div>

        <div class="sig-group-label">
          <span>School Pre-Populated Signers (WBL Coordinator · Endorsed Teacher · Principal · CTE Director)</span>
          <span class="field-hint">${editSchoolDirectory ? 'Unlocked for school admin editing' : 'Pre-populated by University High School'}</span>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Role</th><th style="min-width:210px">Pre-Populated School Email</th><th>Status</th><th>Typed Signature</th><th style="width:148px">Date</th><th>Actions</th></tr></thead>
            <tbody>${renderSigRows(schoolRoles, true)}</tbody>
          </table>
        </div>

        <p style="font-size:0.78rem; color:var(--text-subtle); margin-top:0.9rem;">
          <strong>Nondiscrimination:</strong> No person shall be excluded from participation in, be denied benefits of, or otherwise be subjected to discrimination in connection to this program on the grounds of handicap, disability, age, race, color, religion, sex, or national origin.
        </p>
      </div>
    </div>

    ${renderStepFooter(null, 'str-plan', 'Continue to STR Training Plan')}
  `;
}

/* ========================= STEP 2: STR TRAINING PLAN ========================= */
function renderStrPlanStep() {
  const sp = state.strPlan;
  return `
    <div class="capstone-form-card">
      <div class="capstone-section-bar">
        <h3>1. Support · Mentorship, Safety &amp; Social Capital <span class="subprompt">Safety training log &amp; professional network goal</span></h3>
        <span class="badge badge-light">SUPPORT</span>
      </div>
      <div class="capstone-section-content">
        <div class="grid-2" style="margin-bottom:1rem;">
          <div class="form-group">
            <label for="f-safetyDone">Student Completed Required Safety Training?</label>
            <select id="f-safetyDone" class="form-control" data-bind="strPlan.safetyTrainingCompleted">${renderSelectOptions(['Yes', 'No'], sp.safetyTrainingCompleted)}</select>
          </div>
          <div class="form-group">
            <label>Assigned Workplace Mentor <span class="field-hint">(auto-synced from Step 1)</span></label>
            <input class="form-control" value="${esc(state.profile.mentorName || 'Not yet entered in Step 1')}" disabled />
          </div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th style="width:36px">#</th><th>Safety Training Topic</th><th>Trainer Name &amp; Title</th><th>Location</th><th style="width:155px">Date Provided</th><th style="width:40px"></th></tr></thead>
            <tbody>
              ${sp.safetyLogs.map((l, i) => `
                <tr>
                  <td><strong>${i + 1}.</strong></td>
                  <td><input class="form-control" data-safety-idx="${i}" data-safety-field="topic" value="${esc(l.topic)}" placeholder="e.g., HIPAA / OSHA / PPE" /></td>
                  <td><input class="form-control" data-safety-idx="${i}" data-safety-field="trainer" value="${esc(l.trainer)}" placeholder="Name & title" /></td>
                  <td><input class="form-control" data-safety-idx="${i}" data-safety-field="location" value="${esc(l.location)}" placeholder="Site / room" /></td>
                  <td><input class="form-control" type="date" data-safety-idx="${i}" data-safety-field="date" value="${esc(l.date)}" /></td>
                  <td>${sp.safetyLogs.length > 1 ? `<button type="button" class="btn btn-subtle" style="padding:0.3rem 0.55rem;" data-remove-safety="${i}" title="Remove row">✕</button>` : ''}</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
        <div style="margin-top:0.75rem;">
          <button type="button" class="btn btn-outline" id="btn-add-safety">+ Add Safety Training Row</button>
        </div>
        <div class="form-group" style="margin-top:1.1rem;">
          <label for="f-socialGoal">Social Capital &amp; Network Growth Goal</label>
          <span class="field-hint">With your workplace mentor, identify opportunities to interact with industry professionals who can offer guidance and connections.</span>
          <textarea id="f-socialGoal" class="form-control" data-bind="strPlan.socialCapitalGoal" placeholder="Describe professionals you plan to shadow, interview, or connect with...">${esc(sp.socialCapitalGoal)}</textarea>
        </div>
      </div>
    </div>

    <div class="capstone-form-card">
      <div class="capstone-section-bar">
        <h3>2. Training · Pathway-Aligned Technical Skill Objectives <span class="subprompt">Auto-populates into Skills Assessments &amp; Student Reflections</span></h3>
        <span class="badge badge-light">TRAINING</span>
      </div>
      <div class="capstone-section-content">
        <div class="form-group" style="max-width:340px; margin-bottom:1rem;">
          <label for="f-tpAligned">Training Plan Aligned to Pathway Standards?</label>
          <select id="f-tpAligned" class="form-control" data-bind="strPlan.trainingPlanAligned">${renderSelectOptions(['Yes', 'No'], sp.trainingPlanAligned)}</select>
        </div>
        <div style="display:flex; flex-direction:column; gap:0.85rem;">
          ${TECHNICAL_SKILLS.map((sk, idx) => `
            <div class="rubric-skill-card" style="margin-bottom:0;">
              <div class="form-group">
                <label for="f-tech-${sk.id}">${idx + 1}. ${esc(sk.name)}</label>
                <span class="field-hint">${esc(sk.planDescription)}</span>
                <textarea id="f-tech-${sk.id}" class="form-control" style="min-height:66px; margin-top:0.25rem;" data-bind="strPlan.technicalObjectives.${sk.id}" placeholder="${esc(sk.placeholder)}">${esc(sp.technicalObjectives[sk.id] || '')}</textarea>
              </div>
            </div>`).join('')}
        </div>
      </div>
    </div>

    <div class="capstone-form-card">
      <div class="capstone-section-bar">
        <h3>3. Relevance · Pathway &amp; Postsecondary Alignment <span class="subprompt">Connects placement to High School &amp; Beyond Plan (HSBP)</span></h3>
        <span class="badge badge-light">RELEVANCE</span>
      </div>
      <div class="capstone-section-content">
        <div class="grid-2">
          <div class="form-group"><label for="f-pathway">Tennessee Accelerated Pathway (HS &amp; B)</label><select id="f-pathway" class="form-control" data-bind="strPlan.acceleratedPathway">${renderSelectOptions(ACCELERATED_PATHWAYS, sp.acceleratedPathway, true)}</select></div>
          <div class="form-group"><label for="f-ctePos">CTE Program of Study</label><input id="f-ctePos" class="form-control" data-bind="strPlan.cteProgramOfStudy" value="${esc(sp.cteProgramOfStudy)}" placeholder="e.g., Nursing Services" /></div>
          <div class="form-group"><label for="f-cred">Target Postsecondary Impact Credential</label><input id="f-cred" class="form-control" data-bind="strPlan.targetCredential" value="${esc(sp.targetCredential)}" placeholder="e.g., CCMA, CompTIA, BSN Track" /></div>
          <div class="form-group"><label for="f-hsbpAligned">Aligned to High School &amp; Beyond Plan (HSBP)?</label><select id="f-hsbpAligned" class="form-control" data-bind="strPlan.hsbpAligned">${renderSelectOptions(['Yes', 'No'], sp.hsbpAligned)}</select></div>
        </div>
        <div class="form-group" style="margin-top:0.9rem;">
          <label for="f-careerGoals">Career Goals &amp; Postsecondary Plans</label>
          <textarea id="f-careerGoals" class="form-control" data-bind="strPlan.careerGoalsAlignment" placeholder="Describe how this placement supports your postsecondary plans, target sector, and HSBP goals...">${esc(sp.careerGoalsAlignment)}</textarea>
        </div>
        <div class="form-group" style="margin-top:0.9rem;">
          <label for="f-pathwayProg">Pathway Progression</label>
          <textarea id="f-pathwayProg" class="form-control" data-bind="strPlan.pathwayProgression" placeholder="How will worksite activities connect directly to standards in your Accelerated Pathway or CTE Program of Study?">${esc(sp.pathwayProgression)}</textarea>
        </div>
      </div>
    </div>

    ${renderStepFooter('placement', 'skills', 'Continue to Skills & Rubrics')}
  `;
}

/* ========================= STEP 3: SKILLS & RUBRICS ========================= */
function renderSkillsCore() {
  const a = computeAnalytics(state);
  const stage = activeAssessmentStage;

  const subtabs = `
    <div class="sub-tabs" role="tablist">
      <button type="button" class="sub-tab ${stage === 'midpoint' ? 'active' : ''}" data-assessment-tab="midpoint">Midpoint Evaluation</button>
      <button type="button" class="sub-tab ${stage === 'final' ? 'active' : ''}" data-assessment-tab="final">Final Evaluation</button>
      <button type="button" class="sub-tab ${stage === 'rubric-guide' ? 'active' : ''}" data-assessment-tab="rubric-guide">Full Rubric Reference</button>
    </div>
  `;

  if (stage === 'rubric-guide') {
    const renderTable = (title, list, isTech) => `
      <div class="capstone-form-card">
        <div class="capstone-section-bar"><h3>${title}</h3></div>
        <div class="capstone-section-content">
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th style="width:20%">Skill Domain</th><th>1 · Working to Meet</th><th>2 · Meets Expectations</th><th>3 · Exceeds Expectations</th></tr></thead>
              <tbody>
                ${list.map((sk) => `
                  <tr style="vertical-align:top;">
                    <td><strong>${esc(sk.name)}</strong>${isTech && state.strPlan.technicalObjectives[sk.id] ? `<div class="objective-callout">${esc(state.strPlan.technicalObjectives[sk.id])}</div>` : ''}</td>
                    <td>${esc(sk.rubric[1])}</td>
                    <td>${esc(sk.rubric[2])}</td>
                    <td>${esc(sk.rubric[3])}</td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>`;

    return `
      <div class="section-header-row">
        <div>
          <h2>Official TDOE FutureReadyTN Skills Rubrics (Scale 1–3)</h2>
          <p>Side-by-side scoring criteria for Professional and Pathway-Aligned Technical Skills.</p>
        </div>
        ${subtabs}
      </div>
      ${renderTable('Professional Skills Rubric (Scale 1–3)', PROFESSIONAL_SKILLS, false)}
      ${renderTable('Pathway-Aligned Technical Skills Rubric (Scale 1–3)', TECHNICAL_SKILLS, true)}
    `;
  }

  const evalData = state.assessments[stage];
  const isFinal = stage === 'final';
  const stageLabel = isFinal ? 'Final Evaluation' : 'Midpoint Evaluation';

  const renderCards = (skills, category) =>
    skills
      .map((sk) => {
        const val = evalData[category][sk.id];
        const midVal = state.assessments.midpoint[category][sk.id];
        const delta = isFinal && midVal != null && val != null ? val - midVal : null;
        const objective = category === 'technical' ? state.strPlan.technicalObjectives[sk.id] : '';
        return `
          <div class="rubric-skill-card">
            <div class="rubric-skill-head">
              <div>
                <div class="rubric-skill-title">${esc(sk.name)}</div>
                ${category === 'technical' ? `<div class="objective-callout"><strong>Placement Objective:</strong> ${objective ? esc(objective) : '<em>Define this specific technical skill in Step 2 (STR Training Plan) to auto-populate here.</em>'}</div>` : ''}
              </div>
              <div style="display:flex; align-items:center; gap:0.5rem;">
                ${isFinal && midVal != null ? `<span class="field-hint">Midpoint: <strong>${midVal}</strong></span>` : ''}
                ${isFinal ? formatDeltaBadge(delta) : ''}
              </div>
            </div>
            <div class="rubric-grid" role="radiogroup" aria-label="${esc(sk.name)} rating">
              ${[1, 2, 3]
                .map((lvl) => {
                  const lbl = lvl === 1 ? '1 · Working to Meet' : lvl === 2 ? '2 · Meets Expectations' : '3 · Exceeds Expectations';
                  const sel = val === lvl;
                  return `
                    <button type="button" class="rubric-option ${sel ? 'selected' : ''}" data-assess-stage="${stage}" data-assess-cat="${category}" data-assess-skill="${sk.id}" data-assess-val="${lvl}">
                      <span class="rubric-option-head"><span>${lbl}</span><span>${sel ? '●' : '○'}</span></span>
                      <span class="rubric-option-desc">${esc(sk.rubric[lvl])}</span>
                    </button>`;
                })
                .join('')}
            </div>
          </div>`;
      })
      .join('');

  return `
    <div class="section-header-row">
      <div>
        <h2>STR Skills Assessment — ${stageLabel}</h2>
        <p>${isFinal ? 'Record overall performance ratings upon placement conclusion. Growth deltas compute automatically against Midpoint.' : 'Record halfway progress ratings using the official 1–3 Professional and Technical Skills Rubrics.'}</p>
      </div>
      ${subtabs}
    </div>

    <div class="capstone-form-card">
      <div class="capstone-section-bar"><h3>Evaluation Details</h3></div>
      <div class="capstone-section-content">
        <div class="grid-2">
          <div class="form-group"><label for="f-evalDate">Date of ${stageLabel}</label><input id="f-evalDate" class="form-control" type="date" data-bind="assessments.${stage}.date" value="${esc(evalData.date)}" /></div>
          <div class="form-group"><label for="f-evalName">Workplace Mentor / Evaluator Name</label><input id="f-evalName" class="form-control" data-bind="assessments.${stage}.evaluatorName" value="${esc(evalData.evaluatorName || state.profile.mentorName)}" placeholder="Workplace mentor name" /></div>
        </div>
      </div>
    </div>

    <div class="capstone-form-card">
      <div class="capstone-section-bar">
        <h3>Professional Skills (Scale 1–3) <span class="subprompt">Click the matching rubric descriptor for each competency</span></h3>
        ${isFinal && a.hasProfGrowth ? `<span class="badge badge-light">Total Growth: ${a.totalProfGrowth >= 0 ? '+' : ''}${a.totalProfGrowth}</span>` : ''}
      </div>
      <div class="capstone-section-content">
        ${renderCards(PROFESSIONAL_SKILLS, 'professional')}
        <div class="form-group" style="margin-top:1rem;">
          <label for="f-profNotes">Mentor Notes — Professional Skills (${stageLabel})</label>
          <textarea id="f-profNotes" class="form-control" data-bind="assessments.${stage}.professionalNotes" placeholder="Feedback, strengths, and next steps...">${esc(evalData.professionalNotes)}</textarea>
        </div>
      </div>
    </div>

    <div class="capstone-form-card">
      <div class="capstone-section-bar">
        <h3>Pathway-Aligned Technical Skills (Scale 1–3) <span class="subprompt">Auto-populated with the student's 5 technical objectives</span></h3>
        ${isFinal && a.hasTechGrowth ? `<span class="badge badge-light">Total Growth: ${a.totalTechGrowth >= 0 ? '+' : ''}${a.totalTechGrowth}</span>` : ''}
      </div>
      <div class="capstone-section-content">
        ${renderCards(TECHNICAL_SKILLS, 'technical')}
        <div class="form-group" style="margin-top:1rem;">
          <label for="f-techNotes">Mentor Notes — Technical Skills (${stageLabel})</label>
          <textarea id="f-techNotes" class="form-control" data-bind="assessments.${stage}.technicalNotes" placeholder="Feedback on equipment, precision, and pathway technical progress...">${esc(evalData.technicalNotes)}</textarea>
        </div>
      </div>
    </div>
  `;
}

function renderSkillsStep() {
  return `
    ${renderSkillsCore()}
    ${renderStepFooter('str-plan', 'reflections', 'Continue to Student Reflections')}
  `;
}

/* ========================= STEP 4: STUDENT REFLECTIONS ========================= */
function renderReflectionsStep() {
  const stage = activeReflectionStage;
  const refl = state.reflections[stage];
  const titles = { pre: 'Pre-WBL Baseline Reflection', midpoint: 'Midpoint WBL Reflection', final: 'Final WBL Reflection' };
  const banners = {
    pre: 'Before stepping into your workplace, establish a baseline across Relevance (HSBP alignment), Training (skill confidence), and Support (social capital).',
    midpoint: 'At the halfway point of your experience, pause to evaluate progress, skill confidence growth, and expanding professional connections.',
    final: 'At placement conclusion, reflect on your overall growth, key professional connections, and how this experience anchors your postsecondary plan.'
  };

  const renderConfidence = (skills, key) =>
    skills
      .map((sk) => {
        const cur = refl[key][sk.id];
        const pre = state.reflections.pre[key][sk.id];
        const obj = key === 'technicalConfidence' ? state.strPlan.technicalObjectives[sk.id] : '';
        return `
          <div class="rating-row">
            <div class="rating-text">
              <div class="rating-title">${esc(sk.name)} ${stage !== 'pre' && pre != null && cur != null ? formatDeltaBadge(cur - pre) : ''}</div>
              <div class="rating-prompt">${esc(sk.reflectionPrompt)}</div>
              ${obj ? `<div class="objective-callout">${esc(obj)}</div>` : ''}
            </div>
            <div class="scale-group" role="radiogroup" aria-label="${esc(sk.name)} confidence">
              ${CONFIDENCE_SCALE.map((opt) => `<button type="button" class="scale-btn ${cur === opt.value ? 'selected' : ''}" data-refl-stage="${stage}" data-refl-field="${key}" data-refl-item="${sk.id}" data-refl-val="${opt.value}" title="${esc(opt.label)}">${esc(opt.short)}</button>`).join('')}
            </div>
          </div>`;
      })
      .join('');

  const renderSupport = () =>
    SUPPORT_STATEMENTS.map((st) => {
      const txt = stage === 'pre' ? st.pre : st.post;
      const cur = refl.supportRatings[st.id];
      const pre = state.reflections.pre.supportRatings[st.id];
      return `
        <div class="rating-row">
          <div class="rating-text">
            <div class="rating-title">${esc(txt)} ${stage !== 'pre' && pre != null && cur != null ? formatDeltaBadge(cur - pre) : ''}</div>
            ${stage !== 'pre' && pre != null ? `<div class="field-hint">Pre-WBL baseline: ${pre}/5</div>` : ''}
          </div>
          <div class="scale-group" role="radiogroup" aria-label="Support agreement rating">
            ${LIKERT_SCALE.map((opt) => `<button type="button" class="scale-btn ${cur === opt.value ? 'selected' : ''}" style="min-width:34px;" data-refl-stage="${stage}" data-refl-field="supportRatings" data-refl-item="${st.id}" data-refl-val="${opt.value}" title="${opt.value} | ${esc(opt.label)}">${opt.value}</button>`).join('')}
          </div>
        </div>`;
    }).join('');

  return `
    <div class="section-header-row">
      <div>
        <h2>${titles[stage]}</h2>
        <p>Complete Pre, Midpoint, and Final reflections to measure growth across all three STR pillars.</p>
      </div>
      <div class="sub-tabs" role="tablist">
        <button type="button" class="sub-tab ${stage === 'pre' ? 'active' : ''}" data-refl-tab="pre">Pre-WBL Baseline</button>
        <button type="button" class="sub-tab ${stage === 'midpoint' ? 'active' : ''}" data-refl-tab="midpoint">Midpoint Check-In</button>
        <button type="button" class="sub-tab ${stage === 'final' ? 'active' : ''}" data-refl-tab="final">Final Reflection</button>
      </div>
    </div>

    <div class="sso-pill-banner">
      <div>${esc(banners[stage])}</div>
      <div style="display:flex; align-items:center; gap:0.5rem;">
        <label for="f-reflDate" style="font-size:0.8rem; font-weight:700;">Date Completed:</label>
        <input id="f-reflDate" class="form-control" style="width:155px;" type="date" data-bind="reflections.${stage}.completedDate" value="${esc(refl.completedDate)}" />
      </div>
    </div>

    <div class="capstone-form-card">
      <div class="capstone-section-bar"><h3>Part 1 · Relevance <span class="subprompt">High School &amp; Beyond Plan and postsecondary direction</span></h3><span class="badge badge-light">RELEVANCE</span></div>
      <div class="capstone-section-content">
        ${stage === 'pre' ? `
          <div class="form-group"><label for="f-prePlans">Describe your current plans after high school (e.g., postsecondary degree, credential, workforce entrance).</label><textarea id="f-prePlans" class="form-control" data-bind="reflections.pre.postHighSchoolPlans">${esc(refl.postHighSchoolPlans)}</textarea></div>
          <div class="form-group" style="margin-top:0.9rem;"><label for="f-preAlign">In what ways do you think this experience will move you closer to your goals for after high school?</label><textarea id="f-preAlign" class="form-control" data-bind="reflections.pre.experienceAlignment">${esc(refl.experienceAlignment)}</textarea></div>
        ` : stage === 'midpoint' ? `
          <div class="form-group"><label for="f-midLearn">What have you learned or gained through this WBL experience <strong>so far</strong> that you believe will help you move closer toward your goals for after high school?</label><textarea id="f-midLearn" class="form-control" data-bind="reflections.midpoint.learnedSoFar">${esc(refl.learnedSoFar)}</textarea></div>
        ` : `
          <div class="form-group"><label for="f-finLearn">What did you learn or gain through this WBL experience that will help you move closer toward your goals for after high school?</label><textarea id="f-finLearn" class="form-control" data-bind="reflections.final.learnedOverall">${esc(refl.learnedOverall)}</textarea></div>
          <div class="form-group" style="margin-top:0.9rem; max-width:380px;"><label for="f-finGoalProg">Did this placement support progression toward your goals? <span class="field-hint">(Reporting Tool Col BP)</span></label><select id="f-finGoalProg" class="form-control" data-bind="reflections.final.supportedGoalProgression">${renderSelectOptions(['Yes', 'No'], refl.supportedGoalProgression)}</select></div>
        `}
      </div>
    </div>

    <div class="capstone-form-card">
      <div class="capstone-section-bar"><h3>Part 2 · Training (Skill Self-Confidence) <span class="subprompt">1 = Not at all confident · 2 = Somewhat confident · 3 = Confident</span></h3><span class="badge badge-light">TRAINING</span></div>
      <div class="capstone-section-content">
        <div class="info-tile-label" style="margin-bottom:0.25rem;">Professional Skills</div>
        ${renderConfidence(PROFESSIONAL_SKILLS, 'professionalConfidence')}
        <div class="info-tile-label" style="margin:1.25rem 0 0.25rem;">Pathway-Aligned Technical Skills</div>
        ${renderConfidence(TECHNICAL_SKILLS, 'technicalConfidence')}

        ${stage === 'pre' ? `
          <div class="form-group" style="margin-top:1.1rem;"><label for="f-preExcited">Which of the professional and/or technical skills listed above are you most excited to grow during this experience?</label><textarea id="f-preExcited" class="form-control" data-bind="reflections.pre.excitedToGrow">${esc(refl.excitedToGrow)}</textarea></div>
          <div class="form-group" style="margin-top:0.9rem;"><label for="f-preSupport">For which skills do you anticipate needing extra support?</label><textarea id="f-preSupport" class="form-control" data-bind="reflections.pre.needExtraSupport">${esc(refl.needExtraSupport)}</textarea></div>
        ` : stage === 'midpoint' ? `
          <div class="form-group" style="margin-top:1.1rem;"><label for="f-midGrown">Which of the professional and/or technical skills listed above do you feel you have grown the most in so far? Why?</label><textarea id="f-midGrown" class="form-control" data-bind="reflections.midpoint.grownMostSoFar">${esc(refl.grownMostSoFar)}</textarea></div>
          <div class="form-group" style="margin-top:0.9rem;"><label for="f-midSupport">For which skills do you need extra support? What kind of support would be helpful?</label><textarea id="f-midSupport" class="form-control" data-bind="reflections.midpoint.needExtraSupport">${esc(refl.needExtraSupport)}</textarea></div>
          <div class="form-group" style="margin-top:0.9rem;"><label for="f-midStep">What is one specific step you can take during the rest of your placement to keep improving your skills?</label><textarea id="f-midStep" class="form-control" data-bind="reflections.midpoint.improvementStep">${esc(refl.improvementStep)}</textarea></div>
        ` : `
          <div class="form-group" style="margin-top:1.1rem;"><label for="f-finGrown">Which of the professional and/or technical skills listed above do you feel you grew the most in your placement? How has this growth prepared you for your future plans?</label><textarea id="f-finGrown" class="form-control" data-bind="reflections.final.grownMostOverall">${esc(refl.grownMostOverall)}</textarea></div>
        `}
      </div>
    </div>

    <div class="capstone-form-card">
      <div class="capstone-section-bar"><h3>Part 3 · Support (Social Capital &amp; Networks) <span class="subprompt">1 = Strongly Disagree to 5 = Strongly Agree</span></h3><span class="badge badge-light">SUPPORT</span></div>
      <div class="capstone-section-content">
        ${renderSupport()}
        ${stage === 'midpoint' ? `
          <div class="form-group" style="margin-top:1.1rem;"><label for="f-midConn">What opportunities have you had to grow your professional connections through this experience so far?</label><textarea id="f-midConn" class="form-control" data-bind="reflections.midpoint.connectionOpportunities">${esc(refl.connectionOpportunities)}</textarea></div>
          <div class="form-group" style="margin-top:0.9rem;"><label for="f-midMeet">Are there other people you would like to meet with through this experience?</label><textarea id="f-midMeet" class="form-control" data-bind="reflections.midpoint.peopleToMeet">${esc(refl.peopleToMeet)}</textarea></div>
        ` : stage === 'final' ? `
          <div class="form-group" style="margin-top:1.1rem;"><label for="f-finConn">What opportunities did you have to grow your professional connections through this experience?</label><textarea id="f-finConn" class="form-control" data-bind="reflections.final.connectionOpportunities">${esc(refl.connectionOpportunities)}</textarea></div>
          <div class="form-group" style="margin-top:0.9rem;"><label for="f-finPeople">Who did you connect with through this experience that you would feel comfortable reaching out to for help with your education or career goals?</label><textarea id="f-finPeople" class="form-control" data-bind="reflections.final.keyConnections">${esc(refl.keyConnections)}</textarea></div>
        ` : ''}
      </div>
    </div>

    ${renderStepFooter('skills', 'summary', 'View Growth Summary & Export')}
  `;
}

/* ========================= STEP 5: SUMMARY & EXPORT ========================= */
function renderSummaryStep() {
  const a = computeAnalytics(state);
  const coaching = buildCoachingContext(state);
  const complianceChecks = [
    { label: 'Safety training completed & logged', ok: state.strPlan.safetyTrainingCompleted === 'Yes' && state.strPlan.safetyLogs.some((l) => l.topic.trim()) },
    { label: 'Workplace mentor assigned', ok: Boolean(state.profile.mentorName.trim()) },
    { label: "Child labor laws & workers' comp verified", ok: state.profile.meetsChildLaborLaws === 'Yes' && state.profile.workersComp === 'Yes' },
    { label: 'All 5 technical skill objectives defined', ok: TECHNICAL_SKILLS.every((s) => (state.strPlan.technicalObjectives[s.id] || '').trim()) },
    { label: 'Aligned to HSBP & Accelerated Pathway', ok: state.strPlan.hsbpAligned === 'Yes' && Boolean(state.strPlan.acceleratedPathway) },
    { label: 'All 7 authorization signatures documented', ok: SIGNATURE_ROLES.every((r) => (state.profile.signatures[r.id]?.name || '').trim()) }
  ];

  const renderBars = (items, max, preK, postK, labelFn) =>
    items
      .map((it, idx) => {
        const pre = it[preK];
        const post = it[postK];
        return `
          <div class="growth-bar-row">
            <div style="font-weight:600;">${esc(labelFn(it, idx))}</div>
            <div class="growth-track" title="Baseline: ${pre ?? '—'} · Final: ${post ?? '—'}">
              <div class="growth-fill-post" style="width:${post != null ? (post / max) * 100 : 0}%"></div>
              <div class="growth-fill-pre" style="width:${pre != null ? (pre / max) * 100 : 0}%"></div>
            </div>
            <div style="display:flex; justify-content:flex-end; align-items:center; gap:0.35rem;">
              <span>${pre ?? '—'}→${post ?? '—'}</span>
              ${formatDeltaBadge(it.growth)}
            </div>
          </div>`;
      })
      .join('');

  return `
    <div class="grid-2">
      <div class="capstone-form-card">
        <div class="capstone-section-bar"><h3>Training · Skills Assessment Growth (1–3)</h3><span class="badge badge-light">Mid → Final</span></div>
        <div class="capstone-section-content">
          <div class="info-tile-label" style="margin-bottom:0.3rem;">Professional Skills</div>
          ${renderBars(a.profItems, 3, 'mid', 'fin', (i) => i.shortName)}
          <div class="info-tile-label" style="margin:1rem 0 0.3rem;">Technical Skills</div>
          ${renderBars(a.techItems, 3, 'mid', 'fin', (i) => i.shortName)}
        </div>
      </div>

      <div class="capstone-form-card">
        <div class="capstone-section-bar"><h3>Support Growth &amp; TDOE Compliance</h3><span class="badge badge-light">Pre → Final</span></div>
        <div class="capstone-section-content">
          <div class="info-tile-label" style="margin-bottom:0.3rem;">Social Capital Indicators (1–5)</div>
          ${renderBars(a.supportItems, 5, 'pre', 'post', (_, i) => `Q${i + 1}: ${['People to go to', 'Ask for help', 'Meet new people', 'Strong relationships'][i]}`)}
          <div class="info-tile-label" style="margin:1.15rem 0 0.5rem;">Compliance Readiness Checklist</div>
          <div style="display:flex; flex-direction:column; gap:0.45rem;">
            ${complianceChecks.map((c) => `
              <div style="display:flex; align-items:center; gap:0.55rem; font-size:0.84rem;">
                <span class="badge ${c.ok ? 'badge-success' : 'badge-warning'}" style="min-width:24px; padding:0.15rem 0.4rem;">${c.ok ? '✓' : '·'}</span>
                <span style="color:${c.ok ? 'var(--text-main)' : 'var(--text-subtle)'};">${esc(c.label)}</span>
              </div>`).join('')}
          </div>
        </div>
      </div>
    </div>

    <div class="capstone-form-card">
      <div class="capstone-section-bar">
        <h3>Back-End WBL Pilot Data Reporting Tool Sync &amp; Exports <span class="subprompt">Populates all 68 columns (A–BP) of WBL Pilot | Data Reporting Tool.xlsx</span></h3>
        <span class="badge badge-light">${state.meta.lastReportingSyncAt ? `Synced ${esc(state.meta.lastReportingSyncAt.slice(0, 10))}` : 'Ready to Sync'}</span>
      </div>
      <div class="capstone-section-content">
        <div class="sso-pill-banner" style="margin-bottom:1rem;">
          <div>
            <strong>Automated Back-End Spreadsheet Population</strong>
            <div class="field-hint">Upserts this student's row by State Student ID (<code>${esc(state.profile.stateStudentId || 'Pending ID')}</code>) starting at Row 9 while preserving all 17 Excel Growth Score formulas (cols V–BM).</div>
          </div>
          <button type="button" class="btn btn-primary" id="btn-sync-reporting-tool">Sync to WBL Reporting Tool (Backend)</button>
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:0.6rem;">
          <button type="button" class="btn btn-outline" id="btn-copy-excel-tsv">Copy Row for Excel Paste (Row 9+ TSV)</button>
          <button type="button" class="btn btn-outline" id="btn-export-csv">Download Reporting Tool Row (.csv)</button>
          <button type="button" class="btn btn-outline" id="btn-print-packet-2">Print / Save Official STR Packet (PDF)</button>
          <button type="button" class="btn btn-subtle" id="btn-export-json">Download Student Record (.json)</button>
          <button type="button" class="btn btn-subtle" id="btn-import-json">Import Record (.json)</button>
          <button type="button" class="btn btn-subtle" id="btn-copy-coaching">Copy Tiger Navigator AI Coaching Payload</button>
        </div>
        <details style="margin-top:1rem;">
          <summary style="cursor:pointer; font-size:0.84rem; font-weight:700; color:var(--uhs-navy);">Preview Reporting Tool Row (68 Columns · A–BP) &amp; Tiger Navigator Payload</summary>
          <pre style="margin-top:0.6rem; padding:0.9rem; background:#f8fafc; border:1px solid var(--border-color); border-radius:8px; overflow:auto; max-height:260px; font-size:0.78rem;">${esc(JSON.stringify(coaching, null, 2))}</pre>
        </details>
      </div>
    </div>

    ${renderStepFooter('reflections', null, '')}
  `;
}

/* ========================= WORKPLACE MENTOR VIEW ========================= */
function renderMentorOverview() {
  const p = state.profile;
  const sp = state.strPlan;
  const a = computeAnalytics(state);
  const fullName = `${p.firstName} ${p.lastName}`.trim() || 'Not entered yet';
  const alertFlag = hasMedicalAlert(p.emergency.medicalAlerts);
  const activeSchedule = DAYS_OF_WEEK.filter((d) => {
    const r = p.schedule[d];
    return r && (r.from || r.to || Number(r.hours) > 0);
  });

  return `
    <div class="capstone-form-card emergency-card" aria-label="Student Emergency and Medical Contacts">
      <div class="capstone-section-bar emergency-bar">
        <h3>Emergency Contacts &amp; Medical Safety Information <span class="subprompt">Read-only on-site reference from Section 3</span></h3>
        <span class="badge badge-light">SAFETY REFERENCE</span>
      </div>
      <div class="capstone-section-content">
        <div class="grid-3">
          <div class="info-tile"><div class="info-tile-label">Primary Emergency Contact</div><div class="info-tile-value">${esc(p.emergency.primaryEmergencyContact || 'Not provided yet')}</div></div>
          <div class="info-tile"><div class="info-tile-label">Parent / Guardian 1</div><div class="info-tile-value">${esc(p.emergency.guardian1 || 'Not provided yet')}</div></div>
          <div class="info-tile"><div class="info-tile-label">Parent / Guardian 2</div><div class="info-tile-value">${esc(p.emergency.guardian2 || 'None listed')}</div></div>
          <div class="info-tile"><div class="info-tile-label">Student DOB &amp; Grade</div><div class="info-tile-value">${esc(p.dob || 'DOB not entered')} · ${esc(p.gradeLevel)} Grade</div></div>
          <div class="info-tile"><div class="info-tile-label">Insurance Carrier &amp; Policy #</div><div class="info-tile-value">${esc(p.emergency.insuranceInfo || 'Not provided yet')}</div></div>
          <div class="info-tile">
            <div class="info-tile-label">School WBL Coordinator</div>
            <div class="info-tile-value">
              ${esc(p.coordinatorName || 'Not provided yet')}
              ${p.coordinatorEmail ? `<div style="font-size:0.8rem; font-weight:500; margin-top:2px;"><a href="mailto:${esc(p.coordinatorEmail)}" style="color:var(--uhs-navy);">${esc(p.coordinatorEmail)}</a></div>` : ''}
            </div>
          </div>
        </div>
        <div class="medical-alert-box ${alertFlag ? '' : 'clear'}">
          <strong>Medical Alerts / Allergies:</strong> ${esc(p.emergency.medicalAlerts || 'None reported')}
        </div>
      </div>
    </div>

    <div class="capstone-form-card">
      <div class="capstone-section-bar">
        <h3>Student Placement &amp; Weekly Work Schedule <span class="subprompt">Read-only placement details &amp; compliance status</span></h3>
        <span class="badge badge-light">${a.weeklyHours} hrs / week</span>
      </div>
      <div class="capstone-section-content">
        <div class="grid-3" style="margin-bottom:1.1rem;">
          <div class="info-tile"><div class="info-tile-label">Student &amp; High School</div><div class="info-tile-value">${esc(fullName)}<div class="field-hint">${esc(p.highSchool)} (${esc(p.district)})</div></div></div>
          <div class="info-tile"><div class="info-tile-label">Placement Term Dates</div><div class="info-tile-value">${esc(p.startDate || 'TBD')} to ${esc(p.endDate || 'TBD')}</div></div>
          <div class="info-tile"><div class="info-tile-label">Pathway &amp; Target Credential</div><div class="info-tile-value">${esc(sp.acceleratedPathway || 'Not specified')}<div class="field-hint">${esc(sp.targetCredential || sp.cteProgramOfStudy || '')}</div></div></div>
          <div class="info-tile"><div class="info-tile-label">Compensation</div><div class="info-tile-value">${p.paidPosition === 'Yes' ? `Paid · $${esc(p.hourlyWage || '0')}/hr` : 'Unpaid credit-bearing'}</div></div>
          <div class="info-tile"><div class="info-tile-label">Workers' Comp Coverage</div><div class="info-tile-value">${esc(p.workersComp)}</div></div>
          <div class="info-tile"><div class="info-tile-label">Child Labor Laws Verified</div><div class="info-tile-value">${esc(p.meetsChildLaborLaws)}</div></div>
        </div>
        <div class="info-tile-label" style="margin-bottom:0.45rem;">Expected Weekly Schedule</div>
        ${activeSchedule.length > 0 ? `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Day</th><th>From</th><th>To</th><th>Hours</th></tr></thead>
              <tbody>${activeSchedule.map((d) => `<tr><td><strong>${d}</strong></td><td>${esc(p.schedule[d].from || '—')}</td><td>${esc(p.schedule[d].to || '—')}</td><td>${esc(p.schedule[d].hours || '0')} hrs</td></tr>`).join('')}</tbody>
            </table>
          </div>` : `<p class="field-hint">No weekly schedule entered yet by the student.</p>`}
      </div>
    </div>

    ${renderStepFooter(null, 'mentor-plan', 'View Training Plan & Safety Log', true)}
  `;
}

function renderMentorPlan() {
  const sp = state.strPlan;
  const loggedSafety = sp.safetyLogs.filter((l) => l.topic.trim());
  return `
    <div class="capstone-form-card">
      <div class="capstone-section-bar"><h3>5 Pathway-Aligned Technical Skill Objectives <span class="subprompt">Read-only placement goals anchoring Midpoint &amp; Final evaluations</span></h3><span class="badge badge-light">TRAINING</span></div>
      <div class="capstone-section-content">
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th style="width:34%">Technical Domain</th><th>Placement-Specific Objective</th></tr></thead>
            <tbody>
              ${TECHNICAL_SKILLS.map((sk, idx) => `
                <tr style="vertical-align:top;">
                  <td><strong>${idx + 1}. ${esc(sk.name)}</strong><div class="field-hint">${esc(sk.planDescription)}</div></td>
                  <td>${sp.technicalObjectives[sk.id] ? esc(sp.technicalObjectives[sk.id]) : '<em class="field-hint">Not defined yet</em>'}</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="capstone-form-card">
      <div class="capstone-section-bar"><h3>Safety Training Verification Log &amp; Networking Goal</h3><span class="badge badge-light">Completed: ${esc(sp.safetyTrainingCompleted)}</span></div>
      <div class="capstone-section-content">
        ${loggedSafety.length > 0 ? `
          <div class="table-wrap" style="margin-bottom:1rem;">
            <table class="data-table">
              <thead><tr><th>Topic</th><th>Trainer</th><th>Location</th><th>Date</th></tr></thead>
              <tbody>${loggedSafety.map((l) => `<tr><td><strong>${esc(l.topic)}</strong></td><td>${esc(l.trainer)}</td><td>${esc(l.location)}</td><td>${esc(l.date)}</td></tr>`).join('')}</tbody>
            </table>
          </div>` : `<p class="field-hint" style="margin-bottom:1rem;">No safety trainings logged yet.</p>`}
        <div class="grid-2">
          <div class="info-tile"><div class="info-tile-label">Social Capital &amp; Networking Goal</div><div class="info-tile-value" style="font-weight:500;">${esc(sp.socialCapitalGoal || 'Not entered yet')}</div></div>
          <div class="info-tile"><div class="info-tile-label">Pathway Progression &amp; Career Relevance</div><div class="info-tile-value" style="font-weight:500;">${esc(sp.pathwayProgression || sp.careerGoalsAlignment || 'Not entered yet')}</div></div>
        </div>
      </div>
    </div>

    ${renderStepFooter('mentor-overview', 'mentor-eval', 'Go to Skills Evaluation', true)}
  `;
}

function renderMentorEvaluation() {
  const stage = activeAssessmentStage;
  const counts = stage !== 'rubric-guide' ? countMentorScored(stage) : null;
  const submitBanner = stage !== 'rubric-guide' ? `
    <div class="sso-pill-banner">
      <div>
        <strong>${stage === 'final' ? 'Final' : 'Midpoint'} Evaluation Progress: ${counts.total} / 10 Skills Scored</strong>
        <div class="field-hint">Professional: ${counts.prof}/5 · Technical: ${counts.tech}/5</div>
      </div>
      <button type="button" class="btn btn-primary" id="btn-mentor-submit-eval" data-submit-stage="${stage}">Submit ${stage === 'final' ? 'Final' : 'Midpoint'} Evaluation to Tiger Navigator</button>
    </div>` : '';

  return `
    ${renderSkillsCore()}
    ${submitBanner}
    ${renderStepFooter('mentor-plan', 'mentor-signoff', 'Continue to Sign-Off & Export', true)}
  `;
}

function renderMentorSignoff() {
  const p = state.profile;
  const sig = p.signatures.mentor || { name: '', date: '' };
  const mid = countMentorScored('midpoint').total;
  const fin = countMentorScored('final').total;

  return `
    <div class="capstone-form-card">
      <div class="capstone-section-bar">
        <h3>Workplace Mentor Authorization &amp; Sign-Off <span class="subprompt">Approve Training Plan &amp; TDOE WBL Quality Framework compliance</span></h3>
        <span class="badge badge-light">${sig.name.trim() ? 'Signed' : 'Signature Needed'}</span>
      </div>
      <div class="capstone-section-content">
        <div class="grid-2" style="margin-bottom:1.15rem;">
          <div class="form-group"><label for="f-mentorSigName">Workplace Mentor Signature (Full Name)</label><input id="f-mentorSigName" class="form-control" data-bind="profile.signatures.mentor.name" value="${esc(sig.name)}" placeholder="Type full name to e-sign" /></div>
          <div class="form-group"><label for="f-mentorSigDate">Date Signed</label><input id="f-mentorSigDate" class="form-control" type="date" data-bind="profile.signatures.mentor.date" value="${esc(sig.date)}" /></div>
        </div>
        <div class="info-tile-label" style="margin-bottom:0.45rem;">Other Packet Signatures (Read-Only)</div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Role</th><th>Signed By</th><th>Date</th></tr></thead>
            <tbody>
              ${SIGNATURE_ROLES.filter((r) => r.id !== 'mentor').map((r) => {
                const s = p.signatures[r.id] || { name: '', date: '' };
                return `<tr><td><strong>${esc(r.label)}</strong></td><td>${s.name ? esc(s.name) : '<em class="field-hint">Pending</em>'}</td><td>${esc(s.date || '—')}</td></tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="capstone-form-card">
      <div class="capstone-section-bar"><h3>Print &amp; Return Completed Mentor Evaluation</h3><span class="badge badge-light">Mid ${mid}/10 · Fin ${fin}/10</span></div>
      <div class="capstone-section-content" style="display:flex; flex-wrap:wrap; gap:0.65rem;">
        <button type="button" class="btn btn-primary" id="btn-print-packet-2">Print / Save Mentor Assessment &amp; Emergency Sheet</button>
        <button type="button" class="btn btn-outline" id="btn-mentor-export-eval">Download Completed Evaluation (.json)</button>
        <button type="button" class="btn btn-subtle" id="btn-import-json">Load Student Placement File (.json)</button>
      </div>
    </div>

    ${renderStepFooter('mentor-eval', null, '', true)}
  `;
}

/* ========================= PRINTABLE PACKETS ========================= */
function renderPrintPacket() {
  const p = state.profile;
  const sp = state.strPlan;
  const a = computeAnalytics(state);
  const fullName = `${p.firstName} ${p.lastName}`.trim() || '________________';

  els.printPacket.innerHTML = `
    <div class="tn-print-page">
      <h2 style="margin:0; color:#001f5b;">FutureReadyTN Work-Based Learning (WBL) STR Training Plan</h2>
      <p style="margin:2px 0 12px; color:#475569; font-size:10pt;">Pilot Edition — SY 2026–2027 · Generated via Tiger Navigator (University High School)</p>
      <table class="tn-print-table">
        <tr><th>Student Name</th><td>${esc(fullName)} (ID: ${esc(p.stateStudentId)})</td><th>District / High School</th><td>${esc(p.district)} · ${esc(p.highSchool)}</td></tr>
        <tr><th>Employer</th><td>${esc(p.companyName)} (${esc(p.industrySector)})</td><th>WBL Experience</th><td>${esc(p.wblType)} · ${a.weeklyHours} hrs/wk</td></tr>
        <tr><th>Workplace Mentor</th><td>${esc(p.mentorName)} (${esc(p.mentorEmail)})</td><th>Placement Dates</th><td>${esc(p.startDate)} to ${esc(p.endDate)}</td></tr>
        <tr><th>Accelerated Pathway</th><td>${esc(sp.acceleratedPathway)}</td><th>Target Credential</th><td>${esc(sp.targetCredential)}</td></tr>
      </table>
      <h3 style="margin:12px 0 6px; color:#003087;">Section 2 · Specific Technical Skill Objectives</h3>
      <table class="tn-print-table">
        <thead><tr><th>Domain</th><th>Placement Objective</th></tr></thead>
        <tbody>${TECHNICAL_SKILLS.map((sk) => `<tr><td><strong>${esc(sk.name)}</strong></td><td>${esc(sp.technicalObjectives[sk.id] || '—')}</td></tr>`).join('')}</tbody>
      </table>
      <h3 style="margin:12px 0 6px; color:#003087;">Section 3 · Emergency Information &amp; Medical Consent</h3>
      <table class="tn-print-table">
        <tr><th>Student DOB &amp; Grade</th><td>${esc(p.dob)} · ${esc(p.gradeLevel)}</td><th>Primary Emergency Contact</th><td>${esc(p.emergency.primaryEmergencyContact)}</td></tr>
        <tr><th>Parent/Guardian 1</th><td>${esc(p.emergency.guardian1)}</td><th>Parent/Guardian 2</th><td>${esc(p.emergency.guardian2)}</td></tr>
        <tr><th>Insurance &amp; Policy #</th><td>${esc(p.emergency.insuranceInfo)}</td><th>Medical Alerts</th><td><strong>${esc(p.emergency.medicalAlerts || 'None reported')}</strong></td></tr>
      </table>
    </div>
    <div class="tn-print-page">
      <h3 style="margin:0 0 6px; color:#003087;">Section 4 · Signatures &amp; Authorizations</h3>
      <table class="tn-print-table">
        <thead><tr><th>Role</th><th>Signature / Name</th><th>Date</th></tr></thead>
        <tbody>${SIGNATURE_ROLES.map((r) => `<tr><td>${esc(r.label)}</td><td>${esc(p.signatures[r.id]?.name || '')}</td><td>${esc(p.signatures[r.id]?.date || '')}</td></tr>`).join('')}</tbody>
      </table>
      <h3 style="margin:12px 0 6px; color:#003087;">STR Skills Assessment (Midpoint → Final)</h3>
      <table class="tn-print-table">
        <thead><tr><th>Competency</th><th>Midpoint</th><th>Final</th><th>Growth</th></tr></thead>
        <tbody>
          ${a.profItems.map((i) => `<tr><td>${esc(i.name)}</td><td>${i.mid ?? '—'}</td><td>${i.fin ?? '—'}</td><td>${i.growth ?? '—'}</td></tr>`).join('')}
          ${a.techItems.map((i) => `<tr><td>${esc(i.name)}</td><td>${i.mid ?? '—'}</td><td>${i.fin ?? '—'}</td><td>${i.growth ?? '—'}</td></tr>`).join('')}
        </tbody>
      </table>
      <h3 style="margin:12px 0 6px; color:#003087;">STR Student Reflections — Social Capital Growth</h3>
      <table class="tn-print-table">
        <thead><tr><th>Support Indicator</th><th>Pre</th><th>Mid</th><th>Final</th><th>Growth</th></tr></thead>
        <tbody>${a.supportItems.map((i) => `<tr><td>${esc(i.post)}</td><td>${i.pre ?? '—'}</td><td>${i.mid ?? '—'}</td><td>${i.post ?? '—'}</td><td>${i.growth ?? '—'}</td></tr>`).join('')}</tbody>
      </table>
    </div>
  `;
}

function renderMentorPrintPacket() {
  const p = state.profile;
  const sp = state.strPlan;
  const a = computeAnalytics(state);
  const fullName = `${p.firstName} ${p.lastName}`.trim() || '________________';

  els.printPacket.innerHTML = `
    <div class="tn-print-page">
      <h2 style="margin:0; color:#001f5b;">Workplace Mentor Quick-Reference &amp; STR Skills Assessment</h2>
      <p style="margin:2px 0 12px; color:#475569; font-size:10pt;">FutureReadyTN WBL Pilot — SY 2026–2027 · Generated via Tiger Navigator</p>
      <h3 style="margin:10px 0 6px; color:#991b1b;">Emergency Contact &amp; Medical Safety Summary</h3>
      <table class="tn-print-table">
        <tr><th>Student Name</th><td>${esc(fullName)} (DOB: ${esc(p.dob)} · ${esc(p.gradeLevel)})</td><th>School / Coordinator</th><td>${esc(p.highSchool)} · ${esc(p.coordinatorName)} (${esc(p.coordinatorEmail)})</td></tr>
        <tr><th>Primary Emergency Contact</th><td>${esc(p.emergency.primaryEmergencyContact)}</td><th>Insurance &amp; Policy #</th><td>${esc(p.emergency.insuranceInfo)}</td></tr>
        <tr><th>Parent / Guardian 1</th><td>${esc(p.emergency.guardian1)}</td><th>Parent / Guardian 2</th><td>${esc(p.emergency.guardian2)}</td></tr>
        <tr><th>Medical Alerts / Allergies</th><td colspan="3"><strong>${esc(p.emergency.medicalAlerts || 'None reported')}</strong></td></tr>
      </table>
      <h3 style="margin:12px 0 6px; color:#003087;">STR Skills Assessment — Midpoint &amp; Final Evaluation (Scale 1–3)</h3>
      <table class="tn-print-table">
        <thead><tr><th>Competency / Technical Objective</th><th>Midpoint</th><th>Final</th><th>Growth</th></tr></thead>
        <tbody>
          ${a.profItems.map((i) => `<tr><td><strong>${esc(i.name)}</strong></td><td>${i.mid ?? '—'}</td><td>${i.fin ?? '—'}</td><td>${i.growth ?? '—'}</td></tr>`).join('')}
          ${a.techItems.map((i) => `<tr><td><strong>${esc(i.name)}</strong><div style="font-size:8.5pt;">${esc(sp.technicalObjectives[i.id] || '')}</div></td><td>${i.mid ?? '—'}</td><td>${i.fin ?? '—'}</td><td>${i.growth ?? '—'}</td></tr>`).join('')}
        </tbody>
      </table>
      <table class="tn-print-table">
        <tr><th>Midpoint Notes</th><td>Prof: ${esc(state.assessments.midpoint.professionalNotes || '—')} | Tech: ${esc(state.assessments.midpoint.technicalNotes || '—')}</td></tr>
        <tr><th>Final Notes</th><td>Prof: ${esc(state.assessments.final.professionalNotes || '—')} | Tech: ${esc(state.assessments.final.technicalNotes || '—')}</td></tr>
        <tr><th>Workplace Mentor Signature</th><td>${esc(p.signatures.mentor?.name || '________________')} · Date: ${esc(p.signatures.mentor?.date || '________')}</td></tr>
      </table>
    </div>
  `;
}

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function renderSignerModal() {
  if (!activeSignerModal) return '';
  const role = SIGNATURE_ROLES.find((r) => r.id === activeSignerModal);
  if (!role) return '';
  const sig = state.profile.signatures[role.id] || { name: '', date: '', email: '' };
  const email = getEffectiveSignerEmail(role.id);
  const fullName = `${state.profile.firstName} ${state.profile.lastName}`.trim() || 'Student';
  const today = new Date().toISOString().slice(0, 10);

  return `
    <div class="tn-modal-backdrop" id="signer-modal-backdrop" role="dialog" aria-modal="true" aria-label="${esc(role.label)} e-signature">
      <div class="tn-modal">
        <div class="capstone-section-bar">
          <h3>E-Signature Request · ${esc(role.label)}</h3>
          <button type="button" class="btn btn-subtle" style="padding:0.25rem 0.6rem;" id="btn-close-signer-modal">✕</button>
        </div>
        <div class="capstone-section-content">
          <div class="info-tile" style="margin-bottom:0.9rem;">
            <div class="info-tile-label">Routed Recipient (${esc(role.sourceLabel)})</div>
            <div class="info-tile-value">${esc(email || 'No email set yet')}</div>
            <div class="field-hint" style="margin-top:0.25rem;">Placement: <strong>${esc(fullName)}</strong> at <strong>${esc(state.profile.companyName || 'Pending Site')}</strong> (${esc(state.profile.wblType)})</div>
          </div>
          <p style="font-size:0.83rem; color:var(--text-muted); margin-bottom:0.9rem;">
            By signing below, you confirm approval of this FutureReadyTN STR Personalized Learning Plan and compliance with district, state, and federal guidelines, Tennessee Child Labor Laws, and the TDOE WBL Quality Framework.
          </p>
          <div class="grid-2">
            <div class="form-group">
              <label for="modal-sig-name">Typed Legal Signature</label>
              <input id="modal-sig-name" class="form-control" value="${esc(sig.name)}" placeholder="Enter full name to sign" />
            </div>
            <div class="form-group">
              <label for="modal-sig-date">Date</label>
              <input id="modal-sig-date" class="form-control" type="date" value="${esc(sig.date || today)}" />
            </div>
          </div>
          <div style="display:flex; justify-content:flex-end; gap:0.55rem; margin-top:1.1rem;">
            <button type="button" class="btn btn-subtle" id="btn-close-signer-modal-2">Cancel</button>
            <button type="button" class="btn btn-primary" id="btn-confirm-signer-modal" data-confirm-role="${role.id}">Sign &amp; Approve Plan</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function routeSignatureRoles(roleIds) {
  const missing = [];
  const requests = [];
  const nowIso = new Date().toISOString();
  const baseUrl = window.location.origin && window.location.origin !== 'null'
    ? `${window.location.origin}${window.location.pathname}`
    : 'https://tiger-navigator.github.io/Navigator/';

  roleIds.forEach((roleId) => {
    const role = SIGNATURE_ROLES.find((r) => r.id === roleId);
    if (!role) return;
    const sig = state.profile.signatures[roleId];
    if (sig?.name?.trim()) return; // already signed
    const email = getEffectiveSignerEmail(roleId);
    if (!email || !email.includes('@')) {
      missing.push(role.label);
      return;
    }
    const token = sig.token || `sig-${roleId}-${Math.random().toString(36).slice(2, 10)}`;
    sig.email = email;
    sig.token = token;
    sig.status = 'sent';
    sig.sentAt = nowIso;
    requests.push({
      roleId,
      roleLabel: role.label,
      emailSource: role.emailSource,
      recipientEmail: email,
      token,
      signingUrl: `${baseUrl}?mode=sign&signer=${encodeURIComponent(roleId)}&token=${encodeURIComponent(token)}`,
      sentAt: nowIso
    });
  });

  if (requests.length > 0) {
    persistState();
    bridge.notifyRouteSignatures(requests, state);
    renderMain();
  }

  if (requests.length > 0 && missing.length > 0) {
    showToast(`Routed ${requests.length} signature request(s). Missing valid email for: ${missing.join(', ')}`);
  } else if (requests.length > 0) {
    showToast(`Routed ${requests.length} signature request(s) via Tiger Navigator email queue`);
  } else if (missing.length > 0) {
    showToast(`Enter a valid email first for: ${missing.join(', ')}`);
  } else {
    showToast('All selected signatures are already completed!');
  }
}

function renderActiveStudentBanner() {
  if (cohort.length <= 1) return '';
  return `
    <div class="active-student-banner">
      <div>
        <strong>Active Student Record (${activeStudentIdx + 1} of ${cohort.length}):</strong>
        ${esc(`${state.profile.firstName} ${state.profile.lastName}`.trim() || 'Unnamed Student')}
        ${state.profile.companyName ? `<span class="field-hint"> · ${esc(state.profile.companyName)}</span>` : ''}
      </div>
      <div style="display:flex; align-items:center; gap:0.45rem; flex-wrap:wrap;">
        <select id="select-active-student" class="form-control" style="width:auto; padding:0.32rem 0.65rem; font-size:0.8rem;">
          ${cohort.map((rec, i) => {
            const nm = `${rec.profile.firstName} ${rec.profile.lastName}`.trim() || `Student #${i + 1}`;
            return `<option value="${i}" ${i === activeStudentIdx ? 'selected' : ''}>${esc(nm)} (${esc(rec.strPlan.acceleratedPathway || rec.profile.wblType)})</option>`;
          }).join('')}
        </select>
        <button type="button" class="btn btn-outline" style="padding:0.32rem 0.65rem; font-size:0.78rem;" data-switch-role="admin">Coordinator Admin →</button>
      </div>
    </div>
  `;
}

/* ========================= COORDINATOR ADMIN VIEW ========================= */
function renderAdminRoster() {
  return `
    <div class="capstone-form-card">
      <div class="capstone-section-bar">
        <h3>SY 2026–2027 WBL District Pilot Cohort Roster <span class="subprompt">Click any student to inspect their Student Portfolio or Workplace Mentor View</span></h3>
        <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
          <button type="button" class="btn btn-subtle" style="padding:0.35rem 0.7rem; font-size:0.78rem;" id="btn-import-json">Import Student JSON</button>
          <button type="button" class="btn btn-outline" style="background:#fff; padding:0.35rem 0.7rem; font-size:0.78rem;" id="btn-add-cohort-student">+ Add Student Placement</button>
        </div>
      </div>
      <div class="capstone-section-content">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Row</th>
                <th>Student &amp; State ID</th>
                <th>Pathway &amp; Employer</th>
                <th>WBL Type · Hrs</th>
                <th>Signatures</th>
                <th>Skills Growth</th>
                <th>Support Growth</th>
                <th>Compliance</th>
                <th>Inspect</th>
              </tr>
            </thead>
            <tbody>
              ${cohort.map((rec, idx) => {
                const a = computeAnalytics(rec);
                const p = rec.profile;
                const sp = rec.strPlan;
                const fullName = `${p.firstName} ${p.lastName}`.trim() || `New Student #${idx + 1}`;
                const signedCount = SIGNATURE_ROLES.filter((r) => (p.signatures[r.id]?.name || '').trim()).length;
                const compliant = sp.safetyTrainingCompleted === 'Yes' && p.meetsChildLaborLaws === 'Yes' && p.workersComp === 'Yes' && Boolean((p.mentorName || '').trim());
                return `
                  <tr style="${idx === activeStudentIdx ? 'background:#f0f6ff;' : ''}">
                    <td><strong>Row ${9 + idx}</strong></td>
                    <td>
                      <strong>${esc(fullName)}</strong>
                      <div class="field-hint">${esc(p.stateStudentId || 'ID Pending')} · ${esc(p.gradeLevel)}</div>
                    </td>
                    <td>
                      <strong>${esc(p.companyName || 'Pending Employer')}</strong>
                      <div class="field-hint">${esc(sp.acceleratedPathway || 'Pathway Pending')}</div>
                    </td>
                    <td>
                      ${esc(p.wblType)}
                      <div class="field-hint">${a.weeklyHours} hrs/wk · ${p.paidPosition === 'Yes' ? `$${esc(p.hourlyWage)}/hr` : 'Unpaid'}</div>
                    </td>
                    <td>
                      <span class="badge ${signedCount === 7 ? 'badge-success' : 'badge-warning'}">${signedCount} / 7 Signed</span>
                    </td>
                    <td>
                      Prof ${formatDeltaBadge(a.hasProfGrowth ? a.totalProfGrowth : null)}
                      <div style="margin-top:0.2rem;">Tech ${formatDeltaBadge(a.hasTechGrowth ? a.totalTechGrowth : null)}</div>
                    </td>
                    <td>${formatDeltaBadge(a.hasSupportGrowth ? a.totalSupportGrowth : null)}</td>
                    <td>
                      <span class="badge ${compliant ? 'badge-success' : 'badge-warning'}">${compliant ? '✓ Verified' : 'Needs Review'}</span>
                    </td>
                    <td style="white-space:nowrap;">
                      <div style="display:flex; gap:0.3rem; flex-wrap:wrap;">
                        <button type="button" class="btn btn-outline" style="padding:0.3rem 0.55rem; font-size:0.74rem;" data-select-student="${idx}" data-target-role="student">Student</button>
                        <button type="button" class="btn btn-subtle" style="padding:0.3rem 0.55rem; font-size:0.74rem;" data-select-student="${idx}" data-target-role="mentor">Mentor</button>
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="sso-pill-banner">
      <div>
        <strong>Direct Alignment with TDOE WBL District Pilot Data Reporting Tool</strong>
        <div class="field-hint">Every edit in Student View or Workplace Mentor View automatically updates the corresponding Row (Row 9+) in Tab 2, with all 17 Excel Growth Score formulas preserved.</div>
      </div>
      <button type="button" class="btn btn-primary" data-nav-admin="admin-reporting">Open Populated Reporting Tool (Cols A–BP) →</button>
    </div>
  `;
}

function renderAdminReporting() {
  const firstProfile = cohort[0]?.profile || state.profile;
  const groups = [
    { id: 'all', label: 'All 68 Cols (A–BP)' },
    { id: 'placement', label: 'Placement (A–S)' },
    { id: 'support', label: 'Support Growth (T–AF)' },
    { id: 'prof', label: 'Prof. Skills (AG–AW)' },
    { id: 'tech', label: 'Tech. Skills (AX–BM)' },
    { id: 'relevance', label: 'Relevance (BN–BP)' }
  ];

  const visibleCols = activeReportGroup === 'all'
    ? REPORTING_TOOL_COLUMNS
    : REPORTING_TOOL_COLUMNS.filter((c) => c.group === activeReportGroup || ['A', 'B', 'C'].includes(c.col));

  const flatRows = cohort.map((rec) => buildReportingToolRow(rec));

  return `
    <div class="capstone-form-card">
      <div class="capstone-section-bar">
        <h3>Live Populated View · WBL Pilot | Data Reporting Tool.xlsx <span class="subprompt">Exact 68-column TDOE schema (A–BP) with 17 automated Excel Growth Score formulas</span></h3>
        <span class="badge badge-light">${cohort.length} Student Rows (Row 9–${8 + cohort.length})</span>
      </div>
      <div class="capstone-section-content">
        <div class="excel-meta-strip">
          <div class="excel-meta-cell"><strong>C3</strong> Coordinator: <span>${esc(firstProfile.coordinatorName || 'Lauren Beaupre')}</span></div>
          <div class="excel-meta-cell"><strong>G3</strong> Email: <span>${esc(firstProfile.coordinatorEmail || 'lauren.beaupre@k12.memphis.edu')}</span></div>
          <div class="excel-meta-cell"><strong>C4</strong> Pilot District: <span>${esc(firstProfile.district || 'University Schools of Memphis')}</span></div>
          <div class="excel-meta-cell"><strong>Formulas</strong> <span>17 Growth Columns (V–BM) auto-calculated</span></div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; flex-wrap:wrap; margin-bottom:0.85rem;">
          <div class="sub-tabs" role="tablist">
            ${groups.map((g) => `<button type="button" class="sub-tab ${activeReportGroup === g.id ? 'active' : ''}" data-report-group="${g.id}">${esc(g.label)}</button>`).join('')}
          </div>
          <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" id="btn-download-official-xlsx">Download Official TDOE Template (.xlsx)</button>
            <button type="button" class="btn btn-outline" id="btn-download-live-xlsx">Export Live Edits (.xlsx)</button>
            <button type="button" class="btn btn-subtle" id="btn-download-cohort-csv">Download CSV</button>
            <button type="button" class="btn btn-subtle" id="btn-copy-cohort-tsv">Copy Row 9+ TSV</button>
          </div>
        </div>

        <div class="excel-preview-wrap">
          <table class="excel-table">
            <thead>
              <tr>
                <th class="col-row"><span class="excel-col-letter">#</span>Row</th>
                ${visibleCols.map((c) => `
                  <th class="col-${c.group}" title="Column ${c.col}: ${esc(c.key)}${c.formula ? ` (Formula: =${c.formula(9)})` : ''}">
                    <span class="excel-col-letter">${c.col}${c.formula ? ' · fx' : ''}</span>
                    ${esc(c.key)}
                  </th>
                `).join('')}
              </tr>
            </thead>
            <tbody>
              ${flatRows.map((rowObj, idx) => {
                const rnum = 9 + idx;
                return `
                  <tr>
                    <td class="excel-sticky-row">${rnum}</td>
                    ${visibleCols.map((c) => {
                      const rawVal = rowObj[c.key];
                      const displayVal = rawVal === '' || rawVal == null ? '—' : (c.formula && Number(rawVal) > 0 ? `+${rawVal}` : rawVal);
                      if (c.formula) {
                        const fx = `=${c.formula(rnum)}`;
                        return `<td class="${c.total ? 'excel-total-cell' : 'excel-formula-cell'}" title="Excel formula: ${fx}">${esc(displayVal)}<span class="excel-formula-chip">${fx}</span></td>`;
                      }
                      return `<td>${esc(displayVal)}</td>`;
                    }).join('')}
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>

        <p style="font-size:0.78rem; color:var(--text-subtle); margin-top:0.75rem;">
          <strong>Tip for Funders &amp; Reviewers:</strong> Green cells denote live Excel formulas from the uploaded <em>WBL Pilot | Data Reporting Tool.xlsx</em> workbook. Click <strong>Download Official TDOE Template (.xlsx)</strong> to open the exact uploaded spreadsheet pre-populated with Maya Brooks (Row 9), Devon Carter (Row 10), and Elena Ramirez (Row 11), including Sheet 2 (<em>Data Collection Framework</em>), official formatting, and all 17 live formulas.
        </p>
      </div>
    </div>
  `;
}

function renderAdminDirectory() {
  const dir = state.schoolDirectory || {};
  const schoolRoles = SIGNATURE_ROLES.filter((r) => r.emailSource === 'school');

  return `
    <div class="capstone-form-card">
      <div class="capstone-section-bar">
        <h3>University High School Pre-Populated Signer Directory <span class="subprompt">Applied automatically to Section 4 of every student's Placement Profile</span></h3>
        <button type="button" class="btn btn-outline" style="background:#fff; padding:0.35rem 0.75rem; font-size:0.8rem;" id="btn-apply-school-dir">Apply to All ${cohort.length} Students</button>
      </div>
      <div class="capstone-section-content">
        <div class="grid-2">
          ${schoolRoles.map((r) => {
            const entry = dir[r.id] || { name: '', email: '' };
            return `
              <div class="info-tile">
                <div class="info-tile-label">${esc(r.label)}</div>
                <div style="display:grid; gap:0.45rem; margin-top:0.4rem;">
                  <input class="form-control" data-school-dir-role="${r.id}" data-school-dir-field="name" value="${esc(entry.name)}" placeholder="Official full name" />
                  <input class="form-control" type="email" data-school-dir-role="${r.id}" data-school-dir-field="email" value="${esc(entry.email)}" placeholder="official@k12.memphis.edu" />
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>

    <div class="capstone-form-card">
      <div class="capstone-section-bar">
        <h3>Cohort 7-Party Signature Routing Matrix <span class="subprompt">Student-specified (Student, Parent, Mentor) + School pre-populated signers</span></h3>
      </div>
      <div class="capstone-section-content">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Student</th>
                ${SIGNATURE_ROLES.map((r) => `<th>${esc(r.label.replace(' Signature', ''))}</th>`).join('')}
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${cohort.map((rec, idx) => {
                const nm = `${rec.profile.firstName} ${rec.profile.lastName}`.trim() || `Student #${idx + 1}`;
                const pendingCount = SIGNATURE_ROLES.filter((r) => !(rec.profile.signatures[r.id]?.name || '').trim()).length;
                return `
                  <tr>
                    <td><strong>${esc(nm)}</strong><div class="field-hint">${esc(rec.profile.companyName || '')}</div></td>
                    ${SIGNATURE_ROLES.map((r) => {
                      const sig = rec.profile.signatures[r.id] || {};
                      if (sig.name && sig.name.trim()) return `<td><span class="badge badge-success" title="Signed by ${esc(sig.name)} (${esc(sig.email || '')})">✓ Signed</span></td>`;
                      if (sig.status === 'sent') return `<td><span class="badge badge-warning" title="Sent to ${esc(sig.email || '')}">Sent</span></td>`;
                      return `<td><span class="badge badge-navy" title="Not sent yet (${esc(sig.email || '')})">Pending</span></td>`;
                    }).join('')}
                    <td>
                      ${pendingCount > 0
                        ? `<button type="button" class="btn btn-primary" style="padding:0.32rem 0.6rem; font-size:0.74rem;" data-route-student-pending="${idx}">Route ${pendingCount} Pending</button>`
                        : '<span class="badge badge-success">Complete</span>'}
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function renderMain() {
  let content = '';
  if (activeRole === 'admin') {
    if (activeAdminStep === 'admin-roster') content = renderAdminRoster();
    else if (activeAdminStep === 'admin-reporting') content = renderAdminReporting();
    else content = renderAdminDirectory();
  } else if (activeRole === 'mentor') {
    const banner = renderActiveStudentBanner();
    if (activeMentorStep === 'mentor-overview') content = banner + renderMentorOverview();
    else if (activeMentorStep === 'mentor-plan') content = banner + renderMentorPlan();
    else if (activeMentorStep === 'mentor-eval') content = banner + renderMentorEvaluation();
    else content = banner + renderMentorSignoff();
  } else {
    const banner = renderActiveStudentBanner();
    if (activeStep === 'placement') content = banner + renderPlacementStep();
    else if (activeStep === 'str-plan') content = banner + renderStrPlanStep();
    else if (activeStep === 'skills') content = banner + renderSkillsStep();
    else if (activeStep === 'reflections') content = banner + renderReflectionsStep();
    else content = banner + renderSummaryStep();
  }
  els.main.innerHTML = content + renderSignerModal();
}

function renderAll() {
  renderChrome();
  renderMain();
}

/* ========================= EVENT DELEGATION ========================= */
document.addEventListener('click', (e) => {
  if (e.target.closest('#btn-back-capstone')) {
    bridge.notifyNavigateBack();
    if (window.parent === window && window.location.pathname.includes('/wbl')) {
      window.location.href = '../';
      return;
    }
    showToast('Returning to Senior Capstone hub in Tiger Navigator');
    return;
  }

  if (e.target.closest('#btn-toggle-school-dir')) {
    editSchoolDirectory = !editSchoolDirectory;
    renderMain();
    showToast(editSchoolDirectory ? 'Unlocked School Pre-Populated Directory for editing' : 'Locked School Pre-Populated Directory');
    return;
  }

  if (e.target.closest('#btn-route-all-sigs')) {
    routeSignatureRoles(SIGNATURE_ROLES.map((r) => r.id));
    return;
  }

  const singleRouteBtn = e.target.closest('[data-route-single]');
  if (singleRouteBtn) {
    routeSignatureRoles([singleRouteBtn.getAttribute('data-route-single')]);
    return;
  }

  const routeStudentPendingBtn = e.target.closest('[data-route-student-pending]');
  if (routeStudentPendingBtn) {
    const idx = Number(routeStudentPendingBtn.getAttribute('data-route-student-pending'));
    if (cohort[idx]) {
      activeStudentIdx = idx;
      state = cohort[activeStudentIdx];
      routeSignatureRoles(SIGNATURE_ROLES.map((r) => r.id));
      renderAll();
    }
    return;
  }

  const previewSignerBtn = e.target.closest('[data-preview-signer]');
  if (previewSignerBtn) {
    activeSignerModal = previewSignerBtn.getAttribute('data-preview-signer');
    renderMain();
    return;
  }

  if (e.target.closest('#btn-close-signer-modal') || e.target.closest('#btn-close-signer-modal-2') || e.target.id === 'signer-modal-backdrop') {
    activeSignerModal = null;
    renderMain();
    return;
  }

  const confirmModalBtn = e.target.closest('#btn-confirm-signer-modal');
  if (confirmModalBtn) {
    const roleId = confirmModalBtn.getAttribute('data-confirm-role');
    const nameVal = document.getElementById('modal-sig-name')?.value?.trim() || '';
    const dateVal = document.getElementById('modal-sig-date')?.value || new Date().toISOString().slice(0, 10);
    if (!nameVal) {
      showToast('Please enter a typed signature before approving.');
      return;
    }
    state.profile.signatures[roleId].name = nameVal;
    state.profile.signatures[roleId].date = dateVal;
    state.profile.signatures[roleId].email = getEffectiveSignerEmail(roleId);
    state.profile.signatures[roleId].status = 'signed';
    activeSignerModal = null;
    persistState();
    renderMain();
    showToast(`Recorded e-signature for ${SIGNATURE_ROLES.find((r) => r.id === roleId)?.label || roleId}`);
    return;
  }

  if (e.target.closest('#btn-sync-reporting-tool')) {
    state.meta.lastReportingSyncAt = new Date().toISOString();
    persistState();
    bridge.notifyReportingToolSync(state);
    renderMain();
    showToast('Synced student row (columns A–BP) to WBL Pilot Data Reporting Tool backend');
    return;
  }

  if (e.target.closest('#btn-copy-excel-tsv')) {
    const tsv = toExcelTSVRow(buildReportingToolRow(state));
    navigator.clipboard?.writeText(tsv).then(
      () => showToast('Copied 68-column Excel row (paste directly into Row 9+ of Reporting Tool)'),
      () => showToast('Clipboard unavailable — use Download CSV instead')
    );
    return;
  }

  if (e.target.closest('#btn-download-official-xlsx')) {
    const a = document.createElement('a');
    a.href = './WBL_Pilot_Data_Reporting_Tool_DEMO.xlsx';
    a.download = 'WBL_Pilot_Data_Reporting_Tool_POPULATED.xlsx';
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast('Downloading official TDOE WBL Pilot Data Reporting Tool (.xlsx)');
    return;
  }

  if (e.target.closest('#btn-download-live-xlsx')) {
    const blob = buildReportingToolXlsxBlob(cohort);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'WBL_Pilot_Data_Reporting_Tool_Live_Cohort.xlsx';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`Exported live Excel workbook (.xlsx) for ${cohort.length} student(s) with formulas`);
    return;
  }

  if (e.target.closest('#btn-download-cohort-csv')) {
    downloadFile('wbl_pilot_reporting_tool_cohort.csv', toCohortCSV(cohort), 'text/csv;charset=utf-8;');
    showToast(`Exported ${cohort.length}-student Reporting Tool CSV (columns A–BP)`);
    return;
  }

  if (e.target.closest('#btn-copy-cohort-tsv')) {
    const tsv = toCohortExcelTSV(cohort);
    navigator.clipboard?.writeText(tsv).then(
      () => showToast(`Copied ${cohort.length} student rows (paste directly into Row 9+ of Excel)`),
      () => showToast('Clipboard unavailable — use Download CSV instead')
    );
    return;
  }

  const reportGroupBtn = e.target.closest('[data-report-group]');
  if (reportGroupBtn) {
    activeReportGroup = reportGroupBtn.getAttribute('data-report-group') || 'all';
    renderMain();
    return;
  }

  const adminNavBtn = e.target.closest('[data-nav-admin]');
  if (adminNavBtn) {
    activeAdminStep = adminNavBtn.getAttribute('data-nav-admin');
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const selectStudentBtn = e.target.closest('[data-select-student]');
  if (selectStudentBtn) {
    const idx = Number(selectStudentBtn.getAttribute('data-select-student'));
    const targetRole = selectStudentBtn.getAttribute('data-target-role') || 'student';
    if (cohort[idx]) {
      activeStudentIdx = idx;
      state = cohort[activeStudentIdx];
      activeRole = targetRole;
      persistState();
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showToast(`Viewing ${state.profile.firstName} ${state.profile.lastName} (${targetRole === 'mentor' ? 'Workplace Mentor' : 'Student'} View)`);
    }
    return;
  }

  if (e.target.closest('#btn-add-cohort-student')) {
    const fresh = createEmptyState();
    fresh.schoolDirectory = JSON.parse(JSON.stringify(state.schoolDirectory || fresh.schoolDirectory));
    cohort.push(fresh);
    activeStudentIdx = cohort.length - 1;
    state = cohort[activeStudentIdx];
    activeRole = 'student';
    activeStep = 'placement';
    persistState();
    renderAll();
    showToast('Added new blank student placement to cohort');
    return;
  }

  if (e.target.closest('#btn-apply-school-dir')) {
    const dir = state.schoolDirectory || {};
    cohort.forEach((rec) => {
      rec.schoolDirectory = JSON.parse(JSON.stringify(dir));
      if (dir.coordinator) {
        rec.profile.coordinatorName = dir.coordinator.name || rec.profile.coordinatorName;
        rec.profile.coordinatorEmail = dir.coordinator.email || rec.profile.coordinatorEmail;
      }
      ['coordinator', 'teacher', 'principal', 'cte_director'].forEach((roleId) => {
        if (dir[roleId]?.email && rec.profile.signatures[roleId]) {
          rec.profile.signatures[roleId].email = dir[roleId].email;
        }
      });
    });
    persistState();
    renderAll();
    showToast(`Applied UHS pre-populated school signer directory across all ${cohort.length} students`);
    return;
  }

  const roleBtn = e.target.closest('[data-switch-role]');
  if (roleBtn && !isRoleLocked) {
    const nextRole = roleBtn.getAttribute('data-switch-role');
    activeRole = ['mentor', 'admin'].includes(nextRole) ? nextRole : 'student';
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(
      activeRole === 'admin'
        ? 'Switched to Coordinator Admin Portal'
        : activeRole === 'mentor'
          ? 'Switched to Workplace Mentor View'
          : 'Switched to Student View'
    );
    return;
  }

  const mentorNavBtn = e.target.closest('[data-nav-mentor]');
  if (mentorNavBtn) {
    activeMentorStep = mentorNavBtn.getAttribute('data-nav-mentor');
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const navBtn = e.target.closest('[data-nav-step]');
  if (navBtn) {
    activeStep = navBtn.getAttribute('data-nav-step');
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const assessTab = e.target.closest('[data-assessment-tab]');
  if (assessTab) {
    activeAssessmentStage = assessTab.getAttribute('data-assessment-tab');
    renderMain();
    return;
  }

  const reflTab = e.target.closest('[data-refl-tab]');
  if (reflTab) {
    activeReflectionStage = reflTab.getAttribute('data-refl-tab');
    renderMain();
    return;
  }

  const rubricBtn = e.target.closest('[data-assess-val]');
  if (rubricBtn) {
    state.assessments[rubricBtn.getAttribute('data-assess-stage')][rubricBtn.getAttribute('data-assess-cat')][rubricBtn.getAttribute('data-assess-skill')] = Number(rubricBtn.getAttribute('data-assess-val'));
    persistState();
    renderMain();
    return;
  }

  const scaleBtn = e.target.closest('[data-refl-val]');
  if (scaleBtn) {
    state.reflections[scaleBtn.getAttribute('data-refl-stage')][scaleBtn.getAttribute('data-refl-field')][scaleBtn.getAttribute('data-refl-item')] = Number(scaleBtn.getAttribute('data-refl-val'));
    persistState();
    renderMain();
    return;
  }

  if (e.target.closest('#btn-add-safety')) {
    state.strPlan.safetyLogs.push({ topic: '', trainer: '', location: '', date: '' });
    persistState();
    renderMain();
    return;
  }

  const remSafety = e.target.closest('[data-remove-safety]');
  if (remSafety) {
    state.strPlan.safetyLogs.splice(Number(remSafety.getAttribute('data-remove-safety')), 1);
    persistState();
    renderMain();
    return;
  }

  if (e.target.closest('#btn-load-sample') || e.target.closest('#btn-load-sample-footer')) {
    cohort = createDemoCohort();
    activeStudentIdx = 0;
    state = cohort[0];
    persistState();
    renderAll();
    showToast('Loaded UHS 3-student demo cohort (Maya Brooks, Devon Carter, Elena Ramirez)');
    return;
  }

  if (e.target.closest('#btn-reset')) {
    if (confirm('Clear all entered WBL data and start a blank student record?')) {
      cohort = [createEmptyState()];
      activeStudentIdx = 0;
      state = cohort[0];
      persistState();
      renderAll();
      showToast('Started a fresh student WBL record');
    }
    return;
  }

  if (e.target.closest('#btn-print-packet') || e.target.closest('#btn-print-packet-2')) {
    if (activeRole === 'mentor') renderMentorPrintPacket();
    else renderPrintPacket();
    window.print();
    return;
  }

  const submitEvalBtn = e.target.closest('#btn-mentor-submit-eval');
  if (submitEvalBtn) {
    const stage = submitEvalBtn.getAttribute('data-submit-stage') || 'midpoint';
    const counts = countMentorScored(stage);
    bridge.notifyMentorEvaluationSubmitted(stage, state);
    showToast(`Submitted ${stage === 'final' ? 'Final' : 'Midpoint'} Evaluation (${counts.total}/10 scored)`);
    return;
  }

  if (e.target.closest('#btn-mentor-export-eval')) {
    const slug = `${state.profile.lastName || 'student'}_${state.profile.firstName || 'wbl'}`.toLowerCase().replace(/[^a-z0-9_]+/g, '_');
    downloadFile(`mentor_evaluation_${slug}.json`, JSON.stringify(state, null, 2), 'application/json');
    showToast('Downloaded completed Mentor Evaluation (.json)');
    return;
  }

  if (e.target.closest('#btn-export-csv')) {
    const slug = `${state.profile.lastName || 'student'}_${state.profile.firstName || 'wbl'}`.toLowerCase().replace(/[^a-z0-9_]+/g, '_');
    downloadFile(`wbl_reporting_tool_${slug}.csv`, toCSV(buildReportingToolRow(state)), 'text/csv;charset=utf-8;');
    showToast('Exported WBL Pilot Data Reporting Tool CSV (columns A–BP)');
    return;
  }

  if (e.target.closest('#btn-export-json')) {
    const slug = `${state.profile.lastName || 'student'}_${state.profile.firstName || 'wbl'}`.toLowerCase().replace(/[^a-z0-9_]+/g, '_');
    downloadFile(`tiger_navigator_wbl_${slug}.json`, JSON.stringify(state, null, 2), 'application/json');
    showToast('Downloaded full WBL student JSON backup');
    return;
  }

  if (e.target.closest('#btn-import-json')) {
    els.importInput.click();
    return;
  }

  if (e.target.closest('#btn-copy-coaching')) {
    navigator.clipboard?.writeText(JSON.stringify(buildCoachingContext(state), null, 2)).then(
      () => showToast('Copied Tiger Navigator AI Coaching Payload'),
      () => showToast('Expand the JSON preview below to copy')
    );
  }
});

document.addEventListener('input', handleFieldChange);
document.addEventListener('change', handleFieldChange);

function handleFieldChange(e) {
  const el = e.target;
  if (el.id === 'select-active-student') {
    const idx = Number(el.value);
    if (cohort[idx]) {
      activeStudentIdx = idx;
      state = cohort[activeStudentIdx];
      persistState();
      renderAll();
    }
    return;
  }
  if (el.hasAttribute('data-school-dir-role')) {
    const roleId = el.getAttribute('data-school-dir-role');
    const field = el.getAttribute('data-school-dir-field');
    if (!state.schoolDirectory) state.schoolDirectory = {};
    if (!state.schoolDirectory[roleId]) state.schoolDirectory[roleId] = { name: '', email: '' };
    state.schoolDirectory[roleId][field] = el.value;
    persistState();
    return;
  }
  if (el.hasAttribute('data-bind')) {
    const path = el.getAttribute('data-bind');
    setByPath(state, path, el.value);
    if (path === 'profile.paidPosition' && el.value !== 'Yes') state.profile.hourlyWage = '0';

    // Auto-sync emails from Sections 1-3 directly into Section 4 routing targets
    if (path === 'profile.studentEmail') state.profile.signatures.student.email = el.value;
    if (path === 'profile.emergency.guardianEmail') state.profile.signatures.parent.email = el.value;
    if (path === 'profile.mentorEmail') state.profile.signatures.mentor.email = el.value;
    if (path === 'profile.coordinatorEmail') {
      state.profile.signatures.coordinator.email = el.value;
      if (state.schoolDirectory?.coordinator) state.schoolDirectory.coordinator.email = el.value;
    }
    if (path.startsWith('profile.signatures.') && path.endsWith('.name')) {
      const roleId = path.split('.')[2];
      if (el.value.trim()) state.profile.signatures[roleId].status = 'signed';
    }
    if (path.startsWith('profile.signatures.') && path.endsWith('.email')) {
      const roleId = path.split('.')[2];
      if (state.schoolDirectory?.[roleId]) state.schoolDirectory[roleId].email = el.value;
    }

    persistState();
    if (el.hasAttribute('data-rerender')) renderMain();
    return;
  }
  if (el.hasAttribute('data-schedule-day')) {
    const day = el.getAttribute('data-schedule-day');
    const field = el.getAttribute('data-schedule-field');
    state.profile.schedule[day][field] = el.value;
    if (field === 'from' || field === 'to') {
      const { from, to } = state.profile.schedule[day];
      if (from && to) {
        const [fh, fm] = from.split(':').map(Number);
        const [th, tm] = to.split(':').map(Number);
        const diff = (th * 60 + tm - (fh * 60 + fm)) / 60;
        if (diff > 0) {
          const rounded = Math.round(diff * 2) / 2;
          state.profile.schedule[day].hours = String(rounded);
          const inp = document.querySelector(`[data-schedule-day="${day}"][data-schedule-field="hours"]`);
          if (inp) inp.value = String(rounded);
        }
      }
    }
    persistState();
    const badge = document.getElementById('weekly-hours-badge');
    if (badge) badge.textContent = `${computeAnalytics(state).weeklyHours} hrs / week`;
    return;
  }
  if (el.hasAttribute('data-safety-idx')) {
    state.strPlan.safetyLogs[Number(el.getAttribute('data-safety-idx'))][el.getAttribute('data-safety-field')] = el.value;
    persistState();
  }
}

els.importInput.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      if (Array.isArray(parsed)) {
        cohort = parsed.map((item) => deepMerge(createEmptyState(), item));
        activeStudentIdx = 0;
        state = cohort[0];
        showToast(`Imported ${cohort.length} student WBL records`);
      } else {
        const rec = deepMerge(createEmptyState(), parsed);
        const existingIdx = rec.profile.stateStudentId
          ? cohort.findIndex((c) => c.profile.stateStudentId === rec.profile.stateStudentId)
          : -1;
        if (existingIdx >= 0) {
          cohort[existingIdx] = rec;
          activeStudentIdx = existingIdx;
        } else {
          cohort.push(rec);
          activeStudentIdx = cohort.length - 1;
        }
        state = cohort[activeStudentIdx];
        showToast(`Imported student record (${state.profile.firstName} ${state.profile.lastName})`);
      }
      persistState();
      renderAll();
    } catch (_) {
      showToast('Could not parse JSON file');
    }
  };
  reader.readAsText(file);
  els.importInput.value = '';
});

renderAll();
bridge.notifyReady();

