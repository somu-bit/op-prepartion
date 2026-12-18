import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Icon } from '../components/Icons'

function Brand({ light = false }) {
  return <div className={`brand-lockup ${light ? 'light' : ''}`}><div className="brand-mark"><Icon name="ShieldCheck" size={22} /></div><div><div className="brand-name">POLICE ACADEMY</div><div className="brand-sub">ODIA · MY CONSTABLE MISSION</div></div></div>
}

export function LandingPage() {
  const { user, enterDemo } = useAuth()
  const navigate = useNavigate()
  return <div className="landing-page">
    <nav className="landing-nav"><Link to="/"><Brand /></Link><div className="landing-nav-links"><a href="#how-it-works">How it works</a><a href="#curriculum">Curriculum</a><a href="#exam-pattern">Exam pattern</a></div><div className="landing-nav-actions">{user ? <Link to="/app" className="btn btn-outline-dark">Open academy <Icon name="ArrowRight" size={16} /></Link> : <><Link to="/login" className="login-link">Log in</Link><Link to="/signup" className="btn btn-primary">Create account <Icon name="ArrowRight" size={16} /></Link></>}</div></nav>
    <section className="hero-section">
      <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot" /> YOUR PERSONAL CONSTABLE COACH</div><h1>Start from zero.<br /><span>Rise to the uniform.</span></h1><p className="hero-text">A step-by-step learning academy for Odisha Police Constable Civil preparation. Learn in simple Odia first, understand in English, practise with purpose and track every improvement.</p><div className="hero-buttons"><button className="btn btn-primary btn-large" onClick={() => user ? navigate('/app') : navigate('/signup')}>Start my mission <Icon name="ArrowRight" size={18} /></button><button className="btn btn-white btn-large" onClick={() => { enterDemo(); navigate('/app') }}><Icon name="Play" size={16} /> Explore demo</button></div><div className="hero-proof"><div className="proof-avatars"><span>ଅ</span><span>EN</span><span>GK</span></div><span>Built for learning one topic at a time</span><span className="proof-separator">·</span><span className="proof-rating"><Icon name="ShieldCheck" size={14} /> Syllabus-led</span></div></div>
      <div className="hero-visual"><div className="hero-glow" /><div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" /><div className="hero-card-main"><div className="hero-card-top"><div><span className="tiny-label">TODAY'S MISSION</span><strong>Build your foundation</strong></div><span className="date-chip">DAY 01</span></div><div className="hero-card-subject"><div className="subject-dot odia-dot">ଓ</div><div><strong>Odia Language</strong><span>Lesson 01 · Beginner</span></div><span className="lesson-now"><Icon name="Play" size={12} /> NOW</span></div><div className="hero-card-progress"><div className="progress-head"><span>Learning progress</span><strong>25%</strong></div><div className="progress-track"><div className="progress-fill orange" style={{ width: '25%' }} /></div></div><div className="hero-mini-grid"><div><span className="mini-ico"><Icon name="Clock3" size={15} /></span><strong>18 min</strong><small>Study goal</small></div><div><span className="mini-ico"><Icon name="Target" size={15} /></span><strong>70%</strong><small>Pass mark</small></div><div><span className="mini-ico"><Icon name="Flame" size={15} /></span><strong>01 day</strong><small>Study streak</small></div></div><div className="hero-card-bottom"><div className="mini-check"><Icon name="Check" size={13} /></div><span>Odia first · English next · Practice after</span></div></div><div className="floating-note note-top"><span className="float-icon orange-float"><Icon name="BookOpen" size={16} /></span><div><strong>One lesson at a time</strong><small>Learn without overload</small></div></div><div className="floating-note note-bottom"><span className="float-icon green-float"><Icon name="TrendingUp" size={16} /></span><div><strong>Progress saved</strong><small>Your journey, step by step</small></div></div></div>
    </section>
    <section className="stats-strip"><div><strong>06</strong><span>Learning areas</span></div><div><strong>70%</strong><span>Lesson pass target</span></div><div><strong>01 × 01</strong><span>One topic at a time</span></div><div><strong>24/7</strong><span>Learn at your pace</span></div></section>
    <section className="section-block" id="how-it-works"><div className="section-heading"><div className="eyebrow">YOUR LEARNING METHOD</div><h2>Understand first. Then get tested.</h2><p>Every lesson follows a repeatable structure, so you always know what to do next.</p></div><div className="steps-grid"><div className="step-card"><span className="step-num">01</span><div className="step-icon peach"><Icon name="Languages" /></div><h3>Learn in Odia</h3><p>Simple, familiar explanations with everyday examples before difficult terminology.</p></div><div className="step-card"><span className="step-num">02</span><div className="step-icon blue"><Icon name="BookOpen" /></div><h3>Understand in English</h3><p>Build exam vocabulary and learn the same concept in clear English.</p></div><div className="step-card"><span className="step-num">03</span><div className="step-icon green"><Icon name="ClipboardCheck" /></div><h3>Practise & pass</h3><p>Try questions, understand mistakes and pass the lesson assessment at 70% or more.</p></div><div className="step-card"><span className="step-num">04</span><div className="step-icon violet"><Icon name="BarChart3" /></div><h3>Track improvement</h3><p>See your study time, results, weak topics and revision needs in one place.</p></div></div></section>
    <section className="curriculum-preview" id="curriculum"><div className="curriculum-preview-copy"><div className="eyebrow">THE LEARNING MAP</div><h2>Six areas.<br />One clear mission.</h2><p>The official written-exam areas are organised into chapters and beginner-friendly lessons. Supplementary learning will always be labelled separately.</p><Link to="/signup" className="text-link">View the learning path <Icon name="ArrowRight" size={16} /></Link></div><div className="subject-preview-grid"><div className="subject-preview"><span className="subject-badge coral">ଓ</span><div><strong>Odia Language</strong><small>ଶବ୍ଦ · ବ୍ୟାକରଣ · ବାକ୍ୟ</small></div><Icon name="ArrowUpRight" size={15} /></div><div className="subject-preview"><span className="subject-badge blue">EN</span><div><strong>English Language</strong><small>Grammar · Vocabulary</small></div><Icon name="ArrowUpRight" size={15} /></div><div className="subject-preview"><span className="subject-badge violet">GK</span><div><strong>General Knowledge</strong><small>History · Polity · Science</small></div><Icon name="ArrowUpRight" size={15} /></div><div className="subject-preview"><span className="subject-badge green">∑</span><div><strong>Quantitative Aptitude</strong><small>Numbers · Arithmetic</small></div><Icon name="ArrowUpRight" size={15} /></div><div className="subject-preview"><span className="subject-badge amber">∴</span><div><strong>Reasoning</strong><small>Series · Logic · Patterns</small></div><Icon name="ArrowUpRight" size={15} /></div><div className="subject-preview"><span className="subject-badge cyan">IT</span><div><strong>Basic Computer Literacy</strong><small>Computer · Internet · Safety</small></div><Icon name="ArrowUpRight" size={15} /></div></div></section>
    <section className="exam-band" id="exam-pattern"><div><div className="eyebrow light-eyebrow">OFFICIAL PATTERN REFERENCE</div><h2>Prepare with the real exam structure in mind.</h2><p>For the 2026 common written examination: 100 MCQs, 100 marks and 120 minutes. A wrong answer carries a 0.25-mark penalty; unanswered questions carry no penalty.</p><small>Source: Advertisement 01-CRE-2026/OUSSSC, scheme of examination. Check the official portal for any later corrigendum.</small></div><div className="exam-band-numbers"><div><strong>100</strong><span>Questions</span></div><div><strong>100</strong><span>Marks</span></div><div><strong>120</strong><span>Minutes</span></div><div><strong>−0.25</strong><span>Wrong answer</span></div></div></section>
    <section className="final-cta"><div className="cta-shield"><Icon name="ShieldCheck" size={32} /></div><div><div className="eyebrow">YOUR MISSION STARTS HERE</div><h2>Small steps. Strong preparation.</h2><p>Build your foundation today. The next lesson unlocks when you earn it.</p></div><button className="btn btn-primary btn-large" onClick={() => navigate('/signup')}>Create my student account <Icon name="ArrowRight" size={17} /></button></section>
    <footer className="landing-footer"><Brand /><span>Start from zero. Learn every day. Practise with purpose. Clear the exam.</span><span>© 2026 Police Academy Odia · Independent learning project</span></footer>
  </div>
}

export function AuthPage({ mode }) {
  const signup = mode === 'signup'
  const { signUp, signIn, configured } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [values, setValues] = useState({ fullName: '', email: '', password: '', confirm: '', mobile: '', state: 'Odisha', language: 'odia', terms: false })
  const [showPassword, setShowPassword] = useState(false)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const update = (key, value) => setValues(prev => ({ ...prev, [key]: value }))
  const submit = async e => {
    e.preventDefault(); setError(''); setMessage('')
    if (signup && values.password !== values.confirm) return setError('Your passwords do not match.')
    if (signup && values.password.length < 8) return setError('Use at least 8 characters for your password.')
    if (signup && !values.terms) return setError('Please accept the terms to continue.')
    setBusy(true)
    try {
      if (signup) {
        const data = await signUp(values)
        if (!data.session) setMessage('Account created. Check your email for the verification link, then log in.')
        else navigate('/app')
      } else {
        await signIn(values.email, values.password)
        navigate(location.state?.from || '/app')
      }
    } catch (err) { setError(err.message || 'Something went wrong. Please try again.') }
    finally { setBusy(false) }
  }
  return <div className="auth-page"><div className="auth-brand-panel"><Link to="/"><Brand light /></Link><div className="auth-panel-copy"><div className="eyebrow light-eyebrow">DISCIPLINE BUILDS CONFIDENCE</div><h1>Your goal is clear.<br /><span>Your path starts here.</span></h1><p>A personal study space that remembers where you stopped, what you mastered and what needs more practice.</p><div className="auth-feature-list"><div><Icon name="CheckCircle2" /> Odia-first teaching</div><div><Icon name="CheckCircle2" /> Progress saved to your account</div><div><Icon name="CheckCircle2" /> Practice and revision together</div></div></div><div className="auth-panel-footer">POLICE ACADEMY ODIA · MY CONSTABLE MISSION</div></div><div className="auth-form-panel"><div className="auth-form-wrap"><Link to="/" className="back-home"><Icon name="ArrowLeft" size={15} /> Back to home</Link><div className="auth-heading"><div className="eyebrow">{signup ? 'BEGIN YOUR JOURNEY' : 'WELCOME BACK'}</div><h2>{signup ? 'Create your student account' : 'Log in to your academy'}</h2><p>{signup ? 'Set up your learning profile. You can change these preferences later.' : 'Continue from where you left off.'}</p></div>
      {error && <div className="alert alert-error"><Icon name="CircleHelp" size={17} />{error}</div>}{message && <div className="alert alert-success"><Icon name="CheckCircle2" size={17} />{message}</div>}
      <form className="auth-form" onSubmit={submit}>
        {signup && <label>Full name<input required value={values.fullName} onChange={e => update('fullName', e.target.value)} placeholder="Enter your full name" autoComplete="name" /></label>}
        <label>Email address<div className="input-with-icon"><Icon name="Mail" size={16} /><input required type="email" value={values.email} onChange={e => update('email', e.target.value)} placeholder="you@example.com" autoComplete="email" /></div></label>
        <label>Password<div className="password-wrap"><input required type={showPassword ? 'text' : 'password'} value={values.password} onChange={e => update('password', e.target.value)} placeholder={signup ? 'At least 8 characters' : 'Enter your password'} autoComplete={signup ? 'new-password' : 'current-password'} /><button type="button" onClick={() => setShowPassword(!showPassword)}><Icon name={showPassword ? 'EyeOff' : 'Eye'} size={16} /></button></div></label>
        {signup && <><label>Confirm password<input required type="password" value={values.confirm} onChange={e => update('confirm', e.target.value)} placeholder="Re-enter your password" autoComplete="new-password" /></label><div className="form-two-col"><label>Mobile number <span className="optional-label">Optional</span><input value={values.mobile} onChange={e => update('mobile', e.target.value)} placeholder="10-digit mobile" inputMode="numeric" maxLength={10} /></label><label>State<select value={values.state} onChange={e => update('state', e.target.value)}><option>Odisha</option><option>Other Indian state</option></select></label></div><label>Preferred teaching language<select value={values.language} onChange={e => update('language', e.target.value)}><option value="odia">Odia first, then English</option><option value="english">English first, then Odia</option><option value="hindi">Hindi support + English</option></select></label><label className="checkbox-label"><input type="checkbox" checked={values.terms} onChange={e => update('terms', e.target.checked)} /> <span>I agree to the academy terms and privacy notice.</span></label></>}
        {!signup && <div className="forgot-row"><span className="remember-note"><Icon name="CheckCircle2" size={14} /> Persistent session on this device</span><Link to="/forgot-password">Forgot password?</Link></div>}
        <button className="btn btn-primary btn-block btn-large" disabled={busy}>{busy ? 'Please wait…' : signup ? 'Create student account' : 'Log in securely'} <Icon name="ArrowRight" size={17} /></button>
      </form>
      {!configured && <div className="demo-auth-box"><div className="demo-auth-heading"><Icon name="Sparkles" size={16} /><strong>Just exploring?</strong></div><p>Open the interactive demo without creating an account. Demo progress stays on this browser only.</p><a className="btn btn-outline-dark btn-block" href="/demo.html"><Icon name="Play" size={15} /> Open interactive browser demo</a></div>}
      <div className="auth-switch">{signup ? <>Already have an account? <Link to="/login">Log in</Link></> : <>New to the academy? <Link to="/signup">Create an account</Link></>}</div><p className="auth-security"><Icon name="ShieldCheck" size={14} /> {configured ? 'Secure authentication powered by Supabase.' : 'Demo available · Cloud authentication awaits setup.'}</p>
    </div></div></div>
}

export function ResetPasswordPage() {
  const { updatePassword, configured } = useAuth()
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const submit = async e => {
    e.preventDefault(); setError(''); setMessage('')
    if (password.length < 8) return setError('Use at least 8 characters for your new password.')
    if (password !== confirm) return setError('Your passwords do not match.')
    setBusy(true)
    try { await updatePassword(password); setMessage('Your password has been updated. You can now log in.'); setTimeout(() => navigate('/login'), 1200) }
    catch (err) { setError(err.message || 'The reset link may have expired. Request a new one.') }
    finally { setBusy(false) }
  }
  return <div className="minimal-auth"><div className="minimal-card"><Link to="/"><Brand /></Link><div className="auth-heading"><div className="eyebrow">ACCOUNT RECOVERY</div><h2>Choose a new password</h2><p>Set a new password for your student account.</p></div>{error && <div className="alert alert-error">{error}</div>}{message && <div className="alert alert-success">{message}</div>}<form onSubmit={submit} className="auth-form"><label>New password<input type="password" required minLength={8} value={password} onChange={e => setPassword(e.target.value)} autoComplete="new-password" /></label><label>Confirm new password<input type="password" required minLength={8} value={confirm} onChange={e => setConfirm(e.target.value)} autoComplete="new-password" /></label><button className="btn btn-primary btn-block" disabled={busy || !configured}>{busy ? 'Updating…' : 'Update password'} <Icon name="Check" size={16} /></button></form>{!configured && <p className="setup-inline-note">Set up Supabase before password reset can work.</p>}<Link to="/login" className="back-home"><Icon name="ArrowLeft" size={15} /> Back to log in</Link></div></div>
}

export function SetupPage() {
  return <div className="minimal-auth"><div className="minimal-card"><Link to="/"><Brand /></Link><div className="auth-heading"><div className="eyebrow">DEVELOPER SETUP</div><h2>Connect your academy to Supabase</h2><p>The downloadable source includes the schema, starter content and configuration template.</p></div><ol className="setup-steps"><li><strong>Create a Supabase project.</strong><span>Copy its Project URL and anon/public key from Project Settings → API.</span></li><li><strong>Configure environment variables.</strong><span>Copy <code>.env.example</code> to <code>.env</code> and set <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code>.</span></li><li><strong>Run the database migration.</strong><span>Paste <code>supabase/migrations/001_initial_schema.sql</code> into the Supabase SQL Editor and run it.</span></li><li><strong>Load the starter lessons.</strong><span>Run <code>supabase/seed.sql</code> after the migration.</span></li><li><strong>Start the web app.</strong><span>Run <code>npm install</code>, then <code>npm run dev</code>. Add your deployed domain to Supabase Auth URL settings before using email links.</span></li></ol><div className="alert alert-info"><Icon name="Info" size={16} /> Never put a Supabase service-role key in the frontend. Use only the anon/public key in Vite environment variables.</div><Link to="/" className="back-home"><Icon name="ArrowLeft" size={15} /> Back to home</Link></div></div>
}

export function ForgotPasswordPage() {
  const { resetPassword, configured } = useAuth()
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = async e => { e.preventDefault(); setBusy(true); setError(''); setMessage(''); try { await resetPassword(email); setMessage('Password reset instructions have been sent if the email belongs to an account.') } catch (err) { setError(err.message) } finally { setBusy(false) } }
  return <div className="minimal-auth"><div className="minimal-card"><Link to="/"><Brand /></Link><div className="auth-heading"><div className="eyebrow">ACCOUNT RECOVERY</div><h2>Reset your password</h2><p>Enter the email address connected to your student account.</p></div>{error && <div className="alert alert-error">{error}</div>}{message && <div className="alert alert-success">{message}</div>}<form onSubmit={submit} className="auth-form"><label>Email address<input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" /></label><button className="btn btn-primary btn-block" disabled={busy || !configured}>{busy ? 'Sending…' : 'Send reset link'} <Icon name="ArrowRight" size={16} /></button></form>{!configured && <p className="setup-inline-note">Set up Supabase before password reset can work. The demo does not collect passwords.</p>}<Link to="/login" className="back-home"><Icon name="ArrowLeft" size={15} /> Back to log in</Link></div></div>
}
