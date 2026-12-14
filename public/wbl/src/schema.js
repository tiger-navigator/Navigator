/**
 * Tiger Navigator — Work-Based Learning (WBL) STR Data Schema & Rubrics
 * Grounded in:
 *  - FutureReadyTN Work-Based Learning (WBL) STR Training Plan (Pilot Edition — SY 2026–2027)
 *  - WBL Pilot | Data Reporting Tool.xlsx (Columns A–BP & Data Collection Framework)
 */

export const PILOT_DISTRICTS = [
  'University Schools of Memphis',
  'Bartlett City Schools',
  'Bradley County Schools',
  'Dyersburg City Schools',
  'Hawkins County Schools',
  'Kingsport City School',
  'Knox County Schools',
  'Nurses Middle College Nashville',
  'Putnam County School',
  'Sullivan County Schools',
  'Williamson County Schools'
];

export const WBL_EXPERIENCE_TYPES = [
  'Internship',
  'Health Science Clinical or Practicum',
  'Registered Apprenticeship',
  'TN Certified Pre-Apprenticeship',
  'Cooperative Education',
  'Paid Work Experience',
  'School-Based Enterprise',
  'School District Placement',
  'Service Learning',
  'Supervised Agriculture Experience (5964)',
  'Transition (Paid or Unpaid / S25H01)'
];

export const INDUSTRY_SECTORS = [
  'Advanced Manufacturing',
  'Agriculture, Food, & Natural Resources',
  'Architecture & Construction',
  'Arts, A/V Technology, & Communications',
  'Business Management & Administration',
  'Education & Training',
  'Finance',
  'Government & Public Administration',
  'Health Science',
  'Hospitality & Tourism',
  'Human Services',
  'Information Technology',
  'Law, Public Safety, Corrections, & Security',
  'Marketing',
  'STEM',
  'Transportation, Distribution, & Logistics'
];

export const ACCELERATED_PATHWAYS = [
  'Applied Sciences',
  'Arts, Media, and Communications',
  'Business and Finance',
  'Engineering and Mathematics',
  'Healthcare',
  'Information Technology',
  'Primary and Secondary Education',
  'Protective Services',
  'Public Administration and Social Science',
  'Robotics and Advanced Manufacturing',
  'Skilled Trades'
];

export const GRADE_LEVELS = ['9th', '10th', '11th', '12th'];

export const DAYS_OF_WEEK = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday'
];

export const CONFIDENCE_SCALE = [
  { value: 1, label: 'Not at all confident', short: '1 · Not Confident' },
  { value: 2, label: 'Somewhat confident', short: '2 · Somewhat' },
  { value: 3, label: 'Confident', short: '3 · Confident' }
];

export const LIKERT_SCALE = [
  { value: 1, label: 'Strongly Disagree', short: '1' },
  { value: 2, label: 'Disagree', short: '2' },
  { value: 3, label: 'Neither Disagree nor Agree', short: '3' },
  { value: 4, label: 'Agree', short: '4' },
  { value: 5, label: 'Strongly Agree', short: '5' }
];

export const PROFESSIONAL_SKILLS = [
  {
    id: 'critical_thinking',
    name: 'Critical Thinking & Problem Solving',
    shortName: 'Crit Thinking & Problem Solving',
    reflectionPrompt: 'I notice challenges or tech issues at work. I try to fix them using what I learned before asking a mentor or supervisor for help.',
    rubric: {
      1: 'Identifies a problem but relies entirely on workplace mentors to provide the immediate solution. Struggles to pivot when initial instructions face a roadblock.',
      2: 'Recognizes workplace friction points or technical issues. Attempts to resolve them using trained procedures before escalating to a mentor.',
      3: 'Safely solves problems independently or leads a small team to a solution. Evaluates situations critically to optimize a process or avoid a mistake.'
    }
  },
  {
    id: 'teamwork',
    name: 'Teamwork & Collaboration',
    shortName: 'Teamwork & Collaboration',
    reflectionPrompt: 'I join in on group tasks and team goals. I listen to others, handle advice well, and do my fair share of the work.',
    rubric: {
      1: 'Functions primarily as an individual contributor. Cooperates with team structures when directly assigned but requires oversight to stay integrated.',
      2: 'Actively participates in group tasks or project goals. Listens to peer perspectives, handles constructive feedback well, and pulls their own weight in the team.',
      3: 'Elevates team dynamics. Substantially contributes to high-impact collaborative work, supports team members, and helps coordinate moving pieces to reach a business objective.'
    }
  },
  {
    id: 'communication',
    name: 'Communication (Oral, Written, Listening)',
    shortName: 'Communication',
    reflectionPrompt: 'I speak clearly with my mentors and teammates without being asked. I share work updates and ask questions when I am stuck.',
    rubric: {
      1: 'Follows basic, direct instructions. Asks questions when explicitly prompted. Understands simple guidelines but requires reminders about professional tone.',
      2: 'Communicates clearly with workplace mentors and peers without being prompted. Shares updates on work progress and asks timely clarifying questions when stuck.',
      3: 'Proactively surfaces issues with potential solutions. Confidently communicates across tiers (workplace mentors, teams, and clients) using professional and context-appropriate language.'
    }
  },
  {
    id: 'work_ethic',
    name: 'Work Ethic, Punctuality & Professionalism',
    shortName: 'Work Ethic & Professionalism',
    reflectionPrompt: 'I always show up on time. I take pride in my work, follow safety rules on my own, and finish what I start.',
    rubric: {
      1: 'May not consistently arrive on time and/or follow basic schedule, safety, and dress code requirements unless prompted by direct supervision. Completes baseline checklist tasks but needs prompting.',
      2: 'Consistently punctual. Takes personal accountability for work quality, respects safety parameters without reminders, and follows through on multi-step tasks.',
      3: 'Anticipates organizational needs. Demonstrates high personal initiative, actively seeks out next steps when tasks are finished, and serves as a model for workplace standards.'
    }
  },
  {
    id: 'customer_service',
    name: 'Customer Service & Interpersonal Competence',
    shortName: 'Customer Service',
    reflectionPrompt: 'I show care and respect for others. I handle requests from clients or patients quickly and with a positive attitude.',
    rubric: {
      1: 'Maintains polite, basic interactions with clients or patients when supervised. May appear hesitant or overly script-reliant in public-facing situations.',
      2: 'Demonstrates genuine empathy, respect, and situational awareness. Handles routine customer requests or patient needs efficiently and with a positive attitude.',
      3: 'Instinctively reads the room to provide exceptional care, service, or representation for the company. Handles complex or sensitive interpersonal dynamics smoothly.'
    }
  }
];

export const TECHNICAL_SKILLS = [
  {
    id: 'industry_vocab',
    name: 'Industry Vocabulary & Technical Concepts',
    shortName: 'Vocab and concepts',
    planDescription: 'Use of industry-specific terminology and accurate articulation of key concepts.',
    reflectionPrompt: 'I can use key words and technical terms from this industry correctly.',
    placeholder: 'e.g., Medical charting abbreviations, HIPAA terminology, and clinical intake protocols',
    rubric: {
      1: 'Struggles to recognize or consistently use occupational terminology; frequently requires clarification or misinterprets instructions involving industry concepts.',
      2: 'Accurately understands and uses industry-standard vocabulary, terminology, and foundational concepts appropriate to the workplace and occupational pathway.',
      3: 'Consistently applies nuanced industry terminology with precision; fluently explains technical concepts to clients, team members, or non-specialists.'
    }
  },
  {
    id: 'tech_tools',
    name: 'Technology, Tools & Equipment Operation',
    shortName: 'Technology & equipment',
    planDescription: 'Uses industry-specific tools, technology platforms, and/or equipment.',
    reflectionPrompt: 'I can use the tools, software, and equipment needed for this job.',
    placeholder: 'e.g., Electronic Health Record (EHR) intake software, vitals monitor, and sterilization equipment',
    rubric: {
      1: 'Requires ongoing assistance or direct supervision to handle equipment safely; demonstrates hesitation or errors when operating core tools or software.',
      2: 'Safely, correctly, and independently operates pathway-aligned equipment, specialized software, machinery, and tools according to workplace protocols.',
      3: 'Demonstrates complete mastery across diverse tools and systems; troubleshoots issues autonomously and models proper operating techniques for peers.'
    }
  },
  {
    id: 'production_precision',
    name: 'Production Processes & Precision Standards',
    shortName: 'Production',
    planDescription: 'Delivers industry-specific content deliverables, services, and/or final products.',
    reflectionPrompt: 'I can create work products, services, or materials that meet industry standards.',
    placeholder: 'e.g., Accurately preparing examination rooms and verifying patient check-in packets to 100% QA checklists',
    rubric: {
      1: 'Work output inconsistently meets quality thresholds, specifications, or tolerances; requires recurring corrections and oversight during execution.',
      2: 'Executes tasks and produces deliverables that consistently adhere to industry tolerances, safety regulations, and professional quality control standards.',
      3: 'Flawlessly executes complex deliverables with exceptional accuracy; proactively identifies defects and suggests workflow optimizations to improve quality.'
    }
  },
  {
    id: 'workplace_mgmt',
    name: 'Workplace & Project Management',
    shortName: 'Management',
    planDescription: 'Manages work by developing industry-specific project planning, evaluation, and process improvement skills.',
    reflectionPrompt: 'I can plan my work, check my progress, and find ways to improve my projects.',
    placeholder: 'e.g., Managing daily clinic room turnover schedules and inventory restock checklists',
    rubric: {
      1: 'Struggles to sequence multi-step tasks, organize materials, or maintain schedule adherence without step-by-step guidance.',
      2: 'Prioritizes, coordinates, and manages workflow effectively; maintains organized materials and systematically tracks tasks from initiation to completion.',
      3: 'Anticipates bottlenecks, coordinates resource allocation independently, and aligns daily tasks seamlessly to meet larger organizational milestones.'
    }
  },
  {
    id: 'data_literacy',
    name: 'Data Interpretation & Information Literacy',
    shortName: 'Data interpretation',
    planDescription: 'Identifies, collects, reviews, and interprets industry-specific information to make decisions.',
    reflectionPrompt: 'I can gather, review, and understand workplace data to solve problems and make decisions.',
    placeholder: 'e.g., Tracking patient wait-time logs and interpreting weekly clinic throughput dashboards',
    rubric: {
      1: 'Experiences difficulty reading or applying technical schematics, charts, logs, or workplace records to inform daily duties.',
      2: 'Collects, analyzes, and interprets relevant data, schematics, logs, and technical documentation to inform sound workplace decision-making.',
      3: 'Synthesizes complex data and technical plans rapidly; leverages analytical findings to resolve novel challenges and improve project outcomes.'
    }
  }
];

export const SUPPORT_STATEMENTS = [
  {
    id: 'people_to_go_to',
    pre: 'I have people I can go to to help me pursue my education or career goals.',
    post: 'As a result of my WBL experience, I have more people I can go to to help me pursue my education or career goals.'
  },
  {
    id: 'ask_for_help',
    pre: 'When working towards my education or career goals, I ask for help when I need it.',
    post: 'As a result of my WBL experience, I am more likely to ask for help working towards my education or career goals when I need it.'
  },
  {
    id: 'meet_new_people',
    pre: 'I go out of my way to meet new people in order to reach my education or career goals.',
    post: 'As a result of my WBL experience, I am more likely to go out of my way to meet new people in order to reach my education or career goals.'
  },
  {
    id: 'strong_relationships',
    pre: 'I form strong relationships with people who are useful for helping me reach my education or career goals.',
    post: 'As a result of my WBL experience, I have formed strong relationships with people who are useful for helping me reach my education or career goals.'
  }
];

export const SIGNATURE_ROLES = [
  { id: 'student', label: 'Student Signature', emailSource: 'student', sourceLabel: 'Student-Specified' },
  { id: 'parent', label: 'Parent / Guardian Signature', emailSource: 'student', sourceLabel: 'Student-Specified' },
  { id: 'mentor', label: 'Workplace Mentor Signature', emailSource: 'student', sourceLabel: 'Student-Specified' },
  { id: 'coordinator', label: 'WBL Coordinator Signature', emailSource: 'school', sourceLabel: 'School Pre-Populated' },
  { id: 'teacher', label: 'Endorsed Teacher Signature', emailSource: 'school', sourceLabel: 'School Pre-Populated' },
  { id: 'principal', label: 'Principal Signature', emailSource: 'school', sourceLabel: 'School Pre-Populated' },
  { id: 'cte_director', label: 'CTE Director Signature', emailSource: 'school', sourceLabel: 'School Pre-Populated' }
];

export const SCHOOL_SIGNATURE_DEFAULTS = {
  coordinator: { name: 'Lauren Beaupre', email: 'lauren.beaupre@k12.memphis.edu' },
  teacher: { name: 'UHS Endorsed CTE Teacher', email: 'cte.teacher@k12.memphis.edu' },
  principal: { name: 'UHS Principal', email: 'principal@k12.memphis.edu' },
  cte_director: { name: 'CTE Director', email: 'cte.director@k12.memphis.edu' }
};

export function createEmptyState() {
  const schedule = {};
  DAYS_OF_WEEK.forEach((day) => {
    schedule[day] = { from: '', to: '', hours: '' };
  });

  const technicalObjectives = {};
  TECHNICAL_SKILLS.forEach((s) => {
    technicalObjectives[s.id] = '';
  });

  const emptySkillMap = (list) => {
    const map = {};
    list.forEach((s) => { map[s.id] = null; });
    return map;
  };

  const emptySupportMap = () => {
    const map = {};
    SUPPORT_STATEMENTS.forEach((s) => { map[s.id] = null; });
    return map;
  };

  const signatures = {};
  SIGNATURE_ROLES.forEach((r) => {
    const schoolDef = r.emailSource === 'school' ? SCHOOL_SIGNATURE_DEFAULTS[r.id] : null;
    signatures[r.id] = {
      name: '',
      date: '',
      email: schoolDef ? schoolDef.email : '',
      emailSource: r.emailSource,
      status: 'not_sent', // 'not_sent' | 'sent' | 'signed'
      sentAt: '',
      token: ''
    };
  });

  return {
    meta: {
      schemaVersion: '2026-27-str-pilot-v2',
      platform: 'Tiger Navigator',
      parentSection: 'Senior Capstone',
      updatedAt: new Date().toISOString(),
      lastReportingSyncAt: ''
    },
    schoolDirectory: JSON.parse(JSON.stringify(SCHOOL_SIGNATURE_DEFAULTS)),
    profile: {
      firstName: '',
      lastName: '',
      studentEmail: '',
      stateStudentId: '',
      dob: '',
      gradeLevel: '12th',
      district: 'University Schools of Memphis',
      highSchool: 'University High School',
      coordinatorName: SCHOOL_SIGNATURE_DEFAULTS.coordinator.name,
      coordinatorEmail: SCHOOL_SIGNATURE_DEFAULTS.coordinator.email,
      wblType: 'Internship',
      startDate: '',
      endDate: '',
      companyName: '',
      industrySector: '',
      companyAddress: '',
      companyCity: 'Memphis',
      companyZip: '',
      paidPosition: 'No',
      hourlyWage: '0',
      workersComp: 'Yes',
      meetsChildLaborLaws: 'Yes',
      mentorName: '',
      mentorPhone: '',
      mentorEmail: '',
      schedule,
      emergency: {
        guardian1: '',
        guardianEmail: '',
        guardian2: '',
        primaryEmergencyContact: '',
        insuranceInfo: '',
        medicalAlerts: ''
      },
      signatures
    },
    strPlan: {
      safetyTrainingCompleted: 'No',
      safetyLogs: [
        { topic: '', trainer: '', location: '', date: '' },
        { topic: '', trainer: '', location: '', date: '' },
        { topic: '', trainer: '', location: '', date: '' }
      ],
      socialCapitalGoal: '',
      trainingPlanAligned: 'Yes',
      technicalObjectives,
      acceleratedPathway: '',
      cteProgramOfStudy: '',
      targetCredential: '',
      hsbpAligned: 'Yes',
      careerGoalsAlignment: '',
      pathwayProgression: ''
    },
    assessments: {
      midpoint: {
        date: '',
        evaluatorName: '',
        professional: emptySkillMap(PROFESSIONAL_SKILLS),
        professionalNotes: '',
        technical: emptySkillMap(TECHNICAL_SKILLS),
        technicalNotes: ''
      },
      final: {
        date: '',
        evaluatorName: '',
        professional: emptySkillMap(PROFESSIONAL_SKILLS),
        professionalNotes: '',
        technical: emptySkillMap(TECHNICAL_SKILLS),
        technicalNotes: ''
      }
    },
    reflections: {
      pre: {
        completedDate: '',
        postHighSchoolPlans: '',
        experienceAlignment: '',
        professionalConfidence: emptySkillMap(PROFESSIONAL_SKILLS),
        technicalConfidence: emptySkillMap(TECHNICAL_SKILLS),
        excitedToGrow: '',
        needExtraSupport: '',
        supportRatings: emptySupportMap()
      },
      midpoint: {
        completedDate: '',
        learnedSoFar: '',
        professionalConfidence: emptySkillMap(PROFESSIONAL_SKILLS),
        technicalConfidence: emptySkillMap(TECHNICAL_SKILLS),
        grownMostSoFar: '',
        needExtraSupport: '',
        improvementStep: '',
        supportRatings: emptySupportMap(),
        connectionOpportunities: '',
        peopleToMeet: ''
      },
      final: {
        completedDate: '',
        learnedOverall: '',
        supportedGoalProgression: 'Yes',
        professionalConfidence: emptySkillMap(PROFESSIONAL_SKILLS),
        technicalConfidence: emptySkillMap(TECHNICAL_SKILLS),
        grownMostOverall: '',
        supportRatings: emptySupportMap(),
        connectionOpportunities: '',
        keyConnections: ''
      }
    }
  };
}

export function createSampleStudentState() {
  const s = createEmptyState();
  s.profile = {
    firstName: 'Maya',
    lastName: 'Brooks',
    studentEmail: 'maya.brooks@k12.memphis.edu',
    stateStudentId: 'TN-988-40217',
    dob: '2009-04-18',
    gradeLevel: '12th',
    district: 'University Schools of Memphis',
    highSchool: 'University High School',
    coordinatorName: 'Lauren Beaupre',
    coordinatorEmail: 'lauren.beaupre@k12.memphis.edu',
    wblType: 'Health Science Clinical or Practicum',
    startDate: '2026-08-24',
    endDate: '2026-12-11',
    companyName: 'Methodist Le Bonheur Outpatient Clinic',
    industrySector: 'Health Science',
    companyAddress: '1265 Union Ave',
    companyCity: 'Memphis',
    companyZip: '38104',
    paidPosition: 'No',
    hourlyWage: '0',
    workersComp: 'Yes',
    meetsChildLaborLaws: 'Yes',
    mentorName: 'Jordan Ellis, RN, BSN',
    mentorPhone: '(901) 555-0148',
    mentorEmail: 'j.ellis@mlh-demo.org',
    schedule: {
      Monday: { from: '13:00', to: '16:00', hours: '3' },
      Tuesday: { from: '', to: '', hours: '' },
      Wednesday: { from: '13:00', to: '16:00', hours: '3' },
      Thursday: { from: '', to: '', hours: '' },
      Friday: { from: '12:30', to: '16:30', hours: '4' },
      Saturday: { from: '', to: '', hours: '' },
      Sunday: { from: '', to: '', hours: '' }
    },
    emergency: {
      guardian1: 'Denise Brooks — (901) 555-0192',
      guardianEmail: 'denise.brooks@example.com',
      guardian2: 'Marcus Brooks — (901) 555-0193',
      primaryEmergencyContact: 'Denise Brooks (Mother) — (901) 555-0192',
      insuranceInfo: 'BlueCross BlueShield of TN · Policy #BC-884120',
      medicalAlerts: 'None reported'
    },
    signatures: {
      student: { name: 'Maya Brooks', date: '2026-08-19', email: 'maya.brooks@k12.memphis.edu', emailSource: 'student', status: 'signed', sentAt: '2026-08-19', token: 'sig-stu-demo' },
      parent: { name: 'Denise Brooks', date: '2026-08-19', email: 'denise.brooks@example.com', emailSource: 'student', status: 'signed', sentAt: '2026-08-19', token: 'sig-par-demo' },
      mentor: { name: 'Jordan Ellis, RN', date: '2026-08-21', email: 'j.ellis@mlh-demo.org', emailSource: 'student', status: 'signed', sentAt: '2026-08-20', token: 'sig-men-demo' },
      coordinator: { name: 'Lauren Beaupre', date: '2026-08-20', email: 'lauren.beaupre@k12.memphis.edu', emailSource: 'school', status: 'signed', sentAt: '2026-08-19', token: 'sig-coo-demo' },
      teacher: { name: 'Ms. K. Patterson', date: '2026-08-20', email: 'cte.teacher@k12.memphis.edu', emailSource: 'school', status: 'signed', sentAt: '2026-08-19', token: 'sig-tea-demo' },
      principal: { name: 'Dr. S. Coleman', date: '2026-08-21', email: 'principal@k12.memphis.edu', emailSource: 'school', status: 'signed', sentAt: '2026-08-20', token: 'sig-pri-demo' },
      cte_director: { name: 'T. Lester', date: '2026-08-21', email: 'cte.director@k12.memphis.edu', emailSource: 'school', status: 'signed', sentAt: '2026-08-20', token: 'sig-cte-demo' }
    }
  };

  s.strPlan = {
    safetyTrainingCompleted: 'Yes',
    safetyLogs: [
      { topic: 'HIPAA Patient Privacy & Confidentiality Orientation', trainer: 'Jordan Ellis, RN', location: 'MLH Training Suite B', date: '2026-08-24' },
      { topic: 'OSHA Bloodborne Pathogens & PPE Protocol', trainer: 'R. Vance, Safety Officer', location: 'MLH Clinic Floor 2', date: '2026-08-25' },
      { topic: 'Emergency Evacuation & Infection Control', trainer: 'Jordan Ellis, RN', location: 'MLH Outpatient Wing', date: '2026-08-26' }
    ],
    socialCapitalGoal: 'Conduct 3 informational interviews across nursing, health informatics, and respiratory therapy staff, and request feedback from my RN mentor before college nursing applications.',
    trainingPlanAligned: 'Yes',
    technicalObjectives: {
      industry_vocab: 'Use accurate clinical intake terminology, vital sign notations, and HIPAA-compliant patient communication.',
      tech_tools: 'Navigate Epic EHR training sandbox, digital blood pressure cuffs, pulse oximeters, and sterilization logs.',
      production_precision: 'Prepare exam rooms and assemble patient intake folders with zero missing compliance items.',
      workplace_mgmt: 'Coordinate afternoon clinic room turnover checklists and supply restocking during peak patient hours.',
      data_literacy: 'Review anonymized weekly clinic wait-time and patient satisfaction logs to spot workflow bottlenecks.'
    },
    acceleratedPathway: 'Healthcare',
    cteProgramOfStudy: 'Nursing Services / Diagnostic Services',
    targetCredential: 'Certified Clinical Medical Assistant (CCMA) & BSN Track',
    hsbpAligned: 'Yes',
    careerGoalsAlignment: 'My High School & Beyond Plan focuses on earning a BSN at the University of Memphis Loewenberg College of Nursing. This clinical placement gives me authentic outpatient experience before dual-enrollment Anatomy & Physiology II.',
    pathwayProgression: 'Daily vitals documentation, infection-control audits, and patient communication directly align with Tennessee Nursing Services standards and Senior Capstone portfolio competencies.'
  };

  s.assessments = {
    midpoint: {
      date: '2026-10-16',
      evaluatorName: 'Jordan Ellis, RN, BSN',
      professional: {
        critical_thinking: 2,
        teamwork: 2,
        communication: 2,
        work_ethic: 3,
        customer_service: 2
      },
      professionalNotes: 'Maya arrives early every shift and respects HIPAA and PPE standards without reminders. Next focus: proactively asking clarifying questions during fast-paced patient handoffs.',
      technical: {
        industry_vocab: 2,
        tech_tools: 1,
        production_precision: 2,
        workplace_mgmt: 2,
        data_literacy: 2
      },
      technicalNotes: 'Strong progress on exam room prep checklists. Continuing guided practice with Epic intake workflows and pulse oximeter troubleshooting.'
    },
    final: {
      date: '2026-12-09',
      evaluatorName: 'Jordan Ellis, RN, BSN',
      professional: {
        critical_thinking: 3,
        teamwork: 3,
        communication: 3,
        work_ethic: 3,
        customer_service: 3
      },
      professionalNotes: 'Outstanding growth across the semester. Maya anticipates clinic room turnover needs and greets anxious patients with remarkable calm and empathy.',
      technical: {
        industry_vocab: 3,
        tech_tools: 3,
        production_precision: 3,
        workplace_mgmt: 2,
        data_literacy: 3
      },
      technicalNotes: 'Independently operates vitals equipment and accurately charted wait-time trends that helped our charge nurse streamline Friday check-ins.'
    }
  };

  s.reflections = {
    pre: {
      completedDate: '2026-08-22',
      postHighSchoolPlans: 'Enroll in the University of Memphis nursing program (BSN) while working part-time as a certified clinical medical assistant.',
      experienceAlignment: 'Shadowing and assisting RNs in an outpatient clinic will confirm whether outpatient care or hospital nursing fits my strengths and prepare me for my CCMA exam.',
      professionalConfidence: {
        critical_thinking: 2,
        teamwork: 2,
        communication: 1,
        work_ethic: 3,
        customer_service: 2
      },
      technicalConfidence: {
        industry_vocab: 1,
        tech_tools: 1,
        production_precision: 2,
        workplace_mgmt: 2,
        data_literacy: 1
      },
      excitedToGrow: 'Technology, Tools & Equipment Operation and Communication — I want to feel confident speaking with nurses and patients in a real clinic.',
      needExtraSupport: 'Learning Epic EHR terminology and knowing when to escalate a patient question to my RN mentor.',
      supportRatings: {
        people_to_go_to: 3,
        ask_for_help: 3,
        meet_new_people: 2,
        strong_relationships: 3
      }
    },
    midpoint: {
      completedDate: '2026-10-18',
      learnedSoFar: 'Seeing how nurses balance clinical precision with patient empathy confirmed that I want to pursue nursing. I also learned how health informatics connects to daily patient care.',
      professionalConfidence: {
        critical_thinking: 2,
        teamwork: 3,
        communication: 2,
        work_ethic: 3,
        customer_service: 2
      },
      technicalConfidence: {
        industry_vocab: 2,
        tech_tools: 2,
        production_precision: 2,
        workplace_mgmt: 2,
        data_literacy: 2
      },
      grownMostSoFar: 'Teamwork & Collaboration — jumping in to restock rooms and coordinating with the front desk team made me feel like a real contributor.',
      needExtraSupport: 'Interpreting clinic throughput logs faster; a 15-minute walkthrough with the clinic manager on their dashboard metrics would help.',
      improvementStep: 'Practice summarizing two patient workflow observations aloud with my RN mentor at the end of every Wednesday shift.',
      supportRatings: {
        people_to_go_to: 4,
        ask_for_help: 4,
        meet_new_people: 3,
        strong_relationships: 4
      },
      connectionOpportunities: 'Attended two morning nursing huddles and had an informational coffee chat with the clinic charge nurse.',
      peopleToMeet: 'I would like to meet a Pediatric Nurse Practitioner and someone in Clinical Informatics before my placement ends.'
    },
    final: {
      completedDate: '2026-12-10',
      learnedOverall: 'This placement gave me clinical fluency, real professional references, and clear direction for my Senior Capstone defense and University of Memphis nursing application.',
      supportedGoalProgression: 'Yes',
      professionalConfidence: {
        critical_thinking: 3,
        teamwork: 3,
        communication: 3,
        work_ethic: 3,
        customer_service: 3
      },
      technicalConfidence: {
        industry_vocab: 3,
        tech_tools: 3,
        production_precision: 3,
        workplace_mgmt: 3,
        data_literacy: 3
      },
      grownMostOverall: 'Communication and Data Interpretation — presenting Friday wait-time bottlenecks to our charge nurse showed me how data directly improves patient care.',
      supportRatings: {
        people_to_go_to: 5,
        ask_for_help: 5,
        meet_new_people: 4,
        strong_relationships: 5
      },
      connectionOpportunities: 'Participated in weekly interdisciplinary huddles, shadowed a Pediatric NP, and joined a UofM nursing alumni Q&A hosted at the clinic.',
      keyConnections: 'Jordan Ellis (RN Mentor), Maria Delgado (Charge Nurse), and Dr. Kevin Ross (Health Informatics Lead) — all offered to serve as references and career mentors.'
    }
  };

  return s;
}

/**
 * Compute Total Weekly Hours from Mon-Sun schedule
 */
export function computeWeeklyHours(schedule) {
  return DAYS_OF_WEEK.reduce((sum, day) => {
    const val = parseFloat(schedule?.[day]?.hours);
    return sum + (Number.isFinite(val) && val > 0 ? val : 0);
  }, 0);
}

/**
 * Compute Reporting Tool Growth Metrics matching WBL Pilot | Data Reporting Tool.xlsx
 * - Support Growth: Final Reflection Support (1-5) minus Pre Reflection Support (1-5)
 * - Professional Skills Growth: Final Mentor Eval (1-3) minus Midpoint Mentor Eval (1-3)
 * - Technical Skills Growth: Final Mentor Eval (1-3) minus Midpoint Mentor Eval (1-3)
 * - Student Self-Confidence Growth: Final Reflection Confidence (1-3) minus Pre Reflection Confidence (1-3)
 */
export function computeAnalytics(state) {
  const supportItems = SUPPORT_STATEMENTS.map((st) => {
    const pre = state.reflections.pre.supportRatings[st.id];
    const mid = state.reflections.midpoint.supportRatings[st.id];
    const post = state.reflections.final.supportRatings[st.id];
    const growth = pre != null && post != null ? post - pre : null;
    return { ...st, pre, mid, post, growth };
  });
  const totalSupportGrowth = supportItems.reduce((acc, i) => acc + (i.growth ?? 0), 0);
  const hasSupportGrowth = supportItems.some((i) => i.growth != null);

  const profItems = PROFESSIONAL_SKILLS.map((sk) => {
    const mid = state.assessments.midpoint.professional[sk.id];
    const fin = state.assessments.final.professional[sk.id];
    const growth = mid != null && fin != null ? fin - mid : null;
    const confPre = state.reflections.pre.professionalConfidence[sk.id];
    const confMid = state.reflections.midpoint.professionalConfidence[sk.id];
    const confFin = state.reflections.final.professionalConfidence[sk.id];
    const confGrowth = confPre != null && confFin != null ? confFin - confPre : null;
    return { ...sk, mid, fin, growth, confPre, confMid, confFin, confGrowth };
  });
  const totalProfGrowth = profItems.reduce((acc, i) => acc + (i.growth ?? 0), 0);
  const hasProfGrowth = profItems.some((i) => i.growth != null);

  const techItems = TECHNICAL_SKILLS.map((sk) => {
    const mid = state.assessments.midpoint.technical[sk.id];
    const fin = state.assessments.final.technical[sk.id];
    const growth = mid != null && fin != null ? fin - mid : null;
    const confPre = state.reflections.pre.technicalConfidence[sk.id];
    const confMid = state.reflections.midpoint.technicalConfidence[sk.id];
    const confFin = state.reflections.final.technicalConfidence[sk.id];
    const confGrowth = confPre != null && confFin != null ? confFin - confPre : null;
    const customObjective = state.strPlan.technicalObjectives[sk.id] || '';
    return { ...sk, customObjective, mid, fin, growth, confPre, confMid, confFin, confGrowth };
  });
  const totalTechGrowth = techItems.reduce((acc, i) => acc + (i.growth ?? 0), 0);
  const hasTechGrowth = techItems.some((i) => i.growth != null);

  const weeklyHours = computeWeeklyHours(state.profile.schedule);

  // Step completion percentages
  const checkFilled = (arr) => {
    const filled = arr.filter((v) => v !== null && v !== undefined && String(v).trim() !== '').length;
    return Math.round((filled / Math.max(arr.length, 1)) * 100);
  };

  const step1Pct = checkFilled([
    state.profile.firstName,
    state.profile.lastName,
    state.profile.stateStudentId,
    state.profile.district,
    state.profile.highSchool,
    state.profile.wblType,
    state.profile.startDate,
    state.profile.endDate,
    state.profile.companyName,
    state.profile.industrySector,
    state.profile.mentorName,
    weeklyHours > 0 ? 'ok' : '',
    state.profile.emergency.primaryEmergencyContact,
    state.profile.signatures.student.name
  ]);

  const hasSafetyEntry = state.strPlan.safetyLogs.some((l) => l.topic.trim() !== '');
  const step2Pct = checkFilled([
    hasSafetyEntry ? 'ok' : '',
    state.strPlan.socialCapitalGoal,
    ...TECHNICAL_SKILLS.map((s) => state.strPlan.technicalObjectives[s.id]),
    state.strPlan.acceleratedPathway,
    state.strPlan.targetCredential,
    state.strPlan.careerGoalsAlignment,
    state.strPlan.pathwayProgression
  ]);

  const step3Pct = checkFilled([
    state.assessments.midpoint.date,
    ...PROFESSIONAL_SKILLS.map((s) => state.assessments.midpoint.professional[s.id]),
    ...TECHNICAL_SKILLS.map((s) => state.assessments.midpoint.technical[s.id]),
    state.assessments.final.date,
    ...PROFESSIONAL_SKILLS.map((s) => state.assessments.final.professional[s.id]),
    ...TECHNICAL_SKILLS.map((s) => state.assessments.final.technical[s.id])
  ]);

  const step4Pct = checkFilled([
    state.reflections.pre.postHighSchoolPlans,
    state.reflections.pre.experienceAlignment,
    ...PROFESSIONAL_SKILLS.map((s) => state.reflections.pre.professionalConfidence[s.id]),
    ...TECHNICAL_SKILLS.map((s) => state.reflections.pre.technicalConfidence[s.id]),
    ...SUPPORT_STATEMENTS.map((s) => state.reflections.pre.supportRatings[s.id]),
    state.reflections.midpoint.learnedSoFar,
    ...SUPPORT_STATEMENTS.map((s) => state.reflections.midpoint.supportRatings[s.id]),
    state.reflections.final.learnedOverall,
    ...PROFESSIONAL_SKILLS.map((s) => state.reflections.final.professionalConfidence[s.id]),
    ...TECHNICAL_SKILLS.map((s) => state.reflections.final.technicalConfidence[s.id]),
    ...SUPPORT_STATEMENTS.map((s) => state.reflections.final.supportRatings[s.id])
  ]);

  const overallPct = Math.round((step1Pct + step2Pct + step3Pct + step4Pct) / 4);

  return {
    weeklyHours,
    supportItems,
    totalSupportGrowth,
    hasSupportGrowth,
    profItems,
    totalProfGrowth,
    hasProfGrowth,
    techItems,
    totalTechGrowth,
    hasTechGrowth,
    completion: {
      step1: step1Pct,
      step2: step2Pct,
      step3: step3Pct,
      step4: step4Pct,
      overall: overallPct
    }
  };
}

/**
 * Export exact columns A-BP matching `WBL Pilot | Data Reporting Tool.xlsx`
 */
export function buildReportingToolRow(state) {
  const analytics = computeAnalytics(state);
  const p = state.profile;
  const sp = state.strPlan;

  const row = {
    'First Name': p.firstName,
    'Last Name': p.lastName,
    'State Student ID Number': p.stateStudentId,
    'High School': p.highSchool,
    'Student Accelerated Pathway (HS & B)': sp.acceleratedPathway,
    'Company Name': p.companyName,
    'Company Industry Sector': p.industrySector,
    'Company Address': p.companyAddress,
    'Company City': p.companyCity,
    'Company Zip Code': p.companyZip,
    'WBL Type': p.wblType,
    'Student Weekly Hours': analytics.weeklyHours,
    'Placement Start Date': p.startDate,
    'Placement End Date': p.endDate,
    'Paid Position': p.paidPosition,
    'Optional: Hourly Wage': p.paidPosition === 'Yes' ? (p.hourlyWage || '0') : '0',
    'Employer meets child labor laws?': p.meetsChildLaborLaws,
    'Student completed safety training?': sp.safetyTrainingCompleted,
    'Workplace Mentor Name': p.mentorName
  };

  analytics.supportItems.forEach((item, idx) => {
    const n = idx + 1;
    row[`Support Q${n} PRE (1-5)`] = item.pre ?? '';
    row[`Support Q${n} POST (1-5)`] = item.post ?? '';
    row[`Support Q${n} Growth`] = item.growth ?? '';
  });
  row['Support Total Growth'] = analytics.hasSupportGrowth ? analytics.totalSupportGrowth : '';
  row['Training Plan aligned to pathway standards?'] = sp.trainingPlanAligned;

  analytics.profItems.forEach((item) => {
    row[`${item.shortName} PRE (1-3)`] = item.mid ?? '';
    row[`${item.shortName} POST (1-3)`] = item.fin ?? '';
    row[`${item.shortName} Growth`] = item.growth ?? '';
  });
  row['Total Prof. Skills Growth'] = analytics.hasProfGrowth ? analytics.totalProfGrowth : '';

  analytics.techItems.forEach((item) => {
    row[`${item.shortName} PRE (1-3)`] = item.mid ?? '';
    row[`${item.shortName} POST (1-3)`] = item.fin ?? '';
    row[`${item.shortName} Growth`] = item.growth ?? '';
  });
  row['Total Tech. Skills Growth'] = analytics.hasTechGrowth ? analytics.totalTechGrowth : '';

  row['Aligned to HS & B Plan?'] = sp.hsbpAligned;
  row['Aligned Accelerated Pathway'] = sp.acceleratedPathway;
  row['Placement supported progression toward goals?'] = state.reflections.final.supportedGoalProgression;

  return row;
}

export function toCSV(rowObject) {
  const escape = (val) => {
    const str = String(val ?? '');
    if (/[",\n\r]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  const headers = Object.keys(rowObject);
  const values = headers.map((h) => escape(rowObject[h]));
  return `${headers.map(escape).join(',')}\n${values.join(',')}\n`;
}

export function toExcelTSVRow(rowObject) {
  const clean = (val) => String(val ?? '').replace(/[\t\r\n]+/g, ' ').trim();
  return Object.keys(rowObject).map((h) => clean(rowObject[h])).join('\t');
}

export function toCohortCSV(records) {
  const list = Array.isArray(records) && records.length > 0 ? records : [createEmptyState()];
  const rows = list.map((rec) => buildReportingToolRow(rec));
  const headers = Object.keys(rows[0]);
  const escape = (val) => {
    const str = String(val ?? '');
    return /[",\n\r]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
  };
  const lines = [headers.map(escape).join(',')];
  rows.forEach((r) => lines.push(headers.map((h) => escape(r[h])).join(',')));
  return lines.join('\n') + '\n';
}

export function toCohortExcelTSV(records) {
  const list = Array.isArray(records) && records.length > 0 ? records : [];
  return list.map((rec) => toExcelTSVRow(buildReportingToolRow(rec))).join('\n');
}

export const REPORTING_TOOL_COLUMNS = [
  { col: 'A', key: 'First Name', group: 'placement' },
  { col: 'B', key: 'Last Name', group: 'placement' },
  { col: 'C', key: 'State Student ID Number', group: 'placement' },
  { col: 'D', key: 'High School', group: 'placement' },
  { col: 'E', key: 'Student Accelerated Pathway (HS & B)', group: 'placement' },
  { col: 'F', key: 'Company Name', group: 'placement' },
  { col: 'G', key: 'Company Industry Sector', group: 'placement' },
  { col: 'H', key: 'Company Address', group: 'placement' },
  { col: 'I', key: 'Company City', group: 'placement' },
  { col: 'J', key: 'Company Zip Code', group: 'placement' },
  { col: 'K', key: 'WBL Type', group: 'placement' },
  { col: 'L', key: 'Student Weekly Hours', group: 'placement', numeric: true },
  { col: 'M', key: 'Placement Start Date', group: 'placement' },
  { col: 'N', key: 'Placement End Date', group: 'placement' },
  { col: 'O', key: 'Paid Position', group: 'placement' },
  { col: 'P', key: 'Optional: Hourly Wage', group: 'placement', numeric: true },
  { col: 'Q', key: 'Employer meets child labor laws?', group: 'placement' },
  { col: 'R', key: 'Student completed safety training?', group: 'placement' },
  { col: 'S', key: 'Workplace Mentor Name', group: 'placement' },
  { col: 'T', key: 'Support Q1 PRE (1-5)', group: 'support', numeric: true },
  { col: 'U', key: 'Support Q1 POST (1-5)', group: 'support', numeric: true },
  { col: 'V', key: 'Support Q1 Growth', group: 'support', formula: (r) => `U${r}-T${r}`, numeric: true },
  { col: 'W', key: 'Support Q2 PRE (1-5)', group: 'support', numeric: true },
  { col: 'X', key: 'Support Q2 POST (1-5)', group: 'support', numeric: true },
  { col: 'Y', key: 'Support Q2 Growth', group: 'support', formula: (r) => `X${r}-W${r}`, numeric: true },
  { col: 'Z', key: 'Support Q3 PRE (1-5)', group: 'support', numeric: true },
  { col: 'AA', key: 'Support Q3 POST (1-5)', group: 'support', numeric: true },
  { col: 'AB', key: 'Support Q3 Growth', group: 'support', formula: (r) => `AA${r}-Z${r}`, numeric: true },
  { col: 'AC', key: 'Support Q4 PRE (1-5)', group: 'support', numeric: true },
  { col: 'AD', key: 'Support Q4 POST (1-5)', group: 'support', numeric: true },
  { col: 'AE', key: 'Support Q4 Growth', group: 'support', formula: (r) => `AD${r}-AC${r}`, numeric: true },
  { col: 'AF', key: 'Support Total Growth', group: 'support', formula: (r) => `V${r}+Y${r}+AB${r}+AE${r}`, total: true, numeric: true },
  { col: 'AG', key: 'Training Plan aligned to pathway standards?', group: 'prof' },
  { col: 'AH', key: 'Crit Thinking & Problem Solving PRE (1-3)', group: 'prof', numeric: true },
  { col: 'AI', key: 'Crit Thinking & Problem Solving POST (1-3)', group: 'prof', numeric: true },
  { col: 'AJ', key: 'Crit Thinking & Problem Solving Growth', group: 'prof', formula: (r) => `AI${r}-AH${r}`, numeric: true },
  { col: 'AK', key: 'Teamwork & Collaboration PRE (1-3)', group: 'prof', numeric: true },
  { col: 'AL', key: 'Teamwork & Collaboration POST (1-3)', group: 'prof', numeric: true },
  { col: 'AM', key: 'Teamwork & Collaboration Growth', group: 'prof', formula: (r) => `AL${r}-AK${r}`, numeric: true },
  { col: 'AN', key: 'Communication PRE (1-3)', group: 'prof', numeric: true },
  { col: 'AO', key: 'Communication POST (1-3)', group: 'prof', numeric: true },
  { col: 'AP', key: 'Communication Growth', group: 'prof', formula: (r) => `AO${r}-AN${r}`, numeric: true },
  { col: 'AQ', key: 'Work Ethic PRE (1-3)', group: 'prof', numeric: true },
  { col: 'AR', key: 'Work Ethic POST (1-3)', group: 'prof', numeric: true },
  { col: 'AS', key: 'Work Ethic Growth', group: 'prof', formula: (r) => `AR${r}-AQ${r}`, numeric: true },
  { col: 'AT', key: 'Customer Service PRE (1-3)', group: 'prof', numeric: true },
  { col: 'AU', key: 'Customer Service POST (1-3)', group: 'prof', numeric: true },
  { col: 'AV', key: 'Customer Service Growth', group: 'prof', formula: (r) => `AU${r}-AT${r}`, numeric: true },
  { col: 'AW', key: 'Total Prof. Skills Growth', group: 'prof', formula: (r) => `AJ${r}+AM${r}+AP${r}+AS${r}+AV${r}`, total: true, numeric: true },
  { col: 'AX', key: 'Vocab and concepts PRE (1-3)', group: 'tech', numeric: true },
  { col: 'AY', key: 'Vocab and concepts POST (1-3)', group: 'tech', numeric: true },
  { col: 'AZ', key: 'Vocab and concepts Growth', group: 'tech', formula: (r) => `AY${r}-AX${r}`, numeric: true },
  { col: 'BA', key: 'Technology & equipment PRE (1-3)', group: 'tech', numeric: true },
  { col: 'BB', key: 'Technology & equipment POST (1-3)', group: 'tech', numeric: true },
  { col: 'BC', key: 'Technology & equipment Growth', group: 'tech', formula: (r) => `BB${r}-BA${r}`, numeric: true },
  { col: 'BD', key: 'Production PRE (1-3)', group: 'tech', numeric: true },
  { col: 'BE', key: 'Production POST (1-3)', group: 'tech', numeric: true },
  { col: 'BF', key: 'Production Growth', group: 'tech', formula: (r) => `BE${r}-BD${r}`, numeric: true },
  { col: 'BG', key: 'Management PRE (1-3)', group: 'tech', numeric: true },
  { col: 'BH', key: 'Management POST (1-3)', group: 'tech', numeric: true },
  { col: 'BI', key: 'Management Growth', group: 'tech', formula: (r) => `BH${r}-BG${r}`, numeric: true },
  { col: 'BJ', key: 'Data interpretation PRE (1-3)', group: 'tech', numeric: true },
  { col: 'BK', key: 'Data interpretation POST (1-3)', group: 'tech', numeric: true },
  { col: 'BL', key: 'Data interpretation Growth', group: 'tech', formula: (r) => `BK${r}-BJ${r}`, numeric: true },
  { col: 'BM', key: 'Total Tech. Skills Growth', group: 'tech', formula: (r) => `AZ${r}+BC${r}+BF${r}+BI${r}+BL${r}`, total: true, numeric: true },
  { col: 'BN', key: 'Aligned to HS & B Plan?', group: 'relevance' },
  { col: 'BO', key: 'Aligned Accelerated Pathway', group: 'relevance' },
  { col: 'BP', key: 'Placement supported progression toward goals?', group: 'relevance' }
];

export function createDemoCohort() {
  const maya = createSampleStudentState();

  const devon = createEmptyState();
  devon.profile = {
    firstName: 'Devon',
    lastName: 'Carter',
    studentEmail: 'devon.carter@k12.memphis.edu',
    stateStudentId: 'TN-988-55109',
    dob: '2009-07-09',
    gradeLevel: '12th',
    district: 'University Schools of Memphis',
    highSchool: 'University High School',
    coordinatorName: 'Lauren Beaupre',
    coordinatorEmail: 'lauren.beaupre@k12.memphis.edu',
    wblType: 'Internship',
    startDate: '2026-08-24',
    endDate: '2026-12-11',
    companyName: 'FedEx World Tech Center',
    industrySector: 'Information Technology',
    companyAddress: '50 FedEx Pkwy',
    companyCity: 'Collierville',
    companyZip: '38017',
    paidPosition: 'Yes',
    hourlyWage: '15.00',
    workersComp: 'Yes',
    meetsChildLaborLaws: 'Yes',
    mentorName: 'Priya Nair, Senior Cloud Engineer',
    mentorPhone: '(901) 555-0244',
    mentorEmail: 'priya.nair@fedex-demo.com',
    schedule: {
      Monday: { from: '', to: '', hours: '' },
      Tuesday: { from: '13:00', to: '17:00', hours: '4' },
      Wednesday: { from: '', to: '', hours: '' },
      Thursday: { from: '13:00', to: '17:00', hours: '4' },
      Friday: { from: '', to: '', hours: '' },
      Saturday: { from: '', to: '', hours: '' },
      Sunday: { from: '', to: '', hours: '' }
    },
    emergency: {
      guardian1: 'Terrence Carter — (901) 555-0281',
      guardianEmail: 'terrence.carter@example.com',
      guardian2: 'Angela Carter — (901) 555-0282',
      primaryEmergencyContact: 'Terrence Carter (Father) — (901) 555-0281',
      insuranceInfo: 'Cigna HealthCare · Policy #CG-512094',
      medicalAlerts: 'Peanut allergy (carries EpiPen in backpack)'
    },
    signatures: {
      student: { name: 'Devon Carter', date: '2026-08-20', email: 'devon.carter@k12.memphis.edu', emailSource: 'student', status: 'signed', sentAt: '2026-08-20', token: 'sig-dev-stu' },
      parent: { name: 'Terrence Carter', date: '2026-08-20', email: 'terrence.carter@example.com', emailSource: 'student', status: 'signed', sentAt: '2026-08-20', token: 'sig-dev-par' },
      mentor: { name: 'Priya Nair', date: '2026-08-21', email: 'priya.nair@fedex-demo.com', emailSource: 'student', status: 'signed', sentAt: '2026-08-20', token: 'sig-dev-men' },
      coordinator: { name: 'Lauren Beaupre', date: '2026-08-21', email: 'lauren.beaupre@k12.memphis.edu', emailSource: 'school', status: 'signed', sentAt: '2026-08-20', token: 'sig-dev-coo' },
      teacher: { name: 'Mr. R. Holloway', date: '2026-08-21', email: 'cte.teacher@k12.memphis.edu', emailSource: 'school', status: 'signed', sentAt: '2026-08-20', token: 'sig-dev-tea' },
      principal: { name: '', date: '', email: 'principal@k12.memphis.edu', emailSource: 'school', status: 'sent', sentAt: '2026-08-22', token: 'sig-dev-pri' },
      cte_director: { name: 'T. Lester', date: '2026-08-22', email: 'cte.director@k12.memphis.edu', emailSource: 'school', status: 'signed', sentAt: '2026-08-21', token: 'sig-dev-cte' }
    }
  };
  devon.strPlan = {
    safetyTrainingCompleted: 'Yes',
    safetyLogs: [
      { topic: 'Enterprise Cybersecurity & Data Privacy Onboarding', trainer: 'Priya Nair', location: 'FedEx Tech Center Lab 4', date: '2026-08-25' },
      { topic: 'Campus Security & Ergonomic Workstation Safety', trainer: 'M. Jenkins, Site Safety', location: 'Collierville Campus HQ', date: '2026-08-25' }
    ],
    socialCapitalGoal: 'Attend 4 engineering sprint reviews and conduct informational interviews with two software engineers and one cybersecurity analyst.',
    trainingPlanAligned: 'Yes',
    technicalObjectives: {
      industry_vocab: 'Apply Agile/Scrum, REST API, CI/CD, and cloud observability terminology during team standups.',
      tech_tools: 'Use GitHub Enterprise, VS Code, Postman, and Python automated QA test harnesses safely in staging.',
      production_precision: 'Write clean pull requests with unit tests passing 100% of team lint and code-review standards.',
      workplace_mgmt: 'Track assigned Jira sprint tickets, estimate story effort, and document blockers promptly.',
      data_literacy: 'Analyze staging telemetry logs and latency dashboards to identify API regression patterns.'
    },
    acceleratedPathway: 'Information Technology',
    cteProgramOfStudy: 'Coding / Cybersecurity',
    targetCredential: 'CompTIA Security+ & B.S. Computer Science',
    hsbpAligned: 'Yes',
    careerGoalsAlignment: 'Aligns directly with my High School & Beyond Plan to major in Computer Science at the University of Memphis and complete an enterprise software engineering internship.',
    pathwayProgression: 'Extends AP Computer Science and UHS dual-enrollment programming coursework into production cloud tooling.'
  };
  devon.assessments = {
    midpoint: {
      date: '2026-10-15',
      evaluatorName: 'Priya Nair, Senior Cloud Engineer',
      professional: { critical_thinking: 2, teamwork: 2, communication: 1, work_ethic: 2, customer_service: 2 },
      professionalNotes: 'Devon writes solid code and debugs calmly; encouraging him to speak up earlier during standups when a requirement is ambiguous.',
      technical: { industry_vocab: 2, tech_tools: 2, production_precision: 1, workplace_mgmt: 2, data_literacy: 2 },
      technicalNotes: 'Fast learner with Git and Python scripts; next focus is adding thorough edge-case unit tests before opening PRs.'
    },
    final: {
      date: '2026-12-10',
      evaluatorName: 'Priya Nair, Senior Cloud Engineer',
      professional: { critical_thinking: 3, teamwork: 3, communication: 3, work_ethic: 3, customer_service: 2 },
      professionalNotes: 'Delivered an impressive final demo of his automated log-parser tool to 12 engineers and fielded technical Q&A with confidence.',
      technical: { industry_vocab: 3, tech_tools: 3, production_precision: 3, workplace_mgmt: 3, data_literacy: 3 },
      technicalNotes: 'Exceeded expectations across all 5 technical competencies; invited to apply for the Summer College Intern pipeline.'
    }
  };
  devon.reflections = {
    pre: {
      completedDate: '2026-08-22',
      postHighSchoolPlans: 'Study Computer Science in college and build careers in cloud software engineering or cybersecurity.',
      experienceAlignment: 'Working inside a real enterprise engineering team will show me how classroom coding scales to production systems.',
      professionalConfidence: { critical_thinking: 2, teamwork: 2, communication: 1, work_ethic: 2, customer_service: 2 },
      technicalConfidence: { industry_vocab: 2, tech_tools: 2, production_precision: 1, workplace_mgmt: 1, data_literacy: 2 },
      excitedToGrow: 'Communication and Production Processes — shipping real code reviewed by senior engineers.',
      needExtraSupport: 'Navigating large codebases and asking concise technical questions in standups.',
      supportRatings: { people_to_go_to: 2, ask_for_help: 2, meet_new_people: 2, strong_relationships: 2 }
    },
    midpoint: {
      completedDate: '2026-10-17',
      learnedSoFar: 'Learned how automated testing and peer code review prevent outages before anything reaches customers.',
      professionalConfidence: { critical_thinking: 2, teamwork: 3, communication: 2, work_ethic: 3, customer_service: 2 },
      technicalConfidence: { industry_vocab: 2, tech_tools: 3, production_precision: 2, workplace_mgmt: 2, data_literacy: 2 },
      grownMostSoFar: 'Technology & Equipment — I can now branch, test, and open PRs independently.',
      needExtraSupport: 'Estimating how long debugging tasks will take in Jira.',
      improvementStep: 'Share a 60-second written summary of my progress before every Tuesday standup.',
      supportRatings: { people_to_go_to: 3, ask_for_help: 4, meet_new_people: 3, strong_relationships: 3 },
      connectionOpportunities: 'Joined bi-weekly lunch-and-learn sessions with the cloud security team.',
      peopleToMeet: 'Would like to meet an engineering manager who hires college interns.'
    },
    final: {
      completedDate: '2026-12-11',
      learnedOverall: 'Confirmed I want to pursue Computer Science and gave me a real GitHub portfolio project and mentor references.',
      supportedGoalProgression: 'Yes',
      professionalConfidence: { critical_thinking: 3, teamwork: 3, communication: 3, work_ethic: 3, customer_service: 2 },
      technicalConfidence: { industry_vocab: 3, tech_tools: 3, production_precision: 3, workplace_mgmt: 3, data_literacy: 3 },
      grownMostOverall: 'Communication and Production Precision — presenting my capstone log analyzer to the whole team.',
      supportRatings: { people_to_go_to: 4, ask_for_help: 5, meet_new_people: 4, strong_relationships: 4 },
      connectionOpportunities: 'Presented at the team demo day and connected with FedEx university recruiting.',
      keyConnections: 'Priya Nair (Mentor), Sam Patel (QA Lead), and Elena Cho (Security Architect).'
    }
  };

  const elena = createEmptyState();
  elena.profile = {
    firstName: 'Elena',
    lastName: 'Ramirez',
    studentEmail: 'elena.ramirez@k12.memphis.edu',
    stateStudentId: 'TN-988-61482',
    dob: '2009-01-27',
    gradeLevel: '12th',
    district: 'University Schools of Memphis',
    highSchool: 'University High School',
    coordinatorName: 'Lauren Beaupre',
    coordinatorEmail: 'lauren.beaupre@k12.memphis.edu',
    wblType: 'Cooperative Education',
    startDate: '2026-08-24',
    endDate: '2026-12-11',
    companyName: 'Smith+Nephew Memphis Orthopedics',
    industrySector: 'Advanced Manufacturing',
    companyAddress: '1450 Brooks Rd',
    companyCity: 'Memphis',
    companyZip: '38116',
    paidPosition: 'Yes',
    hourlyWage: '16.50',
    workersComp: 'Yes',
    meetsChildLaborLaws: 'Yes',
    mentorName: 'Carlos Mendez, Manufacturing Quality Lead',
    mentorPhone: '(901) 555-0317',
    mentorEmail: 'c.mendez@smithnephew-demo.com',
    schedule: {
      Monday: { from: '12:30', to: '16:30', hours: '4' },
      Tuesday: { from: '', to: '', hours: '' },
      Wednesday: { from: '12:30', to: '16:30', hours: '4' },
      Thursday: { from: '', to: '', hours: '' },
      Friday: { from: '12:30', to: '16:30', hours: '4' },
      Saturday: { from: '', to: '', hours: '' },
      Sunday: { from: '', to: '', hours: '' }
    },
    emergency: {
      guardian1: 'Sofia Ramirez — (901) 555-0391',
      guardianEmail: 'sofia.ramirez@example.com',
      guardian2: 'Hector Ramirez — (901) 555-0392',
      primaryEmergencyContact: 'Sofia Ramirez (Mother) — (901) 555-0391',
      insuranceInfo: 'UnitedHealthcare · Policy #UH-773910',
      medicalAlerts: 'None reported'
    },
    signatures: {
      student: { name: 'Elena Ramirez', date: '2026-08-19', email: 'elena.ramirez@k12.memphis.edu', emailSource: 'student', status: 'signed', sentAt: '2026-08-19', token: 'sig-ele-stu' },
      parent: { name: 'Sofia Ramirez', date: '2026-08-19', email: 'sofia.ramirez@example.com', emailSource: 'student', status: 'signed', sentAt: '2026-08-19', token: 'sig-ele-par' },
      mentor: { name: 'Carlos Mendez', date: '2026-08-21', email: 'c.mendez@smithnephew-demo.com', emailSource: 'student', status: 'signed', sentAt: '2026-08-20', token: 'sig-ele-men' },
      coordinator: { name: 'Lauren Beaupre', date: '2026-08-20', email: 'lauren.beaupre@k12.memphis.edu', emailSource: 'school', status: 'signed', sentAt: '2026-08-19', token: 'sig-ele-coo' },
      teacher: { name: 'Mr. D. Brooks', date: '2026-08-21', email: 'cte.teacher@k12.memphis.edu', emailSource: 'school', status: 'signed', sentAt: '2026-08-20', token: 'sig-ele-tea' },
      principal: { name: '', date: '', email: 'principal@k12.memphis.edu', emailSource: 'school', status: 'not_sent', sentAt: '', token: '' },
      cte_director: { name: '', date: '', email: 'cte.director@k12.memphis.edu', emailSource: 'school', status: 'not_sent', sentAt: '', token: '' }
    }
  };
  elena.strPlan = {
    safetyTrainingCompleted: 'Yes',
    safetyLogs: [
      { topic: 'OSHA-10 General Industry & Cleanroom PPE Protocol', trainer: 'Carlos Mendez', location: 'Memphis Plant Training Bay', date: '2026-08-24' },
      { topic: 'Lockout/Tagout & Precision Metrology Lab Safety', trainer: 'K. Wu, EHS Specialist', location: 'QA Metrology Lab', date: '2026-08-26' }
    ],
    socialCapitalGoal: 'Build relationships with biomedical manufacturing engineers and tour the CAD/CAM prototyping team.',
    trainingPlanAligned: 'Yes',
    technicalObjectives: {
      industry_vocab: 'Use ISO 13485 medical device quality terms, GD&T tolerance callouts, and SPC chart language accurately.',
      tech_tools: 'Operate digital calipers, optical comparators, and SolidWorks viewer stations under QA supervision.',
      production_precision: 'Complete incoming component dimensional checks with 100% documentation accuracy on lot travelers.',
      workplace_mgmt: 'Organize calibration verification schedules and QA inspection queues across shifts.',
      data_literacy: 'Interpret statistical process control (SPC) trend sheets to flag tooling wear before out-of-spec runs.'
    },
    acceleratedPathway: 'Robotics and Advanced Manufacturing',
    cteProgramOfStudy: 'Mechatronics / Biomedical Engineering',
    targetCredential: 'OSHA-10 & Certified Manufacturing Associate (CMfgA)',
    hsbpAligned: 'Yes',
    careerGoalsAlignment: 'Bridges my Senior Capstone biomedical device design with real FDA-regulated orthopedic manufacturing in Memphis.',
    pathwayProgression: 'Connects UHS robotics and CAD classes directly to university biomedical engineering prerequisites.'
  };
  elena.assessments = {
    midpoint: {
      date: '2026-10-16',
      evaluatorName: 'Carlos Mendez, Manufacturing Quality Lead',
      professional: { critical_thinking: 2, teamwork: 2, communication: 2, work_ethic: 3, customer_service: 2 },
      professionalNotes: 'Remarkably disciplined with cleanroom protocols and documentation; building confidence presenting SPC findings to senior engineers.',
      technical: { industry_vocab: 2, tech_tools: 2, production_precision: 2, workplace_mgmt: 2, data_literacy: 2 },
      technicalNotes: 'Consistent precision with calipers and optical gauges; continuing guided work on SPC root-cause charts.'
    },
    final: {
      date: '2026-12-09',
      evaluatorName: 'Carlos Mendez, Manufacturing Quality Lead',
      professional: { critical_thinking: 3, teamwork: 3, communication: 3, work_ethic: 3, customer_service: 3 },
      professionalNotes: 'Elena operates like an entry-level QA technician. She caught a recurring fixture drift trend early and communicated it clearly.',
      technical: { industry_vocab: 3, tech_tools: 3, production_precision: 3, workplace_mgmt: 2, data_literacy: 3 },
      technicalNotes: 'Strong technical mastery in metrology and statistical quality tracking.'
    }
  };
  elena.reflections = {
    pre: {
      completedDate: '2026-08-21',
      postHighSchoolPlans: 'Pursue Biomedical or Mechanical Engineering in college while earning industry quality credentials.',
      experienceAlignment: 'Seeing real medical device tolerances and FDA quality standards will sharpen my Capstone prototype.',
      professionalConfidence: { critical_thinking: 2, teamwork: 2, communication: 2, work_ethic: 3, customer_service: 2 },
      technicalConfidence: { industry_vocab: 1, tech_tools: 2, production_precision: 2, workplace_mgmt: 2, data_literacy: 1 },
      excitedToGrow: 'Data Interpretation and Industry Vocabulary in medical device quality assurance.',
      needExtraSupport: 'Reading complex GD&T blueprint symbols quickly.',
      supportRatings: { people_to_go_to: 3, ask_for_help: 3, meet_new_people: 3, strong_relationships: 2 }
    },
    midpoint: {
      completedDate: '2026-10-18',
      learnedSoFar: 'Learned how tiny micron-level tolerances affect real surgical outcomes for patients.',
      professionalConfidence: { critical_thinking: 2, teamwork: 3, communication: 2, work_ethic: 3, customer_service: 2 },
      technicalConfidence: { industry_vocab: 2, tech_tools: 3, production_precision: 2, workplace_mgmt: 2, data_literacy: 2 },
      grownMostSoFar: 'Precision Standards and Metrology Tools.',
      needExtraSupport: 'Statistical control limits on SPC sheets.',
      improvementStep: 'Review two real SPC charts each week with Carlos during Wednesday QA wrap-up.',
      supportRatings: { people_to_go_to: 4, ask_for_help: 4, meet_new_people: 3, strong_relationships: 4 },
      connectionOpportunities: 'Shadowed the CAD prototyping engineer and attended a Women in STEM plant roundtable.',
      peopleToMeet: 'Would like to meet a regulatory affairs engineer.'
    },
    final: {
      completedDate: '2026-12-10',
      learnedOverall: 'Seeing biomedical engineering up close in Memphis solidified my college major and gave me paid technical experience.',
      supportedGoalProgression: 'Yes',
      professionalConfidence: { critical_thinking: 3, teamwork: 3, communication: 3, work_ethic: 3, customer_service: 3 },
      technicalConfidence: { industry_vocab: 3, tech_tools: 3, production_precision: 3, workplace_mgmt: 3, data_literacy: 3 },
      grownMostOverall: 'Data Interpretation and Critical Thinking — flagging fixture drift before scrap parts occurred.',
      supportRatings: { people_to_go_to: 5, ask_for_help: 5, meet_new_people: 4, strong_relationships: 4 },
      connectionOpportunities: 'Presented my QA summary to the plant quality team and joined the Memphis engineering mentorship circle.',
      keyConnections: 'Carlos Mendez (QA Lead), Dr. Angela Wu (Biomedical R&D), and Marcus Bell (Metrology Supervisor).'
    }
  };

  return [maya, devon, elena];
}


