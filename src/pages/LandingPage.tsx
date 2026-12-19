import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Footer } from '../components/Footer';
import { FounderNotes } from '../components/FounderNotes';
import { ImagePlayer } from '../components/ui/image-player';
import { DistortionSlider, type Slide } from '../components/ui/webgl-distortion-slider';
import heroImage from '../assets/pexels-kelly-2833657.jpg';

const selectedWorkSlides: Slide[] = [
  {
    src: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1800&q=90',
    alt: 'Modern apartment towers in the city',
    title: 'Skyline Residences',
    caption: 'Premium homes shaped around light, access and long-term city living.',
  },
  {
    src: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1800&q=90',
    alt: 'Contemporary villa with a pool',
    title: 'Arbor Villas',
    caption: 'Private homes with quiet gardens, generous space and a slower pace.',
  },
  {
    src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=90',
    alt: 'Glass commercial tower from below',
    title: 'Tech Park One',
    caption: 'Grade-A commercial space built for growing teams and serious business.',
  },
  {
    src: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1800&q=90',
    alt: 'Modern residence surrounded by greenery',
    title: 'The Riverside',
    caption: 'A waterfront address with everyday conveniences close to home.',
  },
  {
    src: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1800&q=90',
    alt: 'Modern high-rise apartment facade',
    title: 'Urban Heights',
    caption: 'City apartments with considered amenities and strong rental potential.',
  },
];

export const LandingPage = () => {
  const navigate = useNavigate();
  const heroRef = useRef<HTMLElement>(null);
  const [heroProgress, setHeroProgress] = useState(0);
  const [headerOverLight, setHeaderOverLight] = useState(false);
  const revealRef = useRef<HTMLElement>(null);
  const [revealProgress, setRevealProgress] = useState(0);
  const [openJourney, setOpenJourney] = useState(0);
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
        <div className="hero-image-reveal absolute inset-0">
          <img
            src={heroImage}
            alt="Modern real estate architecture"
            className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
            style={{
              transform: `translate3d(0, ${heroProgress * 8}%, 0) scale(${1 + heroProgress * 0.08})`,
            }}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/35" />

        <nav
          className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
            headerOverLight
              ? 'border-b border-black/10 bg-white/95 text-gray-950 backdrop-blur-xl'
              : 'border-b border-transparent bg-transparent text-white'
          }`}
        >
          <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 md:px-8 lg:px-10">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="group flex items-center gap-3"
              aria-label="Go to landing page"
            >
              <span className="text-lg font-semibold tracking-tight">Krato</span>
            </button>

            <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 text-sm md:flex">
              <button type="button" onClick={() => navigate('/dashboard/broker')} className="transition-opacity hover:opacity-60">
                Dashboard
              </button>
              <button type="button" onClick={() => document.getElementById('krato-roles')?.scrollIntoView({ behavior: 'smooth' })} className="transition-opacity hover:opacity-60">
                Solutions
              </button>
              <button type="button" onClick={() => document.getElementById('krato-footer')?.scrollIntoView({ behavior: 'smooth' })} className="transition-opacity hover:opacity-60">
                Company
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="hidden px-3 py-2 text-sm transition-opacity hover:opacity-60 sm:block"
              >
                Sign in
              </button>
              <button
                type="button"
                onClick={() => navigate('/signup')}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                  headerOverLight
                    ? 'bg-gray-950 text-white hover:bg-[#b04f2f]'
                    : 'bg-white text-gray-950 shadow-[0_8px_24px_rgba(0,0,0,0.12)] hover:bg-[#f3ede3]'
                }`}
              >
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
        <div className="max-w-7xl mx-auto px-6 pt-20 pb-0">
          <section id="krato-roles" className="mb-20 py-8 lg:grid lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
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

          <section ref={revealRef} className="relative h-[58vh] min-h-[460px]">
            <div className="sticky top-0 flex h-[58vh] min-h-[460px] items-center overflow-hidden bg-white">
              <div className="mx-auto w-full px-4 md:px-8">
                <h2
                  className="mx-auto max-w-[1400px] text-center text-[clamp(1.55rem,3.4vw,4.25rem)] leading-[1.12] font-medium tracking-[-0.04em] text-gray-950"
                  style={{ fontFamily: '"Avenir Next", "Helvetica Neue", Arial, sans-serif' }}
                >
                  {revealLines.map((line, lineIndex) => (
                    <span key={lineIndex} className="block min-h-[1.08em] whitespace-nowrap">
                      {line.map((word, wordIndex) => {
                        const globalIndex = revealLines.slice(0, lineIndex).reduce((total, currentLine) => total + currentLine.length, 0) + wordIndex;
                        const threshold = globalIndex / 27;
                        const isSweepPhrase = true;
                        const sweepProgress = Math.max(0, Math.min(1, (revealProgress - threshold + 0.25) * 8));
                        const wordRise = Math.max(0, (threshold - revealProgress + 0.08) * 22);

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
                            {isSweepPhrase ? (
                              <span
                                className="mr-[0.22em] inline italic"
                                style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontWeight: 400 }}
                              >
                                {wordIndex === 5 && (
                                  <span
                                    aria-hidden="true"
                                    className="mx-[0.16em] inline-flex w-[0.42em] items-center justify-between align-middle"
                                    style={{
                                      opacity: sweepProgress,
                                      transform: `scaleX(${sweepProgress})`,
                                      transformOrigin: 'left center',
                                    }}
                                  >
                                    <i className="h-[0.11em] w-[0.11em] rounded-full bg-current" />
                                    <i className="h-[0.11em] w-[0.11em] rounded-full bg-current" />
                                  </span>
                                )}
                                {word.split('').map((letter, letterIndex) => {
                                  const letterProgress = Math.max(0, Math.min(1, sweepProgress - letterIndex / Math.max(word.length * 1.8, 1)));
                                  return (
                                    <span
                                      key={`${letter}-${letterIndex}`}
                                      className="inline-block"
                                      style={{
                                        opacity: letterProgress,
                                        transform: `translateY(${(1 - letterProgress) * 20}px) skewX(${(1 - letterProgress) * -12}deg)`,
                                        transition: 'opacity 100ms linear, transform 180ms cubic-bezier(.22,1,.36,1)',
                                      }}
                                    >
                                      {letter}
                                    </span>
                                  );
                                })}
                              </span>
                            ) : (
                              <span
                                key={`word-${globalIndex}`}
                                className="mr-[0.22em] inline"
                                style={{
                                  opacity: 1,
                                  transform: `translateY(${wordRise}px)`,
                                  transition: 'transform 180ms cubic-bezier(.22,1,.36,1)',
                                }}
                              >
                                {word}
                              </span>
                            )}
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

          <section className="relative w-[100vw] max-w-none -translate-x-1/2 left-1/2 bg-[#f3ede3] px-6 py-16 md:px-10 md:py-20 lg:px-12">
            <div className="mx-auto max-w-6xl">
              <h2 className="max-w-3xl text-[clamp(2.6rem,5vw,5.2rem)] leading-[0.98] font-medium tracking-[-0.055em] text-gray-950">
                Every part of real estate, connected in one place.
              </h2>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-gray-600">
                Choose where you want to begin. Krato keeps discovery, listing, negotiation and investment connected from start to close.
              </p>

              <div className="mt-12 border-t border-[#d8cfbf]">
                {([
                  {
                    number: '01',
                    title: 'Market discovery',
                    copy: 'Compare verified projects, locations and demand before you shortlist.',
                    time: 'Find in minutes',
                    images: [
                      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=85',
                      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=85',
                      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=85',
                    ],
                  },
                  {
                    number: '02',
                    title: 'Property experience',
                    copy: 'Explore inventory through clear details, imagery and project specifications.',
                    time: 'Browse deeply',
                    images: [
                      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=85',
                      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=85',
                      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=85',
                    ],
                  },
                  {
                    number: '03',
                    title: 'Deal connections',
                    copy: 'Bring builders, brokers and qualified buyers into a focused conversation.',
                    time: 'Connect quickly',
                    images: [
                      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=85',
                      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=85',
                      'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=800&q=85',
                    ],
                  },
                  {
                    number: '04',
                    title: 'Investment clarity',
                    copy: 'Review ROI, market movement and project performance before you commit.',
                    time: 'Decide confidently',
                    images: [
                      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=85',
                      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=85',
                      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=85',
                    ],
                  },
                ]).map((stage, index) => {
                  const isOpen = openJourney === index;

                  return (
                    <div key={stage.number} className="relative border-b border-[#d8cfbf] overflow-hidden">
                      <button
                        type="button"
                        onMouseEnter={() => setOpenJourney(index)}
                        onFocus={() => setOpenJourney(index)}
                        onClick={() => setOpenJourney(index)}
                        className="group relative flex w-full items-center py-7 text-left"
                        aria-expanded={isOpen}
                      >
                        <span
                          className="absolute inset-x-[-1.5rem] inset-y-0 bg-[#e7ddcb] transition-transform duration-500 ease-out origin-left"
                          style={{ transform: isOpen ? 'scaleX(1)' : 'scaleX(0)' }}
                          aria-hidden="true"
                        />
                        <span className="relative z-10 w-14 shrink-0 text-xs font-semibold text-gray-500 md:w-20">{stage.number}</span>
                        <span className="relative z-10 text-[clamp(1.8rem,3.5vw,3.6rem)] leading-[1] font-medium tracking-[-0.04em] text-gray-950">
                          {stage.title}
                        </span>
                        {isOpen && (
                          <span className="absolute z-20 left-[46%] top-1/2 hidden -translate-y-1/2 items-center gap-3 rounded-lg bg-[#fffdfa] p-2 pr-4 shadow-[0_8px_30px_rgba(46,38,28,0.12)] md:flex">
                            <span className="h-20 w-32 overflow-hidden rounded-md">
                              <ImagePlayer
                                images={stage.images}
                                interval={220}
                                className="h-full w-full"
                              />
                            </span>
                            <span className="text-xs font-medium text-gray-700">{stage.time}</span>
                          </span>
                        )}
                        <span
                          className="relative z-10 ml-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-400 text-xl font-light text-gray-700 transition-transform duration-300"
                          style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
                        >
                          +
                        </span>
                      </button>

                      <div
                        className="grid overflow-hidden transition-[grid-template-rows] duration-500 ease-out"
                        style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                      >
                        <div className="min-h-0">
                          <p className="max-w-xl pb-7 pl-14 text-base leading-relaxed text-gray-600 md:pl-20">
                            {stage.copy}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <section id="selected-work" className="relative w-[100vw] max-w-none -translate-x-1/2 left-1/2 bg-black">
            <div className="grid items-end gap-8 bg-[#f3ede3] px-6 py-14 md:grid-cols-[minmax(0,1fr)_320px] md:px-10 md:py-16 lg:px-12">
              <h2 className="max-w-3xl text-[clamp(2.7rem,5vw,5.2rem)] leading-[0.98] font-medium tracking-[-0.055em] text-gray-950">
                Properties that move people.
              </h2>
              <div className="flex items-end justify-between gap-6 border-t border-gray-400/60 pt-4 md:block md:border-l md:border-t-0 md:pl-6 md:pt-0">
                <p className="max-w-xs text-sm leading-relaxed text-gray-600">
                  A selection of places shaped for better living, stronger businesses and long-term value.
                </p>
              </div>
            </div>
            <DistortionSlider
              slides={selectedWorkSlides}
              intensity={0.55}
              duration={1.25}
              colorSplit
              autoplay={6}
              className="h-[78vh] w-full"
            />
          </section>

          <FounderNotes />


        </div>
      </main>

      <section className="relative h-[92vh] w-[100vw] max-w-none -translate-x-1/2 left-1/2 overflow-hidden bg-black text-white">
        <img
          src={heroImage}
          alt="Modern real estate architecture"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 flex items-center px-6 py-10 md:px-10 lg:px-16">
          <div className="mx-auto w-full max-w-[1440px]">
            <div className="grid gap-8 md:grid-cols-[0.82fr_1.18fr] md:items-end">
              <div>
                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-white/70">Krato in numbers</p>
                <h2 className="max-w-xl text-[clamp(2.2rem,4.5vw,4.8rem)] leading-[0.98] font-medium tracking-[-0.05em]">
                  Real estate, measured across every move.
                </h2>
              </div>
              <div className="grid grid-cols-2 border-t border-white/35 md:border-l md:border-t-0 md:pl-10">
                {[
                  ['12K+', 'Verified properties'],
                  ['480+', 'Active builders'],
                  ['3.2K', 'Broker connections'],
                  ['₹82Cr', 'Investment tracked'],
                ].map(([value, label]) => (
                  <div key={label} className="border-b border-white/35 px-4 py-5 md:px-6 md:py-7">
                    <p className="text-[clamp(2.2rem,4vw,4.4rem)] leading-none font-medium tracking-tight">{value}</p>
                    <p className="mt-3 text-xs text-white/70 md:text-sm">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div id="krato-footer"><Footer /></div>
    </div>
  );
};
