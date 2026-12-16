import { useState } from 'react'
import type { FormEvent } from 'react'
import PageFrame from '../components/PageFrame'
import { changePassword } from '../services/authService'
import { getErrorMessage } from '../services/api'
export default function PasswordPage() {
  const [oldPassword, setOld] = useState('')
  const [newPassword, setNew] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  async function submit(e: FormEvent) {
    e.preventDefault(); setError(''); setMessage('')
    if (newPassword !== confirm) { setError('Hai mật khẩu không khớp'); return }
    setBusy(true)
    try { const res = await changePassword(oldPassword, newPassword); setMessage(res.message); setOld(''); setNew(''); setConfirm('') }
    catch (err) { setError(getErrorMessage(err)) }
    finally { setBusy(false) }
  }
  return <PageFrame title="Đổi mật khẩu" type="about">
    <form className="lab-form auth-form" onSubmit={submit}>
      <label>Mật khẩu cũ<input type="password" value={oldPassword} onChange={e => setOld(e.target.value)} required /></label>
      <label>Mật khẩu mới<input type="password" value={newPassword} onChange={e => setNew(e.target.value)} required /></label>
      <label>Nhập lại mật khẩu mới<input type="password" value={confirm} onChange={e => setConfirm(e.target.value)} required /></label>
      {error && <p className="error">{error}</p>}{message && <p>{message}</p>}
      <button className="button button-primary" disabled={busy}>Đổi mật khẩu</button>
    </form>
  </PageFrame>
}
