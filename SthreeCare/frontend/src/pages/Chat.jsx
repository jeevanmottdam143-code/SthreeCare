import { useEffect, useRef, useState } from 'react';
import { useApp } from '../hooks/AppContext';
import { api } from '../services/api';
import { loadChat, saveChat, clearChat } from '../hooks/chatStorage';
import { useVoice } from '../hooks/useVoice';
import Markdownish from '../components/Markdownish';
import Disclaimer from '../components/Disclaimer';
import { SendIcon, TrashIcon, SpeakerIcon, StopIcon } from '../components/Icons';

export default function Chat() {
  const { t, lang, user } = useApp();
  const [msgs, setMsgs] = useState(() => loadChat(user.id));
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const endRef = useRef(null);
  const voice = useVoice(lang);

  useEffect(() => { saveChat(user.id, msgs.filter((m) => !m.error)); }, [msgs, user.id]);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, busy]);

  const send = async (q) => {
    const message = (q ?? text).trim();
    if (!message || busy) return;
    setText(''); setErr('');
    const history = msgs.filter((m) => !m.error).map((m) => ({ role: m.role, text: m.text }));
    setMsgs((m) => [...m, { role: 'user', text: message }]);
    setBusy(true);
    try {
      const { reply } = await api.chat({ message, history, language: lang });
      setMsgs((m) => [...m, { role: 'assistant', text: reply }]);
    } catch (e) {
      setErr(e.message === 'NETWORK' ? t('common.offlineNote') : e.message || t('chat.error'));
    } finally { setBusy(false); }
  };

  const clear = () => { if (window.confirm(t('chat.confirmClear'))) { clearChat(user.id); setMsgs([]); voice.stopSpeaking(); } };
  const suggestions = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6'];

  return (
    <div className="chat-page">
      <div className="row-between">
        <h1>{t('chat.title')}</h1>
        {msgs.length > 0 && <button className="btn ghost small" onClick={clear}><TrashIcon size={16} /> {t('chat.clear')}</button>}
      </div>
      <Disclaimer>{t('chat.disclaimer')}</Disclaimer>
      <div className="messages" aria-live="polite">
        <div className="bubble bot"><p>{t('chat.welcome')}</p></div>
        {msgs.length === 0 && (
          <div className="suggest"><p className="label">{t('chat.suggested')}</p>
            <div className="chips">{suggestions.map((k) => <button key={k} className="chip" onClick={() => send(t(`chat.${k}`))}>{t(`chat.${k}`)}</button>)}</div>
          </div>
        )}
        {msgs.map((m, i) => (
          <div key={i} className={`bubble ${m.role === 'user' ? 'me' : 'bot'}`}>
            {m.role === 'user' ? <p>{m.text}</p> : <Markdownish text={m.text} />}
            {m.role === 'assistant' && voice.synthesisSupported && (
              <button className="speak-btn" onClick={() => (voice.speaking ? voice.stopSpeaking() : voice.speak(m.text))} aria-label={voice.speaking ? t('voice.stop') : t('chat.speak')}>
                {voice.speaking ? <StopIcon size={16} /> : <SpeakerIcon size={16} />} {voice.speaking ? t('voice.stop') : t('chat.speak')}
              </button>
            )}
          </div>
        ))}
        {busy && <div className="bubble bot typing" role="status" aria-label={t('chat.typing')}><span /><span /><span /></div>}
        {err && <div className="bubble error-bubble" role="alert">{err} <button className="link-btn" onClick={() => { const last = [...msgs].reverse().find((m) => m.role === 'user'); if (last) { setMsgs((m) => m.slice(0, -1)); send(last.text); } }}>{t('common.retry')}</button></div>}
        <div ref={endRef} />
      </div>
      <form className="composer" onSubmit={(e) => { e.preventDefault(); send(); }}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder={t('chat.placeholder')} maxLength={1000} aria-label={t('chat.placeholder')} />
        <button className="send" disabled={busy || !text.trim()} aria-label={t('chat.send')}><SendIcon size={22} /></button>
      </form>
    </div>
  );
}
