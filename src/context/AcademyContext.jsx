import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useAuth } from './AuthContext'
import { getDemoProgress, loadProgress, persistAttempt, persistBookmark, persistLesson, persistStudySession, persistPlannerTasks, persistDailyGoal, saveDemoProgress } from '../lib/progress'

const AcademyContext = createContext(null)
const initial = () => ({ ...getDemoProgress(), plannerTasks: [], dailyGoalMinutes: 180 })

export function AcademyProvider({ children }) {
  const { user, demo, configured } = useAuth()
  const [progress, setProgress] = useState(initial)
  const [loadingProgress, setLoadingProgress] = useState(false)
  const [syncError, setSyncError] = useState('')

  useEffect(() => {
    if (!user) { setProgress(initial()); return }
    let alive = true
    setLoadingProgress(true)
    loadProgress(user.id, demo).then(result => {
      if (alive) setProgress({ ...initial(), ...result })
    }).catch(error => {
      if (alive) setSyncError(error.message || 'Could not load saved progress.')
    }).finally(() => alive && setLoadingProgress(false))
    return () => { alive = false }
  }, [user?.id, demo, configured])

  const commit = updater => {
    setProgress(prev => {
      const next = typeof updater === 'function' ? updater(prev) : { ...prev, ...updater }
      if (demo || !configured) saveDemoProgress(next)
      return next
    })
  }

  const startLesson = async lessonId => {
    commit(prev => ({ ...prev, lastLessonId: lessonId }))
    const isDone = progress.completed.includes(lessonId)
    if (!isDone && user) {
      try { await persistLesson(user.id, lessonId, 'started', demo) } catch (e) { setSyncError(e.message) }
    }
  }

  const saveAttempt = async attempt => {
    const record = { ...attempt, id: `attempt-${Date.now()}`, createdAt: new Date().toISOString() }
    const cloudMode = Boolean(user && configured && !demo)
    commit(prev => ({
      ...prev,
      attempts: [record, ...(prev.attempts || [])],
      // In cloud mode, the mistake notebook is updated only from the server's checked answers.
      mistakes: cloudMode ? (prev.mistakes || []) : [...(prev.mistakes || []), ...(attempt.answers || []).filter(a => !a.correct).map(a => ({ ...a, lessonId: a.lessonId || attempt.lessonId, createdAt: record.createdAt }))],
      ...(!cloudMode && attempt.kind === 'assessment' && attempt.passed && !prev.completed.includes(attempt.lessonId) ? { completed: [...prev.completed, attempt.lessonId] } : {}),
    }))
    if (user) {
      try {
        const verified = await persistAttempt(user.id, attempt, demo)
        if (cloudMode && verified) {
          const verifiedAnswers = verified.answers || []
          const serverPassed = attempt.kind === 'assessment' && Number(verified.accuracy) >= 70
          commit(prev => ({
            ...prev,
            attempts: (prev.attempts || []).map(row => row.id === record.id ? {
              ...record,
              score: Number(verified.score || 0),
              accuracy: Number(verified.accuracy || 0),
              correctCount: Number(verified.correct_count || 0),
              incorrectCount: Number(verified.incorrect_count || 0),
              answers: verifiedAnswers,
              passed: serverPassed,
            } : row),
            mistakes: [...(prev.mistakes || []), ...verifiedAnswers.filter(a => !a.correct).map(a => ({ ...a, lessonId: a.lessonId || attempt.lessonId, createdAt: record.createdAt }))],
            completed: attempt.kind === 'assessment' ? (serverPassed ? [...new Set([...(prev.completed || []), attempt.lessonId])] : prev.completed.filter(id => id !== attempt.lessonId)) : prev.completed,
          }))
          if (serverPassed) await persistLesson(user.id, attempt.lessonId, 'completed', demo)
          return { ...verified, passed: serverPassed }
        } else if (attempt.kind === 'assessment' && attempt.passed) {
          await persistLesson(user.id, attempt.lessonId, 'completed', demo)
          return { ...attempt, passed: true }
        } else {
          return verified
        }
      } catch (e) {
        setSyncError(e.message || 'Progress could not sync to the cloud. The result has not been confirmed by the server.')
        if (cloudMode) {
          commit(prev => ({ ...prev, attempts: prev.attempts.filter(row => row.id !== record.id), completed: attempt.kind === 'assessment' ? prev.completed.filter(id => id !== attempt.lessonId) : prev.completed }))
        }
        throw e
      }
    }
  }

  const toggleBookmark = async lessonId => {
    const shouldAdd = !progress.bookmarks.includes(lessonId)
    commit(prev => ({ ...prev, bookmarks: shouldAdd ? [...prev.bookmarks, lessonId] : prev.bookmarks.filter(id => id !== lessonId) }))
    if (user) {
      try { await persistBookmark(user.id, lessonId, shouldAdd, demo) } catch (e) { setSyncError(e.message) }
    }
  }

  const recordStudyTime = async seconds => {
    if (!seconds || seconds < 5) return
    const today = new Intl.DateTimeFormat('en-CA').format(new Date())
    commit(prev => ({ ...prev, studySeconds: (prev.studySeconds || 0) + seconds, dailyStudy: { ...(prev.dailyStudy || {}), [today]: (prev.dailyStudy?.[today] || 0) + seconds } }))
    if (user) {
      try { await persistStudySession(user.id, seconds, demo) } catch (e) { setSyncError(e.message) }
    }
  }

  const updatePlannerTasks = async tasks => {
    commit(prev => ({ ...prev, plannerTasks: tasks }))
    if (user) { try { await persistPlannerTasks(user.id, tasks, demo) } catch (e) { setSyncError(e.message || 'Planner tasks could not sync.') } }
  }
  const updateDailyGoal = async minutes => {
    commit(prev => ({ ...prev, dailyGoalMinutes: minutes }))
    if (user) { try { await persistDailyGoal(user.id, minutes, demo) } catch (e) { setSyncError(e.message || 'Daily goal could not sync.') } }
  }
  const clearSyncError = () => setSyncError('')

  const value = useMemo(() => ({ progress, loadingProgress, syncError, clearSyncError, startLesson, saveAttempt, toggleBookmark, recordStudyTime, updatePlannerTasks, updateDailyGoal }), [progress, loadingProgress, syncError, user, demo])
  return <AcademyContext.Provider value={value}>{children}</AcademyContext.Provider>
}

export const useAcademy = () => useContext(AcademyContext)
