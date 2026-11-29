import { useState, type FormEvent } from 'react'
import { Link, NavLink, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import HelperCards from '../components/HelperCards'
import { useI18n } from '../i18n/I18nContext'
import { NeighbourhoodInput } from '../components/NeighbourhoodInput'
import type { SignupRole } from '../api/types'

const ROLES: SignupRole[] = ['REQUESTER', 'GIVER', 'BOTH']

export default function AuthPage({ mode }: { mode: 'login' | 'register' }) {
  const { login, register } = useAuth()
  const { t, lang, setLang } = useI18n()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  // Set by the landing page: ?role=GIVER preselects the role, ?next= is where to go after (same-site paths only).
  const next = params.get('next')
  const safeNext = next?.startsWith('/') && !next.startsWith('//') ? next : null
  const query = params.toString() ? `?${params}` : ''
  const [form, setForm] = useState({ displayName: '', email: '', password: '', neighbourhood: '', phone: '' })
  const [role, setRole] = useState<SignupRole>(() => {
    const r = params.get('role') as SignupRole | null
    return r && ROLES.includes(r) ? r : 'REQUESTER'
  })
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [k]: e.target.value })

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    setBusy(true)
    try {
      if (mode === 'login') {
        await login(form.email, form.password)
        navigate(safeNext ?? '/')
      } else {
        await register({ ...form, phone: form.phone || undefined, role })
        // Givers need categories + prices before anyone can be matched to them.
        navigate(role === 'REQUESTER' ? safeNext ?? '/' : '/giver/onboarding')
      }
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="auth">
      <button className="auth-lang" onClick={() => setLang(lang === 'en' ? 'mk' : 'en')}
        aria-label={lang === 'en' ? 'Switch to Macedonian' : 'Switch to English'}>
        <span aria-hidden="true">🌐</span> {lang === 'en' ? 'МК' : 'EN'}
      </button>
      <section className="auth-hero">
        <Link to="/welcome" className="auth-brand"><span className="auth-logo">R</span>{t.appName}</Link>
        <div>
          <h1>{t.auth.heroTitle}</h1>
          <p>{t.auth.heroSub}</p>
          <HelperCards captions={t.auth.helperCaptions} label={t.auth.sceneAlt} />
        </div>
        <div />
      </section>

      <section className="auth-panel">
        <form className="auth-form" onSubmit={submit}>
          <div className="auth-tabs">
            <NavLink to={`/login${query}`} replace>{t.auth.signIn}</NavLink>
            <NavLink to={`/register${query}`} replace>{t.auth.createAccount}</NavLink>
          </div>

          {mode === 'register' && (
            <fieldset className="role-picker">
              <legend>{t.auth.roleLabel}</legend>
              {ROLES.map((r) => (
                <label key={r} className={`role-option${role === r ? ' active' : ''}`}>
                  <input type="radio" name="role" value={r} checked={role === r} onChange={() => setRole(r)} />
                  <strong>{t.auth.roles[r].title}</strong>
                  <span>{t.auth.roles[r].hint}</span>
                </label>
              ))}
            </fieldset>
          )}
          {mode === 'register' && (
            <div><label>{t.auth.name}</label><input value={form.displayName} onChange={set('displayName')} autoComplete="name" required /></div>
          )}
          <div><label>{t.auth.email}</label><input type="email" value={form.email} onChange={set('email')} autoComplete="email" required /></div>
          <div>
            <label>{t.auth.password}</label>
            <div className="password-field">
              <input type={showPassword ? 'text' : 'password'} minLength={mode === 'register' ? 8 : undefined} value={form.password} onChange={set('password')}
                autoComplete={mode === 'register' ? 'new-password' : 'current-password'} required />
              <button type="button" className="password-toggle" onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword} tabIndex={-1}>
                {showPassword ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                )}
              </button>
            </div>
          </div>
          {mode === 'register' && (
            <>
              <div>
                <label>{t.auth.neighbourhood}</label>
                <NeighbourhoodInput value={form.neighbourhood} onChange={(v) => setForm((f) => ({ ...f, neighbourhood: v }))}
                  placeholder={t.auth.neighbourhoodPlaceholder} ariaLabel={t.auth.neighbourhood} required />
                <p className="auth-hint">{t.auth.neighbourhoodHint}</p>
              </div>
              <div>
                <label>{t.auth.phone}</label>
                <input type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" />
                <p className="auth-hint">{t.auth.phoneHint}</p>
              </div>
            </>
          )}

          {error && <p className="error">{error}</p>}
          <button className="primary auth-submit" type="submit" disabled={busy}>{t.auth.continue}</button>
          <p className="auth-terms">{t.auth.terms}</p>
        </form>
      </section>
    </div>
  )
}
