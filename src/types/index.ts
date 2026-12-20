export type LevelId = 'beginner' | 'intermediate' | 'advanced';

export type CaseCategory =
  | 'everyday'
  | 'business'
  | 'politics'
  | 'sports'
  | 'technology';

export type CaseEvidenceType =
  | 'Documented Historical Event'
  | 'Empirical Study'
  | 'Theoretical Illustration';

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface MiniMatrix {
  playerA: string;
  playerB: string;
  strategiesA: string[];
  strategiesB: string[];
  payoffs: [number, number][][]; // [row][col] => [payoffA, payoffB]
  caption?: string;
}

export interface Concept {
  id: string;
  slug: string;
  title: string;
  level: LevelId;
  tagline: string;
  readingMinutes: number;
  eli5: string;
  simpleExplanation: string;
  detailedExplanation: string;
  mathFormula?: string;
  assumptions: string[];
  limitations: string;
  realWorldApps: string[];
  simulatorId?: SimulatorId;
  miniMatrix?: MiniMatrix;
  quiz: QuizQuestion;
  relatedSlugs: string[];
  referenceIds: string[];
}

export interface RealWorldCase {
  id: string;
  title: string;
  category: CaseCategory;
  evidenceType: CaseEvidenceType;
  yearOrEra: string;
  subtitle: string;
  whatHappened: string;
  players: string[];
  choicesAvailable: string[];
  incentives: string;
  possibleOutcomes: string[];
  gameTheoryConcept: string;
  relatedConceptSlugs: string[];
  whatCouldBeDifferent: string;
  broaderLesson: string;
  referenceIds?: string[];
  featured?: boolean;
}

export interface DailyChallenge {
  id: string;
  title: string;
  category: CaseCategory;
  scenario: string;
  question: string;
  options: {
    label: string;
    description: string;
  }[];
  optimalIndex: number;
  conceptName: string;
  conceptSlug: string;
  theoreticalExplanation: string;
  possibleOutcomes: string;
  strategicReasoning: string;
}

export interface PredictScenario {
  id: string;
  title: string;
  domain: string;
  setup: string;
  options: string[];
  correctIndex: number;
  whatActuallyHappened: string;
  strategicMechanism: string;
  conceptSlug: string;
  lesson: string;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  category: LevelId;
  shortDef: string;
  formalDef: string;
  example: string;
  conceptSlug?: string;
}

export interface ReferenceItem {
  id: string;
  authors: string;
  year: string;
  title: string;
  publication: string;
  url: string;
  category: 'Nobel Prize' | 'University Course' | 'Encyclopedia' | 'Seminal Paper' | 'Book';
  summary: string;
}

export type SimulatorId =
  | 'prisoners-dilemma'
  | 'strategy-lab'
  | 'business-strategy'
  | 'international-relations'
  | 'cricket-strategy'
  | 'build-your-own'
  | 'daily-challenge'
  | 'predict-outcome';

export interface CustomGame {
  id: string;
  name: string;
  playerA: string;
  playerB: string;
  strategiesA: string[];
  strategiesB: string[];
  payoffs: [number, number][][];
  createdAt: string;
}

export interface UserProgress {
  completedConcepts: string[];
  bookmarkedConcepts: string[];
  favoriteConcepts: string[];
  quizScores: Record<string, boolean>;
  completedChallenges: Record<string, number>;
  completedPredictions: Record<string, number>;
  savedCustomGames: CustomGame[];
  dailyStreak: number;
  lastActiveDate: string;
}
