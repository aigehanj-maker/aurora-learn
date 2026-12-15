import { useEffect, useState, type FormEvent } from 'react'
import { BookOpen, FolderPlus, GraduationCap, Pencil, Plus, ShieldCheck, Trash2 } from 'lucide-react'
import { useAuth } from '@/auth/AuthContext'
import { addGrade, addSubject, deleteGrade, deleteSubject, listGrades, listSubjects, updateGrade, updateSubject, type CloudSubject, type Grade } from '@/auth/cloud'
import { useStudio } from '@/context/StudioContext'
import { PageHeader } from '@/components/shared/PageHeader'

const inputClass = 'h-11 rounded-xl border border-[var(--aurora-border)] bg-white/5 px-3 text-sm w-full outline-none focus:border-cyan-400/60'

export function AdminDashboardPage() {
  const { profile, getToken } = useAuth()
  const { setActivePage } = useStudio()
  const [grades, setGrades] = useState<Grade[]>([])
  const [subjects, setSubjects] = useState<CloudSubject[]>([])
  const [gradeName, setGradeName] = useState('')
  const [subjectName, setSubjectName] = useState('')
  const [gradeId, setGradeId] = useState('')
  const [medium, setMedium] = useState<CloudSubject['medium']>('en')
  const [description, setDescription] = useState('')
  const [busy, setBusy] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')

  async function reload() {
    const token = await getToken()
    const [nextGrades, nextSubjects] = await Promise.all([listGrades(token), listSubjects(token)])
    setGrades(nextGrades)
    setSubjects(nextSubjects)
    setGradeId(current => nextGrades.some(g => g.id === current) ? current : (nextGrades[0]?.id ?? ''))
  }

  useEffect(() => {
    let cancelled = false
    const load = async () => {
      try { await reload() } catch (e) { if (!cancelled) setError(e instanceof Error ? e.message : 'Unable to load curriculum.') }
      finally { if (!cancelled) setLoading(false) }
    }
    void load()
    return () => { cancelled = true }
    // Fetch once when dashboard is opened, then explicitly refresh after mutations.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function mutate(action: (token: string) => Promise<void>, message: string) {
    setBusy(true); setError(''); setInfo('')
    try { await action(await getToken()); await reload(); setInfo(message) }
    catch(e) { setError(e instanceof Error ? e.message : 'Action could not be saved.') }
    finally { setBusy(false) }
  }

  async function createGrade(event: FormEvent) {
    event.preventDefault()
    if (!gradeName.trim()) return
    await mutate(async token => { await addGrade(token, gradeName) }, 'Grade saved to cloud database.')
    setGradeName('')
  }
  async function createSubject(event: FormEvent) {
    event.preventDefault()
    if (!gradeId || !subjectName.trim()) return
    await mutate(async token => { await addSubject(token, { grade_id: gradeId, name: subjectName.trim(), medium, description: description.trim() }) }, 'Subject saved to cloud database.')
    setSubjectName(''); setDescription('')
  }

  if (profile?.role !== 'admin') return <p role="alert">Admin access required.</p>

  return <div className="space-y-6">
    <PageHeader pageNumber="A1" category="Secure administration" title="Admin Dashboard" subtitle="Manage the cloud curriculum. Changes are protected by database Row Level Security." />
    <div className="grid gap-4 sm:grid-cols-3">
      {[
        { label: 'Grades', value: grades.length, icon: GraduationCap },
        { label: 'Subjects', value: subjects.length, icon: BookOpen },
        { label: 'Account role', value: 'Admin', icon: ShieldCheck },
      ].map(item => <div key={item.label} className="aurora-glass rounded-2xl p-5"><item.icon className="mb-3 h-6 w-6 text-cyan-400" /><p className="text-xs text-[var(--aurora-text-muted)]">{item.label}</p><p className="mt-1 text-2xl font-bold">{item.value}</p></div>)}
    </div>
    <div className="grid gap-5 xl:grid-cols-2">
      <section className="aurora-glass rounded-3xl p-5 sm:p-6 space-y-5">
        <div className="flex items-center gap-3"><FolderPlus className="text-violet-400" /><h2 className="text-xl font-semibold">Manage Grades</h2></div>
        <form onSubmit={createGrade} className="flex gap-2"><input value={gradeName} maxLength={70} onChange={e=>setGradeName(e.target.value)} placeholder="e.g. Grade 6" aria-label="New grade name" className={inputClass} required /><button disabled={busy} className="shrink-0 rounded-xl bg-violet-600 px-4 text-sm font-semibold text-white disabled:opacity-50" type="submit"><Plus className="inline h-4 w-4" /> Add</button></form>
        <div className="space-y-2">{grades.map(grade => <div key={grade.id} className="flex items-center gap-2 rounded-xl border border-[var(--aurora-border)] p-3"><span className="flex-1 font-medium">{grade.name}</span><button type="button" title={`Rename ${grade.name}`} aria-label={`Rename ${grade.name}`} disabled={busy} onClick={()=>{ const next = window.prompt('New grade name', grade.name); if (next && next.trim() && next !== grade.name) void mutate(token=>updateGrade(token, grade.id, next), 'Grade updated.') }} className="rounded-lg p-2 hover:bg-white/10"><Pencil className="h-4 w-4" /></button><button type="button" title={`Delete ${grade.name}`} aria-label={`Delete ${grade.name}`} disabled={busy} onClick={()=>{ if (window.confirm(`Delete ${grade.name} and all its subjects?`)) void mutate(token=>deleteGrade(token, grade.id), 'Grade deleted.') }} className="rounded-lg p-2 text-rose-400 hover:bg-rose-500/10"><Trash2 className="h-4 w-4" /></button></div>)}{!grades.length && <p className="text-sm text-[var(--aurora-text-muted)]">No grades created yet.</p>}</div>
      </section>
      <section className="aurora-glass rounded-3xl p-5 sm:p-6 space-y-5">
        <div className="flex items-center gap-3"><BookOpen className="text-cyan-400" /><h2 className="text-xl font-semibold">Manage Subjects</h2></div>
        <form onSubmit={createSubject} className="space-y-3"><select value={gradeId} required aria-label="Grade" onChange={e=>setGradeId(e.target.value)} className={inputClass}><option value="">Select grade</option>{grades.map(g=><option key={g.id} value={g.id}>{g.name}</option>)}</select><input value={subjectName} maxLength={120} onChange={e=>setSubjectName(e.target.value)} placeholder="Subject name e.g. Science" aria-label="Subject name" className={inputClass} required /><div className="grid gap-3 sm:grid-cols-2"><select value={medium} aria-label="Language medium" onChange={e=>setMedium(e.target.value as CloudSubject['medium'])} className={inputClass}><option value="en">English</option><option value="si">සිංහල</option><option value="bilingual">Bilingual</option></select><button disabled={busy || !grades.length} type="submit" className="rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 px-4 font-semibold text-white disabled:opacity-50"><Plus className="inline h-4 w-4" /> Add Subject</button></div><input value={description} maxLength={240} onChange={e=>setDescription(e.target.value)} placeholder="Optional description" aria-label="Subject description" className={inputClass} /></form>
        <div className="space-y-2">{subjects.map(subject => <div key={subject.id} className="flex items-center gap-2 rounded-xl border border-[var(--aurora-border)] p-3"><div className="flex-1 min-w-0"><p className="font-medium truncate">{subject.name}</p><p className="text-xs text-[var(--aurora-text-muted)]">{grades.find(g=>g.id===subject.grade_id)?.name ?? 'Grade'} · {subject.medium}</p></div><button type="button" disabled={busy} title={`Rename ${subject.name}`} aria-label={`Rename ${subject.name}`} onClick={()=>{ const next=window.prompt('New subject name',subject.name); if(next && next.trim() && next !== subject.name) void mutate(token=>updateSubject(token,subject.id,{name:next.trim()}),'Subject updated.') }} className="rounded-lg p-2 hover:bg-white/10"><Pencil className="h-4 w-4" /></button><button type="button" disabled={busy} title={`Delete ${subject.name}`} aria-label={`Delete ${subject.name}`} onClick={()=>{ if(window.confirm(`Delete ${subject.name}?`)) void mutate(token=>deleteSubject(token,subject.id),'Subject deleted.') }} className="rounded-lg p-2 text-rose-400 hover:bg-rose-500/10"><Trash2 className="h-4 w-4" /></button></div>)}{!subjects.length && <p className="text-sm text-[var(--aurora-text-muted)]">No cloud subjects created yet.</p>}</div>
      </section>
    </div>
    {error && <p role="alert" className="rounded-xl border border-rose-400/30 bg-rose-500/10 p-4 text-sm text-rose-300">{error}</p>}
    {info && <p role="status" className="rounded-xl border border-cyan-400/30 bg-cyan-500/10 p-4 text-sm">{info}</p>}
    {loading && <p className="text-sm text-[var(--aurora-text-muted)]">Loading cloud curriculum…</p>}
    <div className="rounded-2xl border border-amber-400/30 bg-amber-500/5 p-4 text-sm"><strong>Existing Content Studio preserved.</strong> Its PDF drafts and visual resources remain local preview items. Cloud grades and subjects above are separate until the next data-sync phase. <button className="ml-2 underline" onClick={()=>setActivePage('content-studio')}>Open Content Studio</button></div>
  </div>
}
