import { useEffect, useState } from 'react'
import { BookOpen, GraduationCap, Sparkles, ShieldCheck } from 'lucide-react'
import { useAuth } from '@/auth/AuthContext'
import { listGrades, listSubjects, type CloudSubject, type Grade } from '@/auth/cloud'
import { useStudio } from '@/context/StudioContext'
import { PageHeader } from '@/components/shared/PageHeader'

export function StudentPortalPage() {
  const { profile, getToken } = useAuth()
  const { setActivePage } = useStudio()
  const [grades, setGrades] = useState<Grade[]>([])
  const [subjects, setSubjects] = useState<CloudSubject[]>([])
  const [selected, setSelected] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(()=>{
    let cancelled = false
    async function load() {
      try {
        const token = await getToken()
        const [g,s] = await Promise.all([listGrades(token),listSubjects(token)])
        if (!cancelled) { setGrades(g);setSubjects(s);setSelected(g[0]?.id ?? '') }
      } catch(e) { if(!cancelled) setError(e instanceof Error ? e.message : 'Unable to load lessons.') }
      finally { if(!cancelled) setLoading(false) }
    }
    void load()
    return ()=>{ cancelled=true }
    // Load the current student's catalog when this page opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[])
  const visible = subjects.filter(s=>s.grade_id===selected)
  return <div className="space-y-6">
    <PageHeader pageNumber="S1" category="Student portal" title="Student Dashboard" subtitle={`Welcome${profile?.display_name ? `, ${profile.display_name}` : ''}! Explore lessons and study at your own pace.`} />
    <section className="grid gap-4 sm:grid-cols-3">
      <div className="aurora-glass rounded-2xl p-5"><GraduationCap className="text-violet-400 mb-2" /><p className="text-xs text-[var(--aurora-text-muted)]">Available Grades</p><p className="text-2xl font-bold">{grades.length}</p></div>
      <div className="aurora-glass rounded-2xl p-5"><BookOpen className="text-cyan-400 mb-2" /><p className="text-xs text-[var(--aurora-text-muted)]">Cloud Subjects</p><p className="text-2xl font-bold">{subjects.length}</p></div>
      <div className="aurora-glass rounded-2xl p-5"><ShieldCheck className="text-pink-400 mb-2" /><p className="text-xs text-[var(--aurora-text-muted)]">Account</p><p className="text-2xl font-bold">Student</p></div>
    </section>
    <section className="aurora-glass rounded-3xl p-5 sm:p-7 space-y-4"><div className="flex flex-wrap justify-between gap-3 items-center"><h2 className="font-display text-xl font-semibold">Your subject catalog</h2><select className="h-11 rounded-xl border border-[var(--aurora-border)] bg-white/5 px-3 text-sm" aria-label="Select grade" value={selected} onChange={e=>setSelected(e.target.value)}><option value="">Select Grade</option>{grades.map(g=><option key={g.id} value={g.id}>{g.name}</option>)}</select></div>
      <div className="grid gap-3 md:grid-cols-2">{visible.map(s=><div key={s.id} className="rounded-2xl border border-[var(--aurora-border)] bg-violet-500/5 p-5"><BookOpen className="mb-2 h-5 w-5 text-cyan-400"/><h3 className="font-semibold">{s.name}</h3><p className="text-sm text-[var(--aurora-text-muted)] mt-1">{s.description || 'Learning content will be added by your administrator.'}</p><p className="text-xs text-violet-300 mt-3">{s.medium === 'en' ? 'English' : s.medium === 'si' ? 'සිංහල' : 'Bilingual'}</p></div>)}</div>
      {!loading && !visible.length && <p className="text-sm text-[var(--aurora-text-muted)]">No subjects are published for this grade yet.</p>}{loading && <p className="text-sm">Loading learning catalog…</p>}{error && <p role="alert" className="text-rose-400 text-sm">{error}</p>}
    </section>
    <section className="aurora-glass rounded-3xl p-6 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center"><div><h3 className="font-semibold flex gap-2 items-center"><Sparkles className="text-violet-400"/> Explore visual learning</h3><p className="text-xs text-[var(--aurora-text-muted)] mt-1">Explore the existing interactive previews while real cloud lesson content is prepared.</p></div><button type="button" className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white" onClick={()=>setActivePage('visual-studio')}>Explore visuals</button></section>
  </div>
}
