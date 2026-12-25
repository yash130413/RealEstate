import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  Check,
  LogOut,
  Moon,
  Shield,
  Sun,
  User,
} from 'lucide-react';
import { useAppStore, useAuthStore } from '../store';
import { getRoleTheme } from '../utils/roleTheme';

export const SettingsPage = () => {
  const { user, logout } = useAuthStore();
  const { theme, toggleTheme } = useAppStore();
  const navigate = useNavigate();
  const roleTheme = getRoleTheme(user?.role);

  const [displayName, setDisplayName] = useState(user?.name || '');
  const [company, setCompany] = useState(
    user?.role === 'builder'
      ? 'Prestige Group'
      : user?.role === 'broker'
      ? 'Krato Partner Network'
      : 'Private Capital'
  );
  const [phone, setPhone] = useState('+91 98765 43210');
  const [city, setCity] = useState('Mumbai');
  const [areaUnit, setAreaUnit] = useState<'sqft' | 'sqm'>('sqft');
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');

  const [notifications, setNotifications] = useState({
    propertyMatches: true,
    leadAlerts: true,
    weeklyDigest: false,
  });

  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-full space-y-6 animate-fadeIn">
      {/* Editorial Header */}
      <div
        className={`rounded-2xl border border-[#d8cfbf] ${roleTheme.surfaceBg} p-6 md:p-8 text-gray-950 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-100`}
      >
        <span
          className={`inline-flex items-center gap-2 rounded-full ${roleTheme.accentBg} px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-950`}
        >
          {roleTheme.eyebrow}
        </span>
        <h1 className="mt-3 text-3xl md:text-4xl font-medium tracking-[-0.04em]">
          Account{' '}
          <span
            className="italic font-normal"
            style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
          >
            settings.
          </span>
        </h1>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-400">
          Manage your profile details, workspace preferences, and notification alerts.
        </p>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left 2/3: Profile & Preferences */}
        <div className="space-y-6 lg:col-span-2">
          {/* Profile Card */}
          <section className="rounded-2xl border border-[#d8cfbf] bg-[#fffdfa] p-6 md:p-8 dark:border-gray-800 dark:bg-gray-900">
            <div className="mb-6 flex items-center gap-3">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${roleTheme.iconBgClass}`}
              >
                <User className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-medium tracking-tight text-gray-950 dark:text-gray-100">
                  Profile Information
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Your identity across listings, inquiries, and partner handoffs
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400">
                  Full Name
                </label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full rounded-xl border border-[#d8cfbf] bg-[#f3ede3]/60 px-3.5 py-2.5 text-sm text-gray-950 outline-none transition-colors focus:border-gray-950 focus:bg-white dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400">
                  Email Address
                </label>
                <input
                  type="email"
                  value={user?.email || ''}
                  disabled
                  className="w-full cursor-not-allowed rounded-xl border border-[#d8cfbf]/70 bg-[#f3ede3]/40 px-3.5 py-2.5 text-sm text-gray-500 dark:border-gray-800 dark:bg-gray-800/50 dark:text-gray-400"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400">
                  Organization / Firm
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full rounded-xl border border-[#d8cfbf] bg-[#f3ede3]/60 px-3.5 py-2.5 text-sm text-gray-950 outline-none transition-colors focus:border-gray-950 focus:bg-white dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-[#d8cfbf] bg-[#f3ede3]/60 px-3.5 py-2.5 text-sm text-gray-950 outline-none transition-colors focus:border-gray-950 focus:bg-white dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400">
                  Primary Market City
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-xl border border-[#d8cfbf] bg-[#f3ede3]/60 px-3.5 py-2.5 text-sm text-gray-950 outline-none transition-colors focus:border-gray-950 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
                >
                  <option value="Mumbai">Mumbai</option>
                  <option value="Bangalore">Bangalore</option>
                  <option value="Pune">Pune</option>
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Chennai">Chennai</option>
                  <option value="Delhi">New Delhi</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400">
                  Active Role
                </label>
                <div className="flex h-[42px] items-center">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] ${roleTheme.pillClass}`}
                  >
                    <span className={`h-2 w-2 rounded-full ${roleTheme.accentBg}`} />
                    {roleTheme.label}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Notifications Card */}
          <section className="rounded-2xl border border-[#d8cfbf] bg-[#fffdfa] p-6 md:p-8 dark:border-gray-800 dark:bg-gray-900">
            <div className="mb-6 flex items-center gap-3">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${roleTheme.iconBgClass}`}
              >
                <Bell className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-medium tracking-tight text-gray-950 dark:text-gray-100">
                  Notifications & Alerts
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Choose which updates you receive from Krato
                </p>
              </div>
            </div>

            <div className="divide-y divide-[#d8cfbf]/60 dark:divide-gray-800">
              {[
                {
                  key: 'propertyMatches' as const,
                  title: 'New property matches',
                  description: 'Get notified when new verified listings match your city or ROI criteria.',
                },
                {
                  key: 'leadAlerts' as const,
                  title: 'Lead & inquiry activity',
                  description: 'Instant alerts when a buyer, broker, or builder responds to an opportunity.',
                },
                {
                  key: 'weeklyDigest' as const,
                  title: 'Weekly market digest',
                  description: 'A curated summary of pricing trends and inventory movement.',
                },
              ].map((item) => {
                const enabled = notifications[item.key];
                return (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <div>
                      <p className="text-sm font-medium text-gray-950 dark:text-gray-100">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                        {item.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={enabled}
                      onClick={() =>
                        setNotifications((prev) => ({
                          ...prev,
                          [item.key]: !prev[item.key],
                        }))
                      }
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${
                        enabled ? 'bg-gray-950 dark:bg-white' : 'bg-[#d8cfbf] dark:bg-gray-700'
                      }`}
                    >
                      <span
                        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition duration-200 dark:bg-gray-950 ${
                          enabled ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right 1/3: Appearance, Units & Session */}
        <div className="space-y-6">
          <section className="rounded-2xl border border-[#d8cfbf] bg-[#fffdfa] p-6 dark:border-gray-800 dark:bg-gray-900">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-gray-500 dark:text-gray-400">
              Display & Units
            </h2>

            <div className="space-y-5">
              <div className="flex items-center justify-between rounded-xl border border-[#d8cfbf]/80 bg-[#f3ede3]/50 p-3.5 dark:border-gray-800 dark:bg-gray-800/60">
                <div className="flex items-center gap-3">
                  {theme === 'light' ? (
                    <Sun className="h-4 w-4 text-[#b04f2f]" />
                  ) : (
                    <Moon className="h-4 w-4 text-[#9aaedc]" />
                  )}
                  <div>
                    <p className="text-sm font-medium text-gray-950 dark:text-gray-100">
                      Appearance
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                      {theme} mode
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="rounded-full border border-[#d8cfbf] bg-[#fffdfa] px-3.5 py-1.5 text-xs font-semibold text-gray-950 transition-colors hover:bg-[#f3ede3] dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                >
                  Switch
                </button>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400">
                  Currency
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['INR', 'USD'] as const).map((curr) => (
                    <button
                      key={curr}
                      type="button"
                      onClick={() => setCurrency(curr)}
                      className={`rounded-xl border py-2 text-xs font-semibold transition-all ${
                        currency === curr
                          ? 'border-gray-950 bg-gray-950 text-white dark:border-white dark:bg-white dark:text-gray-950'
                          : 'border-[#d8cfbf] bg-[#f3ede3]/50 text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300'
                      }`}
                    >
                      {curr === 'INR' ? 'INR (₹)' : 'USD ($)'}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400">
                  Area Unit
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['sqft', 'sqm'] as const).map((unit) => (
                    <button
                      key={unit}
                      type="button"
                      onClick={() => setAreaUnit(unit)}
                      className={`rounded-xl border py-2 text-xs font-semibold transition-all ${
                        areaUnit === unit
                          ? 'border-gray-950 bg-gray-950 text-white dark:border-white dark:bg-white dark:text-gray-950'
                          : 'border-[#d8cfbf] bg-[#f3ede3]/50 text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300'
                      }`}
                    >
                      {unit === 'sqft' ? 'sq.ft' : 'sq.m'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-[#d8cfbf] bg-[#fffdfa] p-6 dark:border-gray-800 dark:bg-gray-900">
            <div className="mb-4 flex items-center gap-2.5">
              <Shield className="h-4 w-4 text-gray-500" />
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-500 dark:text-gray-400">
                Session & Save
              </h2>
            </div>

            <div className="space-y-3">
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gray-950 px-5 py-3 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#b04f2f] dark:bg-white dark:text-gray-950"
              >
                {saved ? (
                  <>
                    <Check className="h-4 w-4" />
                    Preferences saved
                  </>
                ) : (
                  'Save preferences'
                )}
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#d8cfbf] bg-transparent px-5 py-2.5 text-sm font-medium text-[#b04f2f] transition-colors hover:bg-[#efe2d5]/60 dark:border-gray-700 dark:hover:bg-red-900/20"
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </div>
          </section>
        </div>
      </form>
    </div>
  );
};
