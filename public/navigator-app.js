// Tiger Navigator - Interactive Grant Prototype Application
// Structured around the 12 MongoDB collections & Meteor.js Rule Engine specified in the Grant Plan

const INITIAL_DB = {
  currentUser: {
    id: "u_pouncer_2027",
    name: "Pouncer",
    role: "student", // "student" | "educator"
    grade: 12,
    cohort: "Class of 2027",
    reviewStatus: "Annual review due",
    verifiedByEducator: true,
    verifiedDate: "Oct 24, 2026",
    verifiedBy: "Dr. M. Carter (UHS Academic Counselor)"
  },
  studentProfiles: {
    pathway: "Sport & Human Performance",
    postsecondaryDirection: "Four-year university",
    possibleMajor: "Exercise science or sport and human performance",
    careerInterests: "Coaching and youth development\nExercise science and movement\nStrength and conditioning",
    institutionsOfInterest: "University of Memphis — College of Health Sciences (Exercise, Sport & Movement Sciences)\nUniversity of Tennessee, Knoxville — Kinesiology",
    capstoneTitle: "Youth Basketball Biomechanics & Injury Prevention Clinic",
    capstoneSummary: "Developing a 6-week dynamic warm-up and ankle/knee stability curriculum for UHS junior varsity and middle school basketball athletes, mentored by UofM Human Performance Lab staff."
  },
  annualReview: {
    schoolYear: "2026-27",
    status: "draft", // "draft" | "completed"
    lastSavedDate: "Sep 20, 2026",
    answers: {
      proudAccomplishment: "My Sport & Human Performance classes and team experiences have made me interested in coaching and youth fitness.",
      plansClarity: "I am considering exercise science, and I want to learn whether I enjoy working with younger students.",
      nextSteps: "Confirm a supervised after-school placement and develop the first activity plan with a mentor.",
      supportNeeded: "Help identifying a site mentor and confirming transportation and child-safety requirements."
    }
  },
  capstoneProposal: {
    projectTitle: "Youth Basketball Biomechanics & Injury Prevention Clinic",
    projectDescription: "A 6-week structured clinic delivering dynamic warm-up protocols and lower-extremity stability training (focusing on ankle and knee injury reduction) for UHS junior varsity and middle school student-athletes. The program includes baseline jump/landing assessments, weekly biomechanics coaching sessions, and a student-athlete take-home movement routine.",
    goals: [
      {
        id: "goal_1",
        description: "Design and validate a 6-week dynamic warm-up and neuromuscular jump-landing curriculum tailored for adolescent basketball players, incorporating force dissipation principles learned at the UofM Human Performance Lab.",
        measure: "Curriculum reviewed and approved by UofM biomechanics mentor; 100% of weekly exercise progressions documented."
      },
      {
        id: "goal_2",
        description: "Conduct pre- and post-clinic functional movement screenings (focusing on valgus knee collapse and landing stability) for at least 15 participating UHS athletes to measure mechanical improvement.",
        measure: "Quantitative comparison of pre/post landing error scoring; documented reduction in knee abduction angles."
      },
      {
        id: "goal_3",
        description: "Produce a comprehensive printed and digital coach/athlete clinic handbook and weekly exercise video demonstrations for UHS athletic programs to utilize in subsequent seasons.",
        measure: "Publication of 24-page handbook and 6 demonstration video clips distributed to UHS coaches."
      },
      {
        id: "goal_4",
        description: "Present empirical findings, biomechanical data trends, and athlete feedback at the UHS Senior Capstone Showcase and submit the required recorded slidedeck and final poster.",
        measure: "Successful presentation to UHS faculty evaluation panel and final Capstone medallion defense."
      }
    ],
    postsecondaryConnection: "This Capstone directly advances my goal to pursue a Bachelor of Science in Exercise Science at the University of Memphis College of Health Sciences, leading to a career in strength and conditioning or sports physical therapy. It bridges classroom anatomy and physiology with hands-on lab instrumentation, coaching communication, and clinical movement assessment.",
    timeline: [
      {
        id: "tl_aug",
        month: "August 2026",
        phase: "Project Conceptualization & Mentor Alignment",
        deliverables: "Finalize UHS & UofM lab mentor agreements; outline IRB/safety protocol; draft initial Capstone proposal."
      },
      {
        id: "tl_sep",
        month: "September 2026",
        phase: "Curriculum Design & Equipment Inventory",
        deliverables: "Draft 6-week dynamic warm-up progressions; review exercise selection with UofM mentor; inventory resistance bands & cones."
      },
      {
        id: "tl_oct",
        month: "October 2026",
        phase: "Official Proposal Defense & Baseline Prep",
        deliverables: "Submit formal UHS Capstone Proposal; secure parental permission slips and athletic department clearance."
      },
      {
        id: "tl_nov",
        month: "November 2026",
        phase: "Baseline Screening & Clinic Launch",
        deliverables: "Administer pre-clinic jump-landing screenings for 15 JV athletes; launch Week 1–2 ankle/knee stability modules."
      },
      {
        id: "tl_dec",
        month: "December 2026",
        phase: "Mid-Clinic Coaching & Midpoint Reflection",
        deliverables: "Deliver Week 3–4 dynamic warm-up stations; collect midpoint athlete self-assessments; submit Weekly Reflection Log #4."
      },
      {
        id: "tl_jan",
        month: "January 2027",
        phase: "Post-Holiday Resumption & Advanced Drills",
        deliverables: "Deliver Week 5–6 high-intensity change-of-direction mechanics; record video demonstrations for digital manual."
      },
      {
        id: "tl_feb",
        month: "February 2027",
        phase: "Post-Clinic Assessment & Data Synthesis",
        deliverables: "Administer post-clinic movement screenings; compile comparative data tables and statistical charts with UofM lab mentor."
      },
      {
        id: "tl_mar",
        month: "March 2027",
        phase: "Deliverable Production & Rehearsal",
        deliverables: "Complete Coach/Athlete Handbook; design full-size Capstone Poster; record Capstone Slidedeck presentation."
      },
      {
        id: "tl_apr",
        month: "April 2027",
        phase: "Formal Capstone Defense & Showcase",
        deliverables: "Present at UHS Senior Capstone Defense Day; submit final portfolio and reflection dossier to Counselor Carter."
      },
      {
        id: "tl_may",
        month: "May 2027",
        phase: "Program Archival & Senior Scholar Final Audit",
        deliverables: "Archive clinic materials with UHS Athletic Department; verify Senior Scholar Capstone clearance."
      }
    ],
    mentorSupport: {
      uhsMentor: "Coach Davis (UHS Athletic Director) & Dr. M. Carter (Academic Counselor)\nRole & Support: Coordinate auxiliary gym access, oversee student-athlete safety clearances, and facilitate school-day schedule alignment.",
      externalMentor: "Dr. Douglas Powell, PhD, CSCS (University of Memphis Human Performance & Biomechanics Lab)\nRole & Support: Mentorship on jump-landing screening protocols, force plate analytics, and exercise progression validation."
    },
    deliverables: {
      additionalOutputs: "1. 24-page illustrated Coach & Athlete Clinic Manual with exercise progressions and cues.\n2. 6-part video library demonstrating dynamic warm-up drills and landing mechanics.\n3. Pre- and post-clinic comparative spreadsheet tracking athlete movement assessment scores."
    },
    resourceNeeds: "Materials needed: 20 resistance mini-bands ($40), 10 agility cones ($25), 2 tablet tripods for recording landing angles (borrowed from UHS Media Lab), and printed clinic handbooks ($35).\nTotal anticipated cost: ~$100.\nFunding and resource plan: Micro-grant request submitted to UHS Student Activity Fund; auxiliary gym space provided by UHS Athletics; biomechanics software and force plates on loan from UofM Human Performance Lab.",
    transportation: {
      mode: "self",
      selfCredentials: {
        driversLicense: true,
        vehicleAccess: true,
        autoInsurance: true
      },
      additionalInfo: "Personal vehicle used for bi-weekly travel between University High School campus and the UofM Student Recreation and Human Performance Center (1.2 miles)."
    },
    parentalApproval: {
      status: "Yes",
      explanation: ""
    },
    additionalInfo: "All clinic sessions are scheduled after 3:30 PM dismissal to ensure zero conflict with academic coursework or dual enrollment lecture schedules. Coach Davis will be on site in the auxiliary gymnasium during all student-athlete sessions.",
    submissionStatus: "Draft In Progress",
    lastUpdated: "Nov 13, 2026"
  },
  academicRecords: {
    unweightedGpa: 3.45,
    weightedGpa: 3.72,
    actComposite: 22,
    actEnglish: 23,
    actMath: 20,
    actReading: 24,
    actScience: 21,
    plannedCredits: 25.0,
    minimumCredits: 22.0,
    coursesPlanned: 25,
    serviceHours: 48,
    creditsBySubject: [
      { subject: "English", earned: 4.0, required: 4.0 },
      { subject: "Mathematics", earned: 4.0, required: 4.0 },
      { subject: "Science", earned: 2.0, required: 3.0, note: "Need 1.0 credit (e.g., Anatomy & Physiology or Chemistry)" },
      { subject: "Social Studies", earned: 3.0, required: 3.0 },
      { subject: "World Languages", earned: 2.0, required: 2.0 },
      { subject: "Pathway (Sport & Human Perf.)", earned: 3.0, required: 3.0 },
      { subject: "Fine Arts", earned: 1.0, required: 1.0 },
      { subject: "Wellness", earned: 1.5, required: 1.5 },
      { subject: "Personal Finance", earned: 0.5, required: 0.5 }
    ],
    fourYearCourses: [
      { id: "fy1", subject: "English", name: "English I", credits: 1.0, gradeLevel: 9 },
      { id: "fy2", subject: "English", name: "English II", credits: 1.0, gradeLevel: 10 },
      { id: "fy3", subject: "English", name: "English III", credits: 1.0, gradeLevel: 11 },
      { id: "fy4", subject: "English", name: "English IV", credits: 1.0, gradeLevel: 12 },
      { id: "fy5", subject: "Mathematics", name: "Algebra I", credits: 1.0, gradeLevel: 9 },
      { id: "fy6", subject: "Mathematics", name: "Geometry", credits: 1.0, gradeLevel: 10 },
      { id: "fy7", subject: "Mathematics", name: "Algebra II", credits: 1.0, gradeLevel: 11 },
      { id: "fy8", subject: "Mathematics", name: "Precalculus", credits: 1.0, gradeLevel: 12 },
      { id: "fy9", subject: "Science", name: "Biology", credits: 1.0, gradeLevel: 9 },
      { id: "fy10", subject: "Science", name: "Chemistry", credits: 1.0, gradeLevel: 10 },
      { id: "fy11", subject: "Social Studies", name: "World History and Geography", credits: 1.0, gradeLevel: 9 },
      { id: "fy12", subject: "Social Studies", name: "United States History", credits: 1.0, gradeLevel: 11 },
      { id: "fy13", subject: "Social Studies", name: "Government and Economics", credits: 1.0, gradeLevel: 12 },
      { id: "fy14", subject: "World Languages", name: "Spanish I", credits: 1.0, gradeLevel: 9 },
      { id: "fy15", subject: "World Languages", name: "Spanish II", credits: 1.0, gradeLevel: 10 },
      { id: "fy16", subject: "Fine Arts", name: "Visual Arts I", credits: 1.0, gradeLevel: 10 },
      { id: "fy17", subject: "Personal Finance", name: "Personal Finance", credits: 0.5, gradeLevel: 12 },
      { id: "fy18", subject: "Pathway (Sport & Human Perf.)", name: "Foundations of Sport and Human Performance", credits: 1.0, gradeLevel: 10 },
      { id: "fy19", subject: "Pathway (Sport & Human Perf.)", name: "Exercise Science", credits: 1.0, gradeLevel: 11 },
      { id: "fy20", subject: "Pathway (Sport & Human Perf.)", name: "Coaching and Youth Leadership", credits: 1.0, gradeLevel: 12 },
      { id: "fy21", subject: "Wellness", name: "Wellness and Physical Education", credits: 1.0, gradeLevel: 9 },
      { id: "fy22", subject: "Wellness", name: "Lifetime Fitness", credits: 0.5, gradeLevel: 11 },
      { id: "fy23", subject: "Elective", name: "Oral Communications", credits: 1.0, gradeLevel: 10 },
      { id: "fy24", subject: "Elective", name: "Youth Sport Internship", credits: 1.0, gradeLevel: 11 },
      { id: "fy25", subject: "Elective", name: "Senior Capstone Seminar", credits: 2.0, gradeLevel: 12 }
    ]
  },
  eligibilityRules: {
    version: "v2026.2 (Effective Fall 2026 - Spring 2027)",
    sourceReference: "University of Memphis Dual Enrollment Policy & TSAC Grant Handbook",
    lastUpdated: "2026-10-15",
    generalDeMinGpa: 3.0,
    generalDeMinActComposite: 19,
    admissionIndexTarget: 82, // Formula: (GPA * 20) + ACT Composite >= 82
    tsacMinGpa: 2.75,
    courseRules: [
      {
        id: "engl_1010",
        code: "ENGL 1010",
        title: "English Composition I",
        credits: 3,
        minGpa: 3.0,
        minActComposite: 19,
        subscoreField: "actEnglish",
        subscoreLabel: "ACT English",
        minSubscore: 18
      },
      {
        id: "math_1710",
        code: "MATH 1710",
        title: "College Algebra",
        credits: 3,
        minGpa: 3.0,
        minActComposite: 19,
        subscoreField: "actMath",
        subscoreLabel: "ACT Mathematics",
        minSubscore: 22
      },
      {
        id: "esms_2015",
        code: "ESMS 2015",
        title: "Intro to Exercise Science",
        credits: 3,
        minGpa: 3.0,
        minActComposite: 19,
        subscoreField: "actScience",
        subscoreLabel: "ACT Science",
        minSubscore: 19
      },
      {
        id: "comm_2381",
        code: "COMM 2381",
        title: "Oral Communication",
        credits: 3,
        minGpa: 3.0,
        minActComposite: 19,
        subscoreField: "actEnglish",
        subscoreLabel: "ACT English",
        minSubscore: 18
      }
    ]
  },
  dualEnrollmentRecords: [
    { id: "de1", courseNum: 1, gradeLevel: "11th", term: "Fall 2025", code: "ENGL 1010", title: "English Composition I", credits: 3, grantsUsed: 1, status: "Completed", grade: "A", grantTier: "100% UofM Tuition Covered (2.0+ College GPA)", outOfPocket: "$0" },
    { id: "de2", courseNum: 2, gradeLevel: "11th", term: "Spring 2026", code: "ENGL 1020", title: "English Composition II", credits: 3, grantsUsed: 1, status: "Completed", grade: "B+", grantTier: "100% UofM Tuition Covered (2.0+ College GPA)", outOfPocket: "$0" },
    { id: "de3", courseNum: 3, gradeLevel: "12th", term: "Fall 2026", code: "ESMS 2015", title: "Intro to Exercise Science", credits: 3, grantsUsed: 1, status: "Enrolled", grade: "In Progress", grantTier: "100% UofM Tuition Covered (2.0+ College GPA)", outOfPocket: "$0" },
    { id: "de4", courseNum: 4, gradeLevel: "12th", term: "Fall 2026", code: "PSYC 1030", title: "General Psychology", credits: 3, grantsUsed: 1, status: "Enrolled", grade: "In Progress", grantTier: "100% UofM Tuition Covered (2.0+ College GPA)", outOfPocket: "$0" },
    { id: "de5", courseNum: 5, gradeLevel: "12th", term: "Spring 2027", code: "COMM 2381", title: "Oral Communication", credits: 3, grantsUsed: 1, status: "Planned", grade: "Planned", grantTier: "100% UofM Tuition Covered (2.0+ College GPA)", outOfPocket: "$0" }
  ],
  scholarRequirements: {
    minGpa: 3.5,
    minAct: 23,
    minDeCourses: 4,
    minServiceHours: 50,
    requireCapstone: true,
    requireZeroDiscipline: true,
    officialConfirmationStatus: "Projected — Pending Spring 2027 Verification"
  },
  experiences: [
    {
      id: "exp1",
      title: "UHS Varsity Basketball — Assistant Strength & Warm-up Leader",
      type: "Work-Based Learning / Athletics",
      term: "Fall 2025 – Present",
      hours: 65,
      verified: true,
      reflection: "Led pre-practice dynamic mobility routines for 18 players. Learned how to communicate biomechanics cues clearly and adapt drills when athletes had ankle stiffness.",
      competencies: ["Leadership & Coaching", "Kinesiology Applied Practice", "Communication"]
    },
    {
      id: "exp2",
      title: "University of Memphis Human Performance Lab Shadowing",
      type: "Internship / Capstone Fieldwork",
      term: "Summer 2026",
      hours: 24,
      verified: true,
      reflection: "Observed force-plate jump assessments and VO2 max testing with graduate researchers. Realized I enjoy data-driven injury prevention as much as on-court coaching.",
      competencies: ["Data Interpretation", "Biomechanics Inquiry", "Professionalism"]
    },
    {
      id: "exp3",
      title: "Memphis Youth Community Hoops Clinic Volunteer",
      type: "Community Service",
      term: "Spring 2026",
      hours: 48,
      verified: true,
      reflection: "Coached 5th and 6th graders on fundamental footwork and hydration habits. Built patience and structured 45-minute station rotations.",
      competencies: ["Youth Mentorship", "Program Organization", "Community Engagement"]
    }
  ],
  competencies: [
    { id: "c1", name: "Leadership & Coaching", confidence: "High (3 experiences)", aiInterpretation: "Consistently takes ownership of group warm-ups and translates technical movement concepts for younger peers.", studentApproved: true },
    { id: "c2", name: "Biomechanics & Movement Analysis", confidence: "Emerging-Strong (2 experiences)", aiInterpretation: "Connects lab instrumentation (force plates) with practical athletic injury prevention in the Capstone proposal.", studentApproved: true },
    { id: "c3", name: "Quantitative Readiness for STEM", confidence: "Focus Area (ACT Math: 20)", aiInterpretation: "Strong applied interest in lab data, though raising ACT Math from 20 to 22 will unlock DE College Algebra (MATH 1710) needed for Exercise Science.", studentApproved: true }
  ],
  conversations: [
    {
      sender: "ai",
      text: "Good morning, Pouncer! Looking at your Summer 2026 shadowing at the UofM Human Performance Lab and your Capstone draft on basketball injury prevention, you've built strong hands-on evidence in kinesiology. How would you like to connect these experiences to your Spring 2027 course plan?"
    },
    {
      sender: "student",
      text: "I want to make sure I qualify for the UofM Exercise Science major and also earn Senior Scholar status before graduation."
    },
    {
      sender: "ai",
      text: "Great goal. Our rule engine shows two high-impact steps right now:\n1. Senior Scholar & Science Credit: You have 2.0 / 3.0 Science credits and a 3.45 unweighted GPA (target: 3.50). Completing Anatomy & Physiology with an A this year satisfies your final Science credit AND lifts your GPA to 3.51.\n2. Dual Enrollment Math: Your ACT Math subscore is 20, and UofM MATH 1710 requires a 22. Would you like to add an ACT Math prep milestone to your Action Plan?"
    }
  ],
  actionPlans: [
    { id: "ap1", title: "Complete 3rd Science Credit (Anatomy & Physiology)", category: "Graduation & Senior Scholar", due: "May 2027", status: "In Progress", linkedFeature: "Four-year academic plan" },
    { id: "ap2", title: "Retake ACT to raise Math subscore from 20 to 22+ (Unlocks DE MATH 1710)", category: "Dual Enrollment Eligibility", due: "Dec 2026", status: "Action Needed", linkedFeature: "DE Calculator" },
    { id: "ap3", title: "Log 2 additional community service hours (48 / 50 hrs complete)", category: "Senior Scholar Status", due: "Jan 2027", status: "Almost Done", linkedFeature: "Senior Scholar Tracker" },
    { id: "ap4", title: "Submit Capstone IRB / Faculty Mentor Sign-off with UofM Lab", category: "Capstone Portfolio", due: "Nov 2026", status: "In Progress", linkedFeature: "Capstone Proposal" }
  ],
  resources: [
    { id: "r1", title: "UHS 2026–27 Program of Studies", category: "Academic Catalog", summary: "Official 22-credit graduation requirements, pathway sequences, and Dual Enrollment policies." },
    { id: "r2", title: "University of Memphis Dual Enrollment Course Matrix", category: "Dual Enrollment", summary: "ACT Composite, English, and Math subscore prerequisites for UofM general education courses." },
    { id: "r3", title: "TSAC Tennessee Dual Enrollment Grant Rules", category: "Financial Aid", summary: "Up to 10 total grants across 11th and 12th grade (10th-grade DE is paid from a separate fund and does not subtract from the 10-grant total). UofM tuition is 100% covered for grant-funded courses 1–10 while maintaining a 2.0+ university GPA." },
    { id: "r4", title: "UHS Senior Scholar Designation Rubric", category: "Honors & Capstone", summary: "Criteria for Senior Scholar medallion: 3.5+ GPA, 23+ ACT, 4+ DE courses, 50+ service hours, and Capstone defense." }
  ]
};

const DE_GRANT_COURSE_CATALOG = [
  { key: "de_alg_trig", code: "DE MATH", title: "DE College Algebra/Trig", credits: 6, grantsUsed: 2 },
  { key: "de_career_1", code: "DE CRS I", title: "DE Career Readiness & Skills I", credits: 3, grantsUsed: 2 },
  { key: "de_career_2", code: "DE CRS II", title: "DE Career Readiness & Skills II", credits: 3, grantsUsed: 2 },
  { key: "engl_1010", code: "ENGL 1010", title: "English Composition I", credits: 3, grantsUsed: 1 },
  { key: "engl_1020", code: "ENGL 1020", title: "English Composition II", credits: 3, grantsUsed: 1 },
  { key: "math_1710", code: "MATH 1710", title: "College Algebra", credits: 3, grantsUsed: 1 },
  { key: "esms_2015", code: "ESMS 2015", title: "Intro to Exercise Science", credits: 3, grantsUsed: 1 },
  { key: "psyc_1030", code: "PSYC 1030", title: "General Psychology", credits: 3, grantsUsed: 1 },
  { key: "comm_2381", code: "COMM 2381", title: "Oral Communication", credits: 3, grantsUsed: 1 },
  { key: "custom", code: "", title: "", credits: 3, grantsUsed: 1 }
];

function computeDeGrantSummary(records) {
  let runningSlot = 0;
  let tenthGradeCourses = 0;
  const rows = (records || []).map(rec => {
    const gradeLevel = rec.gradeLevel || "11th/12th";
    const isTenthGrade = gradeLevel === "10th";
    const courseGrants = Number(rec.grantsUsed) === 2 ? 2 : 1;
    if (isTenthGrade) {
      tenthGradeCourses += 1;
      return {
        ...rec,
        gradeLevel,
        isTenthGrade: true,
        grantsUsed: courseGrants,
        poolGrantsUsed: 0,
        slotLabel: "10th Grade (Separate Fund)",
        effectiveGrantTier: "Separate 10th-Grade Fund (Does not use 10-grant total)"
      };
    }
    const startSlot = runningSlot + 1;
    const endSlot = runningSlot + courseGrants;
    runningSlot = endSlot;
    const slotLabel = courseGrants === 2
      ? `Grants #${startSlot}–${endSlot} of 10`
      : `Grant #${startSlot} of 10`;
    return {
      ...rec,
      gradeLevel,
      isTenthGrade: false,
      grantsUsed: courseGrants,
      poolGrantsUsed: courseGrants,
      startSlot,
      endSlot,
      slotLabel,
      effectiveGrantTier: "100% UofM Tuition Covered (2.0+ College GPA)"
    };
  });
  const totalUsedGrants = runningSlot;
  const remainingGrants = Math.max(0, 10 - totalUsedGrants);
  return { rows, totalUsedGrants, remainingGrants, tenthGradeCourses };
}

const UHS_PROGRAM_OF_STUDIES_URL = "https://drive.google.com/file/d/1R9LnylpFcMbTPsFIqzqu9Ub_gvaLAOIF/view?usp=sharing";

const ANNUAL_REVIEW_PROMPTS = [
  { key: "proudAccomplishment", label: "What accomplishment or experience from your time at UHS are you most proud of?" },
  { key: "plansClarity", label: "How have your postsecondary, career, major, or Capstone plans changed or become clearer?" },
  { key: "nextSteps", label: "What are your most important next steps for a successful transition after graduation?" },
  { key: "supportNeeded", label: "What support, information, or connections would help you take the next step?" }
];

const UHS_PATHWAY_OPTIONS = [
  "Engineering",
  "Entrepreneurship",
  "Cybersecurity",
  "Public Health",
  "Sport & Human Performance",
  "Pre-Law",
  "Fine Arts (Focus Area)",
  "Humanities (Focus Area)"
];

const LEGACY_PATHWAY_MAP = {
  "STEM & Biomedical Engineering": "Engineering",
  "Humanities, Law & Public Policy": "Humanities (Focus Area)",
  "Visual & Performing Arts": "Fine Arts (Focus Area)"
};

const FOUR_YEAR_COURSE_CATALOG = {
  "Science": [
    { name: "Anatomy & Physiology", credits: 1.0 },
    { name: "Physics", credits: 1.0 },
    { name: "Environmental Science", credits: 1.0 },
    { name: "AP Biology", credits: 1.0 },
    { name: "DE Intro to Exercise Science (ESMS 2015)", credits: 1.0 }
  ],
  "English": [
    { name: "English I", credits: 1.0 },
    { name: "English II", credits: 1.0 },
    { name: "English III", credits: 1.0 },
    { name: "English IV", credits: 1.0 },
    { name: "DE English Composition I (ENGL 1010)", credits: 1.0 },
    { name: "DE English Composition II (ENGL 1020)", credits: 1.0 }
  ],
  "Mathematics": [
    { name: "Algebra I", credits: 1.0 },
    { name: "Geometry", credits: 1.0 },
    { name: "Algebra II", credits: 1.0 },
    { name: "Precalculus", credits: 1.0 },
    { name: "Statistics", credits: 1.0 },
    { name: "DE College Algebra (MATH 1710)", credits: 1.0 }
  ],
  "Social Studies": [
    { name: "World History and Geography", credits: 1.0 },
    { name: "United States History", credits: 1.0 },
    { name: "Government and Economics", credits: 1.0 },
    { name: "AP Psychology", credits: 1.0 },
    { name: "DE General Psychology (PSYC 1030)", credits: 1.0 }
  ],
  "World Languages": [
    { name: "Spanish I", credits: 1.0 },
    { name: "Spanish II", credits: 1.0 },
    { name: "Spanish III", credits: 1.0 },
    { name: "French I", credits: 1.0 },
    { name: "French II", credits: 1.0 }
  ],
  "Pathway (Sport & Human Perf.)": [
    { name: "Foundations of Sport and Human Performance", credits: 1.0 },
    { name: "Exercise Science", credits: 1.0 },
    { name: "Coaching and Youth Leadership", credits: 1.0 },
    { name: "Pathway Focus Elective", credits: 1.0 }
  ],
  "Fine Arts": [
    { name: "Visual Arts I", credits: 1.0 },
    { name: "Band / Instrumental Music", credits: 1.0 },
    { name: "Choir / Vocal Music", credits: 1.0 },
    { name: "Theater Arts", credits: 1.0 }
  ],
  "Wellness": [
    { name: "Wellness and Physical Education", credits: 1.0 },
    { name: "Lifetime Fitness", credits: 0.5 },
    { name: "Physical Education II", credits: 0.5 }
  ],
  "Personal Finance": [
    { name: "Personal Finance", credits: 0.5 }
  ],
  "Elective": [
    { name: "Oral Communications", credits: 1.0 },
    { name: "Youth Sport Internship", credits: 1.0 },
    { name: "Senior Capstone Seminar", credits: 2.0 },
    { name: "AP Computer Science Principles", credits: 1.0 },
    { name: "ACT Prep & College Readiness", credits: 0.5 }
  ]
};

function computeFourYearPlanSummary(courses, subjectTemplates, minimumCredits) {
  const list = Array.isArray(courses) ? courses : [];
  const plannedCredits = list.reduce((sum, c) => sum + (Number(c.credits) || 0), 0);
  const coursesPlanned = list.length;
  const remainingToMin = Math.max(0, (Number(minimumCredits) || 22) - plannedCredits).toFixed(1);
  const subjects = (subjectTemplates || []).map(item => {
    const earned = list
      .filter(c => c.subject === item.subject)
      .reduce((sum, c) => sum + (Number(c.credits) || 0), 0);
    const note = earned >= item.required
      ? ""
      : item.note || `Need ${(item.required - earned).toFixed(1)} credit`;
    return { ...item, earned, note };
  });
  return { plannedCredits, coursesPlanned, remainingToMin, subjects };
}

function getStorageKey(userId) {
  return userId ? `tiger_navigator_v1_${userId}` : "tiger_navigator_v1";
}

function loadState(userId) {
  try {
    const saved = localStorage.getItem(getStorageKey(userId));
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        ...INITIAL_DB,
        ...parsed,
        studentProfiles: {
          ...INITIAL_DB.studentProfiles,
          ...(parsed.studentProfiles || {}),
          pathway: LEGACY_PATHWAY_MAP[parsed.studentProfiles?.pathway] || parsed.studentProfiles?.pathway || INITIAL_DB.studentProfiles.pathway
        },
        annualReview: {
          ...INITIAL_DB.annualReview,
          ...(parsed.annualReview || {}),
          answers: {
            ...INITIAL_DB.annualReview.answers,
            ...((parsed.annualReview && parsed.annualReview.answers) || {})
          }
        },
        academicRecords: {
          ...INITIAL_DB.academicRecords,
          ...(parsed.academicRecords || {}),
          fourYearCourses: (parsed.academicRecords && Array.isArray(parsed.academicRecords.fourYearCourses) && parsed.academicRecords.fourYearCourses.length > 0)
            ? parsed.academicRecords.fourYearCourses
            : INITIAL_DB.academicRecords.fourYearCourses
        },
        dualEnrollmentRecords: (Array.isArray(parsed.dualEnrollmentRecords) ? parsed.dualEnrollmentRecords : INITIAL_DB.dualEnrollmentRecords)
          .map(r => ({ gradeLevel: r.gradeLevel || "11th/12th", grantsUsed: Number(r.grantsUsed) === 2 ? 2 : 1, ...r })),
        capstoneProposal: {
          ...INITIAL_DB.capstoneProposal,
          ...(parsed.capstoneProposal || {}),
          goals: (parsed.capstoneProposal && Array.isArray(parsed.capstoneProposal.goals) && parsed.capstoneProposal.goals.length >= 3)
            ? parsed.capstoneProposal.goals
            : INITIAL_DB.capstoneProposal.goals,
          timeline: (parsed.capstoneProposal && Array.isArray(parsed.capstoneProposal.timeline) && parsed.capstoneProposal.timeline.length > 0)
            ? parsed.capstoneProposal.timeline
            : INITIAL_DB.capstoneProposal.timeline,
          mentorSupport: {
            ...INITIAL_DB.capstoneProposal.mentorSupport,
            ...((parsed.capstoneProposal && parsed.capstoneProposal.mentorSupport) || {})
          },
          deliverables: {
            ...INITIAL_DB.capstoneProposal.deliverables,
            ...((parsed.capstoneProposal && parsed.capstoneProposal.deliverables) || {})
          },
          transportation: {
            ...INITIAL_DB.capstoneProposal.transportation,
            ...((parsed.capstoneProposal && parsed.capstoneProposal.transportation) || {}),
            selfCredentials: {
              ...INITIAL_DB.capstoneProposal.transportation.selfCredentials,
              ...((parsed.capstoneProposal && parsed.capstoneProposal.transportation && parsed.capstoneProposal.transportation.selfCredentials) || {})
            }
          },
          parentalApproval: {
            ...INITIAL_DB.capstoneProposal.parentalApproval,
            ...((parsed.capstoneProposal && parsed.capstoneProposal.parentalApproval) || {})
          }
        }
      };
    }
  } catch (e) {
    console.warn("Could not read localStorage", e);
  }
  return JSON.parse(JSON.stringify(INITIAL_DB));
}

function saveState(state, userId) {
  try {
    localStorage.setItem(getStorageKey(userId), JSON.stringify(state));
  } catch (e) {
    console.warn("Could not save to localStorage", e);
  }
}

// Rule Engine: Pure deterministic academic calculations (independent of AI, per Section 3 of Grant Plan)
function evaluateDualEnrollment(gpa, actComp, actEng, actMath, actRead, actSci, rules) {
  const actualIndex = Math.round((gpa * 20) + actComp);
  const meetsGeneralGpa = gpa >= rules.generalDeMinGpa;
  const meetsGeneralAct = actComp >= rules.generalDeMinActComposite;
  const meetsIndex = actualIndex >= rules.admissionIndexTarget;
  const generalAdmissionEligible = (meetsGeneralGpa && meetsGeneralAct) || meetsIndex;
  const tsacGrantEligible = gpa >= rules.tsacMinGpa;

  // Calculate minimum ACT needed at current GPA to hit Admission Index target, or minimum GPA at current ACT
  const minActForIndex = Math.max(1, Math.ceil(rules.admissionIndexTarget - (gpa * 20)));
  const minGpaForIndex = Math.max(0, ((rules.admissionIndexTarget - actComp) / 20)).toFixed(2);

  const courseEvaluations = rules.courseRules.map(course => {
    const subVal = course.subscoreField === "actEnglish" ? actEng :
                   course.subscoreField === "actMath" ? actMath :
                   course.subscoreField === "actReading" ? actRead : actSci;
    const gpaOk = gpa >= course.minGpa;
    const compOk = actComp >= course.minActComposite;
    const subOk = subVal >= course.minSubscore;
    const eligible = gpaOk && compOk && subOk;

    const missingReasons = [];
    if (!gpaOk) missingReasons.push(`GPA ${gpa.toFixed(2)} is below ${course.minGpa.toFixed(2)} (+${(course.minGpa - gpa).toFixed(2)} needed)`);
    if (!compOk) missingReasons.push(`ACT Composite ${actComp} is below ${course.minActComposite} (+${course.minActComposite - actComp} pts needed)`);
    if (!subOk) missingReasons.push(`${course.subscoreLabel} ${subVal} is below ${course.minSubscore} (+${course.minSubscore - subVal} pts needed)`);

    return {
      ...course,
      currentSubscore: subVal,
      eligible,
      missingReasons
    };
  });

  return {
    actualIndex,
    meetsGeneralGpa,
    meetsGeneralAct,
    meetsIndex,
    generalAdmissionEligible,
    tsacGrantEligible,
    minActForIndex,
    minGpaForIndex,
    courseEvaluations
  };
}

function evaluateSeniorScholar(gpa, actComp, deCount, serviceHours, reqs) {
  const checks = [
    {
      label: "Cumulative Unweighted GPA",
      current: gpa.toFixed(2),
      target: `${reqs.minGpa.toFixed(2)}+`,
      met: gpa >= reqs.minGpa,
      gap: gpa >= reqs.minGpa ? "Satisfied" : `Need +${(reqs.minGpa - gpa).toFixed(2)} GPA points`
    },
    {
      label: "ACT Composite Benchmark",
      current: `${actComp}`,
      target: `${reqs.minAct}+`,
      met: actComp >= reqs.minAct,
      gap: actComp >= reqs.minAct ? "Satisfied" : `Need +${reqs.minAct - actComp} ACT composite point(s)`
    },
    {
      label: "Dual Enrollment Courses (Completed/Planned)",
      current: `${deCount} courses`,
      target: `${reqs.minDeCourses}+ courses`,
      met: deCount >= reqs.minDeCourses,
      gap: deCount >= reqs.minDeCourses ? "Satisfied" : `Need ${reqs.minDeCourses - deCount} more DE course(s)`
    },
    {
      label: "Approved Community Service Hours",
      current: `${serviceHours} hrs`,
      target: `${reqs.minServiceHours} hrs`,
      met: serviceHours >= reqs.minServiceHours,
      gap: serviceHours >= reqs.minServiceHours ? "Satisfied" : `Need ${reqs.minServiceHours - serviceHours} more verified hour(s)`
    },
    {
      label: "Senior Capstone Proposal & Defense",
      current: "Draft Active",
      target: "Approved & Defended",
      met: true,
      gap: "Proposal in progress with faculty mentor"
    }
  ];

  const metCount = checks.filter(c => c.met).length;
  return {
    checks,
    metCount,
    totalCount: checks.length,
    allMet: metCount === checks.length
  };
}

// Main React App using standard React.createElement (no build step required, works everywhere)
const e = React.createElement;
const { useState, useEffect } = React;

function TigerNavigatorApp() {
  const authBridge = typeof window !== "undefined" ? window.TigerAuth : null;
  const [authState, setAuthState] = useState(() =>
    authBridge
      ? authBridge.getState()
      : {
          mode: "demo",
          loading: false,
          configLoaded: true,
          configured: false,
          allowedDomains: ["k12.memphis.edu"],
          loginStyle: "popup",
          redirectUri: "",
          user: null
        }
  );
  const [authError, setAuthError] = useState("");
  const [authBusy, setAuthBusy] = useState(false);
  const [roleEmailInput, setRoleEmailInput] = useState("");
  const [roleTargetInput, setRoleTargetInput] = useState("educator");
  const [roleBusy, setRoleBusy] = useState(false);

  const [db, setDb] = useState(() => loadState(authState.user ? authState.user.id : null));
  const [activeTab, setActiveTab] = useState("home"); // "home" | "plan" | "de_grant" | "scholar" | "capstone_ai" | "educator"
  const [planSubTab, setPlanSubTab] = useState("four_year"); // "profile" | "four_year" | "annual_review"
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Hypothetical Sandbox state for Calculators (defaults to student's actual records)
  const [simGpa, setSimGpa] = useState(db.academicRecords.unweightedGpa);
  const [simActComp, setSimActComp] = useState(db.academicRecords.actComposite);
  const [simActEng, setSimActEng] = useState(db.academicRecords.actEnglish);
  const [simActMath, setSimActMath] = useState(db.academicRecords.actMath);
  const [simActRead, setSimActRead] = useState(db.academicRecords.actReading);
  const [simActSci, setSimActSci] = useState(db.academicRecords.actScience);
  const [simService, setSimService] = useState(db.academicRecords.serviceHours);
  const [simDeCount, setSimDeCount] = useState(db.dualEnrollmentRecords.length);

  // AI chat input
  const [chatInput, setChatInput] = useState("");
  // Capstone sub-tab state
  const [capstoneSubTab, setCapstoneSubTab] = useState("proposal"); // "proposal" | "timeline" | "reflections" | "ai_guide"
  // New experience form
  const [newExpTitle, setNewExpTitle] = useState("");
  const [newExpType, setNewExpType] = useState("Capstone Activity");
  const [newExpHours, setNewExpHours] = useState(10);
  const [newExpReflection, setNewExpReflection] = useState("");
  // DE Grant Tracker quick-add form
  const [dePresetKey, setDePresetKey] = useState("de_alg_trig");
  const [deCustomTitle, setDeCustomTitle] = useState("");
  const [deCourseTerm, setDeCourseTerm] = useState("Spring 2027");
  const [deCourseGradeLevel, setDeCourseGradeLevel] = useState("12th");
  const [deCourseStatus, setDeCourseStatus] = useState("Planned");
  const [deCourseGrants, setDeCourseGrants] = useState(2);
  // 4-Year Plan course builder
  const [planCourseSubject, setPlanCourseSubject] = useState("Science");
  const [planCoursePreset, setPlanCoursePreset] = useState("Anatomy & Physiology");
  const [planCustomCourseName, setPlanCustomCourseName] = useState("");
  const [planCourseGrade, setPlanCourseGrade] = useState(12);
  const [planCourseCredits, setPlanCourseCredits] = useState(1.0);
  // Annual review reflection prompts draft state
  const [annualReviewDraft, setAnnualReviewDraft] = useState(() => ({ ...db.annualReview.answers }));
  const [annualReviewDirty, setAnnualReviewDirty] = useState(false);

  useEffect(() => {
    if (!authBridge) return;
    setAuthState(authBridge.getState());
    authBridge.subscribe((nextState) => {
      setAuthState(nextState);
    });
  }, []);

  const authUserId = authState.user ? authState.user.id : "";
  const authUserRole = authState.user ? authState.user.role : "";
  const authUserName = authState.user ? authState.user.name : "";
  const authUserEmail = authState.user ? authState.user.email : "";

  useEffect(() => {
    if (authState.mode !== "meteor" || !authState.user) return;
    const loaded = loadState(authState.user.id);
    const merged = {
      ...loaded,
      currentUser: {
        ...loaded.currentUser,
        id: authState.user.id,
        name: authState.user.name,
        email: authState.user.email,
        role: authState.user.role
      }
    };
    setDb(merged);
    setSimGpa(merged.academicRecords.unweightedGpa);
    setSimActComp(merged.academicRecords.actComposite);
    setSimActEng(merged.academicRecords.actEnglish);
    setSimActMath(merged.academicRecords.actMath);
    setSimActRead(merged.academicRecords.actReading);
    setSimActSci(merged.academicRecords.actScience);
    setSimService(merged.academicRecords.serviceHours);
    setSimDeCount(merged.dualEnrollmentRecords.length);
    setAnnualReviewDraft({ ...merged.annualReview.answers });
    setAnnualReviewDirty(false);
    if (authState.user.role !== "educator") {
      setActiveTab((prev) => (prev === "educator" ? "home" : prev));
    }
  }, [authState.mode, authUserId, authUserRole, authUserName, authUserEmail]);

  useEffect(() => {
    if (authState.mode === "meteor") {
      if (authState.user) {
        saveState(db, authState.user.id);
      }
    } else {
      saveState(db, null);
    }
  }, [db, authState.mode, authUserId]);

  function showNotification(msg) {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  }

  async function handleGoogleSignIn() {
    if (!authBridge) return;
    setAuthError("");
    setAuthBusy(true);
    try {
      await authBridge.loginWithGoogle();
    } catch (err) {
      const msg = (err && (err.reason || err.message)) || "Google sign-in failed. Please try again.";
      setAuthError(msg);
    } finally {
      setAuthBusy(false);
    }
  }

  async function handleSignOut() {
    if (!authBridge) return;
    try {
      await authBridge.logout();
      setActiveTab("home");
      setAuthError("");
    } catch (err) {
      showNotification((err && (err.reason || err.message)) || "Could not sign out.");
    }
  }

  async function handleUpdateMongoUserRole(ev) {
    ev.preventDefault();
    if (!authBridge || !roleEmailInput.trim()) return;
    setRoleBusy(true);
    try {
      const res = await authBridge.setUserRole(roleEmailInput.trim(), roleTargetInput);
      showNotification(`Updated ${res.email} role to "${res.role}" in MongoDB.`);
      setRoleEmailInput("");
    } catch (err) {
      showNotification((err && (err.reason || err.message)) || "Could not update user role.");
    } finally {
      setRoleBusy(false);
    }
  }

  function updateCapstoneField(field, val) {
    setDb(prev => {
      const updatedProposal = {
        ...prev.capstoneProposal,
        [field]: val,
        lastUpdated: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
      };
      const updated = {
        ...prev,
        capstoneProposal: updatedProposal
      };
      if (field === "projectTitle") {
        updated.studentProfiles = { ...updated.studentProfiles, capstoneTitle: val };
      }
      if (field === "projectDescription") {
        updated.studentProfiles = { ...updated.studentProfiles, capstoneSummary: val };
      }
      return updated;
    });
  }

  function handleAddGoal() {
    setDb(prev => {
      const goals = prev.capstoneProposal.goals || [];
      const newGoal = {
        id: `goal_${Date.now()}`,
        description: "",
        measure: ""
      };
      return {
        ...prev,
        capstoneProposal: {
          ...prev.capstoneProposal,
          goals: [...goals, newGoal]
        }
      };
    });
    showNotification("New goal added. Minimum of 3 goals required.");
  }

  function handleRemoveGoal(index) {
    if ((db.capstoneProposal.goals || []).length <= 3) {
      showNotification("A minimum of 3 goals is required by UHS Capstone policy.");
      return;
    }
    setDb(prev => ({
      ...prev,
      capstoneProposal: {
        ...prev.capstoneProposal,
        goals: prev.capstoneProposal.goals.filter((_, i) => i !== index)
      }
    }));
    showNotification("Goal removed. Minimum of 3 goals maintained.");
  }

  function handleUpdateGoal(index, key, val) {
    setDb(prev => ({
      ...prev,
      capstoneProposal: {
        ...prev.capstoneProposal,
        goals: prev.capstoneProposal.goals.map((g, i) => i === index ? { ...g, [key]: val } : g)
      }
    }));
  }

  function handleUpdateTimeline(index, key, val) {
    setDb(prev => ({
      ...prev,
      capstoneProposal: {
        ...prev.capstoneProposal,
        timeline: prev.capstoneProposal.timeline.map((item, i) => i === index ? { ...item, [key]: val } : item)
      }
    }));
  }

  function handleAddTimelineMonth() {
    setDb(prev => {
      const currentList = prev.capstoneProposal.timeline || [];
      const newMonth = {
        id: `tl_${Date.now()}`,
        month: "Custom Month / Summer",
        phase: "Project Phase & Focus Activities",
        deliverables: "Deliverable Milestones & Deadlines"
      };
      return {
        ...prev,
        capstoneProposal: {
          ...prev.capstoneProposal,
          timeline: [...currentList, newMonth]
        }
      };
    });
    showNotification("New month added to Capstone timeline.");
  }

  function handleRemoveTimelineMonth(index) {
    setDb(prev => ({
      ...prev,
      capstoneProposal: {
        ...prev.capstoneProposal,
        timeline: prev.capstoneProposal.timeline.filter((_, i) => i !== index)
      }
    }));
    showNotification("Timeline month removed.");
  }

  function handleUpdateTransport(mode) {
    setDb(prev => ({
      ...prev,
      capstoneProposal: {
        ...prev.capstoneProposal,
        transportation: {
          ...prev.capstoneProposal.transportation,
          mode
        }
      }
    }));
  }

  function handleToggleTransportCredential(credKey) {
    setDb(prev => ({
      ...prev,
      capstoneProposal: {
        ...prev.capstoneProposal,
        transportation: {
          ...prev.capstoneProposal.transportation,
          selfCredentials: {
            ...prev.capstoneProposal.transportation.selfCredentials,
            [credKey]: !prev.capstoneProposal.transportation.selfCredentials[credKey]
          }
        }
      }
    }));
  }

  function handleUpdateTransportInfo(val) {
    setDb(prev => ({
      ...prev,
      capstoneProposal: {
        ...prev.capstoneProposal,
        transportation: {
          ...prev.capstoneProposal.transportation,
          additionalInfo: val
        }
      }
    }));
  }

  function handleUpdateParentApproval(status, explanation) {
    setDb(prev => ({
      ...prev,
      capstoneProposal: {
        ...prev.capstoneProposal,
        parentalApproval: {
          status: status !== undefined ? status : prev.capstoneProposal.parentalApproval.status,
          explanation: explanation !== undefined ? explanation : prev.capstoneProposal.parentalApproval.explanation
        }
      }
    }));
  }

  function handleUpdateMentor(mentorKey, val) {
    setDb(prev => ({
      ...prev,
      capstoneProposal: {
        ...prev.capstoneProposal,
        mentorSupport: {
          ...prev.capstoneProposal.mentorSupport,
          [mentorKey]: val
        }
      }
    }));
  }

  function resetDemoData() {
    const keyUserId = authState.mode === "meteor" && authState.user ? authState.user.id : null;
    localStorage.removeItem(getStorageKey(keyUserId));
    const fresh = JSON.parse(JSON.stringify(INITIAL_DB));
    if (authState.mode === "meteor" && authState.user) {
      fresh.currentUser = {
        ...fresh.currentUser,
        id: authState.user.id,
        name: authState.user.name,
        email: authState.user.email,
        role: authState.user.role
      };
    }
    setDb(fresh);
    setSimGpa(fresh.academicRecords.unweightedGpa);
    setSimActComp(fresh.academicRecords.actComposite);
    setSimActEng(fresh.academicRecords.actEnglish);
    setSimActMath(fresh.academicRecords.actMath);
    setSimActRead(fresh.academicRecords.actReading);
    setSimActSci(fresh.academicRecords.actScience);
    setSimService(fresh.academicRecords.serviceHours);
    setSimDeCount(fresh.dualEnrollmentRecords.length);
    setAnnualReviewDraft({ ...fresh.annualReview.answers });
    setAnnualReviewDirty(false);
    showNotification(
      authState.mode === "meteor"
        ? "Local workspace draft reset to defaults."
        : "Demo data reset to Pouncer's default profile."
    );
  }

  function syncSandboxToActual() {
    setSimGpa(db.academicRecords.unweightedGpa);
    setSimActComp(db.academicRecords.actComposite);
    setSimActEng(db.academicRecords.actEnglish);
    setSimActMath(db.academicRecords.actMath);
    setSimActRead(db.academicRecords.actReading);
    setSimActSci(db.academicRecords.actScience);
    setSimService(db.academicRecords.serviceHours);
    setSimDeCount(db.dualEnrollmentRecords.length);
    showNotification("Hypothetical sliders reset to official student record.");
  }

  const deEvalActual = evaluateDualEnrollment(
    db.academicRecords.unweightedGpa,
    db.academicRecords.actComposite,
    db.academicRecords.actEnglish,
    db.academicRecords.actMath,
    db.academicRecords.actReading,
    db.academicRecords.actScience,
    db.eligibilityRules
  );

  const deEvalSim = evaluateDualEnrollment(
    Number(simGpa),
    Number(simActComp),
    Number(simActEng),
    Number(simActMath),
    Number(simActRead),
    Number(simActSci),
    db.eligibilityRules
  );

  const scholarEvalSim = evaluateSeniorScholar(
    Number(simGpa),
    Number(simActComp),
    Number(simDeCount),
    Number(simService),
    db.scholarRequirements
  );

  const isHypothetical =
    Number(simGpa) !== db.academicRecords.unweightedGpa ||
    Number(simActComp) !== db.academicRecords.actComposite ||
    Number(simActEng) !== db.academicRecords.actEnglish ||
    Number(simActMath) !== db.academicRecords.actMath ||
    Number(simActRead) !== db.academicRecords.actReading ||
    Number(simActSci) !== db.academicRecords.actScience ||
    Number(simService) !== db.academicRecords.serviceHours ||
    Number(simDeCount) !== db.dualEnrollmentRecords.length;

  function handleSendChat(promptText) {
    const textToSend = promptText || chatInput;
    if (!textToSend.trim()) return;

    const lower = textToSend.toLowerCase();
    let aiReply = "Based on the UHS 2026–27 Program of Studies and your Sport & Human Performance pathway, you are on track with 25.0 planned credits. Make sure to complete your 3rd credit of lab science (such as Anatomy & Physiology) and raise your ACT Math from 20 to 22 if you want to take Dual Enrollment College Algebra (MATH 1710) in Spring 2027.";

    if (lower.includes("math") || lower.includes("act") || lower.includes("dual")) {
      aiReply = `Deterministic Rule Engine Check: Your current GPA (${db.academicRecords.unweightedGpa}) and ACT Composite (${db.academicRecords.actComposite}) qualify you for general UofM Dual Enrollment and the TSAC Grant! However, MATH 1710 requires an ACT Math subscore of ${db.eligibilityRules.courseRules[1].minSubscore} (yours is ${db.academicRecords.actMath}). Raising ACT Math by +2 points unlocks MATH 1710 and also pushes your ACT Composite toward the 23 needed for Senior Scholar.`;
    } else if (lower.includes("scholar") || lower.includes("senior")) {
      aiReply = `For UHS Senior Scholar status, you currently meet 2 of 5 benchmarks outright and are right on the doorstep of the other 3: (1) GPA is ${db.academicRecords.unweightedGpa} vs ${db.scholarRequirements.minGpa} required, (2) ACT is ${db.academicRecords.actComposite} vs ${db.scholarRequirements.minAct} required, and (3) Service hours are ${db.academicRecords.serviceHours} vs ${db.scholarRequirements.minServiceHours} required (just 2 hours away!). Try the Senior Scholar simulator tab to test how one semester affects your projection.`;
    } else if (lower.includes("capstone") || lower.includes("basketball") || lower.includes("strength")) {
      aiReply = `Reflection Synthesis: Across your 3 logged experiences (137 total hours), recurring competencies include Applied Kinesiology, Youth Mentorship, and Force-Plate Data Analysis. I recommend highlighting your UofM Human Performance Lab shadowing in Section 2 of your Capstone Proposal as evidence of postsecondary readiness.`;
    }

    setDb(prev => ({
      ...prev,
      conversations: [
        ...prev.conversations,
        { sender: "student", text: textToSend },
        { sender: "ai", text: aiReply }
      ]
    }));
    setChatInput("");
  }

  function handleAddExperience(ev) {
    ev.preventDefault();
    if (!newExpTitle.trim()) return;
    const added = {
      id: "exp_" + Date.now(),
      title: newExpTitle,
      type: newExpType,
      term: "Fall 2026",
      hours: Number(newExpHours) || 5,
      verified: false,
      reflection: newExpReflection || "Reflected on leadership and problem-solving in real-world setting.",
      competencies: ["Applied Learning", "Self-Direction"]
    };
    setDb(prev => ({
      ...prev,
      experiences: [added, ...prev.experiences],
      academicRecords: {
        ...prev.academicRecords,
        serviceHours: prev.academicRecords.serviceHours + (newExpType === "Community Service" ? Number(newExpHours) : 0)
      }
    }));
    setNewExpTitle("");
    setNewExpReflection("");
    showNotification("Experience logged & analyzed for competencies!");
  }

  function handleAddDeGrantRecord(ev) {
    ev.preventDefault();
    const preset = DE_GRANT_COURSE_CATALOG.find(item => item.key === dePresetKey) || DE_GRANT_COURSE_CATALOG[0];
    const title = dePresetKey === "custom" ? deCustomTitle.trim() : preset.title;
    if (!title) return;
    const isTenth = deCourseGradeLevel === "10th";
    const grantsToUse = Number(deCourseGrants) === 2 ? 2 : 1;
    const summary = computeDeGrantSummary(db.dualEnrollmentRecords);
    if (!isTenth && summary.totalUsedGrants + grantsToUse > 10) {
      showNotification(`Cannot exceed the 10-grant limit for 11th & 12th grade (${summary.remainingGrants} grant(s) remaining).`);
      return;
    }
    const grantTier = isTenth
      ? "Separate 10th-Grade Fund (Does not use 10-grant total)"
      : "100% UofM Tuition Covered (2.0+ College GPA)";
    const added = {
      id: "de_" + Date.now(),
      courseNum: db.dualEnrollmentRecords.length + 1,
      gradeLevel: deCourseGradeLevel,
      term: deCourseTerm,
      code: dePresetKey === "custom" ? "DE" : preset.code,
      title,
      credits: dePresetKey === "custom" ? 3 : preset.credits,
      grantsUsed: grantsToUse,
      status: deCourseStatus,
      grade: deCourseStatus === "Enrolled" ? "In Progress" : deCourseStatus,
      grantTier,
      outOfPocket: "$0"
    };
    setDb(prev => ({
      ...prev,
      dualEnrollmentRecords: [...prev.dualEnrollmentRecords, added]
    }));
    setDeCustomTitle("");
    showNotification(
      isTenth
        ? `Added ${title} (10th-grade separate fund — 0 subtracted from 10-grant total).`
        : `Added ${title} (${grantsToUse} ${grantsToUse === 2 ? "grants" : "grant"}) to TSAC Grant Tracker.`
    );
  }

  function handleRemoveDeGrantRecord(id) {
    setDb(prev => ({
      ...prev,
      dualEnrollmentRecords: prev.dualEnrollmentRecords.filter(r => r.id !== id)
    }));
    showNotification("Removed course from TSAC Grant Tracker.");
  }

  function handleAddPlanCourse(ev) {
    ev.preventDefault();
    const name = planCoursePreset === "__custom__" ? planCustomCourseName.trim() : planCoursePreset;
    if (!name) return;
    const credits = Number(planCourseCredits) || 1.0;
    const gradeLevel = parseInt(planCourseGrade, 10) || 12;
    const added = {
      id: "fy_" + Date.now(),
      subject: planCourseSubject,
      name,
      credits,
      gradeLevel
    };
    setDb(prev => {
      const nextCourses = [...(prev.academicRecords.fourYearCourses || []), added];
      const nextSummary = computeFourYearPlanSummary(nextCourses, prev.academicRecords.creditsBySubject, prev.academicRecords.minimumCredits);
      return {
        ...prev,
        academicRecords: {
          ...prev.academicRecords,
          fourYearCourses: nextCourses,
          plannedCredits: nextSummary.plannedCredits,
          coursesPlanned: nextSummary.coursesPlanned
        }
      };
    });
    setPlanCustomCourseName("");
    showNotification(`Added ${name} (${credits.toFixed(1)} cr) to Grade ${gradeLevel} plan.`);
  }

  function handleRemovePlanCourse(id) {
    setDb(prev => {
      const nextCourses = (prev.academicRecords.fourYearCourses || []).filter(c => c.id !== id);
      const nextSummary = computeFourYearPlanSummary(nextCourses, prev.academicRecords.creditsBySubject, prev.academicRecords.minimumCredits);
      return {
        ...prev,
        academicRecords: {
          ...prev.academicRecords,
          fourYearCourses: nextCourses,
          plannedCredits: nextSummary.plannedCredits,
          coursesPlanned: nextSummary.coursesPlanned
        }
      };
    });
    showNotification("Removed course from 4-Year Academic Plan.");
  }

  function formatShortDate(dateObj = new Date()) {
    return dateObj.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }

  function handleAnnualReviewChange(promptKey, value) {
    setAnnualReviewDraft(prev => ({ ...prev, [promptKey]: value }));
    setAnnualReviewDirty(true);
  }

  function handleSaveAnnualReviewDraft() {
    const savedDate = formatShortDate();
    setDb(prev => ({
      ...prev,
      annualReview: {
        ...prev.annualReview,
        status: prev.annualReview.status === "completed" ? "completed" : "draft",
        lastSavedDate: savedDate,
        answers: { ...annualReviewDraft }
      }
    }));
    setAnnualReviewDirty(false);
    showNotification("Annual review draft saved.");
  }

  function handleCompleteAnnualReview() {
    const allAnswered = ANNUAL_REVIEW_PROMPTS.every(p => String(annualReviewDraft[p.key] || "").trim().length > 0);
    if (!allAnswered) {
      showNotification("Please answer all four reflection prompts before completing your annual review.");
      return;
    }
    const savedDate = formatShortDate();
    setDb(prev => ({
      ...prev,
      currentUser: { ...prev.currentUser, reviewStatus: "Annual review complete" },
      annualReview: {
        ...prev.annualReview,
        status: "completed",
        lastSavedDate: savedDate,
        answers: { ...annualReviewDraft }
      }
    }));
    setAnnualReviewDirty(false);
    showNotification("Annual review marked complete!");
  }

  // Render Top Header
  const navItems = [
    { id: "home", label: "Home" },
    { id: "plan", label: "My Plan" },
    { id: "de_grant", label: "Dual Enrollment" },
    { id: "scholar", label: "Senior Scholar" },
    { id: "capstone_ai", label: "Senior Capstone" }
  ];
  const isMeteorSso = authState.mode === "meteor";
  const authUser = authState.user;
  const allowedDomainsLabel = (authState.allowedDomains || ["k12.memphis.edu"])
    .map(d => `@${d}`)
    .join(", ");

  if (isMeteorSso && authState.loading) {
    return e("div", { className: "auth-page" },
      e("div", { className: "auth-card" },
        e("img", {
          src: "./uhs-logo.jpg",
          alt: "University High School Tiger Logo",
          className: "auth-logo"
        }),
        e("h1", { className: "auth-title" }, "Tiger Navigator"),
        e("p", { className: "auth-subtitle" }, "Checking your University High School Google Workspace session...")
      )
    );
  }

  if (isMeteorSso && !authUser) {
    const setupIncomplete = authState.configLoaded && !authState.configured;
    return e("div", { className: "auth-page" },
      e("div", { className: "auth-card" },
        e("img", {
          src: "./uhs-logo.jpg",
          alt: "University High School Tiger Logo",
          className: "auth-logo"
        }),
        e("h1", { className: "auth-title" }, "Tiger Navigator"),
        e("p", { className: "auth-subtitle" },
          "Sign in with your University High School Google Workspace account to access your High School & Beyond plan, Dual Enrollment calculator, Senior Scholar tracker, and Senior Capstone workspace."
        ),
        e("div", { className: "auth-domain-pill" },
          `Authorized Google Workspace Domain: ${allowedDomainsLabel}`
        ),
        e("button", {
          type: "button",
          className: "google-signin-btn",
          disabled: authBusy || setupIncomplete,
          onClick: handleGoogleSignIn
        },
          e("span", { className: "google-g-badge", "aria-hidden": "true" }, "G"),
          e("span", null, authBusy ? "Signing in with Google..." : "Sign in with Google")
        ),
        authError && e("div", { className: "auth-alert auth-alert-error", role: "alert" },
          e("strong", null, "Sign-in blocked: "),
          authError
        ),
        setupIncomplete && e("div", { className: "auth-alert auth-alert-setup" },
          e("strong", null, "Google OAuth Setup Required: "),
          "Add your Google Cloud OAuth ",
          e("code", null, "clientId"),
          " and ",
          e("code", null, "secret"),
          " to ",
          e("code", null, "settings.json"),
          " (or set ",
          e("code", null, "GOOGLE_CLIENT_ID"),
          " / ",
          e("code", null, "GOOGLE_CLIENT_SECRET"),
          ") and restart Meteor. Authorized redirect URI: ",
          e("code", null, authState.redirectUri || `${window.location.origin}/_oauth/google`)
        ),
        e("p", { className: "auth-footnote" },
          "Access is restricted to verified University High School accounts. Student and Educator roles are managed in MongoDB."
        )
      )
    );
  }

  const effectiveRole = isMeteorSso && authUser ? authUser.role : db.currentUser.role;
  const displayName = isMeteorSso && authUser ? authUser.name : db.currentUser.name;
  const displayFirstName = isMeteorSso && authUser
    ? authUser.firstName
    : (effectiveRole === "student" ? "Pouncer" : "Carter");
  const displayEmail = isMeteorSso && authUser
    ? authUser.email
    : "u_pouncer_2027@k12.memphis.edu";

  if (effectiveRole === "educator") {
    navItems.push({ id: "educator", label: "Rule Admin" });
  }

  const userFirstName = displayFirstName;
  const userInitial = userFirstName.charAt(0).toUpperCase();

  const header = e("header", { className: "top-bar", role: "banner" },
    e("div", { className: "top-bar-inner" },
      e("button", {
        type: "button",
        className: "brand-group",
        onClick: () => { setActiveTab("home"); setMobileMenuOpen(false); },
        "aria-label": "Tiger Navigator Home"
      },
        e("img", {
          src: "./uhs-logo.jpg",
          alt: "University High School Tiger Logo",
          className: "brand-logo"
        }),
        e("div", { className: "brand-titles" },
          e("span", { className: "brand-name" }, "Tiger Navigator"),
          e("span", { className: "brand-tagline" }, "University High School")
        )
      ),
      e("nav", {
        id: "primary-navigation",
        className: `top-nav ${mobileMenuOpen ? "open" : ""}`,
        "aria-label": "Main navigation"
      },
        navItems.map(tab =>
          e("button", {
            key: tab.id,
            type: "button",
            className: `nav-btn ${activeTab === tab.id ? "active" : ""}`,
            "aria-current": activeTab === tab.id ? "page" : undefined,
            onClick: () => {
              setActiveTab(tab.id);
              setMobileMenuOpen(false);
            }
          }, tab.label)
        )
      ),
      e("div", { className: "user-controls" },
        !isMeteorSso && e("div", {
          className: "role-switcher",
          role: "group",
          "aria-label": "View mode"
        },
          e("button", {
            type: "button",
            className: `role-btn ${effectiveRole === "student" ? "active" : ""}`,
            "aria-pressed": effectiveRole === "student" ? "true" : "false",
            onClick: () => {
              setDb(p => ({ ...p, currentUser: { ...p.currentUser, role: "student" } }));
              if (activeTab === "educator") setActiveTab("home");
              showNotification("Switched to Student View (Pouncer)");
            }
          }, "Student"),
          e("button", {
            type: "button",
            className: `role-btn ${effectiveRole === "educator" ? "active" : ""}`,
            "aria-pressed": effectiveRole === "educator" ? "true" : "false",
            onClick: () => {
              setDb(p => ({ ...p, currentUser: { ...p.currentUser, role: "educator" } }));
              setActiveTab("educator");
              showNotification("Switched to Educator / Counselor View");
            }
          }, "Educator")
        ),
        e("div", { className: "user-profile", title: displayEmail },
          isMeteorSso && authUser && authUser.picture
            ? e("img", {
                src: authUser.picture,
                alt: displayName,
                className: "user-avatar-img",
                referrerPolicy: "no-referrer"
              })
            : e("span", { className: "user-avatar", "aria-hidden": "true" }, userInitial),
          e("span", { className: "user-firstname" }, userFirstName),
          e("span", { className: "demo-badge" },
            isMeteorSso
              ? (effectiveRole === "educator" ? "Educator" : "Student")
              : "Fictional demo"
          )
        ),
        isMeteorSso && e("button", {
          type: "button",
          className: "signout-btn",
          onClick: handleSignOut
        }, "Sign out"),
        e("button", {
          type: "button",
          className: "hamburger-btn",
          "aria-label": mobileMenuOpen ? "Close navigation menu" : "Open navigation menu",
          "aria-expanded": mobileMenuOpen ? "true" : "false",
          "aria-controls": "primary-navigation",
          onClick: () => setMobileMenuOpen(prev => !prev)
        },
          e("span", { className: "hamburger-icon", "aria-hidden": "true" }, mobileMenuOpen ? "✕" : "☰")
        )
      )
    )
  );

  // Render View 1: Workspace Home (Inspired by Screenshot 3 + Project Plan Dashboard)
  function renderHome() {
    const grantSummary = computeDeGrantSummary(db.dualEnrollmentRecords);
    const remainingGrantCourses = grantSummary.remainingGrants;
    const planSummary = computeFourYearPlanSummary(
      db.academicRecords.fourYearCourses,
      db.academicRecords.creditsBySubject,
      db.academicRecords.minimumCredits
    );
    const scienceRow = planSummary.subjects.find(s => s.subject === "Science") || { earned: 2.0, required: 3.0 };
    const scienceShort = Math.max(0, scienceRow.required - scienceRow.earned);
    return e("div", null,
      // Hero greeting matching Screenshot 3 with official UHS Tiger Logo
      e("div", { className: "hero-banner" },
        e("div", null,
          e("div", { className: "hero-eyebrow" }, `${db.currentUser.cohort.toUpperCase()} · ${db.studentProfiles.pathway.toUpperCase()}`),
          e("h2", { className: "hero-title" }, `Good morning, ${displayFirstName}.`),
          e("p", { className: "hero-subtitle" },
            "Plan your courses, check Dual Enrollment and Senior Scholar eligibility, and build your Senior Capstone."
          ),
          e("div", { style: { marginTop: "1rem", display: "flex", gap: "0.6rem", flexWrap: "wrap" } },
            e("span", { className: `badge ${db.currentUser.verifiedByEducator ? "badge-success" : "badge-warning"}` },
              db.currentUser.verifiedByEducator
                ? `✓ Academic Record Verified by ${db.currentUser.verifiedBy}`
                : "Pending Educator Verification"
            )
          )
        ),
        e("img", { src: "./uhs-logo.jpg", alt: "UHS Tiger Logo", className: "hero-mascot" })
      ),

      // Key Academic & Grant Metrics Strip
      e("div", { className: "metrics-grid" },
        e("div", { className: "metric-card" },
          e("div", { className: "metric-label" },
            e("span", null, "Unweighted / Weighted GPA"),
            e("span", { className: "badge badge-success" }, "Verified")
          ),
          e("div", { className: "metric-value" }, `${db.academicRecords.unweightedGpa.toFixed(2)} / ${db.academicRecords.weightedGpa.toFixed(2)}`),
          e("div", { className: "metric-sub" }, "ACT Composite: ", e("strong", null, db.academicRecords.actComposite), ` (Eng ${db.academicRecords.actEnglish} · Math ${db.academicRecords.actMath} · Read ${db.academicRecords.actReading} · Sci ${db.academicRecords.actScience})`)
        ),
        e("div", { className: "metric-card", onClick: () => setActiveTab("plan"), style: { cursor: "pointer" } },
          e("div", { className: "metric-label" },
            e("span", null, "Graduation Credits"),
            e("span", { className: `badge ${scienceShort > 0 ? "badge-warning" : "badge-success"}` },
              scienceShort > 0 ? `${scienceShort.toFixed(1)} Lab Sci Needed` : "Benchmarks Met"
            )
          ),
          e("div", { className: "metric-value" }, `${planSummary.plannedCredits.toFixed(1)} / ${db.academicRecords.minimumCredits}`),
          e("div", { className: "metric-sub" }, `22-credit minimum · Science at ${scienceRow.earned.toFixed(1)} / ${scienceRow.required.toFixed(1)}`)
        ),
        e("div", { className: "metric-card", onClick: () => setActiveTab("de_grant"), style: { cursor: "pointer" } },
          e("div", { className: "metric-label" },
            e("span", null, "TN Dual Enrollment Grant"),
            e("span", { className: "badge badge-navy" }, "11th–12th: 10 Grants")
          ),
          e("div", { className: "metric-value" }, `${remainingGrantCourses} Remaining`),
          e("div", { className: "metric-sub" }, `${grantSummary.totalUsedGrants} of 10 11th–12th grants used · 100% UofM tuition covered`)
        ),
        e("div", { className: "metric-card", onClick: () => setActiveTab("scholar"), style: { cursor: "pointer" } },
          e("div", { className: "metric-label" },
            e("span", null, "Senior Scholar Status"),
            e("span", { className: "badge badge-warning" }, "Projected")
          ),
          e("div", { className: "metric-value" }, `${scholarEvalSim.metCount} / ${scholarEvalSim.totalCount} Met`),
          e("div", { className: "metric-sub" }, "Need +0.05 GPA, +1 ACT pt & 2 service hrs")
        )
      ),

      // Workspace Cards (Expanding the 01 PLAN / 02 CREATE / 03 ASK layout from Screenshot 3)
      e("div", { className: "section-header" },
        e("h2", null, "Your workspace"),
        e("span", { style: { fontSize: "0.84rem", color: "var(--text-muted)" } }, "Select a module to explore or test hypothetical scenarios")
      ),
      e("div", { className: "workspace-grid" },
        e("div", { className: "workspace-card", onClick: () => { setActiveTab("plan"); setPlanSubTab("four_year"); } },
          e("div", null,
            e("div", { className: "workspace-step" }, "01 · PLAN"),
            e("h3", null, "High School & Beyond Plan"),
            e("p", null, "Pathway & career direction, four-year graduation credit snapshot, and your annual counselor review.")
          ),
          e("span", { className: "workspace-link" }, "Open Pouncer's plan →")
        ),
        e("div", { className: "workspace-card", onClick: () => setActiveTab("de_grant") },
          e("div", null,
            e("div", { className: "workspace-step" }, "02 · CALCULATE & FUND"),
            e("h3", null, "DE Eligibility & TN Grant Tracker"),
            e("p", null, "Evaluate University of Memphis course subscore requirements, test hypothetical ACT/GPA scores, and track your 10-course TSAC grant.")
          ),
          e("span", { className: "workspace-link" }, "Open DE & Grant calculator →")
        ),
        e("div", { className: "workspace-card", onClick: () => setActiveTab("scholar") },
          e("div", null,
            e("div", { className: "workspace-step" }, "03 · TRACK HONORS"),
            e("h3", null, "Senior Scholar Progress Tracker"),
            e("p", null, "Monitor official UHS Senior Scholar benchmarks, distinguish projected vs. confirmed status, and run 'what-if' goal planning.")
          ),
          e("span", { className: "workspace-link" }, "Open Senior Scholar tracker →")
        ),
        e("div", { className: "workspace-card", onClick: () => setActiveTab("capstone_ai") },
          e("div", null,
            e("div", { className: "workspace-step" }, "04 · CREATE & REFLECT"),
            e("h3", null, "Senior Capstone Experience"),
            e("p", null, "Complete your official UHS proposal, month-by-month timeline, mentor alignment, and fieldwork reflection log.")
          ),
          e("span", { className: "workspace-link" }, "Open Senior Capstone proposal →")
        )
      ),

      // Upcoming Milestones & Action Plan Preview
      e("div", { className: "card-panel" },
        e("div", { className: "card-panel-header" },
          e("div", null,
            e("h3", null, "Recommended Next Steps & Postsecondary Action Plan"),
            e("p", { style: { fontSize: "0.85rem", color: "var(--text-muted)" } }, "Personalized milestones based on your academic plan and graduation requirements.")
          ),
          e("button", { className: "btn btn-outline", onClick: () => setActiveTab("capstone_ai") }, "Manage Action Plan →")
        ),
        e("table", { className: "data-table" },
          e("thead", null,
            e("tr", null,
              e("th", null, "Milestone / Action Item"),
              e("th", null, "Category"),
              e("th", null, "Target Date"),
              e("th", null, "Status")
            )
          ),
          e("tbody", null,
            db.actionPlans.map(item =>
              e("tr", { key: item.id },
                e("td", { style: { fontWeight: 600 } }, item.title),
                e("td", null, item.category),
                e("td", null, item.due),
                e("td", null,
                  e("span", {
                    className: `badge ${item.status === "Action Needed" ? "badge-danger" : item.status === "Almost Done" ? "badge-success" : "badge-navy"}`
                  }, item.status)
                )
              )
            )
          )
        )
      )
    );
  }

  // Render View 2: High School & Beyond Plan (Directly incorporates Screenshots 1 & 2!)
  function renderPlan() {
    const planCourses = db.academicRecords.fourYearCourses || [];
    const planSummary = computeFourYearPlanSummary(
      planCourses,
      db.academicRecords.creditsBySubject,
      db.academicRecords.minimumCredits
    );
    const remainingToMin = planSummary.remainingToMin;
    const subjectOptions = Object.keys(FOUR_YEAR_COURSE_CATALOG);
    const catalogCoursesForSubject = FOUR_YEAR_COURSE_CATALOG[planCourseSubject] || [];

    return e("div", null,
      e("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "0.5rem" } },
        e("div", null,
          e("h2", { style: { fontSize: "1.85rem", fontWeight: 800 } }, db.currentUser.name),
          e("p", { style: { color: "var(--text-muted)", fontSize: "0.95rem", marginBottom: "1rem" } },
            `${db.currentUser.cohort} - Grade ${db.currentUser.grade} - ${db.currentUser.reviewStatus}`
          )
        ),
        e("span", { style: { fontWeight: 600, color: "var(--text-muted)" } }, "Planning")
      ),

      e("div", { className: "notice-banner" },
        e("span", null,
          e("strong", null, "Planning tool only: "),
          "Planned credits are not earned credits. PowerSchool remains the official graduation record."
        ),
        e("a", {
          href: UHS_PROGRAM_OF_STUDIES_URL,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "badge badge-navy",
          style: { textDecoration: "none", cursor: "pointer" },
          title: "Open UHS 2026–27 Program of Studies PDF"
        }, "2026–27 Catalog ↗")
      ),

      // Exact 3 Sub-tabs from Screenshots 1 & 2
      e("div", { className: "sub-tabs" },
        e("button", {
          className: `sub-tab ${planSubTab === "profile" ? "active" : ""}`,
          onClick: () => setPlanSubTab("profile")
        }, "Planning profile"),
        e("button", {
          className: `sub-tab ${planSubTab === "four_year" ? "active" : ""}`,
          onClick: () => setPlanSubTab("four_year")
        }, "Four-year academic plan"),
        e("button", {
          className: `sub-tab ${planSubTab === "annual_review" ? "active" : ""}`,
          onClick: () => setPlanSubTab("annual_review")
        }, "Annual review")
      ),

      // Sub-tab 1: Planning profile (Matches Screenshot 2)
      planSubTab === "profile" && e("div", { className: "card-panel" },
        e("div", { className: "card-panel-header" },
          e("h3", null, "Pathway and career direction"),
          e("span", { className: "badge badge-success" }, "Auto-saved to Student Profile")
        ),
        e("div", { className: "grid-2" },
          e("div", { className: "form-group" },
            e("label", null, "UHS Pathway / Focus Area"),
            e("select", {
              className: "form-control",
              value: db.studentProfiles.pathway,
              onChange: ev => setDb(p => ({ ...p, studentProfiles: { ...p.studentProfiles, pathway: ev.target.value } }))
            },
              UHS_PATHWAY_OPTIONS.map(opt => e("option", { key: opt, value: opt }, opt))
            )
          ),
          e("div", { className: "form-group" },
            e("label", null, "Postsecondary direction"),
            e("select", {
              className: "form-control",
              value: db.studentProfiles.postsecondaryDirection,
              onChange: ev => setDb(p => ({ ...p, studentProfiles: { ...p.studentProfiles, postsecondaryDirection: ev.target.value } }))
            },
              e("option", { value: "Four-year university" }, "Four-year university"),
              e("option", { value: "Two-year college / Associate pathway" }, "Two-year college / Associate pathway"),
              e("option", { value: "Technical certificate / Career readiness" }, "Technical certificate / Career readiness"),
              e("option", { value: "Military / Service academy" }, "Military / Service academy")
            )
          ),
          e("div", { className: "form-group" },
            e("label", null, "Possible major or field"),
            e("input", {
              type: "text",
              className: "form-control",
              value: db.studentProfiles.possibleMajor,
              onChange: ev => setDb(p => ({ ...p, studentProfiles: { ...p.studentProfiles, possibleMajor: ev.target.value } }))
            })
          ),
          e("div", { className: "form-group" },
            e("label", null, "Career interests"),
            e("textarea", {
              className: "form-control",
              value: db.studentProfiles.careerInterests,
              onChange: ev => setDb(p => ({ ...p, studentProfiles: { ...p.studentProfiles, careerInterests: ev.target.value } }))
            })
          )
        ),
        e("div", { className: "form-group" },
          e("label", null, "Postsecondary institutions or programs of interest"),
          e("textarea", {
            className: "form-control",
            value: db.studentProfiles.institutionsOfInterest,
            onChange: ev => setDb(p => ({ ...p, studentProfiles: { ...p.studentProfiles, institutionsOfInterest: ev.target.value } }))
          })
        )
      ),

      // Sub-tab 2: Four-year academic plan (Matches Screenshot 1)
      planSubTab === "four_year" && e("div", { className: "card-panel" },
        e("div", { className: "card-panel-header" },
          e("div", null,
            e("h3", null, "Graduation planning snapshot"),
            e("p", { style: { fontSize: "0.86rem", color: "var(--text-muted)", marginTop: "0.2rem" } },
              "22-credit minimum for the Class of 2027; Computer Science is not required."
            )
          ),
          e("a", {
            href: UHS_PROGRAM_OF_STUDIES_URL,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "badge badge-navy",
            style: { textDecoration: "none", cursor: "pointer" },
            title: "Open UHS 2026–27 Program of Studies PDF"
          }, "2026-27 catalog ↗")
        ),
        e("div", { className: "metrics-grid", style: { marginTop: "0.75rem", marginBottom: "1rem" } },
          e("div", { className: "metric-card" },
            e("div", { className: "metric-label" }, "Planned credits"),
            e("div", { className: "metric-value" }, planSummary.plannedCredits.toFixed(1))
          ),
          e("div", { className: "metric-card" },
            e("div", { className: "metric-label" }, "Minimum"),
            e("div", { className: "metric-value" }, db.academicRecords.minimumCredits)
          ),
          e("div", { className: "metric-card" },
            e("div", { className: "metric-label" }, "Courses planned"),
            e("div", { className: "metric-value" }, planSummary.coursesPlanned)
          ),
          e("div", { className: "metric-card" },
            e("div", { className: "metric-label" }, "Remaining to minimum"),
            e("div", { className: "metric-value" }, remainingToMin)
          )
        ),
        e("div", { className: "credit-rows" },
          planSummary.subjects.map((item, idx) => {
            const isComplete = item.earned >= item.required;
            return e("div", { key: idx, className: "credit-row" },
              e("div", null,
                e("span", { style: { fontWeight: 600 } }, item.subject),
                item.note && e("div", { style: { fontSize: "0.78rem", color: "var(--warning)" } }, item.note)
              ),
              e("span", { className: `credit-score ${isComplete ? "complete" : "incomplete"}` },
                `${item.earned.toFixed(1)} / ${item.required}`
              )
            );
          })
        ),

        // Interactive 4-Year Course Selector & Grade-by-Grade Builder
        e("div", { style: { marginTop: "1.75rem", paddingTop: "1.35rem", borderTop: "1px solid var(--border-color)" } },
          e("div", { className: "card-panel-header" },
            e("div", null,
              e("h3", null, "Build Your Four-Year Course Plan (Grades 9–12)"),
              e("p", { style: { fontSize: "0.85rem", color: "var(--text-muted)", marginTop: "0.2rem" } },
                "Select courses by subject and grade level. Planned credits and graduation progress update automatically."
              )
            ),
            e("span", { className: "badge badge-success" }, "Auto-Saved to Plan")
          ),
          e("form", {
            onSubmit: handleAddPlanCourse,
            style: {
              display: "flex",
              flexWrap: "wrap",
              gap: "0.65rem",
              alignItems: "flex-end",
              background: "#f8fafc",
              border: "1px solid var(--border-color)",
              borderRadius: "10px",
              padding: "0.9rem",
              marginBottom: "1.15rem"
            }
          },
            e("div", { className: "form-group", style: { flex: "1.2 1 170px", marginBottom: 0 } },
              e("label", null, "Subject Area"),
              e("select", {
                className: "form-control",
                value: planCourseSubject,
                onChange: ev => {
                  const subj = ev.target.value;
                  setPlanCourseSubject(subj);
                  const first = (FOUR_YEAR_COURSE_CATALOG[subj] || [])[0];
                  if (first) {
                    setPlanCoursePreset(first.name);
                    setPlanCourseCredits(first.credits);
                  } else {
                    setPlanCoursePreset("__custom__");
                  }
                }
              },
                subjectOptions.map(subj => e("option", { key: subj, value: subj }, subj))
              )
            ),
            e("div", { className: "form-group", style: { flex: "2 1 220px", marginBottom: 0 } },
              e("label", null, "Select Course"),
              e("select", {
                className: "form-control",
                value: planCoursePreset,
                onChange: ev => {
                  const val = ev.target.value;
                  setPlanCoursePreset(val);
                  const found = catalogCoursesForSubject.find(c => c.name === val);
                  if (found) setPlanCourseCredits(found.credits);
                }
              },
                catalogCoursesForSubject.map(c =>
                  e("option", { key: c.name, value: c.name }, `${c.name} (${c.credits.toFixed(1)} cr)`)
                ),
                e("option", { value: "__custom__" }, "Custom Course...")
              )
            ),
            planCoursePreset === "__custom__" && e("div", { className: "form-group", style: { flex: "2 1 180px", marginBottom: 0 } },
              e("label", null, "Custom Course Name"),
              e("input", {
                type: "text",
                required: true,
                className: "form-control",
                placeholder: "e.g., AP Chemistry",
                value: planCustomCourseName,
                onChange: ev => setPlanCustomCourseName(ev.target.value)
              })
            ),
            e("div", { className: "form-group", style: { flex: "0.8 1 115px", marginBottom: 0 } },
              e("label", null, "Grade Level"),
              e("select", {
                className: "form-control",
                value: planCourseGrade,
                onChange: ev => setPlanCourseGrade(parseInt(ev.target.value, 10))
              },
                e("option", { value: 9 }, "Grade 9"),
                e("option", { value: 10 }, "Grade 10"),
                e("option", { value: 11 }, "Grade 11"),
                e("option", { value: 12 }, "Grade 12")
              )
            ),
            e("div", { className: "form-group", style: { flex: "0.8 1 105px", marginBottom: 0 } },
              e("label", null, "Credits"),
              e("select", {
                className: "form-control",
                value: planCourseCredits,
                onChange: ev => setPlanCourseCredits(parseFloat(ev.target.value))
              },
                e("option", { value: 0.5 }, "0.5 cr"),
                e("option", { value: 1.0 }, "1.0 cr"),
                e("option", { value: 1.5 }, "1.5 cr"),
                e("option", { value: 2.0 }, "2.0 cr")
              )
            ),
            e("button", { type: "submit", className: "btn btn-primary" }, "+ Add Course")
          ),
          e("div", { className: "grid-2" },
            [9, 10, 11, 12].map(gradeNum => {
              const gradeCourses = planCourses.filter(c => Number(c.gradeLevel) === gradeNum);
              const gradeCredits = gradeCourses.reduce((sum, c) => sum + (Number(c.credits) || 0), 0);
              return e("div", {
                key: gradeNum,
                style: {
                  border: "1px solid var(--border-color)",
                  borderRadius: "10px",
                  padding: "1rem",
                  background: "#f8fafc"
                }
              },
                e("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.65rem" } },
                  e("strong", { style: { fontSize: "0.96rem", color: "var(--uhs-navy-dark)" } }, `Grade ${gradeNum}`),
                  e("span", { className: "badge badge-navy" }, `${gradeCourses.length} courses · ${gradeCredits.toFixed(1)} cr`)
                ),
                gradeCourses.length === 0
                  ? e("p", { style: { fontSize: "0.82rem", color: "var(--text-muted)" } }, "No courses planned for this grade yet.")
                  : e("div", { style: { display: "flex", flexDirection: "column", gap: "0.45rem" } },
                      gradeCourses.map(c =>
                        e("div", {
                          key: c.id,
                          style: {
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: "0.5rem",
                            background: "#ffffff",
                            border: "1px solid var(--border-color)",
                            borderRadius: "8px",
                            padding: "0.5rem 0.65rem"
                          }
                        },
                          e("div", { style: { minWidth: 0 } },
                            e("div", { style: { fontWeight: 600, fontSize: "0.85rem" } }, c.name),
                            e("div", { style: { fontSize: "0.75rem", color: "var(--text-muted)" } }, `${c.subject} · ${Number(c.credits).toFixed(1)} cr`)
                          ),
                          e("button", {
                            type: "button",
                            className: "btn btn-subtle",
                            style: { padding: "0.2rem 0.45rem", fontSize: "0.74rem", color: "var(--danger)", flexShrink: 0 },
                            onClick: () => handleRemovePlanCourse(c.id)
                          }, "Remove")
                        )
                      )
                    )
              );
            })
          )
        )
      ),

      // Sub-tab 3: Annual review & Academic Profile Editor + Dual Enrollment Eligibility Sandbox
      planSubTab === "annual_review" && e("div", null,
        e("div", { className: "card-panel" },
          e("div", { className: "card-panel-header" },
            e("div", null,
              e("h3", null, "Student Academic Profile & Annual Counselor Review"),
              e("p", { style: { fontSize: "0.86rem", color: "var(--text-muted)" } },
                "Update your academic records for optional counselor verification."
              )
            ),
            e("span", { className: `badge ${db.currentUser.verifiedByEducator ? "badge-success" : "badge-warning"}` },
              db.currentUser.verifiedByEducator ? `Verified (${db.currentUser.verifiedDate})` : "Unverified — Pending Review"
            )
          ),
          e("div", { className: "grid-2" },
            e("div", { className: "form-group" },
              e("label", null, "Unweighted GPA (4.0 scale)"),
              e("input", {
                type: "number",
                step: "0.01",
                min: "0",
                max: "4.0",
                className: "form-control",
                value: db.academicRecords.unweightedGpa,
                onChange: ev => {
                  const val = parseFloat(ev.target.value) || 0;
                  setDb(p => ({
                    ...p,
                    currentUser: { ...p.currentUser, verifiedByEducator: false },
                    academicRecords: { ...p.academicRecords, unweightedGpa: val }
                  }));
                  setSimGpa(val);
                }
              })
            ),
            e("div", { className: "form-group" },
              e("label", null, "ACT Composite Score"),
              e("input", {
                type: "number",
                min: "1",
                max: "36",
                className: "form-control",
                value: db.academicRecords.actComposite,
                onChange: ev => {
                  const val = parseInt(ev.target.value, 10) || 1;
                  setDb(p => ({
                    ...p,
                    currentUser: { ...p.currentUser, verifiedByEducator: false },
                    academicRecords: { ...p.academicRecords, actComposite: val }
                  }));
                  setSimActComp(val);
                }
              })
            )
          ),
          e("div", { className: "form-group" },
            e("label", null, "ACT Subscores (English, Math, Reading, Science)"),
            e("div", { className: "act-subscores-grid" },
              e("div", { className: "act-subscore-field" },
                e("label", { htmlFor: "act-english-input" }, "English"),
                e("input", {
                  id: "act-english-input",
                  type: "number",
                  min: "1",
                  max: "36",
                  className: "form-control",
                  title: "ACT English",
                  value: db.academicRecords.actEnglish,
                  onChange: ev => {
                    const val = parseInt(ev.target.value, 10) || 1;
                    setDb(p => ({
                      ...p,
                      currentUser: { ...p.currentUser, verifiedByEducator: false },
                      academicRecords: { ...p.academicRecords, actEnglish: val }
                    }));
                    setSimActEng(val);
                  }
                })
              ),
              e("div", { className: "act-subscore-field" },
                e("label", { htmlFor: "act-math-input" }, "Math"),
                e("input", {
                  id: "act-math-input",
                  type: "number",
                  min: "1",
                  max: "36",
                  className: "form-control",
                  title: "ACT Math",
                  value: db.academicRecords.actMath,
                  onChange: ev => {
                    const val = parseInt(ev.target.value, 10) || 1;
                    setDb(p => ({
                      ...p,
                      currentUser: { ...p.currentUser, verifiedByEducator: false },
                      academicRecords: { ...p.academicRecords, actMath: val }
                    }));
                    setSimActMath(val);
                  }
                })
              ),
              e("div", { className: "act-subscore-field" },
                e("label", { htmlFor: "act-reading-input" }, "Reading"),
                e("input", {
                  id: "act-reading-input",
                  type: "number",
                  min: "1",
                  max: "36",
                  className: "form-control",
                  title: "ACT Reading",
                  value: db.academicRecords.actReading,
                  onChange: ev => {
                    const val = parseInt(ev.target.value, 10) || 1;
                    setDb(p => ({
                      ...p,
                      currentUser: { ...p.currentUser, verifiedByEducator: false },
                      academicRecords: { ...p.academicRecords, actReading: val }
                    }));
                    setSimActRead(val);
                  }
                })
              ),
              e("div", { className: "act-subscore-field" },
                e("label", { htmlFor: "act-science-input" }, "Science"),
                e("input", {
                  id: "act-science-input",
                  type: "number",
                  min: "1",
                  max: "36",
                  className: "form-control",
                  title: "ACT Science",
                  value: db.academicRecords.actScience,
                  onChange: ev => {
                    const val = parseInt(ev.target.value, 10) || 1;
                    setDb(p => ({
                      ...p,
                      currentUser: { ...p.currentUser, verifiedByEducator: false },
                      academicRecords: { ...p.academicRecords, actScience: val }
                    }));
                    setSimActSci(val);
                  }
                })
              )
            )
          ),
          e("p", { style: { fontSize: "0.83rem", color: "var(--text-muted)", marginTop: "0.5rem" } },
            "Note: Editing official GPA or ACT scores marks the record as 'Pending Educator Verification' until confirmed by a UHS counselor."
          )
        ),

        // Annual Review Reflection Questions Card (matches UHS Annual Review prompts)
        e("div", { className: "card-panel" },
          e("div", { className: "card-panel-header" },
            e("div", null,
              e("h3", null, `${db.annualReview.schoolYear} annual review - Grade ${db.currentUser.grade}`),
              e("p", { style: { fontSize: "0.86rem", color: "var(--text-muted)" } },
                "Save a draft at any time. Mark it complete after all four prompts have been answered."
              )
            ),
            e("span", { className: `badge ${db.annualReview.status === "completed" ? "badge-success" : "badge-warning"}` },
              db.annualReview.status === "completed" ? "Completed — Annual review submitted" : "Draft - review due"
            )
          ),
          ANNUAL_REVIEW_PROMPTS.map(prompt =>
            e("div", { key: prompt.key, className: "form-group" },
              e("label", { htmlFor: `annual-review-${prompt.key}` }, prompt.label),
              e("textarea", {
                id: `annual-review-${prompt.key}`,
                className: "form-control",
                rows: 3,
                value: annualReviewDraft[prompt.key] || "",
                onChange: ev => handleAnnualReviewChange(prompt.key, ev.target.value)
              })
            )
          ),
          e("div", {
            style: {
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "0.75rem",
              marginTop: "0.5rem",
              paddingTop: "0.85rem",
              borderTop: "1px solid var(--border-color)"
            }
          },
            e("span", { style: { fontSize: "0.83rem", color: "var(--text-muted)" } },
              db.annualReview.status === "completed"
                ? `Completed ${db.annualReview.lastSavedDate}`
                : `Draft last saved ${db.annualReview.lastSavedDate}`
            ),
            e("div", { style: { display: "flex", alignItems: "center", gap: "0.65rem", flexWrap: "wrap" } },
              e("span", { style: { fontSize: "0.83rem", color: annualReviewDirty ? "var(--warning)" : "var(--text-muted)", fontWeight: annualReviewDirty ? 600 : 400 } },
                annualReviewDirty ? "Unsaved changes" : "No unsaved changes"
              ),
              e("button", {
                type: "button",
                className: "btn btn-outline",
                onClick: handleSaveAnnualReviewDraft
              }, "Save draft"),
              e("button", {
                type: "button",
                className: "btn btn-primary",
                onClick: handleCompleteAnnualReview
              }, "Complete annual review")
            )
          )
        ),

        // Interactive "What-If" Eligibility Sandbox (moved to Annual Review under My Plan)
        e("div", { className: "card-panel" },
          e("div", { className: "card-panel-header" },
            e("div", null,
              e("h3", null, "Interactive Eligibility Sandbox (Experiment with Hypothetical Scores)"),
              e("p", { style: { fontSize: "0.84rem", color: "var(--text-muted)" } },
                "Adjust GPA and ACT sliders below to preview Dual Enrollment admission and TSAC Grant eligibility."
              )
            ),
            e("div", { style: { display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" } },
              e("span", { className: `badge ${isHypothetical ? "badge-warning" : "badge-success"}` },
                isHypothetical ? "Hypothetical What-If Mode Active" : "Showing Official Student Scores"
              ),
              isHypothetical && e("button", { type: "button", className: "btn btn-outline", style: { padding: "0.3rem 0.7rem", fontSize: "0.8rem" }, onClick: syncSandboxToActual }, "Reset to Official Record")
            )
          ),
          e("div", { className: "grid-3" },
            e("div", { className: "form-group" },
              e("label", null, `Unweighted GPA: ${Number(simGpa).toFixed(2)} (Official: ${db.academicRecords.unweightedGpa})`),
              e("input", {
                type: "range",
                min: "2.0",
                max: "4.0",
                step: "0.05",
                value: simGpa,
                onChange: ev => setSimGpa(parseFloat(ev.target.value))
              })
            ),
            e("div", { className: "form-group" },
              e("label", null, `ACT Composite: ${simActComp} (Official: ${db.academicRecords.actComposite})`),
              e("input", {
                type: "range",
                min: "14",
                max: "36",
                step: "1",
                value: simActComp,
                onChange: ev => setSimActComp(parseInt(ev.target.value, 10))
              })
            ),
            e("div", { className: "form-group" },
              e("label", null, `ACT English Subscore: ${simActEng} (Official: ${db.academicRecords.actEnglish})`),
              e("input", {
                type: "range",
                min: "12",
                max: "36",
                step: "1",
                value: simActEng,
                onChange: ev => setSimActEng(parseInt(ev.target.value, 10))
              })
            ),
            e("div", { className: "form-group" },
              e("label", null, `ACT Math Subscore: ${simActMath} (Official: ${db.academicRecords.actMath})`),
              e("input", {
                type: "range",
                min: "12",
                max: "36",
                step: "1",
                value: simActMath,
                onChange: ev => setSimActMath(parseInt(ev.target.value, 10))
              })
            ),
            e("div", { className: "form-group" },
              e("label", null, `ACT Reading Subscore: ${simActRead} (Official: ${db.academicRecords.actReading})`),
              e("input", {
                type: "range",
                min: "12",
                max: "36",
                step: "1",
                value: simActRead,
                onChange: ev => setSimActRead(parseInt(ev.target.value, 10))
              })
            ),
            e("div", { className: "form-group" },
              e("label", null, `ACT Science Subscore: ${simActSci} (Official: ${db.academicRecords.actScience})`),
              e("input", {
                type: "range",
                min: "12",
                max: "36",
                step: "1",
                value: simActSci,
                onChange: ev => setSimActSci(parseInt(ev.target.value, 10))
              })
            )
          ),
          e("div", { className: "grid-2", style: { marginTop: "0.75rem" } },
            e("div", { style: { padding: "1.1rem", borderRadius: "10px", border: "1px solid var(--border-color)", background: "#f8fafc" } },
              e("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" } },
                e("strong", null, "1. University Dual Enrollment Admission"),
                e("span", { className: `badge ${deEvalSim.generalAdmissionEligible ? "badge-success" : "badge-danger"}` },
                  deEvalSim.generalAdmissionEligible ? "✓ Eligible for Admission" : "✗ Missing Benchmark"
                )
              ),
              e("p", { style: { fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: "0.5rem" } },
                `Requires ${db.eligibilityRules.generalDeMinGpa.toFixed(2)}+ GPA & ${db.eligibilityRules.generalDeMinActComposite}+ ACT Composite OR Admission Index ≥ ${db.eligibilityRules.admissionIndexTarget}.`
              ),
              e("div", { style: { fontSize: "0.84rem" } },
                e("div", null, "• Current Admission Index (GPA×20 + ACT): ", e("strong", null, deEvalSim.actualIndex), ` (Target: ${db.eligibilityRules.admissionIndexTarget})`),
                e("div", null, `• At ${Number(simGpa).toFixed(2)} GPA, minimum ACT needed for Index: `, e("strong", null, `${deEvalSim.minActForIndex} ACT`)),
                e("div", null, `• At ${simActComp} ACT, minimum GPA needed for Index: `, e("strong", null, `${deEvalSim.minGpaForIndex} GPA`))
              )
            ),
            e("div", { style: { padding: "1.1rem", borderRadius: "10px", border: "1px solid var(--border-color)", background: "#f8fafc" } },
              e("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" } },
                e("strong", null, "2. Tennessee Dual Enrollment Grant (TSAC)"),
                e("span", { className: `badge ${deEvalSim.tsacGrantEligible ? "badge-success" : "badge-danger"}` },
                  deEvalSim.tsacGrantEligible ? "✓ Grant Eligible" : "✗ Below Grant GPA"
                )
              ),
              e("p", { style: { fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: "0.5rem" } },
                `Students can access up to 10 total Dual Enrollment Grants across 11th and 12th grade (Initial eligibility: ${db.eligibilityRules.tsacMinGpa.toFixed(2)}+ HS GPA & TN residency).`
              ),
              e("div", { style: { fontSize: "0.84rem" } },
                e("div", null, "• Grants 1–10 (11th & 12th Grade): ", e("strong", null, "100% UofM Tuition Covered"), " while maintaining eligibility."),
                e("div", null, "• Ongoing Eligibility: ", e("strong", null, "Must maintain a 2.0+ university GPA"), " as documented on the college transcript."),
                e("div", null, "• 10th-Grade (Sophomore) DE: ", e("strong", null, "Paid from a separate fund"), " — does not subtract from the 10-grant total.")
              )
            )
          )
        )
      )
    );
  }

  // Render View 3: Dual Enrollment Prerequisite Evaluation & TN Dual Enrollment Grant Tracker (Core Features 2.C & 2.D)
  function renderDeAndGrant() {
    const grantSummary = computeDeGrantSummary(db.dualEnrollmentRecords);
    const usedCount = grantSummary.totalUsedGrants;
    const remainingCount = grantSummary.remainingGrants;

    return e("div", null,
      e("div", { className: "section-header" },
        e("div", null,
          e("h2", { style: { fontSize: "1.6rem" } }, "Dual Enrollment Eligibility Calculator & TN Grant Tracker"),
          e("p", { style: { color: "var(--text-muted)", fontSize: "0.92rem" } },
            "Compare University of Memphis course prerequisites and track your Tennessee TSAC Dual Enrollment Grants."
          )
        ),
        e("div", { style: { display: "flex", gap: "0.5rem", flexWrap: "wrap" } },
          e("button", {
            className: "btn btn-outline",
            onClick: () => { setActiveTab("plan"); setPlanSubTab("annual_review"); }
          }, "Open Eligibility Sandbox (Annual Review) →"),
          isHypothetical && e("button", { className: "btn btn-outline", onClick: syncSandboxToActual }, "Reset to Official Record")
        )
      ),

      // Course-specific subscore table
      e("div", { className: "card-panel" },
        e("div", { className: "card-panel-header" },
          e("h3", null, "Course-Specific Prerequisite & ACT Subscore Evaluation"),
          e("span", { className: "badge badge-navy" }, "English, Math, Reading & Science Subscores")
        ),
        e("table", { className: "data-table" },
          e("thead", null,
            e("tr", null,
              e("th", null, "Course"),
              e("th", null, "Min GPA / ACT Comp"),
              e("th", null, "Required Subscore"),
              e("th", null, "Your Subscore"),
              e("th", null, "Eligibility & Explanation")
            )
          ),
          e("tbody", null,
            deEvalSim.courseEvaluations.map(c =>
              e("tr", { key: c.id },
                e("td", null, e("strong", null, c.code), " — ", c.title),
                e("td", null, `${c.minGpa.toFixed(1)} GPA / ${c.minActComposite} ACT`),
                e("td", null, `${c.subscoreLabel} ≥ ${c.minSubscore}`),
                e("td", { style: { fontWeight: 700 } }, c.currentSubscore),
                e("td", null,
                  c.eligible
                    ? e("span", { className: "badge badge-success" }, "✓ Satisfied — Eligible to Enroll")
                    : e("div", null,
                        e("span", { className: "badge badge-danger", style: { marginBottom: "0.25rem" } }, "Missing Prerequisite"),
                        e("div", { style: { fontSize: "0.8rem", color: "var(--danger)" } }, c.missingReasons.join("; "))
                      )
                )
              )
            )
          )
        )
      ),

      // Section 2.D: Tennessee Dual Enrollment Grant Tracker (11th & 12th Grade 10-grant limit)
      e("div", { className: "card-panel" },
        e("div", { className: "card-panel-header" },
          e("div", null,
            e("h3", null, "Tennessee Dual Enrollment Grant Tracker (11th & 12th Grade: 10-Grant Limit)"),
            e("p", { style: { fontSize: "0.85rem", color: "var(--text-muted)" } },
              `You have used or planned ${usedCount} of your 10 grants across 11th & 12th grade (${remainingCount} remaining). UofM tuition is 100% covered for grant-funded courses 1–10 with a 2.0+ college GPA; 10th-grade DE uses a separate fund.`
            )
          ),
          e("span", { className: "badge badge-success" }, `${remainingCount} of 10 Grants Remaining`)
        ),
        e("div", { className: "notice-banner", style: { marginBottom: "1rem" } },
          e("div", null,
            e("strong", null, "Grant Counting Rules: "),
            "DE College Algebra/Trig, DE Career Readiness & Skills I, and DE Career Readiness & Skills II each use ",
            e("strong", null, "2 grants"),
            ". Courses taken in ",
            e("strong", null, "10th grade"),
            " are paid from a separate fund and do not subtract from the 10-grant 11th/12th-grade total."
          )
        ),
        e("div", { className: "progress-track" },
          e("div", { className: "progress-fill", style: { width: `${Math.min(100, (usedCount / 10) * 100)}%` } })
        ),
        e("div", { style: { display: "flex", justifyContent: "space-between", fontSize: "0.78rem", color: "var(--text-muted)", marginBottom: "1rem", flexWrap: "wrap", gap: "0.5rem" } },
          e("span", null, `11th & 12th Grade Grants Used: ${usedCount} / 10 (100% UofM Tuition Covered · 2.0+ College GPA)`),
          e("span", null, `Remaining: ${remainingCount} of 10 Grants${grantSummary.tenthGradeCourses > 0 ? ` · 10th-Grade Separate Fund: ${grantSummary.tenthGradeCourses} course(s)` : ""}`)
        ),
        e("form", {
          onSubmit: handleAddDeGrantRecord,
          style: {
            display: "flex",
            flexWrap: "wrap",
            gap: "0.65rem",
            alignItems: "flex-end",
            background: "#f8fafc",
            border: "1px solid var(--border-color)",
            borderRadius: "10px",
            padding: "0.85rem",
            marginBottom: "1rem"
          }
        },
          e("div", { className: "form-group", style: { flex: "2 1 220px", marginBottom: 0 } },
            e("label", null, "Add DE Course to Grant Tracker"),
            e("select", {
              className: "form-control",
              value: dePresetKey,
              onChange: ev => {
                const key = ev.target.value;
                setDePresetKey(key);
                const found = DE_GRANT_COURSE_CATALOG.find(item => item.key === key);
                if (found) setDeCourseGrants(found.grantsUsed);
              }
            },
              DE_GRANT_COURSE_CATALOG.map(item =>
                e("option", { key: item.key, value: item.key },
                  item.key === "custom"
                    ? "Custom DE Course..."
                    : `${item.code ? item.code + ": " : ""}${item.title} (${item.grantsUsed} ${item.grantsUsed === 2 ? "Grants" : "Grant"})`
                )
              )
            )
          ),
          dePresetKey === "custom" && e("div", { className: "form-group", style: { flex: "2 1 180px", marginBottom: 0 } },
            e("label", null, "Custom Course Title"),
            e("input", {
              type: "text",
              required: true,
              className: "form-control",
              placeholder: "e.g., DE Anatomy & Physiology",
              value: deCustomTitle,
              onChange: ev => setDeCustomTitle(ev.target.value)
            })
          ),
          e("div", { className: "form-group", style: { flex: "1 1 120px", marginBottom: 0 } },
            e("label", null, "Grants Used"),
            e("select", {
              className: "form-control",
              value: deCourseGrants,
              onChange: ev => setDeCourseGrants(parseInt(ev.target.value, 10))
            },
              e("option", { value: 1 }, "1 Grant"),
              e("option", { value: 2 }, "2 Grants")
            )
          ),
          e("div", { className: "form-group", style: { flex: "1 1 130px", marginBottom: 0 } },
            e("label", null, "Grade Level"),
            e("select", {
              className: "form-control",
              value: deCourseGradeLevel,
              onChange: ev => setDeCourseGradeLevel(ev.target.value)
            },
              e("option", { value: "12th" }, "12th Grade"),
              e("option", { value: "11th" }, "11th Grade"),
              e("option", { value: "10th" }, "10th Grade (Separate Fund)")
            )
          ),
          e("div", { className: "form-group", style: { flex: "1 1 130px", marginBottom: 0 } },
            e("label", null, "Term"),
            e("select", {
              className: "form-control",
              value: deCourseTerm,
              onChange: ev => setDeCourseTerm(ev.target.value)
            },
              e("option", { value: "Fall 2025" }, "Fall 2025"),
              e("option", { value: "Spring 2026" }, "Spring 2026"),
              e("option", { value: "Fall 2026" }, "Fall 2026"),
              e("option", { value: "Spring 2027" }, "Spring 2027")
            )
          ),
          e("div", { className: "form-group", style: { flex: "1 1 120px", marginBottom: 0 } },
            e("label", null, "Status"),
            e("select", {
              className: "form-control",
              value: deCourseStatus,
              onChange: ev => setDeCourseStatus(ev.target.value)
            },
              e("option", { value: "Planned" }, "Planned"),
              e("option", { value: "Enrolled" }, "Enrolled"),
              e("option", { value: "Completed" }, "Completed")
            )
          ),
          e("button", { type: "submit", className: "btn btn-primary" }, "+ Add Course")
        ),
        e("table", { className: "data-table" },
          e("thead", null,
            e("tr", null,
              e("th", null, "Grant Slot"),
              e("th", null, "Grade"),
              e("th", null, "Term"),
              e("th", null, "Course"),
              e("th", null, "Grants Used"),
              e("th", null, "Status / Grade"),
              e("th", null, "TSAC Grant Coverage"),
              e("th", null, "")
            )
          ),
          e("tbody", null,
            grantSummary.rows.map(rec =>
              e("tr", { key: rec.id },
                e("td", null, e("strong", null, rec.slotLabel)),
                e("td", null, rec.gradeLevel),
                e("td", null, rec.term),
                e("td", null, rec.code ? `${rec.code}: ${rec.title} (${rec.credits} cr)` : `${rec.title} (${rec.credits} cr)`),
                e("td", null,
                  e("span", { className: `badge ${rec.isTenthGrade ? "badge-success" : rec.grantsUsed === 2 ? "badge-warning" : "badge-navy"}` },
                    rec.isTenthGrade
                      ? "0 from 10-limit"
                      : `${rec.grantsUsed} ${rec.grantsUsed === 2 ? "Grants" : "Grant"}`
                  )
                ),
                e("td", null, e("span", { className: "badge badge-navy" }, `${rec.status} (${rec.grade})`)),
                e("td", { style: { color: "var(--success)", fontWeight: 600 } }, rec.effectiveGrantTier),
                e("td", null,
                  e("button", {
                    type: "button",
                    className: "btn btn-subtle",
                    style: { padding: "0.2rem 0.5rem", fontSize: "0.75rem", color: "var(--danger)" },
                    onClick: () => handleRemoveDeGrantRecord(rec.id)
                  }, "Remove")
                )
              )
            )
          )
        )
      )
    );
  }

  // Render View 4: Senior Scholar Status Tracker (Core Feature 2.E)
  function renderSeniorScholar() {
    return e("div", null,
      e("div", { className: "section-header" },
        e("div", null,
          e("h2", { style: { fontSize: "1.6rem" } }, "UHS Senior Scholar Status Tracker"),
          e("p", { style: { color: "var(--text-muted)", fontSize: "0.92rem" } },
            "Track approved Senior Scholar designation requirements and model what you need to achieve before graduation."
          )
        ),
        e("span", { className: "badge badge-warning", style: { fontSize: "0.85rem", padding: "0.4rem 0.85rem" } },
          `Official Status: ${db.scholarRequirements.officialConfirmationStatus}`
        )
      ),

      // Distinction banner between Projected Eligibility vs Officially Confirmed Status
      e("div", { className: "notice-banner" },
        e("div", null,
          e("strong", null, "Projected Eligibility vs. Official Confirmation: "),
          "This tracker calculates your projected Senior Scholar eligibility based on current and hypothetical records. Official Senior Scholar designation is confirmed by the UHS Counseling Office after 7th-semester transcripts and Capstone defense."
        )
      ),

      // Hypothetical planner for Senior Scholar
      e("div", { className: "card-panel" },
        e("div", { className: "card-panel-header" },
          e("h3", null, "Hypothetical Goal Planner — Test What You Need for Senior Scholar"),
          e("span", { className: `badge ${scholarEvalSim.allMet ? "badge-success" : "badge-warning"}` },
            scholarEvalSim.allMet
              ? "★ All 5 Senior Scholar Benchmarks Projected Met!"
              : `${scholarEvalSim.metCount} of ${scholarEvalSim.totalCount} Benchmarks Currently Satisfied`
          )
        ),
        e("div", { className: "grid-2" },
          e("div", { className: "form-group" },
            e("label", null, `Projected Unweighted GPA: ${Number(simGpa).toFixed(2)} (Required: ${db.scholarRequirements.minGpa.toFixed(2)}+)`),
            e("input", {
              type: "range",
              min: "2.5",
              max: "4.0",
              step: "0.05",
              value: simGpa,
              onChange: ev => setSimGpa(parseFloat(ev.target.value))
            })
          ),
          e("div", { className: "form-group" },
            e("label", null, `Projected ACT Composite: ${simActComp} (Required: ${db.scholarRequirements.minAct}+)`),
            e("input", {
              type: "range",
              min: "16",
              max: "36",
              step: "1",
              value: simActComp,
              onChange: ev => setSimActComp(parseInt(ev.target.value, 10))
            })
          ),
          e("div", { className: "form-group" },
            e("label", null, `Verified Community Service Hours: ${simService} hrs (Required: ${db.scholarRequirements.minServiceHours} hrs)`),
            e("input", {
              type: "range",
              min: "0",
              max: "100",
              step: "2",
              value: simService,
              onChange: ev => setSimService(parseInt(ev.target.value, 10))
            })
          ),
          e("div", { className: "form-group" },
            e("label", null, `Dual Enrollment Courses Completed/Planned: ${simDeCount} (Required: ${db.scholarRequirements.minDeCourses}+)`),
            e("input", {
              type: "range",
              min: "0",
              max: "10",
              step: "1",
              value: simDeCount,
              onChange: ev => setSimDeCount(parseInt(ev.target.value, 10))
            })
          )
        ),

        e("table", { className: "data-table", style: { marginTop: "1rem" } },
          e("thead", null,
            e("tr", null,
              e("th", null, "Senior Scholar Requirement"),
              e("th", null, "Your Current / Projected"),
              e("th", null, "UHS Standard"),
              e("th", null, "Status & Remaining Action Needed")
            )
          ),
          e("tbody", null,
            scholarEvalSim.checks.map((chk, idx) =>
              e("tr", { key: idx },
                e("td", { style: { fontWeight: 600 } }, chk.label),
                e("td", null, chk.current),
                e("td", null, chk.target),
                e("td", null,
                  chk.met
                    ? e("span", { className: "badge badge-success" }, `✓ ${chk.gap}`)
                    : e("span", { className: "badge badge-danger" }, `Outstanding: ${chk.gap}`)
                )
              )
            )
          )
        )
      )
    );
  }

  // Render View 5: Senior Capstone Experience (Reworked to Match UHS 2-Page Official Proposal PDF)
  function renderCapstoneAndAi() {
    const proposal = db.capstoneProposal || INITIAL_DB.capstoneProposal;
    const goals = proposal.goals || [];
    const timeline = proposal.timeline || [];
    const transport = proposal.transportation || { mode: "self", selfCredentials: {}, additionalInfo: "" };
    const parentalApproval = proposal.parentalApproval || { status: "Yes", explanation: "" };
    const mentors = proposal.mentorSupport || { uhsMentor: "", externalMentor: "" };
    const deliverables = proposal.deliverables || { additionalOutputs: "" };

    // Sub-render 1: Official Proposal Form (PDF Rework)
    function renderOfficialProposalForm() {
      return e("div", { className: "capstone-form-wrap" },
        // PDF PAGE 1
        e("div", { className: "capstone-form-card" },
          // Section 1: Project Title
          e("div", { className: "capstone-section-bar" },
            e("h3", null,
              e("span", null, "Project Title:"),
              e("span", { className: "subprompt" }, "(A concise, descriptive title for your Capstone Experience).")
            ),
            e("span", { className: "badge badge-navy", style: { background: "rgba(255,255,255,0.2)", color: "#fff" } }, "UHS Official Section")
          ),
          e("div", { className: "capstone-section-content" },
            e("div", { className: "form-group", style: { marginBottom: 0 } },
              e("input", {
                id: "capstone_projectTitle",
                dataField: "projectTitle",
                type: "text",
                className: "form-control",
                style: { fontWeight: "600", fontSize: "1.05rem" },
                placeholder: "e.g., Youth Basketball Biomechanics & Injury Prevention Clinic",
                value: proposal.projectTitle || "",
                onChange: ev => updateCapstoneField("projectTitle", ev.target.value)
              })
            )
          )
        ),

        // Section 2: Project Description
        e("div", { className: "capstone-form-card" },
          e("div", { className: "capstone-section-bar" },
            e("h3", null,
              e("span", null, "Project Description:"),
              e("span", { className: "subprompt" }, "(Provide a detailed explanation of your project, including key activities and objectives).")
            )
          ),
          e("div", { className: "capstone-section-content" },
            e("div", { className: "form-group", style: { marginBottom: 0 } },
              e("textarea", {
                id: "capstone_projectDescription",
                dataField: "projectDescription",
                className: "form-control",
                style: { minHeight: "110px", lineHeight: "1.5" },
                placeholder: "Provide a detailed explanation of your project, including key activities, timeline context, and target population...",
                value: proposal.projectDescription || "",
                onChange: ev => updateCapstoneField("projectDescription", ev.target.value)
              })
            )
          )
        ),

        // Section 3: Goals & Expected Outcomes (At least 3 required)
        e("div", { className: "capstone-form-card" },
          e("div", { className: "capstone-section-bar" },
            e("h3", null,
              e("span", null, "Goals & Expected Outcomes:"),
              e("span", { className: "subprompt" }, "(At least 3. Describe what you aim to achieve and how success will be measured).")
            ),
            e("div", { style: { display: "flex", alignItems: "center", gap: "0.5rem" } },
              e("span", {
                className: `badge ${goals.length >= 3 ? "badge-success" : "badge-warning"}`,
                style: { fontSize: "0.78rem" }
              }, `${goals.length} Goals Defined · ${goals.length >= 3 ? "Min. 3 Met ✓" : "Minimum 3 Required"}`),
              e("button", {
                type: "button",
                className: "btn btn-outline",
                style: { padding: "0.3rem 0.75rem", fontSize: "0.8rem", background: "#ffffff", borderColor: "#ffffff", color: "var(--uhs-navy)" },
                onClick: handleAddGoal
              }, "+ Add Goal")
            )
          ),
          e("div", { className: "capstone-section-content" },
            e("p", { style: { fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: "1rem" } },
              "UHS Policy Requirement: Every Capstone proposal must define a minimum of 3 goals with clear methods for measuring success. You may add additional goals to match the depth of your experience."
            ),
            goals.map((g, idx) =>
              e("div", { key: g.id || idx, className: "capstone-goal-card" },
                e("div", { className: "capstone-goal-header" },
                  e("div", { style: { display: "flex", alignItems: "center", gap: "0.5rem" } },
                    e("span", { className: "goal-badge" }, `Goal ${idx + 1}`),
                    e("strong", { style: { fontSize: "0.92rem" } }, `Goal & Measurable Outcome #${idx + 1}`)
                  ),
                  goals.length > 3
                    ? e("button", {
                        type: "button",
                        className: "btn btn-subtle",
                        style: { color: "var(--danger)", padding: "0.2rem 0.55rem", fontSize: "0.78rem" },
                        onClick: () => handleRemoveGoal(idx)
                      }, "✕ Remove Goal")
                    : e("span", {
                        className: "badge badge-navy",
                        style: { fontSize: "0.74rem" }
                      }, "Required (Policy Min. 3)")
                ),
                e("div", { className: "form-group" },
                  e("label", null, "What you aim to achieve (Goal statement & scope):"),
                  e("textarea", {
                    id: `goal_desc_${idx}`,
                    dataField: `goal_desc_${idx}`,
                    className: "form-control",
                    style: { minHeight: "70px" },
                    placeholder: `Describe Goal ${idx + 1} and what you plan to accomplish...`,
                    value: g.description || "",
                    onChange: ev => handleUpdateGoal(idx, "description", ev.target.value)
                  })
                ),
                e("div", { className: "form-group", style: { marginBottom: 0 } },
                  e("label", null, "How success will be measured (Quantitative or qualitative evidence):"),
                  e("input", {
                    id: `goal_measure_${idx}`,
                    dataField: `goal_measure_${idx}`,
                    type: "text",
                    className: "form-control",
                    placeholder: "e.g., Pre/post assessment rubric score, 100% attendance, approved curriculum binder...",
                    value: g.measure || "",
                    onChange: ev => handleUpdateGoal(idx, "measure", ev.target.value)
                  })
                )
              )
            ),
            e("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "0.5rem" } },
              e("button", {
                type: "button",
                className: "btn btn-outline",
                onClick: handleAddGoal
              }, "+ Add Another Goal"),
              e("span", { style: { fontSize: "0.82rem", color: "var(--text-subtle)" } },
                `${goals.length} of 3 minimum goals registered`
              )
            )
          )
        ),

        // Section 4: Connection to Postsecondary Goals
        e("div", { className: "capstone-form-card" },
          e("div", { className: "capstone-section-bar" },
            e("h3", null,
              e("span", null, "Connection to Postsecondary Goals:"),
              e("span", { className: "subprompt" }, "(Explain in detail how this project aligns with your future academic, career, or personal ambitions).")
            )
          ),
          e("div", { className: "capstone-section-content" },
            e("div", { className: "form-group", style: { marginBottom: 0 } },
              e("textarea", {
                id: "capstone_postsecondaryConnection",
                dataField: "postsecondaryConnection",
                className: "form-control",
                style: { minHeight: "95px" },
                placeholder: "Explain in detail how this Capstone Experience connects directly with your intended college major, military pathway, career path, or personal growth ambitions...",
                value: proposal.postsecondaryConnection || "",
                onChange: ev => updateCapstoneField("postsecondaryConnection", ev.target.value)
              })
            )
          )
        ),

        // Section 5: Timeline & Milestones (Month-by-Month Breakdown)
        e("div", { className: "capstone-form-card" },
          e("div", { className: "capstone-section-bar" },
            e("h3", null,
              e("span", null, "Timeline & Milestones:"),
              e("span", { className: "subprompt" }, "(Month-by-Month breakdown of major project phases, including deadlines for key deliverables).")
            ),
            e("div", { style: { display: "flex", gap: "0.5rem" } },
              e("button", {
                type: "button",
                className: "btn btn-outline",
                style: { padding: "0.3rem 0.75rem", fontSize: "0.8rem", background: "#ffffff", borderColor: "#ffffff", color: "var(--uhs-navy)" },
                onClick: handleAddTimelineMonth
              }, "+ Add Month / Milestone"),
              e("button", {
                type: "button",
                className: "btn btn-subtle",
                style: { padding: "0.3rem 0.75rem", fontSize: "0.8rem" },
                onClick: () => setCapstoneSubTab("timeline")
              }, "Expand View →")
            )
          ),
          e("div", { className: "capstone-section-content" },
            e("p", { style: { fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: "0.75rem" } },
              "Structured month-by-month roadmap spanning senior year (August through May). Ensure key deliverable submission deadlines align with UHS milestones."
            ),
            e("div", { style: { overflowX: "auto" } },
              e("table", { className: "timeline-table" },
                e("thead", null,
                  e("tr", null,
                    e("th", { style: { width: "17%" } }, "Month / Timeframe"),
                    e("th", { style: { width: "40%" } }, "Major Project Phase & Key Activities"),
                    e("th", { style: { width: "37%" } }, "Key Deliverables & Deadlines"),
                    e("th", { style: { width: "6%" } }, "")
                  )
                ),
                e("tbody", null,
                  timeline.map((item, idx) =>
                    e("tr", { key: item.id || idx },
                      e("td", null,
                        e("span", { className: "timeline-month-badge" }, item.month),
                        e("input", {
                          type: "text",
                          className: "form-control",
                          style: { marginTop: "0.35rem", fontSize: "0.82rem", padding: "0.35rem 0.5rem" },
                          value: item.month,
                          onChange: ev => handleUpdateTimeline(idx, "month", ev.target.value)
                        })
                      ),
                      e("td", null,
                        e("textarea", {
                          className: "form-control",
                          style: { minHeight: "68px", fontSize: "0.85rem", lineHeight: "1.4" },
                          placeholder: "Phase name and scheduled activities...",
                          value: item.phase || "",
                          onChange: ev => handleUpdateTimeline(idx, "phase", ev.target.value)
                        })
                      ),
                      e("td", null,
                        e("textarea", {
                          className: "form-control",
                          style: { minHeight: "68px", fontSize: "0.85rem", lineHeight: "1.4" },
                          placeholder: "Specific deliverables, benchmarks, and target completion dates...",
                          value: item.deliverables || "",
                          onChange: ev => handleUpdateTimeline(idx, "deliverables", ev.target.value)
                        })
                      ),
                      e("td", { style: { verticalAlign: "middle" } },
                        timeline.length > 3
                          ? e("button", {
                              type: "button",
                              className: "btn btn-subtle",
                              style: { padding: "0.25rem 0.45rem", color: "var(--danger)", fontSize: "0.78rem" },
                              title: "Remove this month",
                              onClick: () => handleRemoveTimelineMonth(idx)
                            }, "✕")
                          : null
                      )
                    )
                  )
                )
              )
            ),
            e("div", { style: { marginTop: "0.85rem", display: "flex", justifyContent: "space-between", alignItems: "center" } },
              e("button", {
                type: "button",
                className: "btn btn-outline",
                onClick: handleAddTimelineMonth
              }, "+ Add Another Month Entry"),
              e("span", { style: { fontSize: "0.82rem", color: "var(--text-subtle)" } },
                `${timeline.length} monthly milestones scheduled`
              )
            )
          )
        ),

        // Section 6: Mentor Support
        e("div", { className: "capstone-form-card" },
          e("div", { className: "capstone-section-bar" },
            e("h3", null,
              e("span", null, "Mentor Support:"),
              e("span", { className: "subprompt" }, "List any mentors, their roles, and how they will support your project.")
            )
          ),
          e("div", { className: "capstone-section-content" },
            e("div", { className: "grid-2" },
              e("div", { className: "form-group" },
                e("div", { style: { display: "flex", alignItems: "center", gap: "0.4rem", marginBottom: "0.35rem" } },
                  e("span", { className: "goal-badge" }, "UHS Mentor(s)"),
                  e("strong", { style: { fontSize: "0.88rem" } }, "Faculty / School Staff Mentor")
                ),
                e("textarea", {
                  id: "capstone_uhsMentor",
                  dataField: "uhsMentor",
                  className: "form-control",
                  style: { minHeight: "95px" },
                  placeholder: "List UHS mentor name(s), title/role, and how they will support your project (e.g. facility access, safety, school coordination)...",
                  value: mentors.uhsMentor || "",
                  onChange: ev => handleUpdateMentor("uhsMentor", ev.target.value)
                })
              ),
              e("div", { className: "form-group" },
                e("div", { style: { display: "flex", alignItems: "center", gap: "0.4rem", marginBottom: "0.35rem" } },
                  e("span", { className: "goal-badge", style: { background: "#1e3a8a" } }, "External Mentor(s)"),
                  e("strong", { style: { fontSize: "0.88rem" } }, "University / Community / Industry Partner")
                ),
                e("textarea", {
                  id: "capstone_externalMentor",
                  dataField: "externalMentor",
                  className: "form-control",
                  style: { minHeight: "95px" },
                  placeholder: "List external mentor name(s), organization, professional role, and how they will guide your research or clinical fieldwork...",
                  value: mentors.externalMentor || "",
                  onChange: ev => handleUpdateMentor("externalMentor", ev.target.value)
                })
              )
            )
          )
        ),

        // Section 7: Deliverables
        e("div", { className: "capstone-form-card" },
          e("div", { className: "capstone-section-bar" },
            e("h3", null,
              e("span", null, "Deliverables:"),
              e("span", { className: "subprompt" }, "All students are required to submit the 4 mandatory outputs below. Outline any additional tangible products.")
            )
          ),
          e("div", { className: "capstone-section-content" },
            e("div", { style: { marginBottom: "1rem" } },
              e("strong", { style: { fontSize: "0.88rem", display: "block", marginBottom: "0.5rem" } },
                "Mandatory University High School Capstone Deliverables (Required of All Students):"
              ),
              e("div", { className: "deliverables-checklist" },
                e("div", { className: "deliverable-box" },
                  e("span", null, "✓"),
                  e("div", null,
                    e("div", null, "1. Capstone Proposal"),
                    e("small", { style: { color: "#15803d", fontWeight: "normal" } }, "Approved & signed by mentor")
                  )
                ),
                e("div", { className: "deliverable-box" },
                  e("span", null, "✓"),
                  e("div", null,
                    e("div", null, "2. Weekly Reflections"),
                    e("small", { style: { color: "#15803d", fontWeight: "normal" } }, "Logged in Tiger Navigator")
                  )
                ),
                e("div", { className: "deliverable-box" },
                  e("span", null, "✓"),
                  e("div", null,
                    e("div", null, "3. Capstone Poster"),
                    e("small", { style: { color: "#15803d", fontWeight: "normal" } }, "Showcased at Senior Defense")
                  )
                ),
                e("div", { className: "deliverable-box" },
                  e("span", null, "✓"),
                  e("div", null,
                    e("div", null, "4. Recorded Slidedeck"),
                    e("small", { style: { color: "#15803d", fontWeight: "normal" } }, "Oral defense presentation")
                  )
                )
              )
            ),
            e("div", { className: "form-group", style: { marginBottom: 0 } },
              e("label", null, "Additional Tangible Outputs & Products:"),
              e("p", { style: { fontSize: "0.82rem", color: "var(--text-subtle)", margin: "0 0 0.4rem 0" } },
                "In this section, outline any additional tangible outputs you will produce (e.g., research paper, product prototype, event, recording, clinic manual, etc):"
              ),
              e("textarea", {
                id: "capstone_additionalOutputs",
                dataField: "additionalOutputs",
                className: "form-control",
                style: { minHeight: "90px" },
                placeholder: "Outline any additional tangible outputs (e.g., published manual, clinic video drills, data dashboard, prototype)...",
                value: (proposal.deliverables && proposal.deliverables.additionalOutputs) || "",
                onChange: ev => updateCapstoneField("deliverables", {
                  ...proposal.deliverables,
                  additionalOutputs: ev.target.value
                })
              })
            )
          )
        ),

        // Section 8: Resource Needs
        e("div", { className: "capstone-form-card" },
          e("div", { className: "capstone-section-bar" },
            e("h3", null,
              e("span", null, "Resource Needs:"),
              e("span", { className: "subprompt" }, "Identify (in detail) any materials, funding, or external support required for your project. Include anticipated costs and potential ways to secure the needed resources.")
            )
          ),
          e("div", { className: "capstone-section-content" },
            e("div", { className: "form-group", style: { marginBottom: 0 } },
              e("textarea", {
                id: "capstone_resourceNeeds",
                dataField: "resourceNeeds",
                className: "form-control",
                style: { minHeight: "95px" },
                placeholder: "Detail all equipment, printed materials, funding requirements, anticipated budget, and how resources will be secured...",
                value: proposal.resourceNeeds || "",
                onChange: ev => updateCapstoneField("resourceNeeds", ev.target.value)
              })
            )
          )
        ),

        // PDF PAGE 2: Transportation, Parental Approval, and Additional Info
        // Section 9: Transportation
        e("div", { className: "capstone-form-card" },
          e("div", { className: "capstone-section-bar" },
            e("h3", null,
              e("span", null, "Transportation:"),
              e("span", { className: "subprompt" }, "Do you have access to the transportation you will need for this Capstone Experience?")
            ),
            e("span", { className: "badge badge-navy", style: { background: "rgba(255,255,255,0.2)", color: "#fff" } }, "PDF Page 2 Section")
          ),
          e("div", { className: "capstone-section-content" },
            e("div", { className: "transport-container" },
              // Left Column: Options
              e("div", null,
                e("div", {
                  className: `transport-option ${transport.mode === "self" ? "selected" : ""}`,
                  onClick: () => handleUpdateTransport("self")
                },
                  e("label", { className: "radio-label" },
                    e("input", {
                      type: "radio",
                      name: "transport_mode",
                      checked: transport.mode === "self",
                      onChange: () => handleUpdateTransport("self")
                    }),
                    e("strong", null, "Yes, I will transport myself. I have:")
                  ),
                  e("div", { className: "transport-suboptions" },
                    e("label", { style: { display: "flex", alignItems: "center", gap: "0.45rem", cursor: "pointer" } },
                      e("input", {
                        type: "checkbox",
                        checked: Boolean(transport.selfCredentials && transport.selfCredentials.driversLicense),
                        onChange: () => handleToggleTransportCredential("driversLicense")
                      }),
                      "Driver’s license"
                    ),
                    e("label", { style: { display: "flex", alignItems: "center", gap: "0.45rem", cursor: "pointer" } },
                      e("input", {
                        type: "checkbox",
                        checked: Boolean(transport.selfCredentials && transport.selfCredentials.vehicleAccess),
                        onChange: () => handleToggleTransportCredential("vehicleAccess")
                      }),
                      "Vehicle access"
                    ),
                    e("label", { style: { display: "flex", alignItems: "center", gap: "0.45rem", cursor: "pointer" } },
                      e("input", {
                        type: "checkbox",
                        checked: Boolean(transport.selfCredentials && transport.selfCredentials.autoInsurance),
                        onChange: () => handleToggleTransportCredential("autoInsurance")
                      }),
                      "Auto insurance"
                    )
                  )
                ),
                e("div", {
                  className: `transport-option ${transport.mode === "parent" ? "selected" : ""}`,
                  onClick: () => handleUpdateTransport("parent")
                },
                  e("label", { className: "radio-label" },
                    e("input", {
                      type: "radio",
                      name: "transport_mode",
                      checked: transport.mode === "parent",
                      onChange: () => handleUpdateTransport("parent")
                    }),
                    "Yes (My parent is available to transport me)."
                  )
                ),
                e("div", {
                  className: `transport-option ${transport.mode === "none" ? "selected" : ""}`,
                  onClick: () => handleUpdateTransport("none")
                },
                  e("label", { className: "radio-label" },
                    e("input", {
                      type: "radio",
                      name: "transport_mode",
                      checked: transport.mode === "none",
                      onChange: () => handleUpdateTransport("none")
                    }),
                    "No additional transportation is needed. (Ex: On-campus or online internship)."
                  )
                ),
                e("div", {
                  className: `transport-option ${transport.mode === "other" ? "selected" : ""}`,
                  onClick: () => handleUpdateTransport("other")
                },
                  e("label", { className: "radio-label" },
                    e("input", {
                      type: "radio",
                      name: "transport_mode",
                      checked: transport.mode === "other",
                      onChange: () => handleUpdateTransport("other")
                    }),
                    "Other (Provide Additional Info in provided box)."
                  )
                )
              ),

              // Right Column: Additional Transportation Info
              e("div", null,
                e("label", { style: { fontWeight: "700", fontSize: "0.85rem", display: "block", marginBottom: "0.4rem" } },
                  "Additional Transportation Info:"
                ),
                e("textarea", {
                  id: "capstone_transportInfo",
                  dataField: "transportInfo",
                  className: "form-control",
                  style: { minHeight: "155px" },
                  placeholder: "Provide additional transportation details, driving schedule, UofM campus parking, or transit notes...",
                  value: transport.additionalInfo || "",
                  onChange: ev => handleUpdateTransportInfo(ev.target.value)
                })
              )
            )
          )
        ),

        // Section 10: Parental Approval
        e("div", { className: "capstone-form-card" },
          e("div", { className: "capstone-section-bar" },
            e("h3", null,
              e("span", null, "Parental Approval:"),
              e("span", { className: "subprompt" }, "I have thoroughly communicated with my parent/guardian regarding my intended Capstone Experience. They are in support and intend to sign the Capstone Permission Form.")
            )
          ),
          e("div", { className: "capstone-section-content" },
            e("div", { className: "radio-group" },
              e("label", { className: "radio-label" },
                e("input", {
                  type: "radio",
                  name: "parental_approval",
                  checked: parentalApproval.status === "Yes",
                  onChange: () => handleUpdateParentApproval("Yes", "")
                }),
                e("span", { style: { fontWeight: "600" } }, "Yes")
              ),
              e("label", { className: "radio-label" },
                e("input", {
                  type: "radio",
                  name: "parental_approval",
                  checked: parentalApproval.status === "No",
                  onChange: () => handleUpdateParentApproval("No", "")
                }),
                e("span", { style: { fontWeight: "600" } }, "No")
              ),
              e("label", { className: "radio-label" },
                e("input", {
                  type: "radio",
                  name: "parental_approval",
                  checked: parentalApproval.status === "Other",
                  onChange: () => handleUpdateParentApproval("Other", parentalApproval.explanation || "")
                }),
                e("span", { style: { fontWeight: "600" } }, "Other (please explain):")
              )
            ),
            parentalApproval.status === "Other" &&
              e("div", { style: { marginTop: "0.85rem" } },
                e("input", {
                  type: "text",
                  className: "form-control",
                  placeholder: "Please explain your parental approval status or scheduled meeting...",
                  value: parentalApproval.explanation || "",
                  onChange: ev => handleUpdateParentApproval("Other", ev.target.value)
                })
              )
          )
        ),

        // Section 11: Additional Information
        e("div", { className: "capstone-form-card" },
          e("div", { className: "capstone-section-bar" },
            e("h3", null,
              e("span", null, "Additional Information:"),
              e("span", { className: "subprompt" }, "Below, please include any additional materials or explanation that will help us understand your proposed Capstone Experience.")
            )
          ),
          e("div", { className: "capstone-section-content" },
            e("div", { className: "form-group", style: { marginBottom: 0 } },
              e("label", null, "Additional Info:"),
              e("textarea", {
                id: "capstone_additionalInfo",
                dataField: "additionalInfo",
                className: "form-control",
                style: { minHeight: "95px" },
                placeholder: "Include any supplementary explanations, athletic scheduling considerations, safety protocols, or notes for Counselor Carter...",
                value: proposal.additionalInfo || "",
                onChange: ev => updateCapstoneField("additionalInfo", ev.target.value)
              })
            )
          )
        ),

        // Proposal Action Bar
        e("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem", marginTop: "1rem", padding: "1rem 0" } },
          e("div", { style: { display: "flex", gap: "0.75rem" } },
            e("button", {
              type: "button",
              className: "btn btn-primary",
              onClick: () => {
                showNotification("Capstone proposal changes saved successfully to local browser state!");
              }
            }, "💾 Save Proposal Draft"),
            e("button", {
              type: "button",
              className: "btn btn-outline",
              onClick: () => window.print()
            }, "🖨️ Print / Export PDF Form")
          ),
          e("div", { style: { fontSize: "0.85rem", color: "var(--text-subtle)" } },
            `Last saved: ${proposal.lastUpdated || "Nov 13, 2026"} · Status: `,
            e("span", { className: "badge badge-success" }, proposal.submissionStatus || "Draft In Progress")
          )
        )
      );
    }

    // Sub-render 2: Month-by-Month Dedicated Timeline View
    function renderTimelineView() {
      return e("div", { className: "card-panel" },
        e("div", { className: "card-panel-header" },
          e("div", null,
            e("h3", null, "Month-by-Month Capstone Timeline & Milestone Roadmap"),
            e("p", { style: { fontSize: "0.85rem", color: "var(--text-muted)" } },
              "Detailed monthly breakdown tracking the lifecycle of your Capstone Experience from initial approval through Senior Defense."
            )
          ),
          e("div", { style: { display: "flex", gap: "0.5rem" } },
            e("button", {
              type: "button",
              className: "btn btn-primary",
              onClick: handleAddTimelineMonth
            }, "+ Add Month Entry"),
            e("button", {
              type: "button",
              className: "btn btn-outline",
              onClick: () => setCapstoneSubTab("proposal")
            }, "← Back to Proposal Form")
          )
        ),
        e("div", { style: { display: "flex", flexDirection: "column", gap: "1rem" } },
          timeline.map((item, idx) =>
            e("div", {
              key: item.id || idx,
              style: {
                background: "#f8fafc",
                border: "1px solid var(--border-color)",
                borderLeft: "5px solid var(--uhs-navy)",
                borderRadius: "var(--radius-md)",
                padding: "1.1rem"
              }
            },
              e("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.6rem" } },
                e("div", { style: { display: "flex", alignItems: "center", gap: "0.65rem" } },
                  e("span", { className: "timeline-month-badge", style: { fontSize: "0.88rem", padding: "0.3rem 0.75rem" } }, item.month),
                  e("strong", { style: { fontSize: "1rem" } }, item.phase ? item.phase.split("\n")[0] : `Milestone #${idx + 1}`)
                ),
                timeline.length > 3 &&
                  e("button", {
                    type: "button",
                    className: "btn btn-subtle",
                    style: { color: "var(--danger)", padding: "0.2rem 0.6rem", fontSize: "0.78rem" },
                    onClick: () => handleRemoveTimelineMonth(idx)
                  }, "Remove Month")
              ),
              e("div", { className: "grid-2" },
                e("div", { className: "form-group" },
                  e("label", null, "Major Project Phase & Key Activities:"),
                  e("textarea", {
                    className: "form-control",
                    style: { minHeight: "75px" },
                    value: item.phase || "",
                    onChange: ev => handleUpdateTimeline(idx, "phase", ev.target.value)
                  })
                ),
                e("div", { className: "form-group" },
                  e("label", null, "Key Deliverables & Submission Deadlines:"),
                  e("textarea", {
                    className: "form-control",
                    style: { minHeight: "75px" },
                    value: item.deliverables || "",
                    onChange: ev => handleUpdateTimeline(idx, "deliverables", ev.target.value)
                  })
                )
              )
            )
          )
        ),
        e("div", { style: { marginTop: "1.25rem", textAlign: "center" } },
          e("button", {
            type: "button",
            className: "btn btn-outline",
            onClick: handleAddTimelineMonth
          }, "+ Add Another Month Entry to Roadmap")
        )
      );
    }

    // Sub-render 3: Weekly Reflections & Experience Log (Required Deliverable #2)
    function renderReflectionsLog() {
      return e("div", { className: "card-panel" },
        e("div", { className: "card-panel-header" },
          e("div", null,
            e("h3", null, "Weekly Capstone Reflections & Fieldwork Log (Deliverable #2)"),
            e("p", { style: { fontSize: "0.85rem", color: "var(--text-muted)" } },
              "All UHS Capstone candidates are required to log weekly reflections. Hours also count toward Senior Scholar service & fieldwork requirements."
            )
          ),
          e("span", { className: "badge badge-navy" }, `${db.experiences.length} Logged Entries`)
        ),
        e("div", { style: { marginBottom: "1.5rem" } },
          db.experiences.map(exp =>
            e("div", {
              key: exp.id,
              style: { borderBottom: "1px solid var(--border-color)", paddingBottom: "1rem", marginBottom: "1rem" }
            },
              e("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
                e("strong", { style: { fontSize: "0.98rem" } }, exp.title),
                e("span", { className: "badge badge-navy" }, `${exp.hours} hrs · ${exp.type}`)
              ),
              e("p", { style: { fontSize: "0.88rem", color: "var(--text-muted)", margin: "0.45rem 0" } }, exp.reflection),
              e("div", { style: { display: "flex", gap: "0.35rem", flexWrap: "wrap" } },
                exp.competencies.map((tag, i) =>
                  e("span", { key: i, className: "badge badge-success" }, tag)
                )
              )
            )
          )
        ),
        e("form", { onSubmit: handleAddExperience, style: { background: "#f8fafc", padding: "1.2rem", borderRadius: "var(--radius-md)", border: "1px solid var(--border-color)" } },
          e("h4", { style: { fontSize: "0.95rem", marginBottom: "0.75rem" } }, "+ Log New Weekly Reflection or Capstone Activity"),
          e("div", { className: "grid-3" },
            e("div", { className: "form-group" },
              e("label", null, "Activity or Milestone Title"),
              e("input", {
                type: "text",
                className: "form-control",
                placeholder: "e.g., Week 4 Dynamic Warm-up Session with JV...",
                value: newExpTitle,
                onChange: ev => setNewExpTitle(ev.target.value)
              })
            ),
            e("div", { className: "form-group" },
              e("label", null, "Activity Type"),
              e("select", {
                className: "form-control",
                value: newExpType,
                onChange: ev => setNewExpType(ev.target.value)
              },
                e("option", { value: "Capstone Activity" }, "Capstone Activity / Fieldwork"),
                e("option", { value: "Internship / Work-Based Learning" }, "Internship / Work-Based Learning"),
                e("option", { value: "Community Service" }, "Community Service (Counts toward Senior Scholar)")
              )
            ),
            e("div", { className: "form-group" },
              e("label", null, "Hours Spent"),
              e("input", {
                type: "number",
                min: "1",
                max: "100",
                className: "form-control",
                value: newExpHours,
                onChange: ev => setNewExpHours(ev.target.value)
              })
            )
          ),
          e("div", { className: "form-group" },
            e("label", null, "Weekly Reflection (What occurred, key learnings, and challenges addressed):"),
            e("textarea", {
              className: "form-control",
              style: { minHeight: "75px" },
              placeholder: "Reflect on this week's progress, mentor feedback, and how it aligns with your project goals...",
              value: newExpReflection,
              onChange: ev => setNewExpReflection(ev.target.value)
            })
          ),
          e("button", { type: "submit", className: "btn btn-primary" }, "Save Weekly Reflection & Extract Competencies")
        )
      );
    }

    // Sub-render 4: AI Capstone Advisor & Grounded Q&A
    function renderAiAdvisor() {
      return e("div", { className: "grid-2" },
        // Left: Chat Window
        e("div", { className: "card-panel" },
          e("div", { className: "card-panel-header" },
            e("div", null,
              e("h3", null, "AI Capstone Advisor & Program Guide"),
              e("p", { style: { fontSize: "0.82rem", color: "var(--text-muted)" } },
                "Grounded in school-approved UHS resources, rubrics, and the Senior Scholar criteria."
              )
            ),
            e("span", { className: "badge badge-navy" }, "Grounded AI")
          ),
          e("div", { className: "chat-window" },
            db.conversations.map((msg, i) =>
              e("div", { key: i, className: `chat-msg ${msg.sender}` },
                e("div", { className: "chat-sender" }, msg.sender === "ai" ? "Tiger Navigator Guide (AI + Rule Engine)" : "Pouncer (Student)"),
                e("div", { style: { whiteSpace: "pre-line" } }, msg.text)
              )
            )
          ),
          e("div", { style: { display: "flex", gap: "0.45rem", flexWrap: "wrap", marginBottom: "0.75rem" } },
            [
              "Connect my Lab shadowing to my Capstone proposal",
              "How do I frame my Capstone deliverables for Senior Scholar defense?",
              "What do I still need for Senior Scholar status?"
            ].map((q, idx) =>
              e("button", {
                key: idx,
                className: "btn btn-subtle",
                style: { fontSize: "0.76rem", padding: "0.35rem 0.65rem" },
                onClick: () => handleSendChat(q)
              }, q)
            )
          ),
          e("div", { style: { display: "flex", gap: "0.5rem" } },
            e("input", {
              type: "text",
              className: "form-control",
              placeholder: "Ask about Capstone goals, rubrics, or connections to college majors...",
              value: chatInput,
              onChange: ev => setChatInput(ev.target.value),
              onKeyDown: ev => { if (ev.key === "Enter") handleSendChat(); }
            }),
            e("button", { className: "btn btn-primary", onClick: () => handleSendChat() }, "Send")
          )
        ),
        // Right: AI Competency Review
        e("div", { className: "card-panel" },
          e("div", { className: "card-panel-header" },
            e("div", null,
              e("h3", null, "AI-Recognized Strengths & Competencies"),
              e("p", { style: { fontSize: "0.82rem", color: "var(--text-muted)" } },
                "Review and edit AI-generated interpretations of your recurring competencies from reflections."
              )
            )
          ),
          db.competencies.map(comp =>
            e("div", {
              key: comp.id,
              style: { padding: "0.85rem", border: "1px solid var(--border-color)", borderRadius: "8px", marginBottom: "0.75rem", background: "#f8fafc" }
            },
              e("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.35rem" } },
                e("strong", null, comp.name),
                e("span", { className: "badge badge-success" }, comp.confidence)
              ),
              e("textarea", {
                className: "form-control",
                style: { minHeight: "62px", fontSize: "0.84rem" },
                value: comp.aiInterpretation,
                onChange: ev => {
                  const val = ev.target.value;
                  setDb(p => ({
                    ...p,
                    competencies: p.competencies.map(c => c.id === comp.id ? { ...c, aiInterpretation: val } : c)
                  }));
                }
              })
            )
          )
        )
      );
    }

    return e("div", { className: "capstone-container" },
      // Top Section Header
      e("div", { className: "section-header" },
        e("div", null,
          e("h2", { style: { fontSize: "1.65rem" } }, "Senior Capstone Experience Proposal"),
          e("p", { style: { color: "var(--text-muted)", fontSize: "0.92rem" } },
            "Official University High School Proposal Form, Month-by-Month Timeline & Fieldwork Planning"
          )
        ),
        e("div", { style: { display: "flex", gap: "0.5rem", flexWrap: "wrap" } },
          e("button", {
            type: "button",
            className: "btn btn-outline no-print",
            onClick: () => window.print()
          }, "🖨️ Print / Export PDF"),
          e("button", {
            type: "button",
            className: "btn btn-primary no-print",
            onClick: () => showNotification("Capstone proposal changes saved successfully!")
          }, "💾 Save Draft")
        )
      ),

      // Google Single Sign-On Info Banner
      e("div", { className: "sso-pill-banner" },
        e("div", { className: "sso-pill-left" },
          e("span", { className: "sso-google-icon" }, "G"),
          e("div", null,
            e("div", { style: { fontWeight: "700", fontSize: "0.92rem", color: "#1e3a8a" } },
              `Google Workspace Single Sign-On Active — Verified ${effectiveRole === "educator" ? "Educator" : "Student"}: ${displayName}${effectiveRole === "student" ? ` (${db.currentUser.cohort})` : ""}`
            ),
            e("div", { style: { fontSize: "0.8rem", color: "#475569" } },
              `Student Name field is omitted because your identity is automatically authenticated via Google SSO (${displayEmail}).`
            )
          )
        ),
        e("span", { className: "badge badge-navy", style: { background: "#dbeafe", color: "#1d4ed8" } },
          "✓ SSO Authenticated"
        )
      ),

      // Sub-Navigation Tabs
      e("div", { className: "capstone-subnav no-print" },
        e("button", {
          type: "button",
          className: `capstone-subnav-btn ${(capstoneSubTab === "proposal" || capstoneSubTab === "timeline") ? "active" : ""}`,
          onClick: () => setCapstoneSubTab("proposal")
        }, "Official Proposal Form (PDF Rework)"),
        e("button", {
          type: "button",
          className: `capstone-subnav-btn ${capstoneSubTab === "reflections" ? "active" : ""}`,
          onClick: () => setCapstoneSubTab("reflections")
        }, `Weekly Reflections & Log (${db.experiences.length})`),
        e("button", {
          type: "button",
          className: `capstone-subnav-btn ${capstoneSubTab === "ai_guide" ? "active" : ""}`,
          onClick: () => setCapstoneSubTab("ai_guide")
        }, "AI Capstone Advisor & Competencies"),
        e("button", {
          type: "button",
          className: `capstone-subnav-btn ${capstoneSubTab === "wbl" ? "active" : ""}`,
          onClick: () => setCapstoneSubTab("wbl")
        }, "Work-Based Learning (WBL) Paperwork")
      ),

      // Render Selected View
      capstoneSubTab === "proposal" && renderOfficialProposalForm(),
      capstoneSubTab === "timeline" && renderTimelineView(),
      capstoneSubTab === "reflections" && renderReflectionsLog(),
      capstoneSubTab === "ai_guide" && renderAiAdvisor(),
      capstoneSubTab === "wbl" && e("div", { className: "capstone-form-card", style: { overflow: "hidden" } },
        e("div", { className: "capstone-section-bar" },
          e("h3", null,
            e("span", null, "Work-Based Learning (WBL) STR Paperwork & Reporting"),
            e("span", { className: "subprompt" }, "FutureReadyTN SY 2026–2027 District Pilot · Student, Workplace Mentor & Coordinator Admin")
          ),
          e("div", { style: { display: "flex", gap: "0.45rem", flexWrap: "wrap" } },
            e("a", {
              href: "./wbl/?demo=true&mode=admin&tab=reporting",
              target: "_blank",
              rel: "noopener noreferrer",
              className: "btn btn-outline",
              style: { background: "#fff", color: "var(--uhs-navy)", padding: "0.35rem 0.7rem", fontSize: "0.78rem", textDecoration: "none" }
            }, "Coordinator Admin & Reporting Sheet ↗"),
            e("a", {
              href: "./wbl/?demo=true",
              target: "_blank",
              rel: "noopener noreferrer",
              className: "btn btn-outline",
              style: { background: "rgba(255,255,255,0.16)", color: "#fff", borderColor: "rgba(255,255,255,0.45)", padding: "0.35rem 0.7rem", fontSize: "0.78rem", textDecoration: "none" }
            }, "Open Full-Screen WBL Portal ↗")
          )
        ),
        e("iframe", {
          src: `./wbl/?embed=true&demo=true${effectiveRole === "educator" ? "&mode=admin" : ""}`,
          title: "Tiger Navigator Work-Based Learning (WBL) Paperwork Portal",
          style: { width: "100%", height: "1180px", border: "0", display: "block", background: "#f6f8fb" }
        })
      )
    );
  }

  // Render View 6: Educator & Administrator Dashboard (Core Feature 2.G & Section 4 MongoDB Schema Inspector)
  function renderEducatorAdmin() {
    return e("div", null,
      e("div", { className: "section-header" },
        e("div", null,
          e("h2", { style: { fontSize: "1.6rem" } }, "Educator & Administrator Dashboard"),
          e("p", { style: { color: "var(--text-muted)", fontSize: "0.92rem" } },
            "Manage configurable academic eligibility rules without modifying code, verify student records, and oversee approved AI knowledge resources (Feature 2.G)."
          )
        ),
        e("span", { className: "badge badge-navy" }, "Role-Based Access: Educator / Counselor")
      ),

      e("div", { className: "grid-2" },
        // Configurable Eligibility Rules Manager
        e("div", { className: "card-panel" },
          e("div", { className: "card-panel-header" },
            e("div", null,
              e("h3", null, "Configurable Eligibility Rules Engine"),
              e("p", { style: { fontSize: "0.82rem", color: "var(--text-muted)" } },
                "Changes immediately update the Dual Enrollment & Senior Scholar calculators across the platform."
              )
            ),
            e("span", { className: "badge badge-success" }, db.eligibilityRules.version)
          ),
          e("div", { className: "grid-2" },
            e("div", { className: "form-group" },
              e("label", null, "UofM General DE Min GPA"),
              e("input", {
                type: "number",
                step: "0.05",
                className: "form-control",
                value: db.eligibilityRules.generalDeMinGpa,
                onChange: ev => setDb(p => ({
                  ...p,
                  eligibilityRules: { ...p.eligibilityRules, generalDeMinGpa: parseFloat(ev.target.value) || 3.0 }
                }))
              })
            ),
            e("div", { className: "form-group" },
              e("label", null, "TSAC Grant Min GPA"),
              e("input", {
                type: "number",
                step: "0.05",
                className: "form-control",
                value: db.eligibilityRules.tsacMinGpa,
                onChange: ev => setDb(p => ({
                  ...p,
                  eligibilityRules: { ...p.eligibilityRules, tsacMinGpa: parseFloat(ev.target.value) || 2.75 }
                }))
              })
            ),
            e("div", { className: "form-group" },
              e("label", null, "Senior Scholar Min GPA"),
              e("input", {
                type: "number",
                step: "0.05",
                className: "form-control",
                value: db.scholarRequirements.minGpa,
                onChange: ev => setDb(p => ({
                  ...p,
                  scholarRequirements: { ...p.scholarRequirements, minGpa: parseFloat(ev.target.value) || 3.5 }
                }))
              })
            ),
            e("div", { className: "form-group" },
              e("label", null, "Senior Scholar Min ACT Composite"),
              e("input", {
                type: "number",
                className: "form-control",
                value: db.scholarRequirements.minAct,
                onChange: ev => setDb(p => ({
                  ...p,
                  scholarRequirements: { ...p.scholarRequirements, minAct: parseInt(ev.target.value, 10) || 23 }
                }))
              })
            )
          ),
          e("p", { style: { fontSize: "0.8rem", color: "var(--text-muted)" } },
            `Audit Metadata: Source: ${db.eligibilityRules.sourceReference} · Last Updated: ${db.eligibilityRules.lastUpdated}`
          )
        ),

        // Educator Verification & Student Approval Panel
        e("div", { className: "card-panel" },
          e("div", { className: "card-panel-header" },
            e("h3", null, "Student Record & Senior Scholar Verification"),
            e("span", { className: `badge ${db.currentUser.verifiedByEducator ? "badge-success" : "badge-warning"}` },
              db.currentUser.verifiedByEducator ? "Verified" : "Needs Verification"
            )
          ),
          e("p", { style: { fontSize: "0.88rem", color: "var(--text-muted)", marginBottom: "1rem" } },
            `Student: ${db.currentUser.name} (${db.currentUser.cohort}) · Unweighted GPA: ${db.academicRecords.unweightedGpa} · ACT Composite: ${db.academicRecords.actComposite} · Service Hours: ${db.academicRecords.serviceHours} · Annual Review: ${db.annualReview.status === "completed" ? "Completed" : "Draft - review due"}`
          ),
          e("div", { style: { display: "flex", gap: "0.65rem", flexWrap: "wrap", marginBottom: "1.2rem" } },
            e("button", {
              className: "btn btn-primary",
              onClick: () => {
                setDb(p => ({
                  ...p,
                  currentUser: {
                    ...p.currentUser,
                    verifiedByEducator: true,
                    verifiedDate: "Nov 11, 2026",
                    verifiedBy: "Dr. M. Carter (UHS Academic Counselor)"
                  }
                }));
                showNotification("Student academic profile officially verified!");
              }
            }, "✓ Verify Student GPA & ACT Record"),
            e("button", {
              className: "btn btn-outline",
              onClick: () => {
                setDb(p => ({
                  ...p,
                  scholarRequirements: {
                    ...p.scholarRequirements,
                    officialConfirmationStatus: "Officially Confirmed by UHS Counseling Office"
                  }
                }));
                showNotification("Senior Scholar status marked as Officially Confirmed!");
              }
            }, "★ Confirm Official Senior Scholar Designation")
          ),
          e("h4", { style: { fontSize: "0.92rem", marginBottom: "0.5rem" } }, "School-Approved AI Knowledge Resources"),
          db.resources.map(res =>
            e("div", { key: res.id, style: { fontSize: "0.83rem", padding: "0.45rem 0", borderBottom: "1px solid var(--border-color)" } },
              e("strong", null, res.title), ` (${res.category}) — `, e("span", { style: { color: "var(--text-muted)" } }, res.summary)
            )
          )
        )
      ),

      // MongoDB User Role Management (live when running with Meteor Google SSO)
      isMeteorSso && e("div", { className: "card-panel" },
        e("div", { className: "card-panel-header" },
          e("div", null,
            e("h3", null, "MongoDB User Role Management"),
            e("p", { style: { fontSize: "0.84rem", color: "var(--text-muted)" } },
              "New @k12.memphis.edu Google SSO accounts default to \"student\" in MongoDB. Educators can promote or demote existing users here."
            )
          ),
          e("span", { className: "badge badge-navy" }, "MongoDB users.role")
        ),
        e("form", {
          onSubmit: handleUpdateMongoUserRole,
          style: { display: "flex", gap: "0.75rem", flexWrap: "wrap", alignItems: "flex-end" }
        },
          e("div", { className: "form-group", style: { flex: "1 1 260px", marginBottom: 0 } },
            e("label", null, "User Google Workspace Email"),
            e("input", {
              type: "email",
              required: true,
              className: "form-control",
              placeholder: "educator@k12.memphis.edu",
              value: roleEmailInput,
              onChange: ev => setRoleEmailInput(ev.target.value)
            })
          ),
          e("div", { className: "form-group", style: { flex: "0 0 160px", marginBottom: 0 } },
            e("label", null, "Assigned Role"),
            e("select", {
              className: "form-control",
              value: roleTargetInput,
              onChange: ev => setRoleTargetInput(ev.target.value)
            },
              e("option", { value: "educator" }, "educator"),
              e("option", { value: "student" }, "student")
            )
          ),
          e("button", {
            type: "submit",
            className: "btn btn-primary",
            disabled: roleBusy
          }, roleBusy ? "Updating..." : "Update Role in MongoDB")
        )
      ),

      // Technical Architecture & 12 MongoDB Collections Live Preview for Grant Reviewers
      e("div", { className: "card-panel" },
        e("div", { className: "card-panel-header" },
          e("div", null,
            e("h3", null, "Grant Technical Architecture — 12 MongoDB Collections Live State"),
            e("p", { style: { fontSize: "0.84rem", color: "var(--text-muted)" } },
              "Demonstrates how the Meteor.js + React + MongoDB collections specified in Section 4 of the Implementation Plan are structured."
            )
          ),
          e("span", { className: "badge badge-navy" }, "Meteor.js + React + MongoDB Schema")
        ),
        e("div", { className: "grid-3" },
          [
            { col: "users", desc: "Authentication & role-based access (Student / Educator)" },
            { col: "studentProfiles", desc: `Pathway: ${db.studentProfiles.pathway}` },
            { col: "academicRecords", desc: `GPA ${db.academicRecords.unweightedGpa}, ACT ${db.academicRecords.actComposite}, 25.0 credits` },
            { col: "experiences", desc: `${db.experiences.length} work-based & service records logged` },
            { col: "reflections", desc: "Structured student reflection narratives" },
            { col: "conversations", desc: `${db.conversations.length} grounded AI reflection messages` },
            { col: "competencies", desc: `${db.competencies.length} recognized strengths & evidence` },
            { col: "actionPlans", desc: `${db.actionPlans.length} postsecondary milestones tracked` },
            { col: "dualEnrollmentRecords", desc: `${computeDeGrantSummary(db.dualEnrollmentRecords).totalUsedGrants} of 10 TSAC grant slots tracked (${db.dualEnrollmentRecords.length} courses)` },
            { col: "eligibilityRules", desc: `Audited rule engine (${db.eligibilityRules.version})` },
            { col: "scholarRequirements", desc: `UHS Senior Scholar rubric (${db.scholarRequirements.minGpa} GPA / ${db.scholarRequirements.minAct} ACT)` },
            { col: "resources & feedback", desc: `${db.resources.length} school-approved AI grounding documents` }
          ].map(c =>
            e("div", {
              key: c.col,
              style: { padding: "0.75rem", borderRadius: "8px", border: "1px solid var(--border-color)", background: "#f8fafc" }
            },
              e("code", { style: { color: "var(--success)", fontWeight: 700, fontSize: "0.86rem" } }, c.col),
              e("div", { style: { fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "0.2rem" } }, c.desc)
            )
          )
        )
      )
    );
  }

  return e("div", null,
    header,
    toast && e("div", {
      style: {
        position: "fixed",
        bottom: "1.5rem",
        right: "1.5rem",
        background: "var(--uhs-navy-dark)",
        color: "#fff",
        padding: "0.75rem 1.25rem",
        borderRadius: "10px",
        boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
        zIndex: 999,
        fontWeight: 600,
        fontSize: "0.88rem"
      }
    }, toast),
    e("main", { className: "main-container" },
      activeTab === "home" && renderHome(),
      activeTab === "plan" && renderPlan(),
      activeTab === "de_grant" && renderDeAndGrant(),
      activeTab === "scholar" && renderSeniorScholar(),
      activeTab === "capstone_ai" && renderCapstoneAndAi(),
      activeTab === "educator" && effectiveRole === "educator" && renderEducatorAdmin(),

      // Footer
      e("footer", { className: "demo-footer" },
        isMeteorSso
          ? e("div", null,
              e("span", { className: "badge badge-navy", style: { marginRight: "0.5rem" } }, "GOOGLE SSO"),
              `Signed in as ${displayName} (${displayEmail}) · Role: ${effectiveRole}. Consult a UHS advisor for official graduation and grant decisions. · Rules: ${db.eligibilityRules.version} (${db.eligibilityRules.sourceReference}).`
            )
          : e("div", null,
              e("span", { className: "badge badge-navy", style: { marginRight: "0.5rem" } }, "DEMO"),
              `Pouncer is fictional. The planning, calculator, and proposal pages save rehearsal edits in this browser. Consult a UHS advisor for official graduation and grant decisions. · Rules: ${db.eligibilityRules.version} (${db.eligibilityRules.sourceReference}).`
            ),
        e("button", { className: "btn btn-subtle", onClick: resetDemoData },
          isMeteorSso ? "Reset Local Draft" : "Reset Demo Data"
        )
      )
    )
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(e(TigerNavigatorApp));
