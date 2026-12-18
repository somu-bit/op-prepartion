import { supabase, isSupabaseConfigured } from './supabase'

const DEMO_KEY = 'police-academy-odia-demo-progress-v1'

const emptyProgress = () => ({
  completed: [],
  attempts: [],
  mistakes: [],
  bookmarks: [],
  studySeconds: 0,
  lastLessonId: 'odia-words',
  startedAt: new Date().toISOString(),
  dailyStudy: {},
})

export function getDemoProgress() {
  try {
    return { ...emptyProgress(), ...(JSON.parse(localStorage.getItem(DEMO_KEY) || '{}')) }
  } catch {
    return emptyProgress()
  }
}

export function saveDemoProgress(progress) {
  localStorage.setItem(DEMO_KEY, JSON.stringify(progress))
}

export async function loadProgress(userId, demo = false) {
  if (demo || !isSupabaseConfigured || !userId) return getDemoProgress()
  const today = new Intl.DateTimeFormat('en-CA').format(new Date())
  const [lessonRes, attemptRes, bookmarkRes, sessionRes, plannerRes, profileRes] = await Promise.all([
    supabase.from('lesson_progress').select('lesson_id,status,completed_at,time_spent_seconds,updated_at').eq('user_id', userId).order('updated_at', { ascending: false }),
    supabase.from('practice_attempts').select('id,lesson_id,score,accuracy,correct_count,incorrect_count,answers,created_at').eq('user_id', userId).order('created_at', { ascending: false }).limit(100),
    supabase.from('bookmarks').select('lesson_id').eq('user_id', userId),
    supabase.from('study_sessions').select('duration_seconds,started_at').eq('user_id', userId).limit(500),
    supabase.from('planner_tasks').select('id,title,completed,created_at').eq('user_id', userId).eq('planned_date', today).order('created_at', { ascending: true }),
    supabase.from('profiles').select('daily_goal_minutes').eq('id', userId).maybeSingle(),
  ])
  for (const result of [lessonRes, attemptRes, bookmarkRes, sessionRes, plannerRes, profileRes]) {
    if (result.error) throw result.error
  }
  const sessions = sessionRes.data || []
  const dailyStudy = {}
  sessions.forEach(s => {
    const key = new Intl.DateTimeFormat('en-CA').format(new Date(s.started_at))
    dailyStudy[key] = (dailyStudy[key] || 0) + (s.duration_seconds || 0)
  })
  const rows = lessonRes.data || []
  const attemptRows = (attemptRes.data || []).map(a => ({
    ...a,
    lessonId: a.lesson_id,
    correctCount: a.correct_count,
    incorrectCount: a.incorrect_count,
    createdAt: a.created_at,
  }))
  return {
    completed: rows.filter(r => r.status === 'completed').map(r => r.lesson_id),
    attempts: attemptRows,
    mistakes: attemptRows.flatMap(a => (a.answers || []).filter(x => !x.correct).map(x => ({ ...x, lessonId: x.lessonId || a.lessonId, createdAt: a.createdAt }))),
    bookmarks: (bookmarkRes.data || []).map(b => b.lesson_id),
    studySeconds: sessions.reduce((sum, s) => sum + (s.duration_seconds || 0), 0),
    lastLessonId: rows.find(r => r.status === 'started')?.lesson_id || 'odia-words',
    dailyStudy,
    plannerTasks: (plannerRes.data || []).map(task => ({ id: task.id, title: task.title, done: task.completed, createdAt: task.created_at })),
    dailyGoalMinutes: profileRes.data?.daily_goal_minutes || 180,
  }
}

export async function persistAttempt(userId, attempt, demo = false) {
  if (demo || !isSupabaseConfigured || !userId) return null
  const { data, error } = await supabase.rpc('record_practice_attempt', {
    p_lesson_id: attempt.kind === 'mock' ? null : attempt.lessonId,
    p_attempt_type: attempt.kind || 'practice',
    p_duration_seconds: attempt.durationSeconds || 0,
    // Only the selected option is sent. Correct answers are checked against the protected database bank.
    p_answers: (attempt.answers || []).map(answer => ({
      question: answer.question,
      chosenIndex: answer.chosenIndex,
    })),
  })
  if (error) throw error
  return data
}

export async function persistLesson(userId, lessonId, status, demo = false) {
  if (demo || !isSupabaseConfigured || !userId) return
  const rpcName = status === 'completed' ? 'complete_lesson' : 'start_lesson'
  const { error } = await supabase.rpc(rpcName, { p_lesson_slug: lessonId })
  if (error) throw error
}

export async function persistBookmark(userId, lessonId, isBookmarked, demo = false) {
  if (demo || !isSupabaseConfigured || !userId) return
  const result = isBookmarked
    ? await supabase.from('bookmarks').upsert({ user_id: userId, lesson_id: lessonId }, { onConflict: 'user_id,lesson_id' })
    : await supabase.from('bookmarks').delete().eq('user_id', userId).eq('lesson_id', lessonId)
  if (result.error) throw result.error
}

export async function persistStudySession(userId, durationSeconds, demo = false) {
  if (demo || !isSupabaseConfigured || !userId || durationSeconds < 5) return
  const { error } = await supabase.from('study_sessions').insert({ user_id: userId, duration_seconds: durationSeconds })
  if (error) throw error
}

export async function persistPlannerTasks(userId, tasks, demo = false) {
  if (demo || !isSupabaseConfigured || !userId) return
  const plannedDate = new Intl.DateTimeFormat('en-CA').format(new Date())
  const { error: deleteError } = await supabase.from('planner_tasks').delete().eq('user_id', userId).eq('planned_date', plannedDate)
  if (deleteError) throw deleteError
  if (!tasks.length) return
  const { error } = await supabase.from('planner_tasks').insert(tasks.map(task => ({
    user_id: userId,
    title: task.title,
    planned_date: plannedDate,
    completed: Boolean(task.done),
  })))
  if (error) throw error
}

export async function persistDailyGoal(userId, minutes, demo = false) {
  if (demo || !isSupabaseConfigured || !userId) return
  const { error } = await supabase.from('profiles').update({ daily_goal_minutes: minutes }).eq('id', userId)
  if (error) throw error
}

export function clearDemoProgress() {
  localStorage.removeItem(DEMO_KEY)
}
