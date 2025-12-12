import { PrismaClient } from '@prisma/client';
import { MODULE_SLUGS, MODULE_TITLES, MODULE_DESCRIPTIONS, MODULE_OBJECTIVES, MOCK_EXAM_CONFIGS } from '../src/constants';

const prisma = new PrismaClient();

const MCQ_QUESTIONS = [
  // Pedagogy Foundations (15 MCQs)
  { stem: 'What is the primary goal of pedagogical instruction?', difficulty: 'EASY', choices: ['To deliver content', 'To facilitate learning and development', 'To evaluate students', 'To manage classrooms'] },
  { stem: 'Which instructional strategy emphasizes student-centered learning?', difficulty: 'EASY', choices: ['Lecture', 'Cooperative learning', 'Traditional teaching', 'Standardized testing'] },
  { stem: 'How should teachers differentiate instruction?', difficulty: 'MEDIUM', choices: ['Same content for all students', 'Adjust based on student needs', 'Only for advanced students', 'Only for struggling students'] },
  { stem: 'What is scaffolding in educational contexts?', difficulty: 'MEDIUM', choices: ['Building physical structures', 'Temporary support to aid learning', 'Assessment tools', 'Classroom furniture'] },
  { stem: 'Which bloom\'s taxonomy level requires the highest order thinking?', difficulty: 'HARD', choices: ['Remember', 'Understand', 'Evaluate', 'Apply'] },
  { stem: 'What does constructivism emphasize?', difficulty: 'MEDIUM', choices: ['Information transmission', 'Student construction of knowledge', 'Behavioral conditioning', 'Standardized outcomes'] },
  { stem: 'How can teachers encourage active learning?', difficulty: 'EASY', choices: ['Increased lectures', 'Interactive discussions and activities', 'More reading assignments', 'Individual work only'] },
  { stem: 'What is the purpose of formative assessment?', difficulty: 'MEDIUM', choices: ['Final grading', 'Monitor student progress', 'Punish misconceptions', 'Record grades only'] },
  { stem: 'Which approach is most effective for diverse learners?', difficulty: 'MEDIUM', choices: ['One-size-fits-all', 'Universal Design for Learning', 'Remediation only', 'Advanced only'] },
  { stem: 'What role does prior knowledge play in learning?', difficulty: 'MEDIUM', choices: ['No significance', 'Foundation for new learning', 'Should be ignored', 'Only for experts'] },
  { stem: 'How should lesson objectives be written?', difficulty: 'EASY', choices: ['Vaguely', 'In measurable, specific terms', 'In teacher language only', 'Avoided'] },
  { stem: 'What is the zone of proximal development?', difficulty: 'HARD', choices: ['Area student masters alone', 'Area between current and potential ability', 'Area of failure', 'Area of mastery'] },
  { stem: 'Which teaching method promotes critical thinking most effectively?', difficulty: 'HARD', choices: ['Direct instruction', 'Problem-based learning', 'Passive note-taking', 'Memorization'] },
  { stem: 'How should teachers respond to student errors?', difficulty: 'MEDIUM', choices: ['Ignore them', 'Use as learning opportunities', 'Penalize heavily', 'Move on quickly'] },
  { stem: 'What is the importance of clear instructional delivery?', difficulty: 'EASY', choices: ['No importance', 'Ensures student understanding', 'Wastes time', 'Only for advanced students'] },

  // Educational Psychology (15 MCQs)
  { stem: 'According to Piaget, at what age do children develop concrete operational thinking?', difficulty: 'MEDIUM', choices: ['0-2 years', '2-7 years', '7-11 years', '11+ years'] },
  { stem: 'What is intrinsic motivation?', difficulty: 'EASY', choices: ['External rewards', 'Internal drive to learn', 'Grades', 'Punishment avoidance'] },
  { stem: 'How does Vygotsky\'s social learning theory inform teaching?', difficulty: 'HARD', choices: ['Learning is isolated', 'Learning is social interaction', 'Peers are irrelevant', 'Teachers should lecture only'] },
  { stem: 'What is growth mindset?', difficulty: 'EASY', choices: ['Fixed abilities', 'Belief that abilities can be developed', 'Accepting limitations', 'Natural talent only'] },
  { stem: 'How does stress affect learning?', difficulty: 'MEDIUM', choices: ['Always improves focus', 'Moderate stress aids learning; excessive impairs it', 'No effect', 'Always detrimental'] },
  { stem: 'What is emotional intelligence in classroom context?', difficulty: 'MEDIUM', choices: ['IQ scores', 'Ability to manage emotions and empathize', 'Academic performance', 'Test scores'] },
  { stem: 'How do different learning styles affect instruction?', difficulty: 'HARD', choices: ['Should be strictly separated', 'Should be incorporated flexibly', 'Don\'t matter', 'Only visual matters'] },
  { stem: 'What is the role of attention in learning?', difficulty: 'MEDIUM', choices: ['Irrelevant', 'Essential filter for information', 'Only for adults', 'Not teachable'] },
  { stem: 'How does self-efficacy impact student performance?', difficulty: 'MEDIUM', choices: ['No impact', 'Strongly influences effort and persistence', 'Only for gifted students', 'Irrelevant'] },
  { stem: 'What is the impact of classroom climate on learning?', difficulty: 'EASY', choices: ['No impact', 'Minimal impact', 'Significant impact on engagement and achievement', 'Only for elementary'] },
  { stem: 'How should teachers address stereotype threat?', difficulty: 'HARD', choices: ['Ignore it', 'Create inclusive environment affirming abilities', 'Emphasize differences', 'Lower expectations'] },
  { stem: 'What is attribution theory in educational context?', difficulty: 'HARD', choices: ['How teachers label students', 'How students explain their success/failure', 'Student assignment', 'Grade attribution'] },
  { stem: 'How does peer interaction benefit learning?', difficulty: 'MEDIUM', choices: ['It doesn\'t', 'Promotes cognitive development and social skills', 'Causes distraction only', 'Should be avoided'] },
  { stem: 'What is the significance of feedback timing?', difficulty: 'MEDIUM', choices: ['Timing doesn\'t matter', 'Timely feedback is more effective', 'Delayed feedback is better', 'Feedback is unnecessary'] },
  { stem: 'How do neural pathways develop through learning?', difficulty: 'HARD', choices: ['They don\'t change', 'They form and strengthen through practice', 'They weaken over time', 'Only in young children'] },

  // Curriculum Design (15 MCQs)
  { stem: 'What is backward design in curriculum development?', difficulty: 'MEDIUM', choices: ['Start with assessment', 'Start with activities', 'Start with standards', 'Start with textbooks'] },
  { stem: 'How should learning objectives be aligned?', difficulty: 'MEDIUM', choices: ['Haphazardly', 'With standards, instruction, and assessment', 'Only with standards', 'Not necessary'] },
  { stem: 'What is essential for comprehensive curriculum?', difficulty: 'EASY', choices: ['Textbooks only', 'Balance of content, skills, and dispositions', 'Content only', 'Activities only'] },
  { stem: 'How should curriculum address diversity?', difficulty: 'MEDIUM', choices: ['Ignore differences', 'Incorporate diverse perspectives and content', 'Separate curriculum', 'One-size-fits-all'] },
  { stem: 'What is spiral curriculum?', difficulty: 'MEDIUM', choices: ['Circular classroom layout', 'Revisiting concepts with increasing complexity', 'One-time coverage', 'Random order'] },
  { stem: 'How should interdisciplinary connections be made?', difficulty: 'HARD', choices: ['Avoid them', 'Integrate across subjects meaningfully', 'Superficially link topics', 'Only in early grades'] },
  { stem: 'What role do standards play in curriculum?', difficulty: 'EASY', choices: ['No role', 'Guide learning expectations', 'Limit teaching', 'Are optional'] },
  { stem: 'How should pacing guide curriculum?', difficulty: 'MEDIUM', choices: ['Ignore it', 'Align instruction with realistic timeframes', 'Rush through content', 'Slow unnecessarily'] },
  { stem: 'What is the importance of curriculum coherence?', difficulty: 'MEDIUM', choices: ['No importance', 'Connects concepts logically', 'Creates confusion', 'Unnecessary'] },
  { stem: 'How should 21st-century skills be integrated?', difficulty: 'HARD', choices: ['Separately from content', 'Woven throughout curriculum', 'Only in secondary', 'Not necessary'] },
  { stem: 'What should guide resource selection?', difficulty: 'EASY', choices: ['Availability only', 'Learning objectives and quality', 'Cost only', 'Tradition'] },
  { stem: 'How can curriculum promote critical thinking?', difficulty: 'HARD', choices: ['Memorization-focused', 'Analysis, problem-solving, evaluation tasks', 'Test preparation only', 'Passive learning'] },
  { stem: 'What is culturally relevant pedagogy?', difficulty: 'MEDIUM', choices: ['Ignoring culture', 'Incorporating students\' cultural backgrounds', 'One dominant culture', 'Only in humanities'] },
  { stem: 'How should assessments align with curriculum?', difficulty: 'MEDIUM', choices: ['No alignment needed', 'Directly assess learning objectives', 'Generic tests only', 'Misaligned usually'] },
  { stem: 'What is the role of student voice in curriculum?', difficulty: 'HARD', choices: ['Not important', 'Essential for engagement and relevance', 'Distracting', 'Only for older students'] },

  // Assessment and Evaluation (15 MCQs)
  { stem: 'What distinguishes formative from summative assessment?', difficulty: 'MEDIUM', choices: ['Both are final', 'Formative monitors progress; summative evaluates mastery', 'Opposite timing', 'No difference'] },
  { stem: 'What makes an assessment valid?', difficulty: 'MEDIUM', choices: ['Measures something', 'Accurately measures intended construct', 'Is difficult', 'Is standardized'] },
  { stem: 'What is reliability in assessment?', difficulty: 'MEDIUM', choices: ['Validity measure', 'Consistency of measurement', 'Ease of use', 'Fairness'] },
  { stem: 'How should rubrics be designed?', difficulty: 'EASY', choices: ['Vaguely', 'With clear criteria and performance levels', 'Without student input', 'After grading'] },
  { stem: 'What is authentic assessment?', difficulty: 'MEDIUM', choices: ['Traditional tests only', 'Real-world application of skills', 'Multiple choice only', 'Standardized tests'] },
  { stem: 'How does portfolio assessment benefit students?', difficulty: 'MEDIUM', choices: ['It doesn\'t', 'Shows growth over time', 'Single snapshot', 'Time-consuming only'] },
  { stem: 'What is the purpose of item analysis?', difficulty: 'HARD', choices: ['No purpose', 'Examine item quality and effectiveness', 'Grade papers', 'Create tests'] },
  { stem: 'How should feedback be delivered?', difficulty: 'EASY', choices: ['Infrequent grades', 'Specific, timely, and constructive', 'Negative only', 'Once per term'] },
  { stem: 'What is benchmark assessment?', difficulty: 'MEDIUM', choices: ['Comparison to standards', 'Random testing', 'Unnecessary', 'Only grades'] },
  { stem: 'How should accommodations be provided?', difficulty: 'MEDIUM', choices: ['Never', 'To level playing field fairly', 'Only for disabilities', 'Lower standards'] },
  { stem: 'What is the role of self-assessment?', difficulty: 'MEDIUM', choices: ['No role', 'Develops metacognition', 'Inflates grades', 'Wastes time'] },
  { stem: 'How does assessment inform instruction?', difficulty: 'HARD', choices: ['It doesn\'t', 'Identifies gaps; adjusts teaching', 'Only for grading', 'Not necessary'] },
  { stem: 'What is universal design for assessment?', difficulty: 'HARD', choices: ['Identical assessment', 'Multiple means of demonstration', 'Simplified', 'Segregated'] },
  { stem: 'How should test anxiety be addressed?', difficulty: 'MEDIUM', choices: ['Ignored', 'With preparation and supportive climate', 'By harder tests', 'Not teacher responsibility'] },
  { stem: 'What is standards-based grading?', difficulty: 'HARD', choices: ['Averaging all grades', 'Assessing mastery of standards', 'Curving grades', 'Letter grades only'] },

  // Learning Theories (15 MCQs)
  { stem: 'What is the core principle of behaviorism?', difficulty: 'EASY', choices: ['Internal mental processes', 'Observable behavior shaped by environment', 'Innate knowledge', 'Social interaction'] },
  { stem: 'How does cognitive load theory inform instruction?', difficulty: 'HARD', choices: ['Load more content', 'Manage information to avoid overload', 'Visual only', 'Speed up delivery'] },
  { stem: 'What is the role of schemas in cognition?', difficulty: 'MEDIUM', choices: ['Irrelevant', 'Organized knowledge structures', 'Individual skills', 'Short-term only'] },
  { stem: 'How does situated learning differ from traditional?', difficulty: 'HARD', choices: ['No difference', 'Context and real-world application emphasized', 'Abstract only', 'Individual learning'] },
  { stem: 'What is metacognition and why does it matter?', difficulty: 'MEDIUM', choices: ['Thinking about nothing', 'Thinking about one\'s own thinking', 'Advanced intelligence', 'Age-dependent'] },
  { stem: 'How do cognitive apprenticeships work?', difficulty: 'HARD', choices: ['Observation only', 'Expert models, coaches, scaffolds learning', 'Hands-on only', 'No expertise needed'] },
  { stem: 'What is the spacing effect in learning?', difficulty: 'MEDIUM', choices: ['Close together review', 'Spaced repetition enhances retention', 'Irrelevant', 'Only for short-term'] },
  { stem: 'How does elaboration enhance learning?', difficulty: 'MEDIUM', choices: ['Complicates learning', 'Deeper processing and connection to prior knowledge', 'Time wasted', 'For experts only'] },
  { stem: 'What is the testing effect?', difficulty: 'MEDIUM', choices: ['Tests harm learning', 'Retrieval practice strengthens memory', 'Only for assessments', 'Passive'] },
  { stem: 'How does transfer of learning occur?', difficulty: 'HARD', choices: ['Automatically', 'When knowledge is flexibly learned', 'Never', 'Context-dependent'] },
  { stem: 'What is connectivism in learning?', difficulty: 'HARD', choices: ['Traditional learning', 'Learning as networking in digital age', 'Social media only', 'Outdated theory'] },
  { stem: 'How does self-regulated learning develop?', difficulty: 'HARD', choices: ['Automatically', 'Through explicit instruction and practice', 'Age-dependent', 'Not teachable'] },
  { stem: 'What is incremental vs fixed theory of intelligence?', difficulty: 'MEDIUM', choices: ['Same thing', 'Incremental = growth mindset', 'Fixed = positive', 'No practical difference'] },
  { stem: 'How do emotions affect cognition?', difficulty: 'MEDIUM', choices: ['No effect', 'Significant effect on processing and memory', 'Only negative', 'Irrelevant'] },
  { stem: 'What is the role of examples in learning?', difficulty: 'MEDIUM', choices: ['Harmful', 'Critical for understanding patterns', 'Unnecessary', 'Only for beginners'] },

  // Classroom Management (15 MCQs)
  { stem: 'What is the foundation of effective classroom management?', difficulty: 'EASY', choices: ['Rules and punishment', 'Positive relationships and clear expectations', 'Strict discipline', 'Permissive approach'] },
  { stem: 'How should classroom routines be established?', difficulty: 'EASY', choices: ['Assumed students know them', 'Explicitly taught and practiced', 'Announced once', 'Gradually discovered'] },
  { stem: 'What is the purpose of preventive classroom management?', difficulty: 'MEDIUM', choices: ['No purpose', 'Address issues before they escalate', 'Predict behavior', 'Punish early'] },
  { stem: 'How should restorative practices function?', difficulty: 'MEDIUM', choices: ['Punitive focus', 'Repair harm and build relationships', 'Ignore conflicts', 'Exclusionary'] },
  { stem: 'What role does teacher positioning play?', difficulty: 'MEDIUM', choices: ['No role', 'Proximity influences behavior', 'Stay at desk', 'Wherever'] },
  { stem: 'How should attention-seeking behavior be addressed?', difficulty: 'HARD', choices: ['Ignore always', 'Provide appropriate attention for positive behavior', 'Punish', 'Reinforce'] },
  { stem: 'What is the importance of consistency in management?', difficulty: 'EASY', choices: ['Not important', 'Essential for clarity and fairness', 'Boring', 'Unattainable'] },
  { stem: 'How should escalating behavior be de-escalated?', difficulty: 'HARD', choices: ['Escalate more', 'Stay calm, validate feelings, offer choices', 'Ignore', 'Isolate student'] },
  { stem: 'What is the role of student choice in management?', difficulty: 'MEDIUM', choices: ['Remove choice', 'Empowers and increases responsibility', 'Causes chaos', 'Only for older students'] },
  { stem: 'How should off-task behavior be redirected?', difficulty: 'MEDIUM', choices: ['Ignore', 'Redirect to task clearly', 'Shame publicly', 'Punish'] },
  { stem: 'What is the purpose of classroom meetings?', difficulty: 'EASY', choices: ['Wasted time', 'Address issues, build community', 'Announce rules', 'Complain'] },
  { stem: 'How should environmental factors affect management?', difficulty: 'MEDIUM', choices: ['Not important', 'Organization, lighting, temperature matter', 'Irrelevant', 'Only decoration'] },
  { stem: 'What is the role of expectations in behavior?', difficulty: 'MEDIUM', choices: ['No role', 'Clear, high expectations improve behavior', 'Lowered expectations help', 'Irrelevant'] },
  { stem: 'How should consequences be designed?', difficulty: 'MEDIUM', choices: ['Punitive', 'Logical, proportional, restorative', 'Harsh', 'Arbitrary'] },
  { stem: 'What is the importance of cultural responsiveness in management?', difficulty: 'HARD', choices: ['Not important', 'Recognize cultural differences in behavior', 'One approach fits all', 'Irrelevant'] },

  // Inclusive Education (15 MCQs)
  { stem: 'What is the definition of inclusive education?', difficulty: 'EASY', choices: ['Segregating different learners', 'All students learning together in mainstream', 'Special education only', 'Integration by placement'] },
  { stem: 'What is the purpose of IEPs?', difficulty: 'EASY', choices: ['Segregation', 'Individualized learning plans for students with disabilities', 'General curriculum', 'Punishment'] },
  { stem: 'How should differentiation serve inclusion?', difficulty: 'MEDIUM', choices: ['Make it harder', 'Adjust for all learning needs', 'Only for disabilities', 'Slow everyone down'] },
  { stem: 'What role do assistive technologies play?', difficulty: 'MEDIUM', choices: ['No role', 'Enable access to curriculum', 'For gifted only', 'Special education only'] },
  { stem: 'How should universal design for learning apply?', difficulty: 'MEDIUM', choices: ['Identical instruction', 'Multiple means of representation, action, engagement', 'Complicated', 'Extra work'] },
  { stem: 'What is the importance of peer support?', difficulty: 'MEDIUM', choices: ['Not important', 'Builds community and supports inclusion', 'Unfair', 'Creates cliques'] },
  { stem: 'How should language barriers be addressed?', difficulty: 'MEDIUM', choices: ['Ignored', 'Support with ELL strategies', 'Immersion only', 'Exclude'] },
  { stem: 'What is the role of parent collaboration?', difficulty: 'EASY', choices: ['Unnecessary', 'Essential for student success', 'Teachers know best', 'Burden'] },
  { stem: 'How should gifted students be included?', difficulty: 'MEDIUM', choices: ['Separate them', 'Challenge within inclusive setting', 'Different curriculum', 'No supports needed'] },
  { stem: 'What accommodations benefit learners?', difficulty: 'MEDIUM', choices: ['Lowering standards', 'Providing access without lowering expectations', 'Extra time only', 'Preferential seating'] },
  { stem: 'How should social inclusion be fostered?', difficulty: 'MEDIUM', choices: ['Ignore it', 'Explicitly teach friendship, acceptance', 'Forced interactions', 'Natural process'] },
  { stem: 'What is the benefit of collaborative teaching?', difficulty: 'HARD', choices: ['No benefit', 'Combines expertise for all learners', 'Adds complexity', 'Special ed only'] },
  { stem: 'How should students with anxiety be supported?', difficulty: 'MEDIUM', choices: ['Push through it', 'Understand triggers, provide strategies', 'Exclude from activities', 'Ignore'] },
  { stem: 'What is positive behavior support in inclusion?', difficulty: 'HARD', choices: ['Zero tolerance', 'Preventive system supporting all', 'Reactive', 'Exclusionary'] },
  { stem: 'How should sensory needs be addressed?', difficulty: 'HARD', choices: ['Ignored', 'Accommodated through environment modification', 'Suppressed', 'Special room only'] },

  // Educational Technology (15 MCQs)
  { stem: 'What should guide technology integration?', difficulty: 'EASY', choices: ['Technology for its own sake', 'Learning objectives and pedagogy', 'Latest tools', 'Entertainment'] },
  { stem: 'How can online learning be effective?', difficulty: 'MEDIUM', choices: ['Self-directed always', 'With clear structure and interaction', 'Asynchronous only', 'No engagement'] },
  { stem: 'What is digital citizenship?', difficulty: 'EASY', choices: ['Using computers', 'Responsible digital behavior and etiquette', 'Gaming', 'Online shopping'] },
  { stem: 'How should artificial intelligence in education be used?', difficulty: 'HARD', choices: ['Replace teachers', 'Personalize learning and assist teaching', 'Assess only', 'Entertainment'] },
  { stem: 'What role do learning management systems play?', difficulty: 'MEDIUM', choices: ['No role', 'Organize resources, track progress', 'Only for grading', 'Replace teaching'] },
  { stem: 'How should multimedia enhance learning?', difficulty: 'MEDIUM', choices: ['Distract always', 'Support with design principles', 'Text only', 'Randomly added'] },
  { stem: 'What is computer-based learning\'s advantage?', difficulty: 'MEDIUM', choices: ['None', 'Personalization and immediate feedback', 'Always better', 'Social connection'] },
  { stem: 'How should cybersecurity be taught?', difficulty: 'HARD', choices: ['Not necessary', 'Explicitly as digital literacy', 'Only in tech classes', 'Scaremongering'] },
  { stem: 'What is the role of gamification in learning?', difficulty: 'MEDIUM', choices: ['Always helpful', 'Can increase motivation if aligned to objectives', 'Distraction', 'Only for fun'] },
  { stem: 'How should data privacy be addressed?', difficulty: 'MEDIUM', choices: ['Ignored', 'Protected rigorously', 'Not important', 'Student responsibility'] },
  { stem: 'What makes virtual classrooms effective?', difficulty: 'HARD', choices: ['Real-time only', 'Clear interaction, engagement strategies', 'Lack of interaction', 'Independent work'] },
  { stem: 'How should screen time be balanced?', difficulty: 'EASY', choices: ['More always', 'Purposeful use with breaks', 'Eliminated', 'Unrestricted'] },
  { stem: 'What is the role of social media in education?', difficulty: 'HARD', choices: ['Banned', 'Can engage with digital citizenship', 'Replace instruction', 'For entertainment'] },
  { stem: 'How should adaptive learning work?', difficulty: 'HARD', choices: ['One path for all', 'Adjusts difficulty based on performance', 'Simpler always', 'Harder always'] },
  { stem: 'What is the importance of tech accessibility?', difficulty: 'MEDIUM', choices: ['Not important', 'Essential for all learners', 'For disabilities only', 'Nice to have'] },

  // Professional Development (15 MCQs)
  { stem: 'What is reflective practice in teaching?', difficulty: 'MEDIUM', choices: ['Daydreaming', 'Deliberate analysis of teaching to improve', 'Complaining', 'Repeating past practices'] },
  { stem: 'How should professional learning be structured?', difficulty: 'MEDIUM', choices: ['One-time workshops', 'Sustained, job-embedded, collaborative', 'Individual reading', 'Mandatory only'] },
  { stem: 'What is action research in teaching?', difficulty: 'MEDIUM', choices: ['Academic research', 'Teachers studying their own practice', 'Student research', 'External studies'] },
  { stem: 'How does peer observation benefit teachers?', difficulty: 'MEDIUM', choices: ['Not beneficial', 'Provides ideas, feedback, and collaboration', 'Threatening', 'Evaluation only'] },
  { stem: 'What is the role of mentorship?', difficulty: 'EASY', choices: ['No role', 'Guides development and builds confidence', 'Only for beginners', 'Obsolete'] },
  { stem: 'How should professional goals be set?', difficulty: 'MEDIUM', choices: ['Externally only', 'SMART goals reflecting growth areas', 'Vague intentions', 'Mandatory same goals'] },
  { stem: 'What is a learning community for teachers?', difficulty: 'MEDIUM', choices: ['No purpose', 'Collaborative group advancing shared practice', 'Complaint sessions', 'Socializing'] },
  { stem: 'How should conference attendance benefit teaching?', difficulty: 'EASY', choices: ['No benefit', 'Provides new ideas, networking, inspiration', 'Time away', 'Expensive'] },
  { stem: 'What is the importance of reading in professional development?', difficulty: 'EASY', choices: ['No importance', 'Keeps teachers informed of research', 'Only journals', 'Outdated'] },
  { stem: 'How should evaluation inform development?', difficulty: 'MEDIUM', choices: ['Punitive only', 'Identify growth areas', 'One-time', 'Not connected'] },
  { stem: 'What is the role of lesson study?', difficulty: 'HARD', choices: ['No role', 'Teachers collaboratively plan, observe, refine lessons', 'Same lesson always', 'Individual planning'] },
  { stem: 'How should teachers address their own biases?', difficulty: 'HARD', choices: ['Ignore them', 'Self-awareness and continuous learning', 'Assume none', 'Not necessary'] },
  { stem: 'What is the importance of work-life balance?', difficulty: 'MEDIUM', choices: ['Not important', 'Essential for teacher wellbeing and effectiveness', 'Selfish', 'Work always'] },
  { stem: 'How should leadership opportunities develop teachers?', difficulty: 'HARD', choices: ['Not necessary', 'Builds confidence and effectiveness', 'Only for administrators', 'Additional burden'] },
  { stem: 'What is continuous improvement in schools?', difficulty: 'HARD', choices: ['Constant change', 'Data-driven, collaborative refinement', 'Criticism', 'Never enough'] },

  // Student Wellbeing (15 MCQs)
  { stem: 'What is psychological safety in classrooms?', difficulty: 'EASY', choices: ['Physical safety only', 'Feeling safe to take risks and be authentic', 'No mistakes', 'No structure'] },
  { stem: 'How should stress be managed in schools?', difficulty: 'MEDIUM', choices: ['Ignored', 'With mindfulness, support, realistic expectations', 'Eliminated', 'Accepted as normal'] },
  { stem: 'What is social-emotional learning?', difficulty: 'EASY', choices: ['Only feelings', 'Development of awareness, skills, relationships', 'Separate from academics', 'Soft skills'] },
  { stem: 'How should bullying be prevented?', difficulty: 'MEDIUM', choices: ['Ignored', 'Through awareness, culture, intervention', 'Expected', 'Toughness building'] },
  { stem: 'What role does physical activity play?', difficulty: 'EASY', choices: ['No role', 'Supports physical and mental health', 'Only for sports', 'Excess energy'] },
  { stem: 'How should sleep needs be addressed?', difficulty: 'MEDIUM', choices: ['Not important', 'Critical for learning and health', 'Sleep in class', 'Work at night'] },
  { stem: 'What is the impact of nutrition on learning?', difficulty: 'EASY', choices: ['No impact', 'Significant impact on focus and energy', 'Irrelevant', 'Student responsibility'] },
  { stem: 'How should mental health be supported?', difficulty: 'MEDIUM', choices: ['Not teacher role', 'With awareness, resources, referrals', 'Leave to specialists', 'Ignore'] },
  { stem: 'What is the role of relationships in wellbeing?', difficulty: 'EASY', choices: ['No role', 'Central to student engagement and growth', 'Not important', 'Complication'] },
  { stem: 'How should diversity be celebrated?', difficulty: 'EASY', choices: ['Ignored', 'Through inclusion and affirmation', 'One dominant culture', 'Problematic'] },
  { stem: 'What is the importance of belonging?', difficulty: 'MEDIUM', choices: ['Not important', 'Critical for engagement and success', 'Individual focus', 'Irrelevant'] },
  { stem: 'How should grief and loss be handled?', difficulty: 'HARD', choices: ['Ignored', 'With sensitivity, support, resources', 'Move on quickly', 'Not school role'] },
  { stem: 'What is the role of play in learning?', difficulty: 'MEDIUM', choices: ['Waste of time', 'Supports development and engagement', 'Only for young children', 'Frivolous'] },
  { stem: 'How should substance abuse prevention work?', difficulty: 'MEDIUM', choices: ['Scare tactics only', 'Education, support, clear policies', 'Ignore', 'Punishment'] },
  { stem: 'What is the importance of hope and agency?', difficulty: 'HARD', choices: ['Not important', 'Critical for motivation and perseverance', 'False optimism', 'Unrealistic'] },
];

const SHORT_ANSWER_QUESTIONS = [
  // Short answer questions with answer keys (30 questions across all modules)
  { stem: 'Define pedagogical content knowledge (PCK) and provide an example.', difficulty: 'HARD', answerKey: 'PCK is the knowledge of how to teach a specific subject effectively. Example: A math teacher knowing common misconceptions about fractions and strategies to address them.' },
  { stem: 'Explain how constructivism differs from behaviorism in the classroom.', difficulty: 'HARD', answerKey: 'Behaviorism focuses on observable behavior shaped by environment (rewards/punishments). Constructivism emphasizes students actively building knowledge through experience and interaction.' },
  { stem: 'Describe three strategies for implementing differentiated instruction.', difficulty: 'MEDIUM', answerKey: 'Tiered tasks, flexible grouping, and varied assessment methods. Other examples: modified materials, learning contracts, choice boards.' },
  { stem: 'What are formative assessments and provide two examples.', difficulty: 'MEDIUM', answerKey: 'Ongoing assessments that monitor learning and inform instruction. Examples: exit tickets, class discussions, homework, quizzes, observations.' },
  { stem: 'Explain the zone of proximal development and its instructional implications.', difficulty: 'HARD', answerKey: 'ZPD is the gap between what students can do independently and with assistance. Implies teachers should scaffold tasks slightly beyond current ability.' },
  { stem: 'How does mindset affect student learning and motivation?', difficulty: 'MEDIUM', answerKey: 'Fixed mindset limits effort; growth mindset fosters persistence. Praising effort over ability builds growth mindset and increases motivation.' },
  { stem: 'Describe culturally responsive teaching and its importance.', difficulty: 'MEDIUM', answerKey: 'Teaching that incorporates students\' cultural backgrounds, perspectives, and experiences. Validates identity, increases engagement, and improves outcomes.' },
  { stem: 'Explain bloom\'s taxonomy and its application to curriculum design.', difficulty: 'HARD', answerKey: 'Six levels: Remember, Understand, Apply, Analyze, Evaluate, Create. Used to design learning objectives and assessments that progress from lower to higher order thinking.' },
  { stem: 'What is the relationship between assessment and instruction?', difficulty: 'MEDIUM', answerKey: 'Assessment should directly align with learning objectives and instruction. Data from assessment should inform teaching decisions and adjustments.' },
  { stem: 'How does emotional intelligence influence classroom dynamics?', difficulty: 'MEDIUM', answerKey: 'Teachers with high EI manage emotions better, build stronger relationships, and create supportive climates. Students learn emotional regulation through modeling.' },
  { stem: 'Explain the principle of backward design in lesson planning.', difficulty: 'HARD', answerKey: 'Start with desired learning outcomes, then plan assessments to measure those outcomes, then design activities. Ensures alignment of objectives, assessment, and instruction.' },
  { stem: 'Describe positive behavior support systems and their components.', difficulty: 'MEDIUM', answerKey: 'Systems with clear expectations, positive reinforcement, consistent consequences. Components: universal prevention, targeted interventions, intensive support.' },
  { stem: 'How should inclusion benefit both students with and without disabilities?', difficulty: 'MEDIUM', answerKey: 'Students with disabilities access general curriculum. All students learn from diverse perspectives, develop empathy, and benefit from differentiated instruction.' },
  { stem: 'Explain metacognition and strategies to develop it.', difficulty: 'HARD', answerKey: 'Thinking about one\'s own thinking. Strategies: self-monitoring, self-questioning, reflection prompts, graphic organizers, think-alouds.' },
  { stem: 'How does technology enhance learning when used effectively?', difficulty: 'MEDIUM', answerKey: 'Personalizes learning, provides immediate feedback, enables access, supports collaboration. Must be aligned to pedagogy and learning objectives.' },
  { stem: 'Describe restorative justice practices and their purpose.', difficulty: 'MEDIUM', answerKey: 'Practices that build relationships and repair harm through dialogue. Purposes: address conflict, build community, address underlying issues.' },
  { stem: 'Explain the concept of transfer of learning.', difficulty: 'HARD', answerKey: 'Applying knowledge to new situations. Requires flexible understanding, practice with varied contexts, and explicit connection-making.' },
  { stem: 'How should teachers address their own implicit biases?', difficulty: 'HARD', answerKey: 'Self-awareness, examining beliefs, seeking diverse perspectives, implicit bias training, reflecting on decisions and their impact.' },
  { stem: 'Describe social-emotional learning competencies and their importance.', difficulty: 'MEDIUM', answerKey: 'Self-awareness, self-management, responsible decision-making, relationship skills, social awareness. Important for academic success and wellbeing.' },
  { stem: 'How does formative assessment differ from summative assessment?', difficulty: 'EASY', answerKey: 'Formative: ongoing, diagnostic, informs instruction. Summative: final, evaluative, measures achievement.' },
  { stem: 'Explain the importance of classroom routines and procedures.', difficulty: 'EASY', answerKey: 'Routines reduce confusion and wasted time. Students know expectations, reducing behavior issues and increasing instructional time.' },
  { stem: 'How should universal design for learning be implemented?', difficulty: 'HARD', answerKey: 'Multiple means of representation (how content is presented), action/expression (how students demonstrate learning), engagement (motivating learning).' },
  { stem: 'Describe collaborative learning structures and their benefits.', difficulty: 'MEDIUM', answerKey: 'Think-pair-share, cooperative groups, peer tutoring. Benefits: increases engagement, develops social skills, deepens understanding.' },
  { stem: 'Explain the importance of feedback in learning.', difficulty: 'MEDIUM', answerKey: 'Effective feedback is specific, timely, and actionable. Guides students toward goals, builds confidence, and improves performance.' },
  { stem: 'How should professional development support teacher growth?', difficulty: 'HARD', answerKey: 'Should be ongoing, job-embedded, collaborative, and focused on student outcomes. Includes coaching, mentoring, and opportunities for reflection.' },
  { stem: 'Describe strategies for supporting English language learners.', difficulty: 'MEDIUM', answerKey: 'Sheltered instruction, visual supports, collaborative grouping, L1 support, vocabulary pre-teaching, modified text.' },
  { stem: 'Explain why student wellbeing is essential for learning.', difficulty: 'MEDIUM', answerKey: 'Stress and poor wellbeing impair cognition. Safe, supportive environments enable risk-taking, engagement, and optimal learning.' },
  { stem: 'How does prior knowledge activate influence new learning?', difficulty: 'HARD', answerKey: 'Prior knowledge provides framework for integrating new information. Teachers should assess and activate prior knowledge before instruction.' },
  { stem: 'Describe authentic assessment and its advantages over traditional testing.', difficulty: 'MEDIUM', answerKey: 'Assessment using real-world tasks. Advantages: measures application, increases motivation, provides meaningful feedback.' },
  { stem: 'How should teachers balance standards, curriculum, and student needs?', difficulty: 'HARD', answerKey: 'Standards provide framework; differentiation addresses student needs; curriculum guides instruction. Balance requires flexibility and professional judgment.' },
];

const ESSAY_PROMPTS = [
  {
    stem: 'Discuss how a teacher can effectively balance teacher-centered and student-centered instructional approaches to create an optimal learning environment. Provide specific examples and explain your reasoning.',
    rubricName: 'Instructional Balance',
    criteria: [
      { name: 'Understanding of Approaches', maxPoints: 25, description: 'Clear explanation of teacher-centered and student-centered approaches' },
      { name: 'Integration Strategy', maxPoints: 25, description: 'Logical explanation of how to balance these approaches' },
      { name: 'Specific Examples', maxPoints: 25, description: 'Relevant classroom examples demonstrating the balance' },
      { name: 'Pedagogical Reasoning', maxPoints: 25, description: 'Sound reasoning about why this balance creates optimal learning' },
    ],
  },
  {
    stem: 'Analyze how assessment practices should evolve to support 21st-century skills development. Propose a comprehensive assessment system that includes formative, summative, and authentic assessments.',
    rubricName: 'Assessment System Design',
    criteria: [
      { name: 'Analysis of Current Practice', maxPoints: 20, description: 'Critical analysis of traditional assessment limitations' },
      { name: '21st Century Skills Understanding', maxPoints: 20, description: 'Clear identification and understanding of 21st century skills' },
      { name: 'System Design', maxPoints: 30, description: 'Comprehensive, coherent assessment system proposal' },
      { name: 'Justification', maxPoints: 30, description: 'Strong rationale for proposed system with evidence' },
    ],
  },
  {
    stem: 'Explain the role of cultural responsiveness in creating inclusive classrooms. How can teachers incorporate diverse perspectives while maintaining high academic standards for all students?',
    rubricName: 'Cultural Responsiveness',
    criteria: [
      { name: 'Definition and Importance', maxPoints: 25, description: 'Clear definition and importance of cultural responsiveness' },
      { name: 'Implementation Strategies', maxPoints: 25, description: 'Specific strategies for incorporating diverse perspectives' },
      { name: 'Academic Standards Alignment', maxPoints: 25, description: 'Explanation of maintaining rigor while being responsive' },
      { name: 'Practical Application', maxPoints: 25, description: 'Realistic examples in actual classroom contexts' },
    ],
  },
  {
    stem: 'Develop a professional development plan that would support a teacher in improving their questioning strategies and critical thinking instruction. Include goals, activities, and assessment methods.',
    rubricName: 'Professional Development Plan',
    criteria: [
      { name: 'Goal Setting', maxPoints: 20, description: 'Clear, measurable professional development goals' },
      { name: 'Activity Design', maxPoints: 30, description: 'Well-designed learning activities aligned to goals' },
      { name: 'Implementation Strategy', maxPoints: 25, description: 'Realistic timeline and support mechanisms' },
      { name: 'Evaluation Methods', maxPoints: 25, description: 'Clear methods to assess impact on teaching and student learning' },
    ],
  },
  {
    stem: 'Critique the current state of technology integration in education. Propose research-based guidelines for effective technology use that enhance learning without replacing human interaction.',
    rubricName: 'Technology Integration Analysis',
    criteria: [
      { name: 'Current State Analysis', maxPoints: 25, description: 'Critical analysis of technology integration practices' },
      { name: 'Research Synthesis', maxPoints: 25, description: 'Integration of research on effective technology use' },
      { name: 'Guidelines Development', maxPoints: 25, description: 'Clear, practical guidelines for technology integration' },
      { name: 'Balance and Reasoning', maxPoints: 25, description: 'Sound reasoning about maintaining human interaction' },
    ],
  },
  {
    stem: 'Design a classroom management system that proactively prevents misbehavior while still addressing behavioral concerns in a restorative way. Explain how this system supports student learning.',
    rubricName: 'Classroom Management Design',
    criteria: [
      { name: 'Prevention Strategies', maxPoints: 25, description: 'Clear preventive classroom management strategies' },
      { name: 'Restorative Components', maxPoints: 25, description: 'Integration of restorative practices in the system' },
      { name: 'System Coherence', maxPoints: 25, description: 'Comprehensive, well-organized system design' },
      { name: 'Learning Connection', maxPoints: 25, description: 'Clear explanation of how system supports learning' },
    ],
  },
  {
    stem: 'Analyze how differentiation and universal design for learning (UDL) can be combined to support diverse learners. Provide specific curricular examples.',
    rubricName: 'Differentiation and UDL Integration',
    criteria: [
      { name: 'UDL Principles Understanding', maxPoints: 25, description: 'Clear explanation of UDL principles' },
      { name: 'Differentiation Strategy', maxPoints: 25, description: 'Explanation of differentiation approaches' },
      { name: 'Integration Explanation', maxPoints: 25, description: 'How differentiation and UDL work together' },
      { name: 'Curricular Examples', maxPoints: 25, description: 'Specific, relevant examples across subjects' },
    ],
  },
  {
    stem: 'Discuss the relationship between student wellbeing and academic achievement. Propose a school-wide wellbeing initiative that integrates social-emotional learning with academic content.',
    rubricName: 'Wellbeing and Achievement',
    criteria: [
      { name: 'Research Understanding', maxPoints: 20, description: 'Understanding of research on wellbeing and achievement' },
      { name: 'SEL Integration', maxPoints: 30, description: 'Clear integration of SEL with academic content' },
      { name: 'School-Wide Initiative', maxPoints: 25, description: 'Comprehensive school-wide approach' },
      { name: 'Implementation Feasibility', maxPoints: 25, description: 'Realistic implementation considerations' },
    ],
  },
  {
    stem: 'Evaluate different assessment philosophies (traditional, standards-based, competency-based, and portfolio-based). Which approach best serves student learning and why?',
    rubricName: 'Assessment Philosophy Evaluation',
    criteria: [
      { name: 'Philosophy Descriptions', maxPoints: 20, description: 'Clear description of each assessment philosophy' },
      { name: 'Comparative Analysis', maxPoints: 30, description: 'Thorough comparison of approaches' },
      { name: 'Evidence-Based Argument', maxPoints: 30, description: 'Strong argument supported by research' },
      { name: 'Reasoning Quality', maxPoints: 20, description: 'Sound pedagogical reasoning' },
    ],
  },
  {
    stem: 'Create a comprehensive lesson that demonstrates how to teach students to transfer learning from one context to another. Include content area examples and assessment strategies.',
    rubricName: 'Transfer of Learning Lesson',
    criteria: [
      { name: 'Content Area Selection', maxPoints: 20, description: 'Appropriate and clearly stated content' },
      { name: 'Transfer Strategy', maxPoints: 30, description: 'Clear strategies to promote transfer' },
      { name: 'Multiple Contexts', maxPoints: 25, description: 'Examples showing transfer across contexts' },
      { name: 'Assessment Alignment', maxPoints: 25, description: 'Assessments measuring transfer ability' },
    ],
  },
  {
    stem: 'Propose a method for teachers to monitor and reduce their own biases in educational decision-making. How would you evaluate the effectiveness of this approach?',
    rubricName: 'Bias Reduction Strategy',
    criteria: [
      { name: 'Self-Awareness Method', maxPoints: 25, description: 'Clear method for identifying biases' },
      { name: 'Reduction Strategies', maxPoints: 25, description: 'Practical strategies to reduce bias impact' },
      { name: 'Implementation Plan', maxPoints: 25, description: 'Feasible approach teachers can use regularly' },
      { name: 'Evaluation Method', maxPoints: 25, description: 'Clear evaluation of approach effectiveness' },
    ],
  },
  {
    stem: 'Design a mentoring program that would support early-career teachers\' professional development and improve student outcomes. Include program components, supports, and success indicators.',
    rubricName: 'Mentoring Program Design',
    criteria: [
      { name: 'Program Components', maxPoints: 25, description: 'Clear, well-designed program components' },
      { name: 'Support Structures', maxPoints: 25, description: 'Comprehensive supports for mentee development' },
      { name: 'Student Impact Focus', maxPoints: 25, description: 'Clear connection to student outcome improvement' },
      { name: 'Success Indicators', maxPoints: 25, description: 'Measurable indicators of program success' },
    ],
  },
  {
    stem: 'Analyze the role of questioning in developing critical thinking and higher-order thinking skills. Design a professional development session to help teachers improve their questioning techniques.',
    rubricName: 'Questioning and Critical Thinking',
    criteria: [
      { name: 'Questioning Analysis', maxPoints: 20, description: 'Thorough analysis of questioning\'s role' },
      { name: 'Question Types', maxPoints: 20, description: 'Discussion of different question types and purposes' },
      { name: 'PD Session Design', maxPoints: 30, description: 'Well-designed, practical professional development' },
      { name: 'Teacher Application', maxPoints: 30, description: 'Clear how teachers will apply learning in classrooms' },
    ],
  },
  {
    stem: 'Compare summative and formative assessment approaches. Develop a balanced assessment system that uses both to improve teaching and learning.',
    rubricName: 'Balanced Assessment System',
    criteria: [
      { name: 'Comparison', maxPoints: 20, description: 'Clear comparison of assessment types' },
      { name: 'System Design', maxPoints: 30, description: 'Balanced system design using both approaches' },
      { name: 'Implementation', maxPoints: 25, description: 'How the system would be implemented practically' },
      { name: 'Impact on Teaching/Learning', maxPoints: 25, description: 'How system improves teaching and student learning' },
    ],
  },
  {
    stem: 'Explain how understanding different learning theories informs classroom practice. Select three theories and explain their practical applications.',
    rubricName: 'Learning Theories Application',
    criteria: [
      { name: 'Theory Selection', maxPoints: 20, description: 'Appropriate selection of three learning theories' },
      { name: 'Theory Explanation', maxPoints: 20, description: 'Clear explanation of each theory\'s principles' },
      { name: 'Practical Application', maxPoints: 30, description: 'Specific classroom application examples' },
      { name: 'Comparative Insight', maxPoints: 30, description: 'Analysis of how theories inform different approaches' },
    ],
  },
  {
    stem: 'Develop a comprehensive approach to supporting English language learners in an inclusive classroom. Address linguistic, cultural, and academic needs.',
    rubricName: 'ELL Support Approach',
    criteria: [
      { name: 'Linguistic Supports', maxPoints: 25, description: 'Strategies for language development' },
      { name: 'Cultural Integration', maxPoints: 25, description: 'Incorporation of cultural perspectives' },
      { name: 'Academic Access', maxPoints: 25, description: 'Strategies ensuring academic engagement' },
      { name: 'Inclusivity', maxPoints: 25, description: 'How approach maintains inclusive community' },
    ],
  },
  {
    stem: 'Design an evaluation system for assessing teacher effectiveness that goes beyond standardized test scores and includes multiple measures of impact.',
    rubricName: 'Teacher Evaluation System',
    criteria: [
      { name: 'Beyond Testing', maxPoints: 25, description: 'Clearly moves beyond test scores' },
      { name: 'Multiple Measures', maxPoints: 25, description: 'Includes diverse, valid assessment measures' },
      { name: 'Impact Focus', maxPoints: 25, description: 'Measures meaningful teacher impact' },
      { name: 'Feasibility and Fairness', maxPoints: 25, description: 'System is realistic and fair to implement' },
    ],
  },
  {
    stem: 'Propose a school-wide approach to implementing social-emotional learning that integrates across academic content and supports student mental health.',
    rubricName: 'SEL Integration Approach',
    criteria: [
      { name: 'SEL Framework', maxPoints: 25, description: 'Clear social-emotional learning framework' },
      { name: 'Content Integration', maxPoints: 25, description: 'How SEL integrates across subjects' },
      { name: 'School-Wide Coherence', maxPoints: 25, description: 'Coherent implementation across school' },
      { name: 'Mental Health Support', maxPoints: 25, description: 'Clear mental health support components' },
    ],
  },
  {
    stem: 'Analyze the relationship between classroom climate and student engagement. Design a classroom that fosters engagement and belonging for all learners.',
    rubricName: 'Climate and Engagement Design',
    criteria: [
      { name: 'Climate Analysis', maxPoints: 25, description: 'Analysis of climate\'s effect on engagement' },
      { name: 'Design Elements', maxPoints: 25, description: 'Physical, interpersonal, and instructional design' },
      { name: 'Belonging Strategies', maxPoints: 25, description: 'Specific strategies to foster belonging' },
      { name: 'Inclusivity', maxPoints: 25, description: 'Design ensures all learners feel engaged and belong' },
    ],
  },
  {
    stem: 'Create a data-informed improvement plan that uses assessment data to identify student learning gaps and design targeted interventions.',
    rubricName: 'Data-Informed Improvement Plan',
    criteria: [
      { name: 'Data Analysis', maxPoints: 25, description: 'Thorough analysis of assessment data' },
      { name: 'Gap Identification', maxPoints: 25, description: 'Clear identification of learning gaps' },
      { name: 'Intervention Design', maxPoints: 25, description: 'Targeted, research-based interventions' },
      { name: 'Monitoring Plan', maxPoints: 25, description: 'Plan for monitoring intervention effectiveness' },
    ],
  },
  {
    stem: 'Propose a comprehensive approach to implementing social-emotional learning in elementary classrooms. How would you assess SEL competencies?',
    rubricName: 'Elementary SEL Implementation',
    criteria: [
      { name: 'SEL Framework', maxPoints: 25, description: 'Clear understanding of SEL competencies for elementary' },
      { name: 'Implementation Strategy', maxPoints: 25, description: 'Practical strategies for classroom integration' },
      { name: 'Assessment Methods', maxPoints: 25, description: 'Valid and age-appropriate assessment approaches' },
      { name: 'Integration Plan', maxPoints: 25, description: 'How SEL integrates with academic content' },
    ],
  },
  {
    stem: 'Design a professional learning community structure for teachers focused on improving instructional practices. Include meeting agendas and success indicators.',
    rubricName: 'PLC Design',
    criteria: [
      { name: 'Structure Design', maxPoints: 25, description: 'Clear, purposeful PLC structure' },
      { name: 'Meeting Framework', maxPoints: 25, description: 'Detailed meeting agendas and protocols' },
      { name: 'Focus Area', maxPoints: 25, description: 'Specific focus on instructional improvement' },
      { name: 'Success Metrics', maxPoints: 25, description: 'Measurable indicators of effectiveness' },
    ],
  },
  {
    stem: 'Analyze the impact of cognitive load on learning. Design an instructional unit that manages cognitive load while building complex thinking.',
    rubricName: 'Cognitive Load Management',
    criteria: [
      { name: 'Cognitive Load Theory', maxPoints: 25, description: 'Thorough understanding of cognitive load principles' },
      { name: 'Unit Design', maxPoints: 25, description: 'Instruction designed to manage load effectively' },
      { name: 'Complexity Building', maxPoints: 25, description: 'Progression toward complex thinking' },
      { name: 'Application', maxPoints: 25, description: 'Realistic application in classroom context' },
    ],
  },
  {
    stem: 'Propose strategies for developing cultural competence in educators and integrating it into curriculum. Address both attitudes and practices.',
    rubricName: 'Cultural Competence Development',
    criteria: [
      { name: 'Competence Definition', maxPoints: 20, description: 'Clear definition of cultural competence' },
      { name: 'Educator Development', maxPoints: 30, description: 'Strategies for developing educator cultural competence' },
      { name: 'Curriculum Integration', maxPoints: 30, description: 'How to integrate into curriculum meaningfully' },
      { name: 'Practical Application', maxPoints: 20, description: 'Realistic classroom examples' },
    ],
  },
  {
    stem: 'Create an evaluation framework for school-wide initiatives aimed at improving student outcomes. Include data sources and analysis methods.',
    rubricName: 'Initiative Evaluation Framework',
    criteria: [
      { name: 'Framework Design', maxPoints: 25, description: 'Comprehensive evaluation framework' },
      { name: 'Data Sources', maxPoints: 25, description: 'Multiple, relevant data sources' },
      { name: 'Analysis Methods', maxPoints: 25, description: 'Rigorous analysis and interpretation methods' },
      { name: 'Actionability', maxPoints: 25, description: 'How findings inform improvement decisions' },
    ],
  },
  {
    stem: 'Analyze the relationship between formative assessment and student self-regulation. Design a system that develops both simultaneously.',
    rubricName: 'Formative Assessment and Self-Regulation',
    criteria: [
      { name: 'Relationship Analysis', maxPoints: 25, description: 'Clear analysis of assessment-self-regulation connection' },
      { name: 'System Design', maxPoints: 25, description: 'Integrated system supporting both outcomes' },
      { name: 'Student Agency', maxPoints: 25, description: 'How system develops student ownership' },
      { name: 'Implementation Strategy', maxPoints: 25, description: 'Practical implementation approach' },
    ],
  },
  {
    stem: 'Propose an inclusive assessment system that accommodates diverse learners while maintaining rigor and validity. Address potential bias issues.',
    rubricName: 'Inclusive Assessment System',
    criteria: [
      { name: 'System Comprehensiveness', maxPoints: 25, description: 'Accommodations for diverse learner needs' },
      { name: 'Rigor Maintenance', maxPoints: 25, description: 'How system maintains academic rigor' },
      { name: 'Validity and Reliability', maxPoints: 25, description: 'How validity is ensured across accommodations' },
      { name: 'Bias Consideration', maxPoints: 25, description: 'Strategies to reduce and address bias' },
    ],
  },
  {
    stem: 'Design a teacher evaluation system that emphasizes growth and development while also providing accountability. Balance formative and summative approaches.',
    rubricName: 'Balanced Teacher Evaluation',
    criteria: [
      { name: 'Growth Focus', maxPoints: 25, description: 'Clear emphasis on teacher development' },
      { name: 'Accountability Measures', maxPoints: 25, description: 'Meaningful accountability components' },
      { name: 'Formative-Summative Balance', maxPoints: 25, description: 'Well-balanced approach to evaluation' },
      { name: 'Fairness and Support', maxPoints: 25, description: 'System is fair and supportive for all teachers' },
    ],
  },
  {
    stem: 'Analyze how mastery-based progression differs from time-based grading. Design a transition approach for schools moving toward mastery-based systems.',
    rubricName: 'Mastery-Based Progression',
    criteria: [
      { name: 'Systems Comparison', maxPoints: 20, description: 'Thorough comparison of grading systems' },
      { name: 'Advantages Analysis', maxPoints: 30, description: 'Clear advantages of mastery-based approach' },
      { name: 'Transition Plan', maxPoints: 30, description: 'Realistic, phased transition approach' },
      { name: 'Implementation Challenges', maxPoints: 20, description: 'Addresses potential challenges and solutions' },
    ],
  },
  {
    stem: 'Create a comprehensive strategy for preventing teacher burnout while maintaining high standards for student learning. Address systemic and individual factors.',
    rubricName: 'Teacher Wellbeing Strategy',
    criteria: [
      { name: 'Problem Understanding', maxPoints: 25, description: 'Understanding of teacher burnout causes' },
      { name: 'Systemic Factors', maxPoints: 25, description: 'Strategies addressing organizational/systemic issues' },
      { name: 'Individual Support', maxPoints: 25, description: 'Strategies supporting individual teacher wellbeing' },
      { name: 'Standards Maintenance', maxPoints: 25, description: 'How strategy maintains student learning standards' },
    ],
  },
];

async function main() {
  console.log('Starting database seeding...');

  try {
    // Clean existing data
    console.log('Cleaning existing data...');
    await prisma.examQuestion.deleteMany();
    await prisma.attemptAnswer.deleteMany();
    await prisma.attempt.deleteMany();
    await prisma.result.deleteMany();
    await prisma.examModuleMapping.deleteMany();
    await prisma.exam.deleteMany();
    await prisma.rubricCriterion.deleteMany();
    await prisma.gradingRubric.deleteMany();
    await prisma.questionChoice.deleteMany();
    await prisma.question.deleteMany();
    await prisma.lesson.deleteMany();
    await prisma.learningProgress.deleteMany();
    await prisma.moduleCompletionStatus.deleteMany();
    await prisma.module.deleteMany();
    await prisma.notification.deleteMany();
    await prisma.user.deleteMany();

    // Create modules
    console.log('Creating 10 pedagogy modules...');
    const modules = await Promise.all(
      Object.entries(MODULE_SLUGS).map(([key, slug]) =>
        prisma.module.create({
          data: {
            slug,
            title: MODULE_TITLES[key as keyof typeof MODULE_SLUGS],
            description: MODULE_DESCRIPTIONS[key as keyof typeof MODULE_SLUGS],
            objectives: MODULE_OBJECTIVES[key as keyof typeof MODULE_SLUGS],
            position: Object.keys(MODULE_SLUGS).indexOf(key),
          },
        })
      )
    );

    console.log(`✓ Created ${modules.length} modules`);

    // Create lessons for each module
    console.log('Creating lessons for each module...');
    const lessonPromises = modules.map((module, idx) =>
      Promise.all([
        prisma.lesson.create({
          data: {
            moduleId: module.id,
            title: `${module.title} - Fundamentals`,
            contentOutline: `## Introduction to ${module.title}\n\n### Key Concepts\n- Core principles and foundational knowledge\n- Historical context and evolution\n- Current best practices\n\n### Learning Resources\n- Textbook chapters\n- Video tutorials\n- Case studies`,
            resources: [
              `https://example.com/lesson/${idx + 1}/resource1`,
              `https://example.com/lesson/${idx + 1}/resource2`,
              `https://example.com/lesson/${idx + 1}/resource3`,
            ],
            position: 0,
          },
        }),
        prisma.lesson.create({
          data: {
            moduleId: module.id,
            title: `${module.title} - Advanced Topics`,
            contentOutline: `## Advanced Concepts in ${module.title}\n\n### Key Topics\n- Critical analysis and evaluation\n- Research and evidence\n- Real-world applications\n\n### Learning Activities\n- Discussion forums\n- Research projects\n- Reflective writing`,
            resources: [
              `https://example.com/lesson/${idx + 1}/resource4`,
              `https://example.com/lesson/${idx + 1}/resource5`,
            ],
            position: 1,
          },
        }),
      ])
    );

    await Promise.all(lessonPromises.flat());
    console.log('✓ Created lessons for all modules');

    // Create MCQ questions
    console.log('Creating 150 MCQ questions...');
    const mcqQuestions = [];
    for (let i = 0; i < MCQ_QUESTIONS.length; i++) {
      const q = MCQ_QUESTIONS[i];
      const question = await prisma.question.create({
        data: {
          type: 'MCQ',
          difficulty: q.difficulty as 'EASY' | 'MEDIUM' | 'HARD',
          stem: q.stem,
          explanation: `This is the detailed explanation for: ${q.stem}`,
          position: i,
        },
      });

      // Create choices
      const choices = await Promise.all(
        q.choices.map((choice, idx) =>
          prisma.questionChoice.create({
            data: {
              questionId: question.id,
              text: choice,
              position: idx,
            },
          })
        )
      );

      // Set correct choice (first choice is correct for simplicity)
      await prisma.question.update({
        where: { id: question.id },
        data: { correctChoice: choices[0].id },
      });

      mcqQuestions.push(question);
    }

    console.log(`✓ Created ${mcqQuestions.length} MCQ questions`);

    // Create SHORT answer questions
    console.log('Creating 30 short answer questions...');
    const shortQuestions = [];
    for (let i = 0; i < SHORT_ANSWER_QUESTIONS.length; i++) {
      const q = SHORT_ANSWER_QUESTIONS[i];
      const question = await prisma.question.create({
        data: {
          type: 'SHORT',
          difficulty: q.difficulty as 'EASY' | 'MEDIUM' | 'HARD',
          stem: q.stem,
          answerKey: q.answerKey,
          explanation: `Model answer: ${q.answerKey}`,
          position: i,
        },
      });
      shortQuestions.push(question);
    }

    console.log(`✓ Created ${shortQuestions.length} short answer questions`);

    // Create ESSAY questions with rubrics
    console.log('Creating 30 essay questions with rubrics...');
    const essayQuestions = [];
    for (let i = 0; i < ESSAY_PROMPTS.length; i++) {
      const q = ESSAY_PROMPTS[i];
      const question = await prisma.question.create({
        data: {
          type: 'ESSAY',
          difficulty: 'HARD',
          stem: q.stem,
          explanation: `This essay prompt assesses synthesis and application of pedagogical principles.`,
          position: i,
        },
      });

      // Create rubric
      const rubric = await prisma.gradingRubric.create({
        data: {
          questionId: question.id,
          criteria: {
            create: q.criteria.map((c, idx) => ({
              name: c.name,
              maxPoints: c.maxPoints,
              description: c.description,
              position: idx,
            })),
          },
        },
      });

      essayQuestions.push(question);
    }

    console.log(`✓ Created ${essayQuestions.length} essay questions with rubrics`);

    // Create mock exams
    console.log('Creating mock exams...');
    const exams = [];
    for (const config of MOCK_EXAM_CONFIGS) {
      const exam = await prisma.exam.create({
        data: {
          title: config.title,
          description: config.description,
          isMockExam: true,
          duration: config.duration,
          passingScore: 60,
        },
      });

      // Add module mappings
      const relatedModules = modules.filter((m) =>
        config.modules.some((cm) => cm === m.slug)
      );

      await Promise.all(
        relatedModules.map((m) =>
          prisma.examModuleMapping.create({
            data: {
              examId: exam.id,
              moduleId: m.id,
            },
          })
        )
      );

      // Add questions to exam
      let position = 0;

      // Add MCQs
      const selectedMCQs = mcqQuestions.slice(
        0,
        config.questionCount.MCQ
      );
      for (const q of selectedMCQs) {
        await prisma.examQuestion.create({
          data: {
            examId: exam.id,
            questionId: q.id,
            position,
          },
        });
        position++;
      }

      // Add SHORT questions
      const selectedShort = shortQuestions.slice(
        0,
        config.questionCount.SHORT
      );
      for (const q of selectedShort) {
        await prisma.examQuestion.create({
          data: {
            examId: exam.id,
            questionId: q.id,
            position,
          },
        });
        position++;
      }

      // Add ESSAY questions
      const selectedEssay = essayQuestions.slice(
        0,
        config.questionCount.ESSAY
      );
      for (const q of selectedEssay) {
        await prisma.examQuestion.create({
          data: {
            examId: exam.id,
            questionId: q.id,
            position,
          },
        });
        position++;
      }

      exams.push(exam);
    }

    console.log(`✓ Created ${exams.length} mock exams with mixed question types`);

    // Create sample users
    console.log('Creating sample users...');
    const sampleUser = await prisma.user.create({
      data: {
        email: 'learner@example.com',
        name: 'Sample Learner',
        password: 'hashed_password', // In production, hash this
        role: 'LEARNER',
      },
    });

    const adminUser = await prisma.user.create({
      data: {
        email: 'admin@example.com',
        name: 'Administrator',
        password: 'hashed_password',
        role: 'ADMIN',
      },
    });

    console.log('✓ Created sample users');

    console.log('\n✅ Database seeding completed successfully!');
    console.log(`
Summary:
- 10 pedagogy modules created
- Lessons created for each module
- 150 MCQ questions with choices
- 30 short answer questions
- 30 essay questions with grading rubrics
- 2 comprehensive mock exams (60 questions each, mixed types)
- Sample user accounts
    `);
  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
