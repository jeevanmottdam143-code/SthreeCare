import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../hooks/AppContext';
import { api } from '../services/api';
import { usePWA } from '../hooks/usePWA';
import { clearChat } from '../hooks/chatStorage';
import Toast from '../components/Toast';

export default function Settings() {
  const { t, lang, setLang, settings, setSettings, user, logout } = useApp();
  const { canInstall, install, installed, needRefresh, update } = usePWA();
  const nav = useNavigate();
  const [toast, setToast] = useState('');
  const [err, setErr] = useState('');
  const [del, setDel] = useState(false);
  const [pw, setPw] = useState('');

  const patch = async (b) => {
    try { const d = await api.updateSettings(b); setSettings(d.settings); setToast(t('settings.saved')); setErr(''); }
    catch (e) { setErr(e.message === 'NETWORK' ? t('common.offlineNote') : e.message); }
  };
  const doDelete = async (e) => {
    e.preventDefault();
    try { await api.deleteAccount(pw); clearChat(user.id); logout(); nav('/', { replace: true }); }
    catch (x) { setErr(x.message); }
  };

  return (
    <div className="stack">
      <h1>{t('settings.title')}</h1>
      <section className="card form">
        <label>{t('settings.lang')}
          <select value={lang} onChange={(e) => setLang(e.target.value)}><option value="te">తెలుగు</option><option value="en">English</option></select>
        </label>
        <label className="check"><input type="checkbox" checked={settings?.voiceEnabled ?? true} onChange={(e) => patch({ voiceEnabled: e.target.checked })} /> {t('settings.voice')}</label>
        <label>{t('settings.cycleDefault')}
          <input type="number" min={15} max={60} defaultValue={settings?.defaultCycleLength ?? 28} onBlur={(e) => { const n = Number(e.target.value); if (n >= 15 && n <= 60) patch({ defaultCycleLength: n }); }} />
        </label>
      </section>

      <section className="card">
        <h2>{t('settings.install')}</h2>
        {installed ? <p>✓ {t('settings.installed')}</p> : canInstall ? <button className="btn" onClick={install}>{t('settings.install')}</button> : <p className="muted">{t('settings.installHelp')}</p>}
        {needRefresh && <button className="btn" onClick={update}>{t('settings.updateBtn')}</button>}
      </section>

      <section className="card">
        <h2>{t('settings.privacy')}</h2>
        <ul className="plain-list">{t('settings.privacyList').map((x) => <li key={x}>{x}</li>)}</ul>
        <button className="btn ghost" onClick={() => { clearChat(user.id); setToast(t('settings.chatCleared')); }}>{t('settings.clearChat')}</button>
      </section>

      <section className="card danger-zone">
        <h2>{t('settings.deleteAccount')}</h2>
        <p>{t('settings.deleteWarn')}</p>
        {!del ? <button className="btn danger" onClick={() => setDel(true)}>{t('settings.deleteAccount')}</button> : (
          <form className="form" onSubmit={doDelete}>
            <label>{t('settings.confirmPw')}<input type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="current-password" required /></label>
            <div className="row-gap"><button className="btn danger">{t('settings.deleteConfirmBtn')}</button><button type="button" className="btn ghost" onClick={() => { setDel(false); setPw(''); }}>{t('common.cancel')}</button></div>
          </form>
        )}
      </section>
      {err && <p className="error" role="alert">{err}</p>}
      <Toast message={toast} onDone={() => setToast('')} />
    </div>
  );
}
