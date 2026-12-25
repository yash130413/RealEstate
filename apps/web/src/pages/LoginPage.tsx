import { useRef, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { useAuthStore } from '../store';
import { UserRole } from '../types';
import heroImage from '../assets/pexels-kelly-2833657.jpg';

const roleMeta: Record<
  UserRole,
  {
    number: string;
    label: string;
    tagline: string;
    statValue: string;
    statLabel: string;
    toneBg: string;
    dotColor: string;
    image: string;
  }
> = {
  builder: {
    number: '01',
    label: 'Builder',
    tagline: 'Control project inventory, monitor demand and move qualified opportunities from launch to handover.',
    statValue: '480+',
    statLabel: 'Active builders on Krato',
    toneBg: 'bg-[#dcecdf]',
    dotColor: 'bg-[#95c96a]',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=85',
  },
  broker: {
    number: '02',
    label: 'Broker',
    tagline: 'Discover verified listings, compare available inventory and connect directly with the right builders.',
    statValue: '3.2K',
    statLabel: 'Broker connections active',
    toneBg: 'bg-[#e1e7f6]',
    dotColor: 'bg-[#9aaedc]',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85',
  },
  investor: {
    number: '03',
    label: 'Investor',
    tagline: 'Compare locations, estimate returns and track market signals before making your next investment.',
    statValue: '₹82Cr',
    statLabel: 'Investment volume tracked',
    toneBg: 'bg-[#efe2d5]',
    dotColor: 'bg-[#d8a46f]',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85',
  },
};

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<UserRole>('broker');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, hovered: false });
  const showcaseRef = useRef<HTMLDivElement>(null);

  const { login } = useAuthStore();
  const navigate = useNavigate();

  const activeRole = roleMeta[role];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const user = await login(email, password, role);
      navigate(`/dashboard/${user.role}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleShowcaseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = showcaseRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 14;
    const rotateX = (0.5 - y) * 12;
    setTilt({
      rotateX,
      rotateY,
      glareX: x * 100,
      glareY: y * 100,
      hovered: true,
    });
  };

  const handleShowcaseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, hovered: false });
  };

  return (
    <div
      className="relative min-h-screen overflow-hidden bg-[#f3ede3] text-gray-950 dark:bg-gray-950 dark:text-gray-100"
      style={{ fontFamily: '"Avenir Next", "Helvetica Neue", Arial, sans-serif' }}
    >
      {/* Ambient architectural background orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-floatSlow absolute -top-28 -left-24 h-96 w-96 rounded-full bg-[#dcecdf]/70 blur-3xl dark:bg-[#95c96a]/10" />
        <div
          className="animate-floatSlow absolute top-1/3 -right-24 h-[26rem] w-[26rem] rounded-full bg-[#e1e7f6]/80 blur-3xl dark:bg-[#9aaedc]/10"
          style={{ animationDelay: '2s' }}
        />
        <div
          className="animate-floatSlow absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-[#efe2d5]/80 blur-3xl dark:bg-[#d8a46f]/10"
          style={{ animationDelay: '4s' }}
        />
      </div>

      {/* Top Navigation */}
      <header className="relative z-20 mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 md:px-10 lg:px-12">
        <Link
          to="/"
          className="group inline-flex items-center gap-2 text-lg font-semibold tracking-tight text-gray-950 transition-opacity hover:opacity-75 dark:text-white"
        >
          <span>Krato</span>
        </Link>

        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="group inline-flex items-center gap-1.5 text-sm text-gray-600 transition-colors hover:text-gray-950 dark:text-gray-400 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            <span>Back to home</span>
          </Link>
          <Link
            to="/signup"
            className="rounded-full bg-gray-950 px-5 py-2 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#b04f2f] hover:shadow-lg dark:bg-white dark:text-gray-950 dark:hover:bg-[#b04f2f] dark:hover:text-white"
          >
            Create account
          </Link>
        </div>
      </header>

      {/* Main Editorial Split Layout */}
      <main className="relative z-10 mx-auto grid min-h-[calc(100vh-5rem)] max-w-[1440px] items-center gap-12 px-6 py-8 md:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-12 lg:py-12">
        {/* Left Column: Editorial Headline + Interactive 3D Perspective Showcase */}
        <section className="animate-slideUp space-y-8">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gray-500 dark:text-gray-400">
              Welcome back
            </p>
            <h1 className="max-w-xl text-[clamp(2.5rem,5vw,4.6rem)] leading-[0.96] font-medium tracking-[-0.05em]">
              Step back into{' '}
              <span
                className="italic font-normal"
                style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
              >
                your market.
              </span>
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-gray-600 dark:text-gray-400 md:text-base">
              {activeRole.tagline}
            </p>
          </div>

          {/* 3D Interactive Card */}
          <div
            className="hidden sm:block"
            style={{ perspective: '1200px' }}
          >
            <div
              ref={showcaseRef}
              onMouseMove={handleShowcaseMove}
              onMouseLeave={handleShowcaseLeave}
              className="relative h-[360px] w-full max-w-xl cursor-pointer rounded-2xl border border-[#d8cfbf] bg-black shadow-[0_28px_70px_rgba(46,38,28,0.16)] transition-transform duration-300 ease-out dark:border-gray-800"
              style={{
                transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(${tilt.hovered ? 1.015 : 1})`,
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Background Architectural Image */}
              <div className="absolute inset-0 overflow-hidden rounded-2xl">
                <img
                  src={activeRole.image || heroImage}
                  alt={`${activeRole.label} workspace preview`}
                  className="h-full w-full object-cover transition-all duration-700 ease-out"
                  style={{
                    transform: tilt.hovered ? 'scale(1.06)' : 'scale(1.01)',
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/20" />
              </div>

              {/* Specular 3D Glare Sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
                style={{
                  opacity: tilt.hovered ? 0.55 : 0,
                  background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.28), transparent 55%)`,
                }}
              />

              {/* Floating Top Badge (Z-depth layer 1) */}
              <div
                className="absolute top-6 left-6 inline-flex items-center gap-2.5 rounded-full bg-[#fffdfa]/95 px-4 py-2 text-xs font-semibold text-gray-950 shadow-lg backdrop-blur-md transition-transform duration-300"
                style={{ transform: 'translateZ(36px)' }}
              >
                <span className={`h-2.5 w-2.5 rounded-full ${activeRole.dotColor}`} />
                <span className="tracking-[0.12em] uppercase">
                  {activeRole.number} / {activeRole.label} Workspace
                </span>
              </div>

              {/* Floating Bottom Stat Card (Z-depth layer 2) */}
              <div
                className="absolute inset-x-6 bottom-6 flex items-end justify-between rounded-xl border border-white/20 bg-black/45 p-5 text-white backdrop-blur-md transition-transform duration-300"
                style={{ transform: 'translateZ(52px)' }}
              >
                <div>
                  <p className="text-3xl font-medium tracking-tight">{activeRole.statValue}</p>
                  <p className="mt-1 text-xs text-white/75">{activeRole.statLabel}</p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                  Live intelligence <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Right Column: Elevated Sign-In Form Card */}
        <section className="animate-slideUp mx-auto w-full max-w-md lg:ml-auto lg:mr-0" style={{ animationDelay: '100ms' }}>
          <div className="group/card relative rounded-2xl border border-[#d8cfbf] bg-[#fffdfa] p-7 shadow-[0_24px_60px_rgba(46,38,28,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_32px_72px_rgba(46,38,28,0.13)] dark:border-gray-800 dark:bg-gray-900 sm:p-9">
            <div className="mb-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#b04f2f]">
                Sign in
              </p>
              <h2 className="mt-2 text-2xl font-medium tracking-tight text-gray-950 dark:text-white">
                Access your Krato account
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="rounded-xl border border-[#b04f2f]/30 bg-[#b04f2f]/10 px-4 py-3 text-xs font-medium text-[#8c3b20] dark:text-[#f5a78e]">
                  {error}
                </div>
              )}
              {/* Interactive 3D-Lifted Role Selector */}
              <div>
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400">
                  Select your role
                </span>
                <div className="grid grid-cols-3 gap-2.5">
                  {(['builder', 'broker', 'investor'] as UserRole[]).map((item) => {
                    const meta = roleMeta[item];
                    const isSelected = role === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setRole(item)}
                        className={`relative flex flex-col items-start rounded-xl border p-3 text-left transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] ${
                          isSelected
                            ? `${meta.toneBg} border-gray-950 text-gray-950 shadow-sm dark:border-white`
                            : 'border-[#d8cfbf] bg-[#f8f4ed] text-gray-700 hover:border-gray-400 dark:border-gray-800 dark:bg-gray-800/60 dark:text-gray-300'
                        }`}
                      >
                        <div className="flex w-full items-center justify-between">
                          <span className="text-[11px] font-semibold text-gray-500 dark:text-gray-400">
                            {meta.number}
                          </span>
                          <span
                            className={`h-2 w-2 rounded-full transition-transform duration-300 ${
                              isSelected ? 'scale-100 bg-[#b04f2f]' : 'scale-75 bg-gray-300 dark:bg-gray-600'
                            }`}
                          />
                        </div>
                        <span className="mt-2 text-sm font-medium">{meta.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Email Input */}
              <div>
                <label
                  htmlFor="login-email"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400"
                >
                  Email
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gray-400 transition-colors" />
                  <input
                    id="login-email"
                    type="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full rounded-xl border border-[#d8cfbf] bg-[#f8f4ed]/70 py-3 pr-4 pl-10 text-sm text-gray-950 placeholder:text-gray-400 transition-all duration-200 focus:border-gray-950 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gray-950/10 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:focus:border-white"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <label
                  htmlFor="login-password"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full rounded-xl border border-[#d8cfbf] bg-[#f8f4ed]/70 py-3 pr-11 pl-10 text-sm text-gray-950 placeholder:text-gray-400 transition-all duration-200 focus:border-gray-950 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gray-950/10 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:focus:border-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 text-gray-400 transition-colors hover:text-gray-950 dark:hover:text-white"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Submit Button with Sheen & Micro-motion */}
              <button
                type="submit"
                disabled={submitting}
                className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gray-950 px-6 py-3.5 text-sm font-medium text-white shadow-[0_12px_28px_rgba(17,24,39,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#b04f2f] hover:shadow-[0_16px_32px_rgba(176,79,47,0.3)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-gray-950 dark:hover:bg-[#b04f2f] dark:hover:text-white"
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
                <span className="relative">{submitting ? 'Signing in...' : `Sign in as ${activeRole.label}`}</span>
                <ArrowUpRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </form>

            <div className="mt-7 border-t border-[#d8cfbf] pt-5 text-center dark:border-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Don&apos;t have an account?{' '}
                <Link
                  to="/signup"
                  className="inline-flex items-center gap-1 font-medium text-gray-950 underline decoration-[#b04f2f]/60 underline-offset-4 transition-colors hover:text-[#b04f2f] dark:text-white"
                >
                  Create one
                </Link>
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
