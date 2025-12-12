// Module slugs and IDs - these must match the seed data
export const MODULE_SLUGS = {
  PEDAGOGY_FOUNDATIONS: 'pedagogy-foundations',
  EDUCATIONAL_PSYCHOLOGY: 'educational-psychology',
  CURRICULUM_DESIGN: 'curriculum-design',
  ASSESSMENT_EVALUATION: 'assessment-evaluation',
  LEARNING_THEORIES: 'learning-theories',
  CLASSROOM_MANAGEMENT: 'classroom-management',
  INCLUSIVE_EDUCATION: 'inclusive-education',
  EDUCATIONAL_TECHNOLOGY: 'educational-technology',
  PROFESSIONAL_DEVELOPMENT: 'professional-development',
  STUDENT_WELLBEING: 'student-wellbeing',
} as const;

export const MODULE_TITLES: Record<keyof typeof MODULE_SLUGS, string> = {
  PEDAGOGY_FOUNDATIONS: 'Foundations of Pedagogy',
  EDUCATIONAL_PSYCHOLOGY: 'Educational Psychology',
  CURRICULUM_DESIGN: 'Curriculum Design and Development',
  ASSESSMENT_EVALUATION: 'Assessment and Evaluation',
  LEARNING_THEORIES: 'Learning Theories and Frameworks',
  CLASSROOM_MANAGEMENT: 'Classroom Management',
  INCLUSIVE_EDUCATION: 'Inclusive Education',
  EDUCATIONAL_TECHNOLOGY: 'Educational Technology and Digital Learning',
  PROFESSIONAL_DEVELOPMENT: 'Professional Development and Reflective Practice',
  STUDENT_WELLBEING: 'Student Wellbeing and Mental Health',
};

export const MODULE_DESCRIPTIONS: Record<keyof typeof MODULE_SLUGS, string> = {
  PEDAGOGY_FOUNDATIONS: 'Explore the fundamental principles of effective teaching, instructional design, and pedagogical approaches that form the foundation of modern education.',
  EDUCATIONAL_PSYCHOLOGY: 'Understanding human development, learning processes, motivation, and psychological principles that influence educational outcomes.',
  CURRICULUM_DESIGN: 'Master the process of designing comprehensive curricula that align with standards, learning objectives, and student needs.',
  ASSESSMENT_EVALUATION: 'Learn various assessment strategies including formative, summative, and authentic assessments to measure student learning effectively.',
  LEARNING_THEORIES: 'Study major learning theories including constructivism, behaviorism, cognitivism, and connectivism to inform teaching practices.',
  CLASSROOM_MANAGEMENT: 'Develop effective strategies for creating positive learning environments, managing student behavior, and maintaining classroom organization.',
  INCLUSIVE_EDUCATION: 'Understand principles and practices for creating inclusive classrooms that support diverse learners including students with disabilities.',
  EDUCATIONAL_TECHNOLOGY: 'Integrate digital tools and technology into teaching and learning to enhance engagement, accessibility, and educational outcomes.',
  PROFESSIONAL_DEVELOPMENT: 'Engage in reflective practice, continuous learning, and professional growth to improve teaching effectiveness and leadership skills.',
  STUDENT_WELLBEING: 'Address physical, emotional, social, and mental health needs of students to create supportive and nurturing educational environments.',
};

export const DIFFICULTY_LEVELS = {
  EASY: 'EASY',
  MEDIUM: 'MEDIUM',
  HARD: 'HARD',
} as const;

export const QUESTION_TYPES = {
  MCQ: 'MCQ',
  SHORT: 'SHORT',
  ESSAY: 'ESSAY',
} as const;

// Mock exam configurations
export const MOCK_EXAM_CONFIGS = [
  {
    title: 'Comprehensive Pedagogy Assessment - Part 1',
    description: 'Full-length mock exam covering foundational pedagogy, psychology, and curriculum design concepts.',
    duration: 120,
    modules: ['pedagogy-foundations', 'educational-psychology', 'curriculum-design'],
    questionCount: {
      MCQ: 40,
      SHORT: 15,
      ESSAY: 5,
    },
  },
  {
    title: 'Comprehensive Pedagogy Assessment - Part 2',
    description: 'Full-length mock exam covering assessment, learning theories, classroom management, and inclusive education.',
    duration: 120,
    modules: ['assessment-evaluation', 'learning-theories', 'classroom-management', 'inclusive-education'],
    questionCount: {
      MCQ: 40,
      SHORT: 15,
      ESSAY: 5,
    },
  },
];

export const MODULE_OBJECTIVES: Record<keyof typeof MODULE_SLUGS, string[]> = {
  PEDAGOGY_FOUNDATIONS: [
    'Understand the core principles of pedagogy and their application in teaching',
    'Identify and apply different instructional methods and strategies',
    'Design lessons aligned with educational standards and objectives',
    'Evaluate the effectiveness of pedagogical approaches',
  ],
  EDUCATIONAL_PSYCHOLOGY: [
    'Apply psychological principles to educational contexts',
    'Understand cognitive development and its implications for teaching',
    'Recognize and address diverse learning needs and differences',
    'Utilize motivation and engagement strategies based on psychological theories',
  ],
  CURRICULUM_DESIGN: [
    'Design comprehensive, cohesive curricula aligned with standards',
    'Develop learning objectives and outcomes at various levels',
    'Create instructional sequences that build upon prior knowledge',
    'Assess curriculum effectiveness and make improvements',
  ],
  ASSESSMENT_EVALUATION: [
    'Select appropriate assessment methods for different learning objectives',
    'Design valid and reliable assessments',
    'Interpret assessment data to inform instruction',
    'Provide meaningful feedback to students',
  ],
  LEARNING_THEORIES: [
    'Understand major learning theories and their foundational concepts',
    'Apply learning theories to inform instructional decisions',
    'Compare and contrast different theoretical frameworks',
    'Critique and evaluate learning theories',
  ],
  CLASSROOM_MANAGEMENT: [
    'Create positive, supportive classroom environments',
    'Implement evidence-based classroom management strategies',
    'Address student behavior proactively and reactively',
    'Foster student self-regulation and responsibility',
  ],
  INCLUSIVE_EDUCATION: [
    'Understand principles and legal frameworks for inclusive education',
    'Adapt instruction for students with diverse needs',
    'Foster belonging and reduce barriers to learning',
    'Collaborate with specialists and families for student success',
  ],
  EDUCATIONAL_TECHNOLOGY: [
    'Integrate technology purposefully to enhance learning',
    'Evaluate technological tools for pedagogical value',
    'Address digital literacy and citizenship',
    'Troubleshoot common technology integration challenges',
  ],
  PROFESSIONAL_DEVELOPMENT: [
    'Engage in reflective practice to improve teaching',
    'Pursue continuous learning and professional growth',
    'Collaborate with colleagues and participate in professional communities',
    'Demonstrate leadership and commitment to excellence',
  ],
  STUDENT_WELLBEING: [
    'Create psychologically safe and supportive classrooms',
    'Recognize and address student mental health and wellbeing needs',
    'Promote social-emotional development',
    'Advocate for comprehensive student support systems',
  ],
};
