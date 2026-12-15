export type PageId =
  | 'home'
  | 'admin'
  | 'student'
  | 'lessons'
  | 'classroom'
  | 'whiteboard'
  | 'library'
  | 'visual-studio'
  | 'notes'
  | 'flashcards'
  | 'practice'
  | 'exams'
  | 'progress'
  | 'content-studio'
  | 'ai-settings'
  | 'app-settings'

export type AccentTone = 'violet' | 'cyan' | 'pink' | 'gold'

export interface Subject {
  id: string
  title: string
  subtitle: string
  language: 'en' | 'si' | 'bilingual'
  accent: AccentTone
  createdAt: string
}

export interface Chapter {
  id: string
  subjectId: string
  title: string
  summary: string
  order: number
  createdAt: string
}

export type DocumentStage = 'uploaded' | 'indexed' | 'structured' | 'ready'

export interface DocumentVersion {
  version: string
  timestamp: string
  note: string
  author: string
}

export interface StudioDocument {
  id: string
  title: string
  fileName: string
  fileType: string
  fileSize: number
  subjectId: string | null
  chapterId: string | null
  stage: DocumentStage
  published: boolean
  markdownContent: string
  updatedAt: string
  versions: DocumentVersion[]
}

export interface LearningSpace {
  id: string
  name: string
  goal: string
  accent: AccentTone
  createdAt: string
}

export interface ShortNote {
  id: string
  title: string
  subjectId: string | null
  body: string
  language: 'en' | 'si' | 'bilingual'
  updatedAt: string
}

export interface Flashcard {
  id: string
  front: string
  back: string
}

export interface FlashcardDeck {
  id: string
  title: string
  subjectId: string | null
  cards: Flashcard[]
  createdAt: string
}

export interface VisualResource {
  id: string
  title: string
  category: 'diagram' | 'mindmap' | 'infographic' | '3d-model'
  subjectId: string | null
  description: string
  createdAt: string
}

export interface PracticeSet {
  id: string
  title: string
  subjectId: string | null
  questionCount: number
  mode: 'recall' | 'conceptual' | 'timed'
  createdAt: string
}

export interface ExamItem {
  id: string
  title: string
  subjectId: string | null
  durationMinutes: number
  totalMarks: number
  scheduledDate: string
  status: 'draft' | 'ready'
}

export type AIProviderId = 'none' | 'gemini' | 'openai' | 'anthropic' | 'ollama' | 'custom'

export interface AISettingsState {
  provider: AIProviderId
  modelName: string
  temperature: number
  maxTokens: number
  outputLanguage: 'en' | 'si' | 'bilingual'
  autoGenerate: {
    shortNotes: boolean
    flashcards: boolean
    practiceQuizzes: boolean
    visualDiagrams: boolean
  }
  privacy: {
    localFirstOnly: boolean
    redactPersonalInfo: boolean
    offlinePreviewLock: boolean
  }
}

export type ThemeMode = 'dark' | 'light'
export type MotionPreference = 'system' | 'always' | 'never'
export type AuroraIntensity = 'subtle' | 'balanced' | 'vivid'

export interface AppSettingsState {
  theme: ThemeMode
  motionPreference: MotionPreference
  auroraIntensity: AuroraIntensity
  defaultSidebarCollapsed: boolean
  preferredLanguage: 'en' | 'si' | 'bilingual'
}
