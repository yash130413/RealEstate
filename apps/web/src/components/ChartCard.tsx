interface ChartCardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}

export const ChartCard = ({ title, subtitle, children, action }: ChartCardProps) => {
  return (
    <div className="bg-[#fffdfa] dark:bg-gray-900 rounded-2xl border border-[#d8cfbf] dark:border-gray-800 p-6 hover:shadow-[0_18px_40px_rgba(46,38,28,0.08)] transition-all duration-300">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-lg font-medium tracking-tight text-gray-950 dark:text-gray-100">{title}</h3>
          {subtitle && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{subtitle}</p>
          )}
        </div>
        {action && <div>{action}</div>}
      </div>
      <div>{children}</div>
    </div>
  );
};
