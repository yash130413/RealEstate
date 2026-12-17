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
  FileText
} from 'lucide-react';
import { useAuthStore, useAppStore } from '../store';

interface NavItem {
  name: string;
  icon: any;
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

  const getNavigationSections = (): NavSection[] => {
    const baseNav: NavSection[] = [
      {
        title: 'Main',
        items: [
          { name: 'Dashboard', icon: LayoutDashboard, path: `/dashboard/${user?.role}` },
        ],
      },
    ];

    if (user?.role === 'builder') {
      baseNav.push({
        title: 'Management',
        items: [
          { name: 'Properties', icon: Building2, path: '/dashboard/builder/properties' },
          { name: 'Leads', icon: Users, path: '/dashboard/builder/leads', badge: 5 },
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
      items: [
        { name: 'Settings', icon: Settings, path: '/dashboard/settings' },
      ],
    });

    return baseNav;
  };

  const navigationSections = getNavigationSections();

  const isActive = (path: string) => location.pathname === path;

  return (
    <aside
      className={`${
        isSidebarCollapsed ? 'w-20' : 'w-64'
      } bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-all duration-300 flex flex-col h-full`}
    >
      {/* Logo & Toggle */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200 dark:border-gray-800">
        {!isSidebarCollapsed && (
          <div className="flex items-center gap-2 animate-fadeIn">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center shadow-lg shadow-primary-500/30">
              <span className="text-white font-bold text-sm">RE</span>
            </div>
            <span className="text-lg font-semibold text-gray-900 dark:text-gray-100">RealEstate</span>
          </div>
        )}
        <button
          onClick={toggleSidebar}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all duration-200 group"
        >
          <ChevronLeft
            className={`w-5 h-5 text-gray-600 dark:text-gray-400 transition-transform duration-300 group-hover:scale-110 ${
              isSidebarCollapsed ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-6 overflow-y-auto">
        {navigationSections.map((section) => (
          <div key={section.title}>
            {!isSidebarCollapsed && (
              <h3 className="px-3 mb-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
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
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative ${
                        active
                          ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                    >
                      {/* Active Indicator */}
                      {active && (
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-primary-600 dark:bg-primary-400 rounded-r-full" />
                      )}

                      <Icon
                        className={`w-5 h-5 flex-shrink-0 transition-transform duration-200 ${
                          active ? 'scale-110' : 'group-hover:scale-110'
                        }`}
                      />
                      
                      {!isSidebarCollapsed && (
                        <>
                          <span className="text-sm font-medium flex-1 text-left">{item.name}</span>
                          {item.badge && (
                            <span className="px-2 py-0.5 text-xs font-semibold bg-red-500 text-white rounded-full">
                              {item.badge}
                            </span>
                          )}
                        </>
                      )}
                    </button>

                    {/* Tooltip for collapsed state */}
                    {isSidebarCollapsed && hoveredItem === item.name && (
                      <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 px-3 py-2 bg-gray-900 dark:bg-gray-700 text-white text-sm rounded-lg shadow-xl whitespace-nowrap z-50 animate-scaleIn">
                        {item.name}
                        {item.badge && (
                          <span className="ml-2 px-1.5 py-0.5 text-xs bg-red-500 rounded-full">
                            {item.badge}
                          </span>
                        )}
                        <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-gray-900 dark:border-r-gray-700" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User Info at Bottom */}
      {!isSidebarCollapsed && (
        <div className="p-4 border-t border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-3 px-3 py-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg flex items-center justify-center shadow-sm">
              <span className="text-white font-semibold text-sm">
                {user?.name?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                {user?.name}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                {user?.role}
              </p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};
