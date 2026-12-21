import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../hooks/AppContext';
import { api } from '../services/api';
import LangToggle from '../components/LangToggle';
import { Logo } from '../components/Icons';

export default function Login() {
  const { t, handleAuth } = useApp();
  const nav = useNavigate();
  const [f, setF] = useState({ email: '', password: '' });
  const [show, setShow] = useState(false);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    setBusy(true);
    try {
      handleAuth(await api.login(f));
      nav('/home', { replace: true });
    } catch (x) {
      setErr(x.message === 'NETWORK' ? t('common.offlineNote') : x.message);
    } finally { setBusy(false); }
  };

  return (
    <div className="page-plain auth">
      <div className="welcome-top"><Link to="/" aria-label="Home"><Logo size={36} /></Link><LangToggle /></div>
      <h1>{t('auth.login')}</h1>
      <form onSubmit={submit} className="form card" noValidate>
        <label>{t('auth.email')}<input type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} autoComplete="email" required /></label>
        <label>{t('auth.password')}<input type={show ? 'text' : 'password'} value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} autoComplete="current-password" required /></label>
        <label className="check"><input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} /> {t('auth.showPw')}</label>
        {err && <p className="error" role="alert">{err}</p>}
        <button className="btn big" disabled={busy}>{busy ? t('common.loading') : t('auth.login')}</button>
      </form>
      <Link className="link" to="/register">{t('auth.noAccount')}</Link>
    </div>
  );
}
