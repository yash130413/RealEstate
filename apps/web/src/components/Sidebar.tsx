import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  BarChart3,
  MessageSquare,
  Settings,
  ChevronLeft,
  TrendingUp,
  Users,
  FileText,
  LucideIcon,
} from 'lucide-react';
import { useAuthStore, useAppStore } from '../store';
import { getRoleTheme } from '../utils/roleTheme';

interface NavItem {
  name: string;
  icon: LucideIcon;
  path: string;
  badge?: number;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

export const Sidebar = () => {
  const { user } = useAuthStore();
  const { isSidebarCollapsed, toggleSidebar } = useAppStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const roleTheme = getRoleTheme(user?.role);

  const getNavigationSections = (): NavSection[] => {
    const baseNav: NavSection[] = [
      {
        title: 'Main',
        items: [
          { name: 'Dashboard', icon: LayoutDashboard, path: `/dashboard/${user?.role || 'broker'}` },
        ],
      },
    ];

    if (user?.role === 'builder') {
      baseNav.push({
        title: 'Management',
        items: [
          { name: 'Properties', icon: Building2, path: '/dashboard/builder/properties' },
          { name: 'Leads', icon: Users, path: '/dashboard/builder/leads', badge: 3 },
          { name: 'Analytics', icon: BarChart3, path: '/dashboard/builder/analytics' },
        ],
      });
    } else if (user?.role === 'broker') {
      baseNav.push({
        title: 'Workspace',
        items: [
          { name: 'Discover', icon: Building2, path: '/dashboard/broker' },
          { name: 'Saved', icon: FileText, path: '/dashboard/broker/saved' },
          { name: 'Messages', icon: MessageSquare, path: '/dashboard/broker/messages', badge: 3 },
        ],
      });
    } else if (user?.role === 'investor') {
      baseNav.push({
        title: 'Portfolio',
        items: [
          { name: 'Analytics', icon: TrendingUp, path: '/dashboard/investor' },
          { name: 'Properties', icon: Building2, path: '/dashboard/investor/properties' },
          { name: 'Reports', icon: FileText, path: '/dashboard/investor/reports' },
        ],
      });
    }

    baseNav.push({
      title: 'Other',
      items: [{ name: 'Settings', icon: Settings, path: '/dashboard/settings' }],
    });

    return baseNav;
  };

  const navigationSections = getNavigationSections();
  const isActive = (path: string) => location.pathname === path;

  return (
    <aside
      className={`${
        isSidebarCollapsed ? 'w-20' : 'w-64'
      } bg-[#fffdfa] dark:bg-gray-950 border-r border-[#d8cfbf] dark:border-gray-800 transition-all duration-300 flex flex-col h-full`}
    >
      {/* Top Collapse Bar */}
      <div className="h-14 flex items-center justify-between px-4 border-b border-[#d8cfbf]/70 dark:border-gray-800">
        {!isSidebarCollapsed && (
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-500 dark:text-gray-400">
            {roleTheme.eyebrow}
          </span>
        )}
        <button
          onClick={toggleSidebar}
          aria-label="Toggle sidebar"
          className="ml-auto p-2 hover:bg-[#f3ede3] dark:hover:bg-gray-800 rounded-full transition-all duration-200 group"
        >
          <ChevronLeft
            className={`w-4 h-4 text-gray-600 dark:text-gray-400 transition-transform duration-300 group-hover:scale-110 ${
              isSidebarCollapsed ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-5 space-y-6 overflow-y-auto">
        {navigationSections.map((section) => (
          <div key={section.title}>
            {!isSidebarCollapsed && (
              <h3 className="px-3 mb-2 text-[11px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-[0.16em]">
                {section.title}
              </h3>
            )}
            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);

                return (
                  <div
                    key={item.name}
                    className="relative"
                    onMouseEnter={() => setHoveredItem(item.name)}
                    onMouseLeave={() => setHoveredItem(null)}
                  >
                    <button
                      onClick={() => navigate(item.path)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative ${
                        active
                          ? roleTheme.activeNavClass
                          : 'text-gray-700 dark:text-gray-300 hover:bg-[#f3ede3]/70 dark:hover:bg-gray-900'
                      }`}
                    >
                      {active && (
                        <div
                          className={`absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 ${roleTheme.activeBarBg} rounded-r-full`}
                        />
                      )}

                      <Icon
                        className={`w-4 h-4 flex-shrink-0 transition-transform duration-200 ${
                          active ? 'scale-110' : 'group-hover:scale-110'
                        }`}
                      />

                      {!isSidebarCollapsed && (
                        <>
                          <span className="text-sm font-medium flex-1 text-left">{item.name}</span>
                          {item.badge && (
                            <span className="px-2 py-0.5 text-[11px] font-semibold bg-[#b04f2f] text-white rounded-full">
                              {item.badge}
                            </span>
                          )}
                        </>
                      )}
                    </button>

                    {isSidebarCollapsed && hoveredItem === item.name && (
                      <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 px-3 py-2 bg-gray-950 text-white text-xs font-medium rounded-xl shadow-xl whitespace-nowrap z-50 animate-scaleIn">
                        {item.name}
                        {item.badge && (
                          <span className="ml-2 px-1.5 py-0.5 text-[10px] bg-[#b04f2f] rounded-full">
                            {item.badge}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Role User Card at Bottom */}
      {!isSidebarCollapsed && (
        <div className="p-4 border-t border-[#d8cfbf]/70 dark:border-gray-800">
          <div className={`flex items-center gap-3 px-3 py-2.5 rounded-xl border border-[#d8cfbf]/60 dark:border-gray-800 ${roleTheme.surfaceBg} dark:bg-gray-900`}>
            <div className={`w-9 h-9 rounded-full ${roleTheme.accentBg} flex items-center justify-center shadow-sm`}>
              <span className="text-gray-950 font-semibold text-xs">
                {user?.name?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-950 dark:text-gray-100 truncate">
                {user?.name}
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400 capitalize">
                {user?.role} workspace
              </p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};
