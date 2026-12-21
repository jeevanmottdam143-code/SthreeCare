// Chat history is kept ONLY on the user's device (localStorage), never on the server.
const key = (uid) => `sc_chat_${uid}`;
export const loadChat = (uid) => { try { return JSON.parse(localStorage.getItem(key(uid)) || '[]'); } catch { return []; } };
export const saveChat = (uid, msgs) => { try { localStorage.setItem(key(uid), JSON.stringify(msgs.slice(-40))); } catch { /* ignore */ } };
export const clearChat = (uid) => { try { localStorage.removeItem(key(uid)); } catch { /* ignore */ } };
