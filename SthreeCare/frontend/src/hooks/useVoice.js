import { useCallback, useEffect, useRef, useState } from 'react';

const SR = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null;
export const recognitionSupported = !!SR;
export const synthesisSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

const LOCALE = { te: 'te-IN', en: 'en-IN' };

function pickVoice(lang) {
  if (!synthesisSupported) return null;
  const voices = window.speechSynthesis.getVoices();
  const prefix = lang;
  return (
    voices.find((v) => v.lang.toLowerCase() === LOCALE[lang].toLowerCase()) ||
    voices.find((v) => v.lang.toLowerCase().startsWith(prefix)) ||
    null
  );
}

// Strip markdown symbols so they aren't read aloud
export const cleanForSpeech = (s) => s.replace(/[*_#`>~]/g, '').replace(/\s+/g, ' ').trim();

export function useVoice(lang) {
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [error, setError] = useState(null); // 'micDenied' | 'noSpeech' | 'generic'
  const [voiceReady, setVoiceReady] = useState(false);
  const recRef = useRef(null);

  useEffect(() => {
    if (!synthesisSupported) return undefined;
    const update = () => setVoiceReady(window.speechSynthesis.getVoices().length > 0);
    update();
    window.speechSynthesis.addEventListener?.('voiceschanged', update);
    return () => window.speechSynthesis.removeEventListener?.('voiceschanged', update);
  }, []);

  const hasVoiceFor = useCallback((l) => !!pickVoice(l), [voiceReady]); // eslint-disable-line react-hooks/exhaustive-deps

  const listen = useCallback((onResult) => {
    if (!SR) return;
    setError(null);
    const rec = new SR();
    rec.lang = LOCALE[lang];
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.continuous = false;
    let gotResult = false;
    rec.onstart = () => setListening(true);
    rec.onresult = (e) => {
      gotResult = true;
      onResult(e.results[0][0].transcript);
    };
    rec.onerror = (e) => {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') setError('micDenied');
      else if (e.error === 'no-speech') setError('noSpeech');
      else if (e.error === 'language-not-supported') setError('teRecUnavailable');
      else if (e.error !== 'aborted') setError('generic');
    };
    rec.onend = () => { setListening(false); if (!gotResult) setError((x) => x); };
    recRef.current = rec;
    try { rec.start(); } catch { setError('generic'); }
  }, [lang]);

  const stopListening = useCallback(() => { recRef.current?.stop(); }, []);

  const stopSpeaking = useCallback(() => {
    if (synthesisSupported) window.speechSynthesis.cancel();
    setSpeaking(false);
  }, []);

  const speak = useCallback((text) => {
    if (!synthesisSupported || !text) return false;
    window.speechSynthesis.cancel();
    const voice = pickVoice(lang);
    // Split into sentences: long utterances stop mid-way in Chrome
    const parts = cleanForSpeech(text).match(/[^.!?।\n]+[.!?।]?/g) || [text];
    parts.forEach((part, i) => {
      const u = new SpeechSynthesisUtterance(part.trim());
      u.lang = LOCALE[lang];
      if (voice) u.voice = voice;
      u.rate = 0.95;
      if (i === 0) u.onstart = () => setSpeaking(true);
      if (i === parts.length - 1) { u.onend = () => setSpeaking(false); u.onerror = () => setSpeaking(false); }
      window.speechSynthesis.speak(u);
    });
    return true;
  }, [lang]);

  useEffect(() => () => { recRef.current?.abort?.(); if (synthesisSupported) window.speechSynthesis.cancel(); }, []);

  return { listening, speaking, error, listen, stopListening, speak, stopSpeaking, hasVoiceFor, recognitionSupported, synthesisSupported };
}
