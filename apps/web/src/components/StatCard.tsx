import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { UserRole } from '../types';
import { getRoleTheme } from '../utils/roleTheme';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: LucideIcon;
  trend?: 'up' | 'down';
  sparklineData?: number[];
  role?: UserRole;
}

export const StatCard = ({ title, value, change, icon: Icon, trend, sparklineData, role }: StatCardProps) => {
  const isPositive = trend === 'up' || (change !== undefined && change > 0);
  const roleTheme = getRoleTheme(role);

  return (
    <div className="bg-[#fffdfa] dark:bg-gray-900 rounded-2xl p-6 border border-[#d8cfbf] dark:border-gray-800 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(46,38,28,0.09)] transition-all duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl ${roleTheme.iconBgClass} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
          <Icon className="w-5 h-5" />
        </div>
        {change !== undefined && (
          <div
            className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
              isPositive
                ? 'bg-[#dcecdf] text-[#1f4d28] dark:bg-[#95c96a]/20 dark:text-[#b7e494]'
                : 'bg-[#efe2d5] text-[#b04f2f] dark:bg-[#b04f2f]/20 dark:text-[#f5a78e]'
            }`}
          >
            {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {Math.abs(change)}%
          </div>
        )}
      </div>

      <div className="space-y-1">
        <h3 className="text-2xl font-medium tracking-tight text-gray-950 dark:text-gray-100">
          {value}
        </h3>
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gray-500 dark:text-gray-400">
          {title}
        </p>
      </div>

      {sparklineData && sparklineData.length > 0 && (
        <div className="mt-4 h-8">
          <svg className="w-full h-full" viewBox="0 0 100 30" preserveAspectRatio="none">
            <polyline
              fill="none"
              stroke={roleTheme.chartPrimary}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={sparklineData
                .map((val, index) => {
                  const x = (index / (sparklineData.length - 1)) * 100;
                  const y = 30 - (val / Math.max(...sparklineData)) * 26;
                  return `${x},${y}`;
                })
                .join(' ')}
            />
          </svg>
        </div>
      )}
    </div>
  );
};
