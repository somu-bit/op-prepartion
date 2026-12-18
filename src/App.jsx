import React, { useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AcademyProvider } from './context/AcademyContext'
import { useAuth } from './context/AuthContext'
import { LandingPage, AuthPage, ForgotPasswordPage, ResetPasswordPage, SetupPage } from './pages/PublicPages'
import { DashboardPage, SyllabusPage, LessonPage, PracticePage, MockExamPage, PlannerPage, RevisionPage, AnalyticsPage, ResourcesPage, ProfilePage } from './pages/StudentPages'
import { AdminPage } from './pages/AdminPage'
import Sidebar from './components/Sidebar'
import { Icon } from './components/Icons'

function RequireAuth({ children }) {
  const { user, loading } = useAuth()
  const location = useLocation()
  if (loading) return <div className="full-loader"><div className="loader-ring" /><span>Preparing your academy…</span></div>
  return user ? children : <Navigate to="/login" replace state={{ from: location.pathname }} />
}

function RequireAdmin({ children }) {
  const { user, profile, demo, loading } = useAuth()
  if (loading) return <div className="full-loader"><div className="loader-ring" /><span>Verifying administrator access…</span></div>
  if (!user) return <Navigate to="/login" replace state={{ from: '/admin' }} />
  if (demo || profile?.role !== 'admin') return <Navigate to="/app" replace />
  return children
}

function StudentLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { profile, demo, signOut } = useAuth()
  const [showQuick, setShowQuick] = useState(false)
  return <div className="app-shell">
    <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
    <div className="main-column">
      <header className="topbar">
        <div className="topbar-left">
          <button className="icon-button menu-trigger" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Icon name="Menu" /></button>
          <div className="breadcrumb"><span>My Academy</span><Icon name="ChevronRight" size={14} /><strong>Constable Civil Preparation</strong></div>
        </div>
        <div className="topbar-actions">
          {demo && <span className="demo-pill"><span /> DEMO MODE</span>}
          <button className="icon-button notification-button" title="Notifications"><Icon name="Bell" /></button>
          <button className="top-profile" onClick={() => setShowQuick(!showQuick)}><span className="avatar small">{(profile?.full_name || 'S').slice(0,1).toUpperCase()}</span><span>{profile?.full_name?.split(' ')[0] || 'Student'}</span><Icon name="ChevronDown" size={14} /></button>
          {showQuick && <div className="quick-menu"><button onClick={() => { setShowQuick(false); window.location.href = '/app/profile' }}><Icon name="User" size={16} /> My profile</button><button onClick={async () => { await signOut(); window.location.href = '/' }}><Icon name="LogOut" size={16} /> Sign out</button></div>}
        </div>
      </header>
      <main className="page-content">
        {demo && <div className="demo-notice"><Icon name="Info" size={16} /><span><strong>Demo mode:</strong> your progress is saved in this browser only. Set up Supabase to enable real accounts and cross-device cloud sync.</span><a href="/setup">Setup guide</a></div>}
        <React.Suspense fallback={<div className="page-loader"><div className="loader-ring" /></div>}>
          <Routes>
            <Route index element={<DashboardPage />} />
            <Route path="syllabus" element={<SyllabusPage />} />
            <Route path="lesson/:lessonId" element={<LessonPage />} />
            <Route path="practice" element={<PracticePage />} />
            <Route path="mock" element={<MockExamPage />} />
            <Route path="planner" element={<PlannerPage />} />
            <Route path="revision" element={<RevisionPage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            <Route path="resources" element={<ResourcesPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="*" element={<Navigate to="/app" replace />} />
          </Routes>
        </React.Suspense>
      </main>
      <footer className="app-footer"><span>POLICE ACADEMY ODIA</span><span>Learn with discipline · Practice with purpose</span></footer>
    </div>
  </div>
}

function AdminLayout() {
  const { signOut } = useAuth()
  return <div className="admin-shell">
    <header className="admin-topbar"><div className="brand-lockup compact"><div className="brand-mark"><Icon name="ShieldCheck" /></div><div><div className="brand-name">POLICE ACADEMY</div><div className="brand-sub">ADMINISTRATION CONSOLE</div></div></div><div className="admin-top-right"><span className="admin-tag"><Icon name="ShieldCheck" size={14} /> VERIFIED ADMIN AREA</span><button className="btn btn-quiet" onClick={async () => { await signOut(); window.location.href = '/' }}>Sign out <Icon name="LogOut" size={15} /></button></div></header>
    <AdminPage />
  </div>
}

function AppRoutes() {
  return <Routes>
    <Route path="/" element={<LandingPage />} />
    <Route path="/login" element={<AuthPage mode="login" />} />
    <Route path="/signup" element={<AuthPage mode="signup" />} />
    <Route path="/forgot-password" element={<ForgotPasswordPage />} />
    <Route path="/reset-password" element={<ResetPasswordPage />} />
    <Route path="/setup" element={<SetupPage />} />
    <Route path="/app/*" element={<RequireAuth><StudentLayout /></RequireAuth>} />
    <Route path="/admin/*" element={<RequireAdmin><AdminLayout /></RequireAdmin>} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
}

export default function App() {
  return <AcademyProvider><AppRoutes /></AcademyProvider>
}
