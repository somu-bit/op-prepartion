import { useEffect, useState } from 'react'
import { supabase, isSupabaseConfigured } from '../lib/supabase'
import { Icon } from '../components/Icons'

export function AdminPage() {
  const [stats, setStats] = useState({ students: 0, lessons: 0, subjects: 0, exams: 0 })
  const [lessons, setLessons] = useState([])
  const [announcements, setAnnouncements] = useState([])
  const [busy, setBusy] = useState(true)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ title: '', body: '', type: 'general' })
  const [message, setMessage] = useState('')
  useEffect(() => {
    let alive = true
    const load = async () => {
      if (!isSupabaseConfigured) { setBusy(false); setError('Configure Supabase before using the admin content tools.'); return }
      const [profiles, lessonRows, subjectRows, exams, lessonList, announcementRows] = await Promise.all([
        supabase.from('profiles').select('id', { count: 'exact', head: true }),
        supabase.from('lessons').select('slug', { count: 'exact', head: true }).eq('published', true),
        supabase.from('subjects').select('slug', { count: 'exact', head: true }),
        supabase.from('examinations').select('id', { count: 'exact', head: true }),
        supabase.from('lessons').select('slug,title,published,updated_at').order('updated_at', { ascending: false }).limit(10),
        supabase.from('announcements').select('id,title,body,published,created_at').order('created_at', { ascending: false }).limit(10),
      ])
      const issue = [profiles, lessonRows, subjectRows, exams, lessonList, announcementRows].find(x => x.error)
      if (issue?.error) { if (alive) setError(issue.error.message) }
      else if (alive) {
        setStats({ students: profiles.count || 0, lessons: lessonRows.count || 0, subjects: subjectRows.count || 0, exams: exams.count || 0 })
        setLessons(lessonList.data || [])
        setAnnouncements(announcementRows.data || [])
      }
      if (alive) setBusy(false)
    }
    load()
    return () => { alive = false }
  }, [])

  const publishAnnouncement = async e => {
    e.preventDefault(); setError(''); setMessage('')
    if (!form.title.trim() || !form.body.trim()) return
    const { error: insertError } = await supabase.from('announcements').insert({ title: form.title, body: form.body, type: form.type, published: true })
    if (insertError) setError(insertError.message)
    else { setAnnouncements(prev => [{ ...form, id: Date.now(), published: true, created_at: new Date().toISOString() }, ...prev]); setForm({ title: '', body: '', type: 'general' }); setMessage('Announcement published.') }
  }

  return <main className="admin-main"><div className="admin-page-head"><div><div className="eyebrow">ACADEMY MANAGEMENT</div><h1>Admin dashboard</h1><p>Monitor student activity and manage academy information.</p></div><span className="admin-tag"><Icon name="ShieldCheck" size={14} /> Admin access verified</span></div>
    {error && <div className="alert alert-error"><Icon name="AlertCircle" size={16} />{error}</div>}{message && <div className="alert alert-success"><Icon name="CheckCircle2" size={16} />{message}</div>}
    <div className="admin-stats-grid">{[{ label: 'Registered students', value: stats.students, icon: 'Users' }, { label: 'Published lesson records', value: stats.lessons, icon: 'BookOpen' }, { label: 'Subjects', value: stats.subjects, icon: 'Layers' }, { label: 'Examinations', value: stats.exams, icon: 'ClipboardCheck' }].map((s, i) => <div className="admin-stat" key={s.label}><span className={`admin-stat-icon tone-${i}`}><Icon name={s.icon} /></span><small>{s.label}</small><strong>{busy ? '—' : s.value}</strong></div>)}</div>
    <div className="admin-content-grid"><section className="panel admin-table-panel"><div className="panel-header"><div><h3>Recent lesson records</h3><p>Records available in the Supabase content database.</p></div><span className="tag">Latest 10</span></div>{lessons.length ? <div className="admin-table"><div className="admin-table-row admin-table-header"><span>Lesson</span><span>Slug</span><span>Status</span></div>{lessons.map(l => <div className="admin-table-row" key={l.slug}><strong>{l.title}</strong><span>{l.slug}</span><span className={`tag ${l.published ? 'tag-green' : ''}`}>{l.published ? 'Published' : 'Draft'}</span></div>)}</div> : <div className="admin-empty">No lesson records found. Run the supplied seed.sql file or create content after setup.</div>}</section>
      <section className="panel admin-announcement-panel"><div className="panel-header"><div><h3>Publish announcement</h3><p>Share an update with students.</p></div><span className="soft-icon"><Icon name="Bell" /></span></div><form className="admin-announcement-form" onSubmit={publishAnnouncement}><label>Announcement title<input required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="e.g. New practice set added" /></label><label>Message<textarea required rows={4} value={form.body} onChange={e => setForm({ ...form, body: e.target.value })} placeholder="Write a clear update for students…" /></label><label>Type<select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}><option value="general">General</option><option value="exam">Exam update</option><option value="resource">Learning resource</option></select></label><button className="btn btn-primary btn-block" disabled={!isSupabaseConfigured}>Publish announcement <Icon name="ArrowRight" size={15} /></button></form></section></div>
    <section className="panel admin-recent-announcements"><div className="panel-header"><div><h3>Recent announcements</h3><p>Published student-facing updates.</p></div></div>{announcements.length ? announcements.map(a => <div className="announcement-row" key={a.id}><div><strong>{a.title}</strong><p>{a.body}</p></div><span className={`tag ${a.published ? 'tag-green' : ''}`}>{a.published ? 'Published' : 'Draft'}</span></div>) : <div className="admin-empty">No announcements have been published.</div>}</section>
    <div className="admin-security-note"><Icon name="Lock" size={17} /><div><strong>Role-based access is enforced in Supabase.</strong><p>This page is protected by a database-backed administrator role. Do not add an Admin option to public registration. Assign admin access manually in the Supabase SQL editor using the instructions in README.md.</p></div></div>
  </main>
}
