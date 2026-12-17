import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Shield } from 'lucide-react';
import { Button } from '../components/ui';
import { Footer } from '../components/Footer';
import heroImage from '../assets/pexels-kelly-2833657.jpg';

export const LandingPage = () => {
  const navigate = useNavigate();
  const heroRef = useRef<HTMLElement>(null);
  const [heroProgress, setHeroProgress] = useState(0);
  const [headerOverLight, setHeaderOverLight] = useState(false);
  const revealRef = useRef<HTMLElement>(null);
  const [revealProgress, setRevealProgress] = useState(0);
  const revealLines = [
    ['We', 'connect', 'every', 'side', 'of', 'real', 'estate,'],
    ['from', 'the', 'first', 'listing', 'to', 'the', 'final', 'investment.'],
    ['Builders', 'find', 'demand.', 'Brokers', 'move', 'faster.'],
    ['Investors', 'spot', 'the', 'market', 'before', 'it', 'moves.'],
  ];

  useEffect(() => {
    let frame = 0;

    const updateScroll = () => {
      frame = 0;
      const heroHeight = heroRef.current?.offsetHeight ?? window.innerHeight;
      const progress = Math.min(Math.max(window.scrollY / heroHeight, 0), 1);
      setHeroProgress(progress);
      setHeaderOverLight(window.scrollY > heroHeight * 0.72);

      if (revealRef.current) {
        const rect = revealRef.current.getBoundingClientRect();
        const revealDistance = rect.height - window.innerHeight;
        const reveal = Math.min(Math.max((window.innerHeight - rect.top) / (window.innerHeight + revealDistance), 0), 1);
        setRevealProgress(reveal);
      }
    };

    const handleScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <section ref={heroRef} className="relative min-h-[92vh] overflow-hidden text-white">
        <img
          src={heroImage}
          alt="Modern real estate architecture"
          className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
          style={{
            transform: `translate3d(0, ${heroProgress * 8}%, 0) scale(${1.04 + heroProgress * 0.08})`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/35" />

        <nav
          className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
            headerOverLight
              ? 'border-b border-black/10 bg-white/95 text-gray-950 backdrop-blur-xl'
              : 'border-b border-transparent bg-transparent text-white'
          }`}
        >
          <div className="mx-auto flex h-20 items-center justify-between px-6 md:px-10 lg:px-12">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="text-xl font-semibold transition-opacity hover:opacity-70"
              aria-label="Go to landing page"
            >
              Krato
            </button>

            <p className={`hidden text-sm md:block ${headerOverLight ? 'text-gray-500' : 'text-white/90'}`}>
              Property insights, across every role
            </p>

            <div className="flex items-center gap-5 text-sm md:gap-7">
              <button type="button" onClick={() => navigate('/dashboard/broker')} className="hidden hover:opacity-70 sm:block">
                Dashboard
              </button>
              <button type="button" onClick={() => navigate('/login')} className="hover:opacity-70">
                Sign in
              </button>
              <button type="button" onClick={() => navigate('/signup')} className="hover:opacity-70">
                Get started
              </button>
            </div>
          </div>
        </nav>

        <div
          className="absolute inset-x-0 bottom-0 z-10 px-6 pb-10 md:px-10 md:pb-14 lg:px-12 lg:pb-16 will-change-transform"
          style={{
            opacity: 1 - heroProgress * 0.9,
            transform: `translate3d(0, ${heroProgress * 110}px, 0)`,
          }}
        >
          <div className="grid items-end gap-8 md:grid-cols-[minmax(0,1fr)_280px] lg:grid-cols-[minmax(0,1fr)_340px]">
            <h1 className="max-w-[900px] text-[clamp(3.5rem,8vw,7.5rem)] font-normal leading-[0.82] tracking-tight">
              Real estate,
              <br />
              built around you.
            </h1>

            <div className="pb-1 md:pb-2">
              <p className="max-w-sm text-base leading-relaxed text-white/95 md:text-lg">
                Properties, people and market intelligence in one platform for builders, brokers and investors.
              </p>
              <button
                type="button"
                onClick={() => navigate('/signup')}
                className="mt-6 border-b border-white pb-1 text-sm text-white transition-opacity hover:opacity-70"
              >
                Explore the platform
              </button>
            </div>
          </div>
        </div>
      </section>

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <section className="mb-20 py-8 lg:grid lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <div className="mb-10 lg:sticky lg:top-12 lg:h-fit">
              <p className="mb-5 text-sm font-medium text-gray-500">Krato for every role</p>
              <h2 className="max-w-md text-4xl leading-[1.05] font-medium text-gray-950 md:text-5xl lg:text-6xl">
                One platform, three ways to grow.
              </h2>
              <p className="mt-6 max-w-sm text-base leading-relaxed text-gray-600">
                Move faster with the right inventory, deals and market intelligence for the way you work.
              </p>
              <button
                type="button"
                onClick={() => navigate('/signup')}
                className="mt-8 inline-flex items-center gap-2 border-b border-gray-950 pb-1 text-sm font-medium text-gray-950"
              >
                Get started <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>

            <div
              className="space-y-6 lg:space-y-8"
              style={{ fontFamily: '"Avenir Next", "Helvetica Neue", Arial, sans-serif' }}
            >
              <article className="relative min-h-[380px] overflow-hidden rounded-lg bg-[#dcecdf] p-6 shadow-sm lg:sticky lg:top-12 lg:z-10 md:p-8">
                <div className="grid h-full md:grid-cols-[1fr_180px] md:gap-8">
                  <div className="flex flex-col justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#95c96a] text-sm font-semibold text-gray-950">
                      01
                    </div>
                    <div>
                      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-gray-600">For Builders</p>
                      <h3 className="max-w-sm text-[2.25rem] leading-[1.02] font-medium tracking-tight text-gray-950 md:text-5xl">
                        Build with a clearer view.
                      </h3>
                      <p className="mt-4 max-w-md text-[15px] leading-[1.65] text-gray-700 md:text-base">
                        Control project inventory, monitor demand and move qualified opportunities from launch to handover.
                      </p>
                    </div>
                  </div>
                  <div className="mt-8 min-h-36 overflow-hidden rounded-lg border border-white/60 md:mt-0">
                    <img
                      src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=85"
                      alt="Modern apartment building"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </article>

              <article className="relative min-h-[380px] overflow-hidden rounded-lg bg-[#e1e7f6] p-6 shadow-sm lg:sticky lg:top-12 lg:z-20 md:p-8">
                <div className="grid h-full md:grid-cols-[1fr_180px] md:gap-8">
                  <div className="flex flex-col justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#9aaedc] text-sm font-semibold text-gray-950">
                      02
                    </div>
                    <div>
                      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-gray-600">For Brokers</p>
                      <h3 className="max-w-sm text-[2.25rem] leading-[1.02] font-medium tracking-tight text-gray-950 md:text-5xl">
                        Turn access into opportunity.
                      </h3>
                      <p className="mt-4 max-w-md text-[15px] leading-[1.65] text-gray-700 md:text-base">
                        Discover verified listings, compare available inventory and connect directly with the right builders.
                      </p>
                    </div>
                  </div>
                  <div className="mt-8 min-h-36 overflow-hidden rounded-lg border border-white/60 md:mt-0">
                    <img
                      src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85"
                      alt="Commercial real estate tower"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </article>

              <article className="relative min-h-[380px] overflow-hidden rounded-lg bg-[#efe2d5] p-6 shadow-sm lg:sticky lg:top-12 lg:z-30 md:p-8">
                <div className="grid h-full md:grid-cols-[1fr_180px] md:gap-8">
                  <div className="flex flex-col justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#d8a46f] text-sm font-semibold text-gray-950">
                      03
                    </div>
                    <div>
                      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-gray-600">For Investors</p>
                      <h3 className="max-w-sm text-[2.25rem] leading-[1.02] font-medium tracking-tight text-gray-950 md:text-5xl">
                        Find opportunities worth backing.
                      </h3>
                      <p className="mt-4 max-w-md text-[15px] leading-[1.65] text-gray-700 md:text-base">
                        Compare locations, estimate returns and track market signals before making your next investment.
                      </p>
                    </div>
                  </div>
                  <div className="mt-8 min-h-36 overflow-hidden rounded-lg border border-white/60 md:mt-0">
                    <img
                      src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=85"
                      alt="Premium villa investment property"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </article>
            </div>
          </section>

          <section ref={revealRef} className="relative h-[120vh]">
            <div className="sticky top-0 flex h-screen items-center overflow-hidden bg-white">
              <div className="mx-auto w-full px-4 md:px-8">
                <h2
                  className="mx-auto max-w-[1400px] text-center text-[clamp(2rem,3.6vw,4.25rem)] leading-[1.12] font-medium tracking-[-0.04em] text-gray-950"
                  style={{ fontFamily: '"Avenir Next", "Helvetica Neue", Arial, sans-serif' }}
                >
                  {revealLines.map((line, lineIndex) => (
                    <span key={lineIndex} className="block min-h-[1.08em] whitespace-normal">
                      {line.map((word, wordIndex) => {
                        const globalIndex = revealLines.slice(0, lineIndex).reduce((total, currentLine) => total + currentLine.length, 0) + wordIndex;
                        const threshold = globalIndex / 27;
                        const wordOpacity = Math.max(0.12, Math.min(1, (revealProgress - threshold + 0.12) * 7));

                        return (
                          <span key={`${word}-${globalIndex}`}>
                            {lineIndex === 1 && wordIndex === 4 && (
                              <span
                                className="mx-2 inline-flex h-[0.74em] w-[1.55em] translate-y-[0.08em] items-center justify-center overflow-hidden rounded-full bg-[#eadfd2] align-middle"
                                style={{
                                  opacity: revealProgress > 0.16 ? 1 : 0.12,
                                  transform: `translateY(0.08em) scale(${0.78 + revealProgress * 0.22})`,
                                }}
                              >
                                <img
                                  src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=85"
                                  alt=""
                                  className="h-full w-full object-cover"
                                />
                              </span>
                            )}
                            {lineIndex === 2 && wordIndex === 3 && (
                              <span
                                className="mx-2 inline-flex h-[0.74em] w-[1.55em] translate-y-[0.08em] items-center justify-center overflow-hidden rounded-full bg-[#dcecdf] align-middle"
                                style={{
                                  opacity: revealProgress > 0.48 ? 1 : 0.12,
                                  transform: `translateY(0.08em) scale(${0.78 + revealProgress * 0.22})`,
                                }}
                              >
                                <img
                                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=85"
                                  alt=""
                                  className="h-full w-full object-cover"
                                />
                              </span>
                            )}
                            <span
                              key={`word-${globalIndex}`}
                              className="mr-[0.22em] inline"
                              style={{ opacity: wordOpacity, transition: 'opacity 120ms linear' }}
                            >
                              {word}
                            </span>
                          </span>
                        );
                      })}
                    </span>
                  ))}
                </h2>

                <div className="mt-10 flex justify-center">
                  <div
                    className="h-[3px] rounded-full bg-[#b04f2f] transition-[width] duration-150"
                    style={{ width: `${Math.max(48, revealProgress * 240)}px` }}
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="mb-20 py-12 md:py-16">
            <div className="grid items-start gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
              <div className="lg:sticky lg:top-28">
                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#b04f2f]">The Krato journey</p>
                <h2 className="max-w-lg text-[clamp(2.8rem,5vw,5.4rem)] leading-[0.98] font-medium tracking-[-0.05em] text-gray-950">
                  One path, from search to certainty.
                </h2>
                <p className="mt-6 max-w-md text-base leading-relaxed text-gray-600">
                  Follow every opportunity through verified discovery, active listing, trusted connections and smarter investment decisions.
                </p>
              </div>

              <div className="min-w-0 border-t border-gray-300 pt-7">
                <div className="mb-5 flex items-end justify-between">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">Krato properties</p>
                  <p className="text-xs text-gray-400">01 - 04</p>
                </div>

                <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {([
                    {
                      number: '01',
                      title: 'Skyline Residences',
                      location: 'Mumbai',
                      detail: 'Premium homes · 42 units',
                      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=85',
                      tone: 'bg-[#dcecdf]',
                    },
                    {
                      number: '02',
                      title: 'Arbor Villas',
                      location: 'Bangalore',
                      detail: 'Private villas · 18 units',
                      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=85',
                      tone: 'bg-[#efe2d5]',
                    },
                    {
                      number: '03',
                      title: 'Tech Park One',
                      location: 'Pune',
                      detail: 'Commercial space · Grade A',
                      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85',
                      tone: 'bg-[#e1e7f6]',
                    },
                    {
                      number: '04',
                      title: 'The Riverside',
                      location: 'Hyderabad',
                      detail: 'Waterfront homes · 64 units',
                      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=85',
                      tone: 'bg-[#eadfd2]',
                    },
                  ]).map((property) => (
                    <article
                      key={property.number}
                      className={`min-w-[78%] snap-start overflow-hidden rounded-lg ${property.tone} sm:min-w-[64%] lg:min-w-[72%]`}
                    >
                      <div className="aspect-[4/3] overflow-hidden">
                        <img
                          src={property.image}
                          alt={property.title}
                          className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                        />
                      </div>
                      <div className="flex items-end justify-between gap-4 p-5 md:p-6">
                        <div>
                          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-gray-500">{property.location}</p>
                          <h3 className="text-2xl font-medium tracking-tight text-gray-950 md:text-3xl">{property.title}</h3>
                        </div>
                        <div className="text-right">
                          <p className="mb-2 text-xs text-gray-500">{property.number}</p>
                          <p className="text-xs text-gray-700">{property.detail}</p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <div className="bg-primary-600 rounded-3xl p-12 text-center text-white">
            <Shield className="w-16 h-16 mx-auto mb-6 opacity-90" />
            <h2 className="text-3xl font-bold mb-4">Enterprise-Grade Security</h2>
            <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
              Bank-level encryption, role-based access control, and compliance with industry standards.
            </p>
            <Button size="lg" variant="secondary">
              Learn More
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
