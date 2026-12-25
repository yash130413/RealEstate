import { useState, useRef, useEffect } from 'react';
import { Search, Bell, User, Settings, LogOut, ChevronDown, Moon, Sun, LayoutDashboard } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore, useAppStore } from '../store';
import { getRoleTheme } from '../utils/roleTheme';
import type { UserRole } from '../types';

const pageMeta = (pathname: string, role?: UserRole) => {
  if (pathname.endsWith('/settings')) {
    return { title: 'Settings', placeholder: 'Search this workspace' };
  }

  if (role === 'builder') {
    if (pathname.endsWith('/properties')) return { title: 'Inventory', placeholder: 'Search listings or cities' };
    if (pathname.endsWith('/leads')) return { title: 'Leads', placeholder: 'Search leads or properties' };
    if (pathname.endsWith('/analytics')) return { title: 'Analytics', placeholder: 'Search your developments' };
    return { title: 'Overview', placeholder: 'Search your developments' };
  }

  if (role === 'investor') {
    if (pathname.endsWith('/properties')) return { title: 'Opportunities', placeholder: 'Search yield or city' };
    if (pathname.endsWith('/reports')) return { title: 'Reports', placeholder: 'Search the portfolio' };
    return { title: 'Portfolio', placeholder: 'Search opportunities' };
  }

  if (pathname.endsWith('/saved')) return { title: 'Saved', placeholder: 'Search saved listings' };
  if (pathname.endsWith('/messages')) return { title: 'Messages', placeholder: 'Search conversations' };
  return { title: 'Discover', placeholder: 'Search properties, cities, or builders' };
};

export const Navbar = () => {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { user, logout } = useAuthStore();
  const { theme, toggleTheme, searchQuery, setSearchQuery } = useAppStore();
  const navigate = useNavigate();
  const location = useLocation();
  const roleTheme = getRoleTheme(user?.role);
  const page = pageMeta(location.pathname, user?.role);

  useEffect(() => {
    setSearchQuery('');
    setIsUserMenuOpen(false);
  }, [location.pathname, setSearchQuery]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    setSearchQuery('');
    logout();
    navigate('/login');
  };

  const searchField = (
    <div className={`relative w-full transition-all duration-200 ${searchFocused ? 'scale-[1.01]' : ''}`}>
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
      <input
        type="search"
        value={searchQuery}
        placeholder={page.placeholder}
        onChange={(event) => setSearchQuery(event.target.value)}
        onFocus={() => setSearchFocused(true)}
        onBlur={() => setSearchFocused(false)}
        className={`w-full pl-10 pr-4 py-2 text-sm bg-[#f3ede3]/70 dark:bg-gray-900 border border-[#d8cfbf] dark:border-gray-700 rounded-full focus:outline-none focus:ring-2 dark:text-gray-100 placeholder:text-gray-400 transition-all duration-200 ${roleTheme.focusClass}`}
      />
    </div>
  );

  return (
    <header className="sticky top-0 z-50 bg-[#fffdfa]/90 dark:bg-gray-950/90 backdrop-blur-xl border-b border-[#d8cfbf] dark:border-gray-800">
      <div className="h-16 px-4 md:px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <span className="text-lg font-semibold tracking-tight text-gray-950 dark:text-white transition-opacity group-hover:opacity-75">
              Krato
            </span>
          </Link>
          <span
            className={`hidden sm:inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${roleTheme.pillClass}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${roleTheme.accentBg}`} />
            {roleTheme.label}
          </span>
          <div className="hidden lg:block min-w-0 border-l border-[#d8cfbf] dark:border-gray-800 pl-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-400">Workspace</p>
            <p className="text-sm font-medium text-gray-950 dark:text-gray-100 truncate">{page.title}</p>
          </div>
        </div>

        <div className="hidden md:flex flex-1 max-w-xl">{searchField}</div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-950 dark:hover:text-gray-100 hover:bg-[#f3ede3] dark:hover:bg-gray-800 rounded-full transition-all duration-200 group"
          >
            {theme === 'light' ? (
              <Moon className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
            ) : (
              <Sun className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
            )}
          </button>

          <button
            aria-label="Notifications"
            className="relative p-2 text-gray-600 dark:text-gray-400 hover:text-gray-950 dark:hover:text-gray-100 hover:bg-[#f3ede3] dark:hover:bg-gray-800 rounded-full transition-all duration-200 group"
          >
            <Bell className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
            <span className={`absolute top-2 right-2 h-2 w-2 rounded-full ${roleTheme.badgeClass}`} />
          </button>

          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 hover:bg-[#f3ede3] dark:hover:bg-gray-800 rounded-full transition-all duration-200"
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${roleTheme.iconBgClass}`}>
                {user?.name?.charAt(0).toUpperCase() || <User className="w-4 h-4" />}
              </div>
              <div className="hidden lg:block text-left">
                <p className="text-sm font-medium text-gray-950 dark:text-gray-100 leading-tight">{user?.name}</p>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 capitalize">{page.title}</p>
              </div>
              <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isUserMenuOpen ? 'rotate-180' : ''}`} />
            </button>

            {isUserMenuOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-[#fffdfa] dark:bg-gray-900 rounded-2xl shadow-[0_20px_50px_rgba(46,38,28,0.14)] border border-[#d8cfbf] dark:border-gray-800 py-2 animate-scaleIn origin-top-right">
                <div className="px-4 py-3 border-b border-[#d8cfbf]/60 dark:border-gray-800">
                  <p className="text-sm font-medium text-gray-950 dark:text-gray-100">{user?.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate">{user?.email}</p>
                  <p className={`mt-2 inline-flex rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${roleTheme.pillClass}`}>
                    {roleTheme.label}
                  </p>
                </div>

                <div className="py-1.5">
                  <button
                    onClick={() => {
                      setIsUserMenuOpen(false);
                      navigate(`/dashboard/${user?.role || 'broker'}`);
                    }}
                    className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-[#f3ede3] dark:hover:bg-gray-800 transition-colors flex items-center gap-3"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    {roleTheme.label} home
                  </button>
                  <button
                    onClick={() => {
                      setIsUserMenuOpen(false);
                      navigate('/dashboard/settings');
                    }}
                    className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-[#f3ede3] dark:hover:bg-gray-800 transition-colors flex items-center gap-3"
                  >
                    <Settings className="w-4 h-4" />
                    Settings
                  </button>
                </div>

                <div className="border-t border-[#d8cfbf]/60 dark:border-gray-800 pt-1.5">
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-2 text-left text-sm text-[#b04f2f] hover:bg-[#efe2d5]/60 dark:hover:bg-red-900/20 transition-colors flex items-center gap-3"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="px-4 pb-3 md:hidden">{searchField}</div>
    </header>
  );
};
