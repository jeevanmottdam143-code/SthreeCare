// Tiny safe renderer: **bold**, _italic_, bullets and line breaks. No HTML injection.
function inline(text) {
  const out = [];
  const re = /(\*\*[^*]+\*\*|_[^_]+_)/g;
  let last = 0; let m; let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0];
    out.push(tok.startsWith('**') ? <strong key={i++}>{tok.slice(2, -2)}</strong> : <em key={i++}>{tok.slice(1, -1)}</em>);
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
export default function Markdownish({ text }) {
  return (
    <>
      {text.split('\n').map((line, i) => {
        if (!line.trim()) return <div key={i} style={{ height: 6 }} />;
        const bullet = /^\s*[*-]\s+/.test(line);
        return <p key={i} className={bullet ? 'md-bullet' : undefined}>{bullet ? '• ' : ''}{inline(line.replace(/^\s*[*-]\s+/, ''))}</p>;
      })}
    </>
  );
}
