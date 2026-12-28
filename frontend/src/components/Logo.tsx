import { Moon } from 'lucide-react';

export default function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5 text-xl font-bold tracking-tight">
      <Moon size={24} className="text-rose-dark" aria-hidden="true" />
      Moonlog
    </span>
  );
}
