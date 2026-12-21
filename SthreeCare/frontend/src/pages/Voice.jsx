import { useEffect, useRef, useState } from 'react';
import { useApp } from '../hooks/AppContext';
import { api } from '../services/api';
import { useVoice } from '../hooks/useVoice';
import Markdownish from '../components/Markdownish';
import Disclaimer from '../components/Disclaimer';
import { MicIcon, StopIcon, SendIcon } from '../components/Icons';

export default function Voice() {
  const { t, lang, setLang } = useApp();
  const v = useVoice(lang);
  const [heard, setHeard] = useState('');
  const [answer, setAnswer] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [typed, setTyped] = useState('');
  const histRef = useRef([]);
  const [ttsNote, setTtsNote] = useState('');

  const ask = async (q) => {
    const message = q.trim();
    if (!message) return;
    setHeard(message); setAnswer(''); setErr(''); setTtsNote(''); setBusy(true);
    try {
      const { reply } = await api.chat({ message, history: histRef.current.slice(-6), language: lang });
      histRef.current = [...histRef.current, { role: 'user', text: message }, { role: 'assistant', text: reply }];
      setAnswer(reply);
      if (!v.synthesisSupported) setTtsNote(t('voice.noTts'));
      else if (!v.hasVoiceFor(lang) && lang === 'te') setTtsNote(t('voice.noTeVoice'));
      else v.speak(reply);
    } catch (e) {
      setErr(e.message === 'NETWORK' ? t('common.offlineNote') : e.message);
    } finally { setBusy(false); }
  };

  useEffect(() => { histRef.current = []; }, [lang]);

  const onMic = () => { if (v.listening) v.stopListening(); else { v.stopSpeaking(); v.listen(ask); } };
  const status = v.listening ? t('voice.listening') : busy ? t('voice.thinking') : v.speaking ? t('voice.speaking') : t('voice.tapToSpeak');
  const errMsg = v.error && (v.error === 'generic' ? t('chat.error') : t(`voice.${v.error}`));

  return (
    <div className="stack voice-page">
      <h1>{t('voice.title')}</h1>
      <div className="lang-big" role="group" aria-label={t('common.language')}>
        <button className={lang === 'te' ? 'on' : ''} onClick={() => setLang('te')}>{t('voice.langTelugu')}</button>
        <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>{t('voice.langEnglish')}</button>
      </div>

      {!v.recognitionSupported ? (
        <p className="banner warn">{t('voice.unsupportedRec')}</p>
      ) : lang === 'te' && <p className="note">{t('voice.teRecUnavailable')}</p>}

      <div className="mic-area">
        <button className={`mic-btn ${v.listening ? 'live' : ''}`} onClick={onMic} disabled={!v.recognitionSupported || busy} aria-label={status}>
          {v.listening ? <StopIcon size={48} /> : <MicIcon size={48} />}
        </button>
        <p className="status" role="status">{status}</p>
        {v.speaking && <button className="btn danger big" onClick={v.stopSpeaking}><StopIcon size={22} /> {t('voice.stop')}</button>}
      </div>

      {errMsg && <p className="error" role="alert">{errMsg}</p>}
      {err && <p className="error" role="alert">{err}</p>}
      {ttsNote && <p className="note">{ttsNote}</p>}

      {heard && <div className="card"><p className="label">{t('voice.youSaid')}</p><p>{heard}</p></div>}
      {answer && <div className="card answer"><p className="label">{t('voice.answer')}</p><Markdownish text={answer} /></div>}

      <form className="composer" onSubmit={(e) => { e.preventDefault(); ask(typed); setTyped(''); }}>
        <input value={typed} onChange={(e) => setTyped(e.target.value)} placeholder={t('voice.typeInstead')} maxLength={1000} aria-label={t('voice.typeInstead')} />
        <button className="send" disabled={busy || !typed.trim()} aria-label={t('voice.ask')}><SendIcon size={22} /></button>
      </form>
      <p className="muted small-text">{t('voice.setupHelp')}</p>
      <Disclaimer>{t('chat.disclaimer')}</Disclaimer>
    </div>
  );
}
