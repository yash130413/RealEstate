import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { useAuthStore } from '../store';
import { UserRole } from '../types';

const roleCards: {
  id: UserRole;
  number: string;
  title: string;
  headline: string;
  description: string;
  perks: string[];
  cardBg: string;
  badgeBg: string;
  image: string;
}[] = [
  {
    id: 'builder',
    number: '01',
    title: 'For Builders',
    headline: 'Build with a clearer view.',
    description: 'Control project inventory, monitor demand and move qualified opportunities from launch to handover.',
    perks: ['Live inventory control', 'Qualified broker demand', 'Launch-to-handover tracking'],
    cardBg: 'bg-[#dcecdf]',
    badgeBg: 'bg-[#95c96a]',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'broker',
    number: '02',
    title: 'For Brokers',
    headline: 'Turn access into opportunity.',
    description: 'Discover verified listings, compare available inventory and connect directly with the right builders.',
    perks: ['Verified project listings', 'Direct builder access', 'Faster client shortlisting'],
    cardBg: 'bg-[#e1e7f6]',
    badgeBg: 'bg-[#9aaedc]',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'investor',
    number: '03',
    title: 'For Investors',
    headline: 'Find opportunities worth backing.',
    description: 'Compare locations, estimate returns and track market signals before making your next investment.',
    perks: ['ROI & yield projections', 'Location signal tracking', 'Curated institutional deals'],
    cardBg: 'bg-[#efe2d5]',
    badgeBg: 'bg-[#d8a46f]',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=85',
  },
];

export const SignupPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<UserRole>('broker');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<UserRole | null>(null);

  const { signup } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const user = await signup(email, password, role);
      navigate(`/dashboard/${user.role}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create account.');
    } finally {
      setSubmitting(false);
    }
  };

  const passwordStrength =
    password.length === 0 ? 0 : password.length < 6 ? 1 : password.length < 10 ? 2 : 3;

  const activeIndex = roleCards.findIndex((c) => c.id === role);

  return (
    <div
      className="min-h-screen grid bg-[#fffdfa] text-gray-950 dark:bg-gray-950 dark:text-gray-100 lg:grid-cols-[0.95fr_1.05fr]"
      style={{ fontFamily: '"Avenir Next", "Helvetica Neue", Arial, sans-serif' }}
    >
      {/* Left Column: Clean Editorial Onboarding Form */}
      <div className="relative flex flex-col justify-between px-6 py-8 md:px-12 lg:px-16">
        {/* Top Bar */}
        <header className="flex items-center justify-between">
          <Link
            to="/"
            className="text-lg font-semibold tracking-tight text-gray-950 transition-opacity hover:opacity-70 dark:text-white"
          >
            Krato
          </Link>
          <Link
            to="/"
            className="group inline-flex items-center gap-1.5 text-sm text-gray-500 transition-colors hover:text-gray-950 dark:text-gray-400 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            <span>Back to home</span>
          </Link>
        </header>

        {/* Form Container */}
        <main className="animate-slideUp mx-auto my-10 w-full max-w-md">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#b04f2f]">
            Get started with Krato
          </p>
          <h1 className="text-[clamp(2.1rem,3.8vw,3.1rem)] leading-[1.02] font-medium tracking-[-0.045em]">
            Join the{' '}
            <span
              className="italic font-normal"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
            >
              new standard
            </span>{' '}
            in real estate.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            Create your account and step into a workspace built for your role.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {error && (
              <div className="rounded-xl border border-[#b04f2f]/30 bg-[#b04f2f]/10 px-4 py-3 text-xs font-medium text-[#8c3b20] dark:text-[#f5a78e]">
                {error}
              </div>
            )}
            {/* Role Selector Tabs */}
            <div>
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400">
                I am a
              </span>
              <div className="grid grid-cols-3 gap-2 rounded-2xl border border-[#d8cfbf] bg-[#f3ede3]/80 p-1.5 dark:border-gray-800 dark:bg-gray-900">
                {roleCards.map((item) => {
                  const isSelected = role === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setRole(item.id)}
                      className={`rounded-xl py-2.5 text-xs font-semibold tracking-wide transition-all duration-300 ${
                        isSelected
                          ? 'bg-gray-950 text-white shadow-md scale-[1.02] dark:bg-white dark:text-gray-950'
                          : 'text-gray-600 hover:text-gray-950 dark:text-gray-400 dark:hover:text-white'
                      }`}
                    >
                      {item.id.charAt(0).toUpperCase() + item.id.slice(1)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Email Input */}
            <div>
              <label
                htmlFor="signup-email"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400"
              >
                Work Email
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  id="signup-email"
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full rounded-xl border border-[#d8cfbf] bg-[#f8f4ed]/60 py-3 pr-4 pl-10 text-sm text-gray-950 placeholder:text-gray-400 transition-all duration-200 focus:border-gray-950 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gray-950/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:focus:border-white"
                />
              </div>
            </div>

            {/* Password Input + Strength Indicator */}
            <div>
              <label
                htmlFor="signup-password"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  id="signup-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a strong password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full rounded-xl border border-[#d8cfbf] bg-[#f8f4ed]/60 py-3 pr-11 pl-10 text-sm text-gray-950 placeholder:text-gray-400 transition-all duration-200 focus:border-gray-950 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gray-950/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:focus:border-white"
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

              {/* Architectural 3-segment strength bar */}
              <div className="mt-2.5 flex items-center gap-1.5">
                {[1, 2, 3].map((level) => (
                  <span
                    key={level}
                    className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                      passwordStrength >= level
                        ? level === 1
                          ? 'bg-[#d8a46f]'
                          : level === 2
                          ? 'bg-[#9aaedc]'
                          : 'bg-[#95c96a]'
                        : 'bg-[#e7ddcb] dark:bg-gray-800'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Submit Pill Button */}
            <button
              type="submit"
              disabled={submitting}
              className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gray-950 px-6 py-3.5 text-sm font-medium text-white shadow-[0_12px_28px_rgba(17,24,39,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#b04f2f] hover:shadow-[0_16px_32px_rgba(176,79,47,0.28)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-gray-950 dark:hover:bg-[#b04f2f] dark:hover:text-white"
            >
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
              <span className="relative">{submitting ? 'Creating account...' : 'Create Account'}</span>
              <ArrowUpRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-medium text-gray-950 underline decoration-[#b04f2f]/60 underline-offset-4 transition-colors hover:text-[#b04f2f] dark:text-white"
            >
              Sign in
            </Link>
          </p>
        </main>

        {/* Subtle Footer Note */}
        <footer className="text-xs text-gray-400">
          Trusted by 480+ builders, 3.2K+ brokers & institutional investors.
        </footer>
      </div>

      {/* Right Column: Dark Architectural Showcase with 3D Stacked Role Deck */}
      <aside className="relative hidden overflow-hidden bg-[#141413] px-10 py-12 text-white lg:flex lg:flex-col lg:justify-between">
        {/* Subtle ambient radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-32 h-[28rem] w-[28rem] rounded-full bg-[#b04f2f]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-24 h-[24rem] w-[24rem] rounded-full bg-[#95c96a]/10 blur-3xl"
        />

        <div className="relative z-10 flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
            Choose your workspace
          </p>
          <p className="text-xs text-white/50">Click a card to select role</p>
        </div>

        {/* 3D Interactive Stacked Card Deck */}
        <div
          className="relative z-10 mx-auto my-auto h-[430px] w-full max-w-lg"
          style={{ perspective: '1400px' }}
        >
          {roleCards.map((card, index) => {
            const offset = (index - activeIndex + roleCards.length) % roleCards.length;
            const isFront = offset === 0;
            const isHovered = hoveredCard === card.id;

            // Compute 3D fanned stack transforms
            const translateY = offset * 28 - (isHovered && !isFront ? 10 : 0);
            const translateX = offset * 18;
            const translateZ = -offset * 70 + (isHovered ? 16 : 0);
            const rotateY = offset === 0 ? (isHovered ? -2 : 0) : -6 * offset;
            const rotateZ = offset === 0 ? 0 : 1.8 * offset;
            const opacity = offset === 0 ? 1 : offset === 1 ? 0.85 : 0.65;
            const zIndex = roleCards.length - offset;

            return (
              <div
                key={card.id}
                role="button"
                tabIndex={0}
                onClick={() => setRole(card.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setRole(card.id);
                  }
                }}
                onMouseEnter={() => setHoveredCard(card.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`absolute inset-x-0 top-0 h-[360px] cursor-pointer rounded-2xl ${card.cardBg} p-7 text-gray-950 shadow-[0_30px_70px_rgba(0,0,0,0.45)] transition-all duration-500 ease-out focus:outline-none focus:ring-2 focus:ring-white/60`}
                style={{
                  zIndex,
                  opacity,
                  transform: `translate3d(${translateX}px, ${translateY}px, ${translateZ}px) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                <div className="grid h-full grid-cols-[1fr_140px] gap-6">
                  <div className="flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-full ${card.badgeBg} text-xs font-semibold text-gray-950`}
                      >
                        {card.number}
                      </span>
                      {isFront && (
                        <span className="rounded-full bg-gray-950 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
                          Selected
                        </span>
                      )}
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-600">
                        {card.title}
                      </p>
                      <h2 className="mt-1.5 text-3xl leading-[1.04] font-medium tracking-tight text-gray-950">
                        {card.headline}
                      </h2>
                      <p className="mt-3 text-xs leading-relaxed text-gray-700">
                        {card.description}
                      </p>
                    </div>

                    <ul className="space-y-1.5">
                      {card.perks.map((perk) => (
                        <li key={perk} className="flex items-center gap-2 text-xs font-medium text-gray-800">
                          <Check className="h-3.5 w-3.5 text-[#b04f2f]" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="overflow-hidden rounded-xl border border-white/60">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Stats Row matching Landing Page */}
        <div className="relative z-10 grid grid-cols-3 border-t border-white/15 pt-6">
          <div>
            <p className="text-2xl font-medium tracking-tight">12K+</p>
            <p className="mt-1 text-xs text-white/55">Verified properties</p>
          </div>
          <div>
            <p className="text-2xl font-medium tracking-tight">480+</p>
            <p className="mt-1 text-xs text-white/55">Active builders</p>
          </div>
          <div>
            <p className="text-2xl font-medium tracking-tight">₹82Cr</p>
            <p className="mt-1 text-xs text-white/55">Investment tracked</p>
          </div>
        </div>
      </aside>
    </div>
  );
};
