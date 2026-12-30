import { Link } from 'react-router-dom';
import { Zap } from 'lucide-react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
}

export function Logo({ size = 'md' }: LogoProps) {
  const sizes = {
    sm: { icon: 'w-6 h-6', text: 'text-lg' },
    md: { icon: 'w-8 h-8', text: 'text-2xl' },
    lg: { icon: 'w-12 h-12', text: 'text-4xl' },
  }[size];

  return (
    <Link to="/" className="flex items-center gap-2 group">
      <span className="relative flex items-center justify-center rounded-xl bg-gradient-to-br from-neon-violet to-neon-blue group-hover:shadow-neon-purple transition-shadow">
        <Zap className={`${sizes.icon} text-white`} fill="currentColor" />
      </span>
      <span
        className={`font-display font-black tracking-widest bg-gradient-to-r from-neon-purple via-fuchsia-400 to-neon-blue bg-clip-text text-transparent ${sizes.text}`}
      >
        FLIXORA
      </span>
    </Link>
  );
}
