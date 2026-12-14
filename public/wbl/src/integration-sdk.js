/**
 * Tiger Navigator Platform Integration Bridge
 *
 * Allows the WBL Student Workflow to run standalone OR embedded inside the
 * larger Tiger Navigator platform (iframe, micro-frontend, or module mount).
 *
 * Supported Host -> App messages (via window.postMessage):
 *   { type: 'tiger-navigator:init', payload: { student, hsbp, existingState } }
 *   { type: 'tiger-navigator:request-export', payload: { format: 'json' | 'csv' | 'coaching-context' } }
 *
 * Emitted App -> Host messages (via window.parent.postMessage & window CustomEvent):
 *   { type: 'tiger-navigator:wbl-ready', schemaVersion }
 *   { type: 'tiger-navigator:wbl-state-changed', payload: { state, analytics, reportingRow } }
 *   { type: 'tiger-navigator:wbl-export', payload: { format, data } }
 */

import { computeAnalytics, buildReportingToolRow, toCSV } from './schema.js';

export function buildCoachingContext(state) {
  const analytics = computeAnalytics(state);
  const fullName = `${state.profile.firstName} ${state.profile.lastName}`.trim() || 'Student';

  const topGrownProf = analytics.profItems
    .filter((i) => i.growth != null && i.growth > 0)
    .map((i) => `${i.name} (+${i.growth})`);

  const topGrownTech = analytics.techItems
    .filter((i) => i.growth != null && i.growth > 0)
    .map((i) => `${i.name} (+${i.growth})`);

  const lowestConfidenceSkills = [
    ...analytics.profItems.map((i) => ({ name: i.name, score: i.confFin ?? i.confMid ?? i.confPre })),
    ...analytics.techItems.map((i) => ({ name: i.name, score: i.confFin ?? i.confMid ?? i.confPre }))
  ]
    .filter((s) => s.score != null && s.score <= 2)
    .map((s) => `${s.name} (${s.score}/3)`);

  return {
    module: 'tiger-navigator-wbl',
    schemaVersion: state.meta.schemaVersion,
    journeyStage: 'Experience -> Reflect -> Recognize -> Navigate',
    student: {
      name: fullName,
      stateStudentId: state.profile.stateStudentId,
      gradeLevel: state.profile.gradeLevel,
      highSchool: state.profile.highSchool,
      acceleratedPathway: state.strPlan.acceleratedPathway,
      cteProgramOfStudy: state.strPlan.cteProgramOfStudy,
      targetCredential: state.strPlan.targetCredential
    },
    placement: {
      companyName: state.profile.companyName,
      industrySector: state.profile.industrySector,
      wblType: state.profile.wblType,
      weeklyHours: analytics.weeklyHours,
      mentorName: state.profile.mentorName,
      dates: { start: state.profile.startDate, end: state.profile.endDate }
    },
    strSummary: {
      completionPct: analytics.completion.overall,
      supportTotalGrowth: analytics.hasSupportGrowth ? analytics.totalSupportGrowth : null,
      profSkillsTotalGrowth: analytics.hasProfGrowth ? analytics.totalProfGrowth : null,
      techSkillsTotalGrowth: analytics.hasTechGrowth ? analytics.totalTechGrowth : null,
      highlightedStrengths: [...topGrownProf, ...topGrownTech],
      coachingFocusAreas: lowestConfidenceSkills,
      socialCapitalGoal: state.strPlan.socialCapitalGoal,
      keyConnections: state.reflections.final.keyConnections || state.reflections.midpoint.connectionOpportunities,
      postHighSchoolPlans: state.reflections.pre.postHighSchoolPlans,
      finalTakeaway: state.reflections.final.learnedOverall || state.reflections.midpoint.learnedSoFar
    },
    reportingToolRow: buildReportingToolRow(state)
  };
}

export function createTigerNavigatorBridge({ getState, setState, getRole, setRole, onImportExternal }) {
  const emit = (type, payload) => {
    const message = { type, payload, timestamp: new Date().toISOString() };
    window.dispatchEvent(new CustomEvent(type, { detail: message }));
    if (window.parent && window.parent !== window) {
      try {
        window.parent.postMessage(message, '*');
      } catch (_) {
        // Ignore cross-origin restrictions if host disallows wildcard
      }
    }
  };

  window.addEventListener('message', (event) => {
    const msg = event.data;
    if (!msg || typeof msg !== 'object' || typeof msg.type !== 'string') return;

    if (msg.type === 'tiger-navigator:init' && msg.payload) {
      onImportExternal(msg.payload);
    } else if (msg.type === 'tiger-navigator:set-role' && msg.payload?.role) {
      setRole?.(msg.payload.role, Boolean(msg.payload.lockRole));
    } else if (msg.type === 'tiger-navigator:request-export') {
      const state = getState();
      const format = msg.payload?.format || 'json';
      let data = state;
      if (format === 'csv') data = toCSV(buildReportingToolRow(state));
      if (format === 'coaching-context') data = buildCoachingContext(state);
      emit('tiger-navigator:wbl-export', { format, data });
    }
  });

  // Public JS API for direct micro-frontend / module integration
  const api = {
    getState: () => getState(),
    setState: (next) => setState(next),
    getRole: () => (getRole ? getRole() : 'student'),
    setRole: (role, lockRole = false) => setRole?.(role, lockRole),
    getAnalytics: () => computeAnalytics(getState()),
    getReportingToolRow: () => buildReportingToolRow(getState()),
    getReportingToolCSV: () => toCSV(buildReportingToolRow(getState())),
    getCoachingContext: () => buildCoachingContext(getState()),
    hydrateFromHost: (payload) => onImportExternal(payload)
  };

  window.TigerNavigatorWBL = api;

  return {
    notifyReady: () => emit('tiger-navigator:wbl-ready', { schemaVersion: getState().meta.schemaVersion, role: getRole ? getRole() : 'student' }),
    notifyStateChanged: (state) => {
      emit('tiger-navigator:wbl-state-changed', {
        role: getRole ? getRole() : 'student',
        state,
        analytics: computeAnalytics(state),
        reportingRow: buildReportingToolRow(state),
        coachingContext: buildCoachingContext(state)
      });
    },
    notifyMentorEvaluationSubmitted: (stage, state) => {
      emit('tiger-navigator:mentor-evaluation-submitted', {
        stage,
        evaluatorName: state.assessments?.[stage]?.evaluatorName || state.profile.mentorName,
        evaluationDate: state.assessments?.[stage]?.date,
        evaluation: state.assessments?.[stage],
        mentorSignature: state.profile.signatures.mentor,
        reportingRow: buildReportingToolRow(state)
      });
    },
    notifyRouteSignatures: (requests, state) => {
      emit('tiger-navigator:route-signatures', {
        studentName: `${state.profile.firstName} ${state.profile.lastName}`.trim(),
        stateStudentId: state.profile.stateStudentId,
        companyName: state.profile.companyName,
        requests
      });
    },
    notifyReportingToolSync: (state) => {
      emit('tiger-navigator:sync-reporting-tool', {
        schemaVersion: state.meta.schemaVersion,
        coordinatorName: state.profile.coordinatorName,
        coordinatorEmail: state.profile.coordinatorEmail,
        pilotDistrict: state.profile.district,
        stateStudentId: state.profile.stateStudentId,
        reportingRow: buildReportingToolRow(state),
        fullState: state
      });
    },
    notifyNavigateBack: () => {
      emit('tiger-navigator:navigate-back', { parentSection: 'Senior Capstone' });
    },
    api
  };
}
