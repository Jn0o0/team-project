import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const styles = {
  primary: 'bg-[#2563EB] text-white hover:bg-blue-700',
  light: 'bg-[#EFF6FF] text-[#2563EB] hover:bg-blue-100',
};

export default function Button({ to_page, variant = 'primary', arrow = false, className = '', children }) {
  return (
    <Link to={to_page} className={`inline-flex h-12 items-center justify-center gap-2.5 rounded-[10px] px-5 text-sm font-semibold transition-colors ${styles[variant]} ${className}`}>
      {children}
      {arrow && <ArrowRight className="h-4 w-4" />}
    </Link>
  );
}
