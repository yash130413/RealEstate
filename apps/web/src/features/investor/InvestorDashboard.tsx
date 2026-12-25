import { useState, useEffect } from 'react';
import { TrendingUp, DollarSign, BarChart3, ArrowUpRight, MapPin, Download } from 'lucide-react';
import { Card } from '../../components/ui';
import { Property } from '../../types';
import { useAppStore } from '../../store';
import { apiFetch } from '../../utils/api';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RePieChart, Pie, Cell } from 'recharts';

export type InvestorView = 'analytics' | 'properties' | 'reports';

export const InvestorDashboard = ({ view = 'analytics' }: { view?: InvestorView }) => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [animateStats, setAnimateStats] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('6M');
  const searchQuery = useAppStore((state) => state.searchQuery);

  useEffect(() => {
    setAnimateStats(true);
    apiFetch('/api/investor/properties')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.properties?.length) {
          setProperties(data.properties.filter((p: { roi?: number }) => p.roi));
        }
      })
      .catch(() => {});
  }, []);

  const query = searchQuery.trim().toLowerCase();
  const visibleProperties = properties.filter(
    (property) =>
      !query ||
      property.title.toLowerCase().includes(query) ||
      property.location.city.toLowerCase().includes(query)
  );

  const totalInvestment = properties.reduce((sum, p) => sum + p.price, 0);
  const avgROI = properties.length ? properties.reduce((sum, p) => sum + (p.roi || 0), 0) / properties.length : 0;
  const totalReturns = properties.reduce((sum, p) => sum + (p.expectedReturns || 0), 0);

  const roiData = [
    { month: 'Jan', roi: 7.2 },
    { month: 'Feb', roi: 7.5 },
    { month: 'Mar', roi: 7.8 },
    { month: 'Apr', roi: 8.1 },
    { month: 'May', roi: 8.3 },
    { month: 'Jun', roi: 8.5 },
  ];

  const cityData = [
    { city: 'Mumbai', value: 35 },
    { city: 'Bangalore', value: 25 },
    { city: 'Delhi', value: 20 },
    { city: 'Pune', value: 12 },
    { city: 'Hyderabad', value: 8 },
  ];

  const typeDistribution = [
    { name: 'Apartment', value: 45, color: '#b04f2f' },
    { name: 'Villa', value: 25, color: '#d8a46f' },
    { name: 'Commercial', value: 20, color: '#4d8b31' },
    { name: 'Plot', value: 10, color: '#4f6cb8' },
  ];

  const stats = [
    {
      label: 'Portfolio Value',
      value: `₹${(totalInvestment / 10000000).toFixed(1)}Cr`,
      icon: DollarSign,
      change: '+12.5%',
      color: 'bg-[#efe2d5] text-[#6d3c16]',
    },
    {
      label: 'Average ROI',
      value: `${avgROI.toFixed(1)}%`,
      icon: TrendingUp,
      change: '+0.8%',
      color: 'bg-[#d8a46f] text-gray-950',
    },
    {
      label: 'Expected Returns',
      value: `₹${(totalReturns / 10000000).toFixed(2)}Cr`,
      icon: BarChart3,
      change: '+18.2%',
      color: 'bg-[#b04f2f] text-white',
    },
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Investor Editorial Banner (#efe2d5 / #d8a46f) */}
      <div className="rounded-2xl border border-[#dec5ad] bg-[#efe2d5] p-6 md:p-8 text-gray-950 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-100">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#d8a46f] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-950">
              03 / For Investors
            </span>
            <h1 className="mt-3 text-3xl md:text-4xl font-medium tracking-[-0.04em]">
              {view === 'properties'
                ? 'Investment'
                : view === 'reports'
                ? 'Portfolio'
                : 'Find opportunities'}{' '}
              <span className="italic font-normal" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
                {view === 'properties'
                  ? 'opportunities.'
                  : view === 'reports'
                  ? 'reports.'
                  : 'worth backing.'}
              </span>
            </h1>
            <p className="mt-2 max-w-xl text-sm text-gray-700 dark:text-gray-400">
              {view === 'properties'
                ? 'Compare verified high-yield listings, expected annual returns, and location upside.'
                : view === 'reports'
                ? 'Review valuation summaries, asset allocation, and downloadable investment reports.'
                : 'Compare locations, estimate returns and track market signals before making your next investment.'}
            </p>
          </div>
          <div className="flex items-center gap-1.5 bg-[#fffdfa] dark:bg-gray-800 border border-[#dec5ad] dark:border-gray-700 rounded-full p-1">
            {['1M', '3M', '6M', '1Y', 'ALL'].map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 ${
                  selectedPeriod === period
                    ? 'bg-gray-950 text-white dark:bg-white dark:text-gray-950 shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-950 dark:hover:text-gray-100'
                }`}
              >
                {period}
              </button>
            ))}
          </div>
        </div>
      </div>

      {view === 'properties' ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProperties.map((property) => (
            <div
              key={property.id}
              className="overflow-hidden rounded-2xl border border-[#d8cfbf] bg-[#fffdfa] dark:border-gray-800 dark:bg-gray-900 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(46,38,28,0.12)]"
            >
              <div className="relative h-44 overflow-hidden bg-[#efe2d5]">
                <img src={property.images[0]} alt={property.title} className="h-full w-full object-cover" />
                <span className="absolute top-3 left-3 rounded-full bg-[#b04f2f] px-3 py-1 text-xs font-semibold text-white">
                  {property.roi}% ROI
                </span>
              </div>
              <div className="p-5 space-y-3">
                <div>
                  <h3 className="text-lg font-medium text-gray-950 dark:text-white">{property.title}</h3>
                  <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                    <MapPin className="h-3.5 w-3.5" /> {property.location.address}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3 rounded-xl bg-[#f3ede3]/70 p-3 dark:bg-gray-800">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-gray-500">Ticket Size</p>
                    <p className="text-base font-medium text-gray-950 dark:text-white">
                      ₹{(property.price / 10000000).toFixed(2)}Cr
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-gray-500">Est. Return / yr</p>
                    <p className="text-base font-medium text-[#b04f2f]">
                      ₹{((property.expectedReturns || 0) / 100000).toFixed(1)}L
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : view === 'reports' ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[#d8cfbf] bg-[#fffdfa] p-6 dark:border-gray-800 dark:bg-gray-900"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-500">{stat.label}</p>
                <p className="mt-2 text-3xl font-medium text-gray-950 dark:text-white">{stat.value}</p>
                <p className="mt-1 text-xs text-[#1f4d28]">{stat.change} vs last period</p>
              </div>
            ))}
          </div>
          <div className="rounded-2xl border border-[#d8cfbf] bg-[#fffdfa] p-6 dark:border-gray-800 dark:bg-gray-900">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-medium text-gray-950 dark:text-white">Quarterly Portfolio Statements</h3>
                <p className="text-xs text-gray-500">Generated from live Neon Postgres property valuations</p>
              </div>
            </div>
            <div className="divide-y divide-[#d8cfbf]/60 dark:divide-gray-800">
              {[
                { title: 'Q4 Portfolio Yield & ROI Summary', date: 'Updated today', size: 'PDF • 1.2 MB' },
                { title: 'City-Wise Capital Allocation Report', date: 'Updated this week', size: 'CSV • 420 KB' },
                { title: 'Projected Cashflow & Exit Horizon', date: 'Monthly digest', size: 'PDF • 890 KB' },
              ].map((report) => (
                <div key={report.title} className="flex items-center justify-between py-4">
                  <div>
                    <p className="text-sm font-medium text-gray-950 dark:text-white">{report.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{report.date} • {report.size}</p>
                  </div>
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 rounded-full border border-[#d8cfbf] px-4 py-2 text-xs font-semibold text-gray-950 hover:bg-[#efe2d5] transition-colors dark:border-gray-700 dark:text-white"
                  >
                    <Download className="h-3.5 w-3.5" /> Download
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-[#d8cfbf] bg-[#fffdfa] dark:border-gray-800 dark:bg-gray-900 p-6 group hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(46,38,28,0.09)] transition-all duration-300 cursor-pointer relative overflow-hidden"
            style={{
              animation: animateStats ? `slideUp 0.5s ease-out ${index * 0.1}s both` : 'none',
            }}
          >
            <div className="relative flex items-start justify-between">
              <div className="flex-1">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400 mb-2">{stat.label}</p>
                <p className="text-3xl font-medium tracking-tight text-gray-950 dark:text-gray-100 mb-3">{stat.value}</p>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 px-2.5 py-1 bg-[#dcecdf] dark:bg-[#95c96a]/20 rounded-full">
                    <ArrowUpRight className="w-3 h-3 text-[#1f4d28] dark:text-[#b7e494]" />
                    <p className="text-xs text-[#1f4d28] dark:text-[#b7e494] font-semibold">{stat.change}</p>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400">vs last month</span>
                </div>
              </div>
              <div className={`${stat.color} w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 rounded-2xl border border-[#d8cfbf] bg-[#fffdfa] dark:border-gray-800 dark:bg-gray-900 hover:shadow-[0_18px_40px_rgba(46,38,28,0.08)] transition-all duration-300">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium tracking-tight text-gray-950 dark:text-gray-100">ROI Trend</h3>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-gray-500">
              <div className="w-2.5 h-2.5 bg-[#b04f2f] rounded-full animate-pulse" />
              <span>Live</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={roiData}>
              <defs>
                <linearGradient id="colorRoi" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#b04f2f" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#b04f2f" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
              <XAxis dataKey="month" stroke="#6b7280" style={{ fontSize: '12px' }} />
              <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1f2937',
                  border: 'none',
                  borderRadius: '12px',
                  color: '#fff',
                  boxShadow: '0 10px 40px rgba(0,0,0,0.3)'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="roi" 
                stroke="#b04f2f" 
                strokeWidth={3} 
                dot={{ fill: '#b04f2f', r: 5, strokeWidth: 2, stroke: '#fff' }}
                activeDot={{ r: 7, strokeWidth: 3 }}
                fill="url(#colorRoi)"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-all duration-300">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-6">Property Type Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RePieChart>
              <Pie
                data={typeDistribution}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={110}
                paddingAngle={5}
                dataKey="value"
                animationBegin={0}
                animationDuration={800}
              >
                {typeDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} className="hover:opacity-80 transition-opacity cursor-pointer" />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1f2937',
                  border: 'none',
                  borderRadius: '12px',
                  color: '#fff',
                  boxShadow: '0 10px 40px rgba(0,0,0,0.3)'
                }}
              />
            </RePieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-3 mt-6">
            {typeDistribution.map((item, index) => (
              <div 
                key={item.name} 
                className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-200 cursor-pointer group"
                style={{
                  animation: `fadeIn 0.4s ease-out ${index * 0.1}s both`
                }}
              >
                <div 
                  className="w-3 h-3 rounded-full group-hover:scale-125 transition-transform duration-200" 
                  style={{ backgroundColor: item.color }} 
                />
                <span className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors">
                  {item.name} <span className="font-semibold">({item.value}%)</span>
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-6 hover:shadow-lg transition-all duration-300">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-6">Market Distribution by City</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={cityData}>
            <defs>
              <linearGradient id="colorBar" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#b04f2f" stopOpacity={0.9}/>
                <stop offset="95%" stopColor="#d8a46f" stopOpacity={0.75}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
            <XAxis dataKey="city" stroke="#6b7280" style={{ fontSize: '12px' }} />
            <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: 'none',
                borderRadius: '12px',
                color: '#fff',
                boxShadow: '0 10px 40px rgba(0,0,0,0.3)'
              }}
            />
            <Bar 
              dataKey="value" 
              fill="url(#colorBar)" 
              radius={[8, 8, 0, 0]}
              animationBegin={0}
              animationDuration={800}
            />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <Card className="overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Top Investment Opportunities</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                  Property
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                  Investment
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                  ROI
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                  Expected Returns
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {visibleProperties.map((property, index) => (
                <tr 
                  key={property.id} 
                  className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-200 cursor-pointer group"
                  style={{
                    animation: `fadeIn 0.3s ease-out ${index * 0.05}s both`
                  }}
                >
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900 dark:text-gray-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{property.title}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 capitalize">{property.type}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900 dark:text-gray-100">{property.location.city}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-gray-100">
                    ₹{(property.price / 10000000).toFixed(2)}Cr
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1.5 inline-flex text-xs font-semibold rounded-full bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 group-hover:bg-green-200 dark:group-hover:bg-green-900/50 transition-colors">
                      {property.roi}%
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-gray-100">
                    ₹{((property.expectedReturns || 0) / 100000).toFixed(2)}L
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
        </>
      )}
    </div>
  );
};
