import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type {
  AISettingsState,
  AccentTone,
  AppSettingsState,
  Chapter,
  DocumentStage,
  ExamItem,
  FlashcardDeck,
  LearningSpace,
  PageId,
  PracticeSet,
  ShortNote,
  StudioDocument,
  Subject,
  VisualResource,
} from '@/types/studio'

interface StudioContextValue {
  activePage: PageId
  setActivePage: (page: PageId) => void
  sidebarCollapsed: boolean
  setSidebarCollapsed: (collapsed: boolean) => void
  isReducedMotion: boolean

  // Dynamic Empty-by-Default Library State
  subjects: Subject[]
  chapters: Chapter[]
  documents: StudioDocument[]
  learningSpaces: LearningSpace[]
  notes: ShortNote[]
  flashcardDecks: FlashcardDeck[]
  visualResources: VisualResource[]
  practiceSets: PracticeSet[]
  exams: ExamItem[]

  // Dynamic CRUD Actions (100% local in-browser state, no external API)
  addSubject: (input: {
    title: string
    subtitle: string
    language: 'en' | 'si' | 'bilingual'
    accent: AccentTone
  }) => Subject
  removeSubject: (id: string) => void
  addChapter: (input: {
    subjectId: string
    title: string
    summary: string
  }) => Chapter
  addDocument: (input: {
    title: string
    fileName: string
    fileType: string
    fileSize: number
    subjectId: string | null
    chapterId: string | null
    markdownContent?: string
  }) => StudioDocument
  updateDocument: (
    id: string,
    patch: Partial<
      Pick<StudioDocument, 'title' | 'markdownContent' | 'published' | 'stage' | 'subjectId' | 'chapterId'>
    >,
    versionNote?: string,
  ) => void
  addLearningSpace: (input: {
    name: string
    goal: string
    accent: AccentTone
  }) => LearningSpace
  addShortNote: (input: {
    title: string
    subjectId: string | null
    body: string
    language: 'en' | 'si' | 'bilingual'
  }) => ShortNote
  addFlashcardDeck: (input: {
    title: string
    subjectId: string | null
    front: string
    back: string
  }) => FlashcardDeck
  addVisualResource: (input: {
    title: string
    category: VisualResource['category']
    subjectId: string | null
    description: string
  }) => VisualResource
  addPracticeSet: (input: {
    title: string
    subjectId: string | null
    questionCount: number
    mode: PracticeSet['mode']
  }) => PracticeSet
  addExam: (input: {
    title: string
    subjectId: string | null
    durationMinutes: number
    totalMarks: number
    scheduledDate: string
  }) => ExamItem

  // Settings
  aiSettings: AISettingsState
  updateAISettings: (patch: Partial<AISettingsState>) => void
  appSettings: AppSettingsState
  updateAppSettings: (patch: Partial<AppSettingsState>) => void
  toggleTheme: () => void
  resetLocalWorkspace: () => void
}

const DEFAULT_AI_SETTINGS: AISettingsState = {
  provider: 'none',
  modelName: 'Not Configured (Phase 01 Preview)',
  temperature: 0.4,
  maxTokens: 2048,
  outputLanguage: 'bilingual',
  autoGenerate: {
    shortNotes: false,
    flashcards: false,
    practiceQuizzes: false,
    visualDiagrams: false,
  },
  privacy: {
    localFirstOnly: true,
    redactPersonalInfo: true,
    offlinePreviewLock: true,
  },
}

const DEFAULT_APP_SETTINGS: AppSettingsState = {
  theme: 'dark',
  motionPreference: 'system',
  auroraIntensity: 'balanced',
  defaultSidebarCollapsed: false,
  preferredLanguage: 'bilingual',
}

const StudioContext = createContext<StudioContextValue | null>(null)

const VALID_PAGE_IDS: readonly PageId[] = [
  'home',
  'admin',
  'student',
  'lessons',
  'classroom',
  'whiteboard',
  'library',
  'visual-studio',
  'notes',
  'flashcards',
  'practice',
  'exams',
  'progress',
  'content-studio',
  'ai-settings',
  'app-settings',
]

function getPageFromPath(pathname: string): PageId {
  const slug = pathname.replace(/^\/+|\/+$/g, '')
  if (!slug) return 'home'
  return VALID_PAGE_IDS.includes(slug as PageId) ? (slug as PageId) : 'home'
}

function getPathFromPage(page: PageId): string {
  return page === 'home' ? '/' : `/${page}`
}

function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`
}

export function StudioProvider({ children }: { children: ReactNode }) {
  const [activePage, setActivePageState] = useState<PageId>(() =>
    typeof window !== 'undefined' ? getPageFromPath(window.location.pathname) : 'home',
  )
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [systemPrefersReduced, setSystemPrefersReduced] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )

  const setActivePage = (page: PageId) => {
    setActivePageState(page)
    if (typeof window !== 'undefined') {
      const targetPath = getPathFromPage(page)
      if (window.location.pathname !== targetPath) {
        window.history.pushState(null, '', targetPath)
      }
    }
  }

  useEffect(() => {
    const handlePopState = () => {
      setActivePageState(getPageFromPath(window.location.pathname))
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  // Strictly empty initial content library — zero hardcoded subjects, chapters, or grades
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [chapters, setChapters] = useState<Chapter[]>([])
  const [documents, setDocuments] = useState<StudioDocument[]>([])
  const [learningSpaces, setLearningSpaces] = useState<LearningSpace[]>([])
  const [notes, setNotes] = useState<ShortNote[]>([])
  const [flashcardDecks, setFlashcardDecks] = useState<FlashcardDeck[]>([])
  const [visualResources, setVisualResources] = useState<VisualResource[]>([])
  const [practiceSets, setPracticeSets] = useState<PracticeSet[]>([])
  const [exams, setExams] = useState<ExamItem[]>([])

  const [aiSettings, setAiSettings] = useState<AISettingsState>(DEFAULT_AI_SETTINGS)
  const [appSettings, setAppSettings] = useState<AppSettingsState>(DEFAULT_APP_SETTINGS)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const listener = (event: MediaQueryListEvent) => {
      setSystemPrefersReduced(event.matches)
    }
    media.addEventListener('change', listener)
    return () => media.removeEventListener('change', listener)
  }, [])

  const isReducedMotion = useMemo(() => {
    if (appSettings.motionPreference === 'always') return true
    if (appSettings.motionPreference === 'never') return false
    return systemPrefersReduced
  }, [appSettings.motionPreference, systemPrefersReduced])

  useEffect(() => {
    const root = document.documentElement
    if (appSettings.theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [appSettings.theme])

  useEffect(() => {
    const root = document.documentElement
    if (isReducedMotion) {
      root.classList.add('reduced-motion')
    } else {
      root.classList.remove('reduced-motion')
    }
  }, [isReducedMotion])

  const addSubject: StudioContextValue['addSubject'] = (input) => {
    const created: Subject = {
      id: makeId('subj'),
      title: input.title.trim(),
      subtitle: input.subtitle.trim(),
      language: input.language,
      accent: input.accent,
      createdAt: new Date().toISOString(),
    }
    setSubjects((prev) => [created, ...prev])
    return created
  }

  const removeSubject = (id: string) => {
    setSubjects((prev) => prev.filter((s) => s.id !== id))
    setChapters((prev) => prev.filter((c) => c.subjectId !== id))
  }

  const addChapter: StudioContextValue['addChapter'] = (input) => {
    const existingCount = chapters.filter((c) => c.subjectId === input.subjectId).length
    const created: Chapter = {
      id: makeId('chap'),
      subjectId: input.subjectId,
      title: input.title.trim(),
      summary: input.summary.trim(),
      order: existingCount + 1,
      createdAt: new Date().toISOString(),
    }
    setChapters((prev) => [...prev, created])
    return created
  }

  const addDocument: StudioContextValue['addDocument'] = (input) => {
    const now = new Date().toISOString()
    const created: StudioDocument = {
      id: makeId('doc'),
      title: input.title.trim() || input.fileName,
      fileName: input.fileName,
      fileType: input.fileType || 'text/plain',
      fileSize: input.fileSize,
      subjectId: input.subjectId,
      chapterId: input.chapterId,
      stage: 'uploaded' as DocumentStage,
      published: false,
      markdownContent:
        input.markdownContent ??
        `# ${input.title.trim() || input.fileName}\n\nLocal file staged in Phase 01 UI preview.\n\n- Automated AI extraction will run here once Phase 02+ backend services are connected.`,
      updatedAt: now,
      versions: [
        {
          version: 'v1.0',
          timestamp: now,
          note: 'Initial local file staging (Phase 01 preview)',
          author: 'Studio Author',
        },
      ],
    }
    setDocuments((prev) => [created, ...prev])
    return created
  }

  const updateDocument: StudioContextValue['updateDocument'] = (id, patch, versionNote) => {
    const now = new Date().toISOString()
    setDocuments((prev) =>
      prev.map((doc) => {
        if (doc.id !== id) return doc
        const nextVersionNumber = `v1.${doc.versions.length}`
        const nextVersions = versionNote
          ? [
              {
                version: nextVersionNumber,
                timestamp: now,
                note: versionNote,
                author: 'Studio Author',
              },
              ...doc.versions,
            ]
          : doc.versions
        return {
          ...doc,
          ...patch,
          updatedAt: now,
          versions: nextVersions,
        }
      }),
    )
  }

  const addLearningSpace: StudioContextValue['addLearningSpace'] = (input) => {
    const created: LearningSpace = {
      id: makeId('space'),
      name: input.name.trim(),
      goal: input.goal.trim(),
      accent: input.accent,
      createdAt: new Date().toISOString(),
    }
    setLearningSpaces((prev) => [created, ...prev])
    return created
  }

  const addShortNote: StudioContextValue['addShortNote'] = (input) => {
    const created: ShortNote = {
      id: makeId('note'),
      title: input.title.trim(),
      subjectId: input.subjectId,
      body: input.body.trim(),
      language: input.language,
      updatedAt: new Date().toISOString(),
    }
    setNotes((prev) => [created, ...prev])
    return created
  }

  const addFlashcardDeck: StudioContextValue['addFlashcardDeck'] = (input) => {
    const created: FlashcardDeck = {
      id: makeId('deck'),
      title: input.title.trim(),
      subjectId: input.subjectId,
      cards: [
        {
          id: makeId('card'),
          front: input.front.trim(),
          back: input.back.trim(),
        },
      ],
      createdAt: new Date().toISOString(),
    }
    setFlashcardDecks((prev) => [created, ...prev])
    return created
  }

  const addVisualResource: StudioContextValue['addVisualResource'] = (input) => {
    const created: VisualResource = {
      id: makeId('vis'),
      title: input.title.trim(),
      category: input.category,
      subjectId: input.subjectId,
      description: input.description.trim(),
      createdAt: new Date().toISOString(),
    }
    setVisualResources((prev) => [created, ...prev])
    return created
  }

  const addPracticeSet: StudioContextValue['addPracticeSet'] = (input) => {
    const created: PracticeSet = {
      id: makeId('prac'),
      title: input.title.trim(),
      subjectId: input.subjectId,
      questionCount: input.questionCount,
      mode: input.mode,
      createdAt: new Date().toISOString(),
    }
    setPracticeSets((prev) => [created, ...prev])
    return created
  }

  const addExam: StudioContextValue['addExam'] = (input) => {
    const created: ExamItem = {
      id: makeId('exam'),
      title: input.title.trim(),
      subjectId: input.subjectId,
      durationMinutes: input.durationMinutes,
      totalMarks: input.totalMarks,
      scheduledDate: input.scheduledDate,
      status: 'draft',
    }
    setExams((prev) => [created, ...prev])
    return created
  }

  const updateAISettings = (patch: Partial<AISettingsState>) => {
    setAiSettings((prev) => ({ ...prev, ...patch }))
  }

  const updateAppSettings = (patch: Partial<AppSettingsState>) => {
    setAppSettings((prev) => {
      const next = { ...prev, ...patch }
      if (patch.defaultSidebarCollapsed !== undefined) {
        setSidebarCollapsed(patch.defaultSidebarCollapsed)
      }
      return next
    })
  }

  const toggleTheme = () => {
    setAppSettings((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }))
  }

  const resetLocalWorkspace = () => {
    setSubjects([])
    setChapters([])
    setDocuments([])
    setLearningSpaces([])
    setNotes([])
    setFlashcardDecks([])
    setVisualResources([])
    setPracticeSets([])
    setExams([])
  }

  return (
    <StudioContext.Provider
      value={{
        activePage,
        setActivePage,
        sidebarCollapsed,
        setSidebarCollapsed,
        isReducedMotion,
        subjects,
        chapters,
        documents,
        learningSpaces,
        notes,
        flashcardDecks,
        visualResources,
        practiceSets,
        exams,
        addSubject,
        removeSubject,
        addChapter,
        addDocument,
        updateDocument,
        addLearningSpace,
        addShortNote,
        addFlashcardDeck,
        addVisualResource,
        addPracticeSet,
        addExam,
        aiSettings,
        updateAISettings,
        appSettings,
        updateAppSettings,
        toggleTheme,
        resetLocalWorkspace,
      }}
    >
      {children}
    </StudioContext.Provider>
  )
}

export function useStudio() {
  const ctx = useContext(StudioContext)
  if (!ctx) {
    throw new Error('useStudio must be used within a StudioProvider')
  }
  return ctx
}
