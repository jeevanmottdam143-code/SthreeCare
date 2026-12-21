import { ShieldIcon } from './Icons';
export default function Disclaimer({ children }) {
  return <p className="disclaimer"><ShieldIcon size={18} /><span>{children}</span></p>;
}
