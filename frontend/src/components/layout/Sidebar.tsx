import { House, LogOut } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import Logo from '../Logo';

const LINKS = [{ to: '/dashboard', icon: House, label: 'Today' }];

/** A side menu on computers and a bar along the top on phones. */
export default function Sidebar() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    toast.success('Signed out');
  };

  return (
    <aside className="flex items-center justify-between gap-4 rounded-[22px] bg-white px-4 py-3 shadow-card lg:sticky lg:top-7 lg:h-[calc(100vh-3.5rem)] lg:flex-col lg:items-stretch lg:justify-start lg:py-6">
      <div className="lg:px-3 lg:pb-3">
        <Logo />
      </div>

      <nav className="hidden flex-col gap-1.5 lg:flex">
        {LINKS.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-[14px] p-3 ${isActive ? 'bg-rose-soft font-semibold text-rose-dark' : 'font-medium text-muted hover:text-ink'}`
            }
          >
            <Icon size={20} aria-hidden="true" /> {label}
          </NavLink>
        ))}
      </nav>

      <div className="flex items-center gap-2 lg:mt-auto lg:flex-col lg:items-stretch">
        <div className="hidden min-w-0 items-center gap-2.5 px-3 lg:flex">
          <span
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-linear-to-br from-[#f3b08f] to-[#e88a98] font-bold text-[#4a1626]"
            aria-hidden="true"
          >
            {user?.name.charAt(0).toUpperCase()}
          </span>
          <span className="truncate font-semibold">{user?.name}</span>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 rounded-[14px] p-3 font-medium text-muted hover:bg-rose-soft hover:text-rose-dark"
        >
          <LogOut size={20} aria-hidden="true" /> Sign out
        </button>
      </div>
    </aside>
  );
}
