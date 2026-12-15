import { useState, type ReactNode } from 'react'
import {
  LayoutGrid,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Sparkles,
  Sun,
  X,
  LogOut,
  Shield,
  GraduationCap,
} from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { MOBILE_PRIMARY_TABS, NAV_GROUPS, NAV_ITEMS } from '@/config/navigation'
import { useStudio } from '@/context/StudioContext'
import { useAuth } from '@/auth/AuthContext'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'

export function AppShell({ children }: { children: ReactNode }) {
  const {
    activePage,
    setActivePage,
    sidebarCollapsed,
    setSidebarCollapsed,
    appSettings,
    toggleTheme,
    subjects,
    documents,
    isReducedMotion,
  } = useStudio()

  const { configured, profile, logout } = useAuth()
  const isStudent = configured && profile?.role === 'student'
  const availableNav = isStudent ? NAV_ITEMS.filter(item => item.id !== 'content-studio' && item.id !== 'ai-settings') : NAV_ITEMS
  const mobileTabs = isStudent ? MOBILE_PRIMARY_TABS.map(id => id === 'content-studio' ? 'notes' as const : id) : MOBILE_PRIMARY_TABS
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const currentNav = availableNav.find((item) => item.id === activePage) ?? NAV_ITEMS[0]

  const navigateTo = (id: typeof activePage) => {
    setActivePage(id)
    setMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: isReducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <div className="relative flex min-h-screen w-full text-[var(--aurora-text)]">
      {/* Desktop Collapsible Sidebar */}
      <aside
        aria-label="Primary studio navigation"
        className={cn(
          'hidden lg:flex lg:flex-col lg:sticky lg:top-0 lg:h-screen lg:shrink-0 border-r border-[var(--aurora-border)] aurora-glass-strong z-30 transition-all duration-300',
          sidebarCollapsed ? 'lg:w-[82px]' : 'lg:w-[276px]',
        )}
      >
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between px-4 border-b border-[var(--aurora-border)]">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="flex items-center gap-3 text-left cursor-pointer"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 via-cyan-500 to-pink-500 text-white shadow-lg">
              <Sparkles className="h-5 w-5" />
            </div>
            {!sidebarCollapsed && (
              <div className="min-w-0">
                <p className="font-display text-base font-bold leading-none truncate">
                  Aurora Learn
                </p>
                <p className="mt-1 text-[11px] font-medium text-[var(--aurora-text-muted)] truncate">
                  AI Learning Studio
                </p>
              </div>
            )}
          </button>

          <button
            type="button"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="rounded-xl p-2 text-[var(--aurora-text-muted)] hover:bg-violet-500/15 hover:text-[var(--aurora-text)] cursor-pointer"
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {sidebarCollapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* Navigation Groups */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
          {NAV_GROUPS.map((group) => {
            const items = availableNav.filter((item) => item.group === group.id)
            return (
              <div key={group.id}>
                {!sidebarCollapsed && (
                  <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-[var(--aurora-text-muted)]">
                    {group.label}
                  </p>
                )}
                <ul className="space-y-1">
                  {items.map((item) => {
                    const Icon = item.icon
                    const isActive = activePage === item.id
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => navigateTo(item.id)}
                          title={sidebarCollapsed ? `${item.number} · ${item.label}` : undefined}
                          aria-current={isActive ? 'page' : undefined}
                          className={cn(
                            'group relative flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition-all cursor-pointer',
                            sidebarCollapsed && 'justify-center px-0',
                            isActive
                              ? 'bg-gradient-to-r from-violet-600/90 to-cyan-600/80 text-white shadow-md'
                              : 'text-[var(--aurora-text-secondary)] hover:bg-violet-500/10 hover:text-[var(--aurora-text)]',
                          )}
                        >
                          <Icon
                            className={cn(
                              'h-4 w-4 shrink-0 transition-transform group-hover:scale-110',
                              isActive ? 'text-white' : 'text-violet-500 dark:text-cyan-300',
                            )}
                          />
                          {!sidebarCollapsed && (
                            <>
                              <span className="flex-1 truncate text-left">{item.label}</span>
                              <span
                                className={cn(
                                  'font-mono text-[10px] opacity-70',
                                  isActive ? 'text-white' : 'text-[var(--aurora-text-muted)]',
                                )}
                              >
                                {item.number}
                              </span>
                            </>
                          )}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )
          })}
        </nav>

        {/* Sidebar Footer Status */}
        <div className="border-t border-[var(--aurora-border)] p-3">
          {!sidebarCollapsed ? (
            <div className="rounded-2xl bg-violet-500/10 dark:bg-white/5 p-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-[var(--aurora-text)]">{configured ? 'Phase 02 Cloud' : 'Phase 01 Preview'}</span>
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
              </div>
              <p className="mt-1 text-[11px] text-[var(--aurora-text-muted)]">
                {subjects.length} subjects · {documents.length} files
              </p>
            </div>
          ) : (
            <div className="flex justify-center">
              <span
                className="h-2.5 w-2.5 rounded-full bg-cyan-400"
                title={configured ? 'Phase 02 Cloud' : 'Phase 01 UI Preview'}
              />
            </div>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Utility Header */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-[var(--aurora-border)] aurora-glass px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--aurora-border)] bg-white/40 dark:bg-white/5 lg:hidden cursor-pointer"
              aria-label="Open all pages menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2.5 min-w-0 lg:hidden">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-cyan-500 to-pink-500 text-white">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="font-display text-sm font-bold truncate">
                {currentNav.label}
              </span>
            </div>

            <div className="hidden lg:flex items-center gap-2.5 text-xs text-[var(--aurora-text-muted)]">
              <Badge variant="neutral">{configured ? 'Phase 02 — Cloud Portal' : 'Phase 01 — UI Architecture'}</Badge>
              <span>·</span>
              <span>
                {configured ? `Cloud account: ${profile?.role ?? 'loading'}` : `Offline Workspace (${subjects.length} subjects, ${documents.length} items)`}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {configured && profile && (
              <>
                <button type="button" onClick={() => navigateTo(profile.role === 'admin' ? 'admin' : 'student')} className="inline-flex h-10 items-center gap-2 rounded-xl bg-violet-600/15 border border-violet-400/30 px-3 text-xs font-semibold hover:bg-violet-500/25 cursor-pointer" title="Open your dashboard">
                  {profile.role === 'admin' ? <Shield className="h-4 w-4" /> : <GraduationCap className="h-4 w-4" />}
                  <span className="hidden sm:inline">{profile.role === 'admin' ? 'Admin Dashboard' : 'Student Dashboard'}</span>
                </button>
                <button type="button" onClick={() => { void logout() }} aria-label="Sign out" title="Sign out" className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--aurora-border)] hover:bg-rose-500/10 cursor-pointer"><LogOut className="h-4 w-4" /></button>
              </>
            )}
            <Badge variant="pink" className="hidden sm:inline-flex">
              AI Offline
            </Badge>
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--aurora-border)] bg-white/50 dark:bg-white/5 px-3 text-xs font-medium hover:border-[var(--aurora-border-strong)] cursor-pointer"
              aria-label="Toggle light and dark theme"
            >
              {appSettings.theme === 'dark' ? (
                <>
                  <Sun className="h-4 w-4 text-amber-300" />
                  <span className="hidden sm:inline">Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-violet-700" />
                  <span className="hidden sm:inline">Dark Mode</span>
                </>
              )}
            </button>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 px-4 pt-6 pb-28 sm:px-6 lg:px-8 lg:pb-12">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>

      {/* Mobile & Tablet Floating Bottom Navigation */}
      <nav
        aria-label="Mobile quick navigation"
        className="fixed bottom-3 left-3 right-3 z-30 flex items-center justify-around rounded-2xl aurora-glass-strong p-1.5 shadow-2xl lg:hidden"
      >
        {mobileTabs.map((tabId) => {
          const item = availableNav.find((n) => n.id === tabId)!
          const Icon = item.icon
          const active = activePage === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigateTo(item.id)}
              className={cn(
                'flex flex-1 flex-col items-center gap-1 rounded-xl py-2 text-[11px] font-medium transition-colors cursor-pointer',
                active
                  ? 'bg-violet-600 text-white shadow'
                  : 'text-[var(--aurora-text-secondary)]',
              )}
            >
              <Icon className="h-4 w-4" />
              <span>{item.shortLabel}</span>
            </button>
          )
        })}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="flex flex-1 flex-col items-center gap-1 rounded-xl py-2 text-[11px] font-medium text-[var(--aurora-text-secondary)] cursor-pointer"
        >
          <LayoutGrid className="h-4 w-4" />
          <span>All {availableNav.length}</span>
        </button>
      </nav>

      {/* Mobile / Tablet All-14 Pages Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={isReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-start bg-slate-950/60 backdrop-blur-sm lg:hidden"
          >
            <motion.div
              initial={isReducedMotion ? false : { x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="flex h-full w-[85vw] max-w-sm flex-col aurora-glass-strong border-r border-[var(--aurora-border)] p-4"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-cyan-500 to-pink-500 text-white">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold">Aurora Learn</p>
                    <p className="text-[11px] text-[var(--aurora-text-muted)]">
                      All {availableNav.length} Studio Pages
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl p-2 hover:bg-violet-500/15 cursor-pointer"
                  aria-label="Close navigation menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-4 pr-1">
                {NAV_GROUPS.map((group) => (
                  <div key={group.id}>
                    <p className="mb-1.5 px-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--aurora-text-muted)]">
                      {group.label}
                    </p>
                    <div className="space-y-1">
                      {availableNav.filter((i) => i.group === group.id).map((item) => {
                        const Icon = item.icon
                        const active = activePage === item.id
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => navigateTo(item.id)}
                            className={cn(
                              'flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium cursor-pointer',
                              active
                                ? 'bg-gradient-to-r from-violet-600 to-cyan-600 text-white'
                                : 'text-[var(--aurora-text-secondary)] hover:bg-violet-500/10',
                            )}
                          >
                            <Icon className="h-4 w-4 shrink-0" />
                            <span className="flex-1 text-left">{item.label}</span>
                            <span className="font-mono text-[10px] opacity-75">
                              {item.number}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            <div className="flex-1" onClick={() => setMobileMenuOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
