import type { User, Module, Lesson, Notification, AnalyticsData, Question } from '../types';

export const mockUser: User = {
  id: '1',
  email: 'learner@example.com',
  firstName: 'Sarah',
  lastName: 'Benani',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
  role: 'learner',
  proficiencyLevel: 65,
  createdAt: new Date().toISOString(),
};

export const mockModules: Module[] = [
  {
    id: 'm1',
    title: 'Introduction à la Biologie Cellulaire',
    description: 'Découvrez les fondamentaux de la structure et fonction cellulaire',
    coverImage: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=400',
    difficulty: 'beginner',
    estimatedDuration: 240,
    lessonsCount: 8,
    completionRate: 75,
    enrolled: true,
    tags: ['Biologie', 'Cellule', 'Débutant'],
  },
  {
    id: 'm2',
    title: 'Génétique et Hérédité',
    description: 'Explorez les mécanismes de transmission des caractères héréditaires',
    coverImage: 'https://images.unsplash.com/photo-1628595351029-c2bf17511435?w=400',
    difficulty: 'intermediate',
    estimatedDuration: 360,
    lessonsCount: 12,
    completionRate: 25,
    enrolled: true,
    tags: ['Génétique', 'ADN', 'Intermédiaire'],
  },
  {
    id: 'm3',
    title: 'Géologie et Tectonique des Plaques',
    description: 'Comprenez la dynamique interne de la Terre',
    coverImage: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=400',
    difficulty: 'intermediate',
    estimatedDuration: 300,
    lessonsCount: 10,
    completionRate: 0,
    enrolled: false,
    tags: ['Géologie', 'Tectonique', 'Sciences de la Terre'],
  },
  {
    id: 'm4',
    title: 'Écosystèmes et Biodiversité',
    description: 'Étudiez les interactions entre organismes et leur environnement',
    coverImage: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=400',
    difficulty: 'advanced',
    estimatedDuration: 420,
    lessonsCount: 15,
    completionRate: 0,
    enrolled: false,
    tags: ['Écologie', 'Biodiversité', 'Avancé'],
  },
];

export const mockLesson: Lesson = {
  id: 'l1',
  moduleId: 'm1',
  title: 'Structure de la Cellule',
  description: 'Anatomie et organisation de la cellule eucaryote',
  order: 1,
  duration: 30,
  theory: `# Structure de la Cellule

## Introduction
La cellule est l'unité fondamentale de la vie. Toutes les cellules eucaryotes partagent une organisation commune avec plusieurs organites spécialisés.

## Composants Principaux

### 1. Membrane Plasmique
- Bicouche phospholipidique
- Protéines membranaires
- Contrôle des échanges

### 2. Noyau
- Contient l'ADN
- Enveloppe nucléaire
- Nucléole

### 3. Cytoplasme
- Cytosol
- Organites
- Cytosquelette

## Organites Importants

### Mitochondries
Centrales énergétiques de la cellule, produisant l'ATP.

### Réticulum Endoplasmique
- RE rugueux : synthèse protéique
- RE lisse : métabolisme lipidique

### Appareil de Golgi
Modification et tri des protéines.

## Conclusion
La compréhension de la structure cellulaire est essentielle pour comprendre les processus biologiques.`,
  resources: [
    {
      id: 'r1',
      type: 'video',
      title: 'Animation 3D de la Cellule',
      url: 'https://www.youtube.com/watch?v=URUJD5NEXC8',
      thumbnail: 'https://img.youtube.com/vi/URUJD5NEXC8/mqdefault.jpg',
    },
    {
      id: 'r2',
      type: 'pdf',
      title: 'Schémas Annotés',
      url: '/resources/cell-structure.pdf',
    },
    {
      id: 'r3',
      type: 'link',
      title: 'Atlas Interactif',
      url: 'https://cellxplorer.org',
    },
  ],
  completed: false,
  questions: [
    {
      id: 'q1',
      type: 'mcq',
      question: 'Quel organite est responsable de la production d\'ATP ?',
      points: 2,
      options: [
        { id: 'a', text: 'Ribosome' },
        { id: 'b', text: 'Mitochondrie' },
        { id: 'c', text: 'Golgi' },
        { id: 'd', text: 'Lysosome' },
      ],
      correctAnswer: 'b',
      explanation: 'Les mitochondries sont les centrales énergétiques de la cellule.',
    },
    {
      id: 'q2',
      type: 'short-answer',
      question: 'Nommez trois composants de la membrane plasmique.',
      points: 3,
      sampleAnswer: 'Phospholipides, protéines membranaires, cholestérol',
    },
  ],
};

export const mockNotifications: Notification[] = [
  {
    id: 'n1',
    type: 'achievement',
    title: 'Nouveau Badge !',
    message: 'Vous avez complété 5 leçons cette semaine',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    read: false,
  },
  {
    id: 'n2',
    type: 'info',
    title: 'Nouveau Module',
    message: 'Un nouveau module sur l\'évolution est disponible',
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    read: false,
  },
  {
    id: 'n3',
    type: 'success',
    title: 'Test Réussi',
    message: 'Score: 18/20 - Génétique Chapitre 2',
    timestamp: new Date(Date.now() - 86400000).toISOString(),
    read: true,
    actionUrl: '/results/test-123',
  },
];

export const mockAnalytics: AnalyticsData = {
  totalStudyTime: 1250,
  completedModules: 3,
  averageScore: 82,
  currentStreak: 7,
  scoreHistory: [
    { date: '2024-01-01', score: 75 },
    { date: '2024-01-08', score: 78 },
    { date: '2024-01-15', score: 82 },
    { date: '2024-01-22', score: 85 },
    { date: '2024-01-29', score: 88 },
  ],
  moduleProgress: [
    { moduleId: 'm1', progress: 75 },
    { moduleId: 'm2', progress: 25 },
    { moduleId: 'm3', progress: 0 },
  ],
  weakAreas: [
    { topic: 'Génétique', score: 68 },
    { topic: 'Écologie', score: 72 },
    { topic: 'Biochimie', score: 75 },
  ],
};

export const mockQuestions: Question[] = [
  {
    id: 'q1',
    type: 'mcq',
    question: 'Quelle est la principale fonction de la mitochondrie ?',
    points: 2,
    options: [
      { id: 'a', text: 'Synthèse protéique' },
      { id: 'b', text: 'Production d\'énergie (ATP)' },
      { id: 'c', text: 'Stockage de l\'information génétique' },
      { id: 'd', text: 'Digestion cellulaire' },
    ],
    correctAnswer: 'b',
  },
  {
    id: 'q2',
    type: 'mcq',
    question: 'Combien de chromosomes possède une cellule humaine normale ?',
    points: 1,
    options: [
      { id: 'a', text: '23' },
      { id: 'b', text: '44' },
      { id: 'c', text: '46' },
      { id: 'd', text: '48' },
    ],
    correctAnswer: 'c',
  },
  {
    id: 'q3',
    type: 'short-answer',
    question: 'Définissez la photosynthèse en une phrase.',
    points: 3,
    sampleAnswer: 'La photosynthèse est le processus par lequel les plantes convertissent la lumière solaire en énergie chimique.',
  },
  {
    id: 'q4',
    type: 'essay',
    question: 'Expliquez le rôle du noyau cellulaire et ses principaux composants.',
    points: 5,
    sampleAnswer: 'Le noyau cellulaire est le centre de contrôle de la cellule. Il contient l\'ADN organisé en chromosomes, est délimité par une enveloppe nucléaire, et contient le nucléole où sont fabriqués les ribosomes.',
  },
];
