import { useApp } from '../hooks/AppContext';

export default function LangToggle() {
  const { lang, setLang } = useApp();
  return (
    <div className="lang-toggle" role="group" aria-label="Language / భాష">
      <button className={lang === 'te' ? 'on' : ''} onClick={() => setLang('te')} aria-pressed={lang === 'te'}>తెలుగు</button>
      <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')} aria-pressed={lang === 'en'}>EN</button>
    </div>
  );
}
