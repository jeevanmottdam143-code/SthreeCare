// Simple inline SVG icons and illustrations (no external assets, work offline)
const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };
const wrap = (children, size = 24) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...P}>{children}</svg>
);
export const HomeIcon = (p) => wrap(<><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /></>, p.size);
export const CalendarIcon = (p) => wrap(<><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M8 3v4M16 3v4M3 10h18" /></>, p.size);
export const ChatIcon = (p) => wrap(<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.5A8 8 0 1 1 21 12z" />, p.size);
export const BookIcon = (p) => wrap(<><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" /><path d="M4 19V5" /></>, p.size);
export const MoreIcon = (p) => wrap(<><circle cx="5" cy="12" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="19" cy="12" r="1.5" /></>, p.size);
export const MicIcon = (p) => wrap(<><rect x="9" y="3" width="6" height="12" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></>, p.size);
export const StopIcon = (p) => wrap(<rect x="6" y="6" width="12" height="12" rx="2" />, p.size);
export const SpeakerIcon = (p) => wrap(<><path d="M4 9v6h4l5 4V5L8 9z" /><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" /></>, p.size);
export const SendIcon = (p) => wrap(<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" />, p.size);
export const TrashIcon = (p) => wrap(<><path d="M4 7h16M10 11v6M14 11v6" /><path d="M6 7l1 13h10l1-13M9 7V4h6v3" /></>, p.size);
export const EditIcon = (p) => wrap(<><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" /></>, p.size);
export const PlusIcon = (p) => wrap(<path d="M12 5v14M5 12h14" />, p.size);
export const ShieldIcon = (p) => wrap(<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />, p.size);
export const InfoIcon = (p) => wrap(<><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>, p.size);
export const GearIcon = (p) => wrap(<><circle cx="12" cy="12" r="3" /><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.4-2.3 1a7 7 0 0 0-2-1.2L14.3 3h-4l-.3 2.7a7 7 0 0 0-2 1.2l-2.3-1-2 3.4 2 1.5A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.5 2 3.4 2.3-1a7 7 0 0 0 2 1.2l.3 2.7h4l.3-2.7a7 7 0 0 0 2-1.2l2.3 1 2-3.4-2-1.5c.1-.4.1-.8.1-1.2z" /></>, p.size);
export const DropIcon = (p) => wrap(<path d="M12 3c-3 5-7 8-7 12a7 7 0 0 0 14 0c0-4-4-7-7-12z" />, p.size);

export const Logo = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 512 512" aria-hidden="true">
    <defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f472b6" /><stop offset="1" stopColor="#a855c7" /></linearGradient></defs>
    <rect width="512" height="512" rx="112" fill="url(#lg)" />
    <path d="M256 110c-40 70-96 120-96 190a96 96 0 0 0 192 0c0-70-56-120-96-190z" fill="#fff" />
  </svg>
);

// Illustrations for the guide sections
export function SectionArt({ name }) {
  const common = { width: 72, height: 72, viewBox: '0 0 72 72', 'aria-hidden': true };
  if (name === 'pad') return (
    <svg {...common}><rect x="6" y="6" width="60" height="60" rx="18" fill="#fce7f3" /><rect x="29" y="12" width="14" height="48" rx="7" fill="#fff" stroke="#f472b6" strokeWidth="2.5" /><path d="M29 26 L20 32 L29 38 M43 26 L52 32 L43 38" fill="#fbcfe8" stroke="#f472b6" strokeWidth="2.5" strokeLinejoin="round" /></svg>
  );
  if (name === 'cloth') return (
    <svg {...common}><rect x="6" y="6" width="60" height="60" rx="18" fill="#ede9fe" /><rect x="16" y="22" width="40" height="28" rx="6" fill="#fff" stroke="#a78bfa" strokeWidth="2.5" /><path d="M22 30h28M22 36h28M22 42h28" stroke="#c4b5fd" strokeWidth="2" strokeDasharray="4 3" /><circle cx="56" cy="16" r="6" fill="#fde68a" /></svg>
  );
  if (name === 'cup') return (
    <svg {...common}><rect x="6" y="6" width="60" height="60" rx="18" fill="#f3e8ff" /><path d="M22 20h28l-4 26a10 10 0 0 1-20 0z" fill="#fff" stroke="#a855c7" strokeWidth="2.5" strokeLinejoin="round" /><path d="M36 56v8" stroke="#a855c7" strokeWidth="3" strokeLinecap="round" /></svg>
  );
  return (
    <svg {...common}><rect x="6" y="6" width="60" height="60" rx="18" fill="#dbeafe" /><path d="M24 40c0-10 4-18 12-18s12 8 12 18" fill="#fff" stroke="#60a5fa" strokeWidth="2.5" /><circle cx="26" cy="50" r="3" fill="#93c5fd" /><circle cx="36" cy="54" r="3" fill="#93c5fd" /><circle cx="46" cy="50" r="3" fill="#93c5fd" /></svg>
  );
}

export const HeroArt = () => (
  <svg viewBox="0 0 320 220" width="100%" style={{ maxWidth: 320 }} aria-hidden="true">
    <circle cx="160" cy="110" r="100" fill="#fce7f3" />
    <circle cx="70" cy="60" r="34" fill="#ede9fe" />
    <circle cx="260" cy="160" r="40" fill="#f3e8ff" />
    <path d="M160 40c-30 52-68 82-68 120a68 68 0 0 0 136 0c0-38-38-68-68-120z" fill="url(#hg)" />
    <defs><linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f472b6" /><stop offset="1" stopColor="#a855c7" /></linearGradient></defs>
    <path d="M160 150c-10-12-24-20-24-32a14 14 0 0 1 24-9 14 14 0 0 1 24 9c0 12-14 20-24 32z" fill="#fff" />
    <circle cx="250" cy="50" r="5" fill="#f9a8d4" /><circle cx="48" cy="150" r="6" fill="#c4b5fd" /><circle cx="285" cy="100" r="4" fill="#c4b5fd" />
  </svg>
);
