import {
  BookOpen,
  BrainCircuit,
  ClipboardCheck,
  Compass,
  FileText,
  FolderKanban,
  GraduationCap,
  Home,
  Layers,
  Library,
  Palette,
  PenTool,
  Sliders,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react'
import type { PageId } from '@/types/studio'

export interface NavItem {
  id: PageId
  number: string
  label: string
  shortLabel: string
  group: 'studio' | 'knowledge' | 'mastery' | 'system'
  description: string
  icon: LucideIcon
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    number: '01',
    label: 'Home Dashboard',
    shortLabel: 'Home',
    group: 'studio',
    description: 'Studio overview, dynamic spaces & quick actions',
    icon: Home,
  },
  {
    id: 'lessons',
    number: '02',
    label: 'My Lessons',
    shortLabel: 'Lessons',
    group: 'studio',
    description: 'Dynamic subjects, chapters & structured study paths',
    icon: BookOpen,
  },
  {
    id: 'classroom',
    number: '03',
    label: 'AI Classroom',
    shortLabel: 'Classroom',
    group: 'studio',
    description: 'Interactive whiteboard stage, voice waveform & teacher panel',
    icon: GraduationCap,
  },
  {
    id: 'whiteboard',
    number: '04',
    label: 'Smart Whiteboard',
    shortLabel: 'Board',
    group: 'studio',
    description: 'Freeform digital canvas with drawing & shape tools',
    icon: PenTool,
  },
  {
    id: 'library',
    number: '05',
    label: 'Knowledge Library',
    shortLabel: 'Library',
    group: 'knowledge',
    description: 'Indexed documents, references & multi-format materials',
    icon: Library,
  },
  {
    id: 'visual-studio',
    number: '06',
    label: 'Visual Learning Studio',
    shortLabel: 'Visuals',
    group: 'knowledge',
    description: 'Concept maps, diagrams & interactive visual galleries',
    icon: Palette,
  },
  {
    id: 'notes',
    number: '07',
    label: 'Short Notes',
    shortLabel: 'Notes',
    group: 'knowledge',
    description: 'Concise bilingual revision summaries & key takeaways',
    icon: FileText,
  },
  {
    id: 'flashcards',
    number: '08',
    label: 'Flashcards',
    shortLabel: 'Cards',
    group: 'knowledge',
    description: 'Active-recall flip decks built from your library',
    icon: Layers,
  },
  {
    id: 'practice',
    number: '09',
    label: 'Practice Center',
    shortLabel: 'Practice',
    group: 'mastery',
    description: 'Adaptive drills, recall exercises & concept checks',
    icon: Compass,
  },
  {
    id: 'exams',
    number: '10',
    label: 'Examinations',
    shortLabel: 'Exams',
    group: 'mastery',
    description: 'Timed mock assessments & structured evaluation papers',
    icon: ClipboardCheck,
  },
  {
    id: 'progress',
    number: '11',
    label: 'Learning Progress',
    shortLabel: 'Progress',
    group: 'mastery',
    description: 'Mastery telemetry, study streaks & milestone analytics',
    icon: TrendingUp,
  },
  {
    id: 'content-studio',
    number: '12',
    label: 'Content Management Studio',
    shortLabel: 'Studio',
    group: 'system',
    description: 'Upload materials, organize chapters, JSON & versioning',
    icon: FolderKanban,
  },
  {
    id: 'ai-settings',
    number: '13',
    label: 'AI Integration Settings',
    shortLabel: 'AI Config',
    group: 'system',
    description: 'Provider selection, model tuning & privacy controls',
    icon: BrainCircuit,
  },
  {
    id: 'app-settings',
    number: '14',
    label: 'Application Settings',
    shortLabel: 'Settings',
    group: 'system',
    description: 'Theme, accessibility, Sinhala typography & motion',
    icon: Sliders,
  },
]

export const NAV_GROUPS: Array<{ id: NavItem['group']; label: string }> = [
  { id: 'studio', label: 'Learning Studio' },
  { id: 'knowledge', label: 'Knowledge & Media' },
  { id: 'mastery', label: 'Practice & Mastery' },
  { id: 'system', label: 'Authoring & Settings' },
]

export const MOBILE_PRIMARY_TABS: PageId[] = [
  'home',
  'lessons',
  'classroom',
  'content-studio',
]
