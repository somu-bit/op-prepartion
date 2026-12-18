import { NavLink, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { Icon } from './Icons'

const mainLinks = [
  { to: '/app', label: 'Dashboard', icon: 'LayoutDashboard', end: true },
  { to: '/app/syllabus', label: 'My Syllabus', icon: 'BookOpen' },
  { to: '/app/practice', label: 'Practice Centre', icon: 'ClipboardCheck' },
  { to: '/app/mock', label: 'Mock Examination', icon: 'Timer' },
]
const toolsLinks = [
  { to: '/app/planner', label: 'Daily Planner', icon: 'CalendarDays' },
  { to: '/app/revision', label: 'Revision Centre', icon: 'RefreshCw' },
  { to: '/app/analytics', label: 'My Analytics', icon: 'BarChart3' },
  { to: '/app/resources', label: 'Learning Resources', icon: 'Play' },
]

export default function Sidebar({ mobileOpen, setMobileOpen }) {
  const { profile, demo } = useAuth()
  const location = useLocation()
  const allLinks = [...mainLinks, ...toolsLinks]
  const isActive = to => to === '/app' ? location.pathname === '/app' : location.pathname.startsWith(to)
  return <>
    {mobileOpen && <div className="mobile-scrim" onClick={() => setMobileOpen(false)} />}
    <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
      <div className="brand-lockup">
        <div className="brand-mark"><Icon name="ShieldCheck" size={22} /></div>
        <div><div className="brand-name">POLICE ACADEMY</div><div className="brand-sub">ODIA · MY CONSTABLE MISSION</div></div>
        <button className="icon-button sidebar-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><Icon name="X" /></button>
      </div>
      <div className="sidebar-label">LEARNING</div>
      <nav className="side-nav">
        {mainLinks.map(link => <NavLink key={link.to} end={link.end} to={link.to} onClick={() => setMobileOpen(false)} className={({ isActive: active }) => `nav-link ${active ? 'active' : ''}`}><Icon name={link.icon} /><span>{link.label}</span></NavLink>)}
      </nav>
      <div className="sidebar-label tools-label">YOUR TOOLS</div>
      <nav className="side-nav">
        {toolsLinks.map(link => <NavLink key={link.to} to={link.to} onClick={() => setMobileOpen(false)} className={({ isActive: active }) => `nav-link ${active ? 'active' : ''}`}><Icon name={link.icon} /><span>{link.label}</span></NavLink>)}
      </nav>
      <div className="sidebar-lower">
        <div className="sidebar-mission">
          <div className="mission-icon"><Icon name="Target" size={16} /></div>
          <div className="mission-title">Your mission</div>
          <p>One topic at a time. One better score every day.</p>
          <div className="mission-line"><span>Stay consistent</span><Icon name="Flame" size={14} /></div>
        </div>
        {profile?.role === 'admin' && <NavLink to="/admin" className="nav-link admin-link"><Icon name="Shield" /><span>Admin Console</span></NavLink>}
        <div className="sidebar-user"><div className="avatar">{(profile?.full_name || 'S').slice(0,1).toUpperCase()}</div><div className="user-meta"><strong>{profile?.full_name || 'Student'}</strong><span>{demo ? 'Demo account' : 'Student account'}</span></div><Icon name="MoreHorizontal" className="muted-icon" /></div>
      </div>
    </aside>
  </>
}
