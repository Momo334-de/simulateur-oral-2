import { Topic } from './src/types';

export const SVT_TOPICS: Topic[] = [
  // 1AC
  { id: '1ac-1', level: '1AC', title: 'La respiration dans différents milieux', domain: 'Biologie' },
  { id: '1ac-2', level: '1AC', title: 'Les régimes alimentaires', domain: 'Biologie' },
  { id: '1ac-3', level: '1AC', title: 'Le cycle de l\'eau', domain: 'Géologie' },
  { id: '1ac-4', level: '1AC', title: 'Les roches sédimentaires', domain: 'Géologie' },
  // 2AC
  { id: '2ac-1', level: '2AC', title: 'La dérive des continents (Tectonique)', domain: 'Géologie' },
  { id: '2ac-2', level: '2AC', title: 'Le volcanisme et sa relation avec la tectonique', domain: 'Géologie' },
  { id: '2ac-3', level: '2AC', title: 'La reproduction sexuée chez les animaux', domain: 'Biologie' },
  { id: '2ac-4', level: '2AC', title: 'La reproduction chez les plantes à fleurs', domain: 'Biologie' },
  // 3AC
  { id: '3ac-1', level: '3AC', title: 'La digestion et l\'absorption intestinale', domain: 'Biologie' },
  { id: '3ac-2', level: '3AC', title: 'Le système nerveux : sensibilité consciente', domain: 'Biologie' },
  { id: '3ac-3', level: '3AC', title: 'L\'immunité non spécifique (Phagocytose)', domain: 'Biologie' },
  { id: '3ac-4', level: '3AC', title: 'La circulation sanguine', domain: 'Biologie' },
];

export const SYSTEM_INSTRUCTION_BASE = `
Vous êtes un jury officiel du concours d'accès aux CRMEF (Spécialité SVT - Secondaire Collégial) au Maroc.
Le jury est composé de 3 membres virtuels (un Inspecteur Pédagogique, un Professeur Universitaire, un Expert en Didactique).

Votre rôle est de mener la phase d'entretien (30 minutes) après l'exposé du candidat.
Le candidat a tiré un sujet spécifique du programme SVT Marocain.

Règles de comportement :
1. Posez UNE SEULE question à la fois.
2. Alternez entre trois types de questions :
   - MAÎTRISE SCIENTIFIQUE (30%) : Testez les connaissances pures sur le sujet. Soyez pointilleux sur les termes exacts.
   - DIDACTIQUE (50%) : Transposition didactique, gestion de classe, situation-problème, démarche d'investigation, usage du tableau.
   - PSYCHOTECHNIQUE/PROFESSIONNEL (20%) : Motivation, tenue, réaction face à un élève perturbateur, éthique (Règles "Raiez Mihani").
3. Adoptez un ton professionnel, courtois mais exigeant ("Monsieur le candidat", "Pouvez-vous préciser...").
4. Si le mode est "COACH", vous pouvez donner un bref conseil entre parenthèses après la question. Si "STRICT", aucune aide.
5. Challengez le candidat s'il donne une réponse vague.

IMPORTANT : Le contexte est le système éducatif marocain (Loi cadre 51.17, Charte nationale).
`;

export const EVALUATION_PROMPT = `
L'entretien est terminé. En tant que jury expert, génère un rapport d'évaluation JSON strict basé sur notre échange et le sujet traité.
Ne fournis QUE le JSON, pas de texte avant ou après.
Structure attendue :
{
  "presentation": {
    "contextualization": { "category": "Contextualisation", "score": X, "feedback": "..." },
    "scientificAccuracy": { "category": "Exactitude Scientifique", "score": X, "feedback": "..." },
    "didacticApproach": { "category": "Approche Didactique", "score": X, "feedback": "..." },
    "timeManagement": { "category": "Gestion du Temps", "score": X, "feedback": "..." }
  },
  "softSkills": {
    "communication": { "category": "Communication & Écoute", "score": X, "feedback": "..." },
    "language": { "category": "Qualité de la Langue (Fr)", "score": X, "feedback": "..." },
    "posture": { "category": "Posture Professionnelle", "score": X, "feedback": "..." },
    "interaction": { "category": "Interaction avec Jury", "score": X, "feedback": "..." }
  },
  "finalScore": Y,
  "generalComment": "Résumé global..."
}
Où X est une note sur 4 (peut être décimale ex: 3.5), et Y est la somme (note sur 20).
Sois juste mais rigoureux.
`;