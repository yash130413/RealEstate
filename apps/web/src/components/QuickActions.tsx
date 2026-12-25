import { LucideIcon, ArrowUpRight } from 'lucide-react';

interface QuickAction {
  label: string;
  icon: LucideIcon;
  onClick: () => void;
  color: string;
}

interface QuickActionsProps {
  actions: QuickAction[];
}

export const QuickActions = ({ actions }: QuickActionsProps) => {
  return (
    <div className="bg-[#fffdfa] dark:bg-gray-900 rounded-2xl border border-[#d8cfbf] dark:border-gray-800 p-6">
      <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-500 dark:text-gray-400 mb-4">
        Quick Actions
      </h3>
      <div className="space-y-2">
        {actions.map((action, index) => {
          const Icon = action.icon;
          return (
            <button
              key={index}
              onClick={action.onClick}
              className="w-full flex items-center gap-3 px-3.5 py-3 rounded-xl border border-transparent hover:border-[#d8cfbf] hover:bg-[#f3ede3]/70 dark:hover:border-gray-700 dark:hover:bg-gray-800/70 transition-all duration-200 group text-left"
            >
              <div className={`w-8 h-8 rounded-lg ${action.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                <Icon className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm font-medium text-gray-800 dark:text-gray-200 flex-1">
                {action.label}
              </span>
              <ArrowUpRight className="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
            </button>
          );
        })}
      </div>
    </div>
  );
};
