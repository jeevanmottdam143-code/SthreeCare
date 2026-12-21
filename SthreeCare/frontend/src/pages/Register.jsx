import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../hooks/AppContext';
import { api } from '../services/api';
import LangToggle from '../components/LangToggle';
import Disclaimer from '../components/Disclaimer';
import { Logo } from '../components/Icons';

export default function Register() {
  const { t, lang, handleAuth } = useApp();
  const nav = useNavigate();
  const [f, setF] = useState({ name: '', email: '', password: '' });
  const [show, setShow] = useState(false);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    if (f.password.length < 8) return setErr(t('auth.passwordHint'));
    setBusy(true);
    try {
      handleAuth(await api.register({ ...f, language: lang }));
      nav('/home', { replace: true });
    } catch (x) {
      setErr(x.message === 'NETWORK' ? t('common.offlineNote') : x.message);
    } finally { setBusy(false); }
  };

  return (
    <div className="page-plain auth">
      <div className="welcome-top"><Link to="/" aria-label="Home"><Logo size={36} /></Link><LangToggle /></div>
      <h1>{t('auth.register')}</h1>
      <form onSubmit={submit} className="form card" noValidate>
        <label>{t('auth.name')}<input value={f.name} onChange={set('name')} autoComplete="name" required maxLength={60} /></label>
        <label>{t('auth.email')}<input type="email" value={f.email} onChange={set('email')} autoComplete="email" required /></label>
        <label>{t('auth.password')}
          <input type={show ? 'text' : 'password'} value={f.password} onChange={set('password')} autoComplete="new-password" required minLength={8} />
          <small className="muted">{t('auth.passwordHint')}</small>
        </label>
        <label className="check"><input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} /> {t('auth.showPw')}</label>
        {err && <p className="error" role="alert">{err}</p>}
        <button className="btn big" disabled={busy}>{busy ? t('common.loading') : t('auth.register')}</button>
      </form>
      <Disclaimer>{t('auth.privacyNote')}</Disclaimer>
      <Link className="link" to="/login">{t('auth.hasAccount')}</Link>
    </div>
  );
}
