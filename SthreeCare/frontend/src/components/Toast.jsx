import { useEffect } from 'react';
export default function Toast({ message, onDone }) {
  useEffect(() => { if (!message) return undefined; const id = setTimeout(onDone, 2500); return () => clearTimeout(id); }, [message, onDone]);
  if (!message) return null;
  return <div className="toast" role="status">{message}</div>;
}
