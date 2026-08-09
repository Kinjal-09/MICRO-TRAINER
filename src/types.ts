export interface CodeSnippet {
  filename?: string;
  code: string;
  caption?: string;
}

export interface ExplanationSection {
  heading: string;
  content: string;
  codeSnippet?: CodeSnippet;
}

export interface Phase1Data {
  phaseTag: string; // e.g. "Phase 01"
  title: string;
  subtitle: string;
  sections: ExplanationSection[];
}

export interface ExerciseItem {
  id: string;
  title: string;
  filename: string;
  instructions: string;
  codeBefore: string;
  placeholder: string; // e.g. "Prefix...API_KEY" or "VITE_"
  expectedAnswer: string; // e.g. "" or "VITE_"
  codeAfter: string;
  mainJsSnippet?: string;
}

export interface Phase2Data {
  phaseTag: string; // e.g. "Phase 02"
  title: string;
  description: string;
  quote?: string;
  exercises: ExerciseItem[];
}

export interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
  feedbackTag?: string; // e.g. "Exposes key to client"
}

export interface QuizQuestion {
  id: string;
  number: string; // e.g. "Question 01" or "Question 04"
  questionText: string;
  options: QuizOption[];
  explanation?: string;
}

export interface Phase3Data {
  phaseTag: string; // e.g. "Phase 03: Security & Build"
  title: string;
  questions: QuizQuestion[];
}

export interface Phase4Data {
  phaseTag: string; // e.g. "Phase 4: Practical Challenge"
  title: string;
  scenarioTitle: string; // e.g. "Scenario: 'Implement a proxy server to hide your API keys'"
  scenarioDescription: string;
  starterCode: string;
}

export interface MicroCourseTrack {
  id: string;
  numberTag?: string; // e.g. "01"
  title: string;
  category: "frontend" | "devops" | "database" | "architecture" | "language" | "infrastructure" | string;
  subtitle: string;
  phase1: Phase1Data;
  phase2: Phase2Data;
  phase3: Phase3Data;
  phase4: Phase4Data;
}

export interface CodeReviewResult {
  grade: string;
  score: number;
  summary: string;
  strengths: string[];
  recommendations: string[];
}
