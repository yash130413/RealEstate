import { LucideIcon } from 'lucide-react';

interface Activity {
  id: string;
  title: string;
  description?: string;
  timestamp: string;
  icon: LucideIcon;
  iconColor: string;
}

interface ActivityFeedProps {
  activities: Activity[];
}

export const ActivityFeed = ({ activities }: ActivityFeedProps) => {
  return (
    <div className="bg-[#fffdfa] dark:bg-gray-900 rounded-2xl border border-[#d8cfbf] dark:border-gray-800 p-6">
      <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-500 dark:text-gray-400 mb-4">
        Recent Activity
      </h3>
      <div className="space-y-4">
        {activities.map((activity) => {
          const Icon = activity.icon;
          return (
            <div key={activity.id} className="flex gap-3 group">
              <div className={`w-8 h-8 rounded-lg ${activity.iconColor} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200`}>
                <Icon className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-950 dark:text-gray-100 group-hover:text-[#b04f2f] transition-colors">
                  {activity.title}
                </p>
                {activity.description && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    {activity.description}
                  </p>
                )}
                <p className="text-[11px] text-gray-400 dark:text-gray-500 mt-1">
                  {activity.timestamp}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
