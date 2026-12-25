import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, ArrowUp } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (sectionId: string) => {
    if (location.pathname === '/') {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    navigate('/');
    window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const platformLinks = [
    { name: 'For Builders', to: '/dashboard/builder' },
    { name: 'For Brokers', to: '/dashboard/broker' },
    { name: 'For Investors', to: '/dashboard/investor' },
    { name: 'Selected Properties', sectionId: 'selected-work' },
  ];

  const exploreLinks = [
    { name: 'Role Solutions', sectionId: 'krato-roles' },
    { name: 'Sign in', to: '/login' },
    { name: 'Get started', to: '/signup' },
    { name: 'Settings', to: '/dashboard/settings' },
  ];

  const legalLinks = [
    { name: 'Privacy Policy', href: '#privacy' },
    { name: 'Terms of Service', href: '#terms' },
    { name: 'Cookie Policy', href: '#cookies' },
  ];

  const socialLinks = [
    { name: 'LinkedIn', href: 'https://linkedin.com' },
    { name: 'X / Twitter', href: 'https://x.com' },
    { name: 'Email', href: 'mailto:hello@krato.in' },
  ];

  return (
    <footer
      className="border-t border-[#d8cfbf] bg-[#f3ede3] text-gray-950 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100"
      style={{ fontFamily: '"Avenir Next", "Helvetica Neue", Arial, sans-serif' }}
    >
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-20 lg:px-12">
        {/* Top Editorial CTA Band */}
        <div className="grid gap-8 border-b border-[#d8cfbf] pb-14 dark:border-gray-800 md:grid-cols-[minmax(0,1fr)_340px] md:items-end">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gray-500 dark:text-gray-400">
              Start with Krato
            </p>
            <h2 className="max-w-2xl text-[clamp(2.2rem,4.5vw,4.2rem)] leading-[0.98] font-medium tracking-[-0.05em]">
              Every move in real estate,{' '}
              <span
                className="italic font-normal"
                style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
              >
                connected.
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-5 md:border-l md:border-[#d8cfbf] md:pl-8 dark:md:border-gray-800">
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              Properties, people and market intelligence in one platform for builders, brokers and investors.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/signup"
                className="rounded-full bg-gray-950 px-6 py-2.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#b04f2f] dark:bg-white dark:text-gray-950 dark:hover:bg-[#b04f2f] dark:hover:text-white"
              >
                Get started
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 border-b border-gray-950 pb-1 text-sm font-medium text-gray-950 transition-colors hover:border-[#b04f2f] hover:text-[#b04f2f] dark:border-gray-200 dark:text-gray-200 dark:hover:border-[#b04f2f] dark:hover:text-[#b04f2f]"
              >
                Sign in <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link
              to="/"
              className="inline-block text-2xl font-semibold tracking-tight text-gray-950 dark:text-white"
            >
              Krato
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              Built for modern property teams — bringing verified inventory, deal flow and investment signals into one clear view.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-gray-600 transition-colors hover:text-[#b04f2f] dark:text-gray-400 dark:hover:text-[#b04f2f]"
                >
                  {social.name}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Platform Column */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-gray-500 dark:text-gray-400">
              Platform
            </h3>
            <ul className="space-y-3">
              {platformLinks.map((item) => (
                <li key={item.name}>
                  {item.to ? (
                    <Link
                      to={item.to}
                      className="text-sm text-gray-800 transition-colors hover:text-[#b04f2f] dark:text-gray-300 dark:hover:text-[#b04f2f]"
                    >
                      {item.name}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => item.sectionId && handleSectionLink(item.sectionId)}
                      className="text-sm text-gray-800 transition-colors hover:text-[#b04f2f] dark:text-gray-300 dark:hover:text-[#b04f2f]"
                    >
                      {item.name}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Column */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-gray-500 dark:text-gray-400">
              Explore
            </h3>
            <ul className="space-y-3">
              {exploreLinks.map((item) => (
                <li key={item.name}>
                  {item.to ? (
                    <Link
                      to={item.to}
                      className="text-sm text-gray-800 transition-colors hover:text-[#b04f2f] dark:text-gray-300 dark:hover:text-[#b04f2f]"
                    >
                      {item.name}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => item.sectionId && handleSectionLink(item.sectionId)}
                      className="text-sm text-gray-800 transition-colors hover:text-[#b04f2f] dark:text-gray-300 dark:hover:text-[#b04f2f]"
                    >
                      {item.name}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Column */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-gray-500 dark:text-gray-400">
              Legal
            </h3>
            <ul className="space-y-3">
              {legalLinks.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-sm text-gray-800 transition-colors hover:text-[#b04f2f] dark:text-gray-300 dark:hover:text-[#b04f2f]"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#d8cfbf] pt-8 dark:border-gray-800 sm:flex-row sm:items-center">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            © {currentYear} Krato. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-gray-700 transition-colors hover:text-[#b04f2f] dark:text-gray-300 dark:hover:text-[#b04f2f]"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
