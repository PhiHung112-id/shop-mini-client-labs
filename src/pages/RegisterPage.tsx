import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import { getErrorMessage } from '../services/api'
import PageFrame from '../components/PageFrame'

export default function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const change = (key: keyof typeof form, value: string) => setForm(old => ({ ...old, [key]: value }))
  async function submit(e: FormEvent) {
    e.preventDefault(); setError('')
    if (form.password !== form.confirm) { setError('Hai mật khẩu không khớp'); return }
    setBusy(true)
    try { await register(form.fullName, form.email, form.password); navigate('/', { replace: true }) }
    catch (err) { setError(getErrorMessage(err)) }
    finally { setBusy(false) }
  }
  return <PageFrame title="Đăng ký" type="about">
    <form className="lab-form auth-form" onSubmit={submit}>
      <h2>Đăng ký tài khoản</h2>
      <label>Họ tên<input value={form.fullName} onChange={e => change('fullName', e.target.value)} required /></label>
      <label>Email<input type="email" value={form.email} onChange={e => change('email', e.target.value)} required /></label>
      <label>Mật khẩu<input type="password" autoComplete="new-password" value={form.password} onChange={e => change('password', e.target.value)} required /></label>
      <label>Nhập lại mật khẩu<input type="password" autoComplete="new-password" value={form.confirm} onChange={e => change('confirm', e.target.value)} required /></label>
      {error && <p className="error" role="alert">{error}</p>}
      <button className="button button-primary" disabled={busy}>{busy ? 'Đang đăng ký...' : 'Đăng ký'}</button>
      <p>Đã có tài khoản? <Link to="/login">Đăng nhập</Link></p>
    </form>
  </PageFrame>
}
