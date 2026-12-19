import { useState } from 'react';

const founderNotes = [
  {
    number: '01',
    label: 'Market',
    name: 'Aman Mehta',
    role: 'Founder, Skyline Developers',
    quote: 'Krato made the market easier to read. Our team could see demand, inventory and serious enquiries in one clear view.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=85',
    tone: 'bg-[#dcecdf]',
  },
  {
    number: '02',
    label: 'Listings',
    name: 'Riya Shah',
    role: 'Broker Partner, Mumbai',
    quote: 'The listings feel complete, not scattered. I can compare details quickly and take the right conversation to my client.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85',
    tone: 'bg-[#e1e7f6]',
  },
  {
    number: '03',
    label: 'Deals',
    name: 'Kabir Rao',
    role: 'Director, Urban Axis',
    quote: 'The handoff between builder, broker and buyer finally feels connected. Every next step is visible without another follow-up.',
    image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=1000&q=85',
    tone: 'bg-[#efe2d5]',
  },
  {
    number: '04',
    label: 'Investing',
    name: 'Neha Kapoor',
    role: 'Independent Investor',
    quote: 'I spend less time collecting information and more time judging the opportunity. That confidence changes the decision.',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=85',
    tone: 'bg-[#eadfd2]',
  },
];

export const FounderNotes = () => {
  const [activeNote, setActiveNote] = useState(0);

  return (
    <section className="relative w-[100vw] max-w-none -translate-x-1/2 left-1/2 bg-[#e7edf0] px-6 py-20 md:px-10 md:py-24 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-end gap-8 md:grid-cols-[minmax(0,1fr)_320px]">
          <div>
            <h2 className="max-w-3xl text-[clamp(2.7rem,5vw,5.2rem)] leading-[0.98] font-medium tracking-[-0.055em] text-gray-950">
              People who build with Krato.
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-gray-600 md:border-l md:border-gray-400/60 md:pl-6">
            A few words from builders, brokers and investors who use Krato to keep real estate moving.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start">
          <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
            {founderNotes.map((note, index) => {
              const isActive = activeNote === index;

              return (
                <button
                  key={note.number}
                  type="button"
                  onMouseEnter={() => setActiveNote(index)}
                  onFocus={() => setActiveNote(index)}
                  onClick={() => setActiveNote(index)}
                  className={`group flex min-w-[150px] items-center gap-4 border-b border-gray-300 py-4 text-left transition-colors lg:min-w-0 ${
                    isActive ? 'text-gray-950' : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  <span className={`h-2 w-2 rounded-full transition-transform ${isActive ? 'scale-100 bg-[#b04f2f]' : 'scale-75 bg-gray-300'}`} />
                  <span>
                    <span className="block text-xs font-semibold">{note.number}</span>
                    <span className="mt-1 block text-sm font-medium">{note.label}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative h-[470px] md:h-[520px]">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-[60] w-24 border-r border-gray-300/70 bg-[#eef1f0]">
              <svg
                aria-hidden="true"
                viewBox="0 0 96 480"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full overflow-visible"
              >
                <path d="M18 16V464" fill="none" stroke="#222" strokeWidth="2.8" strokeLinecap="round" />
                {Array.from({ length: 8 }, (_, ringIndex) => {
                  const y = 34 + ringIndex * 52;
                  return (
                    <path
                      key={ringIndex}
                      d={`M18 ${y} C35 ${y - 19}, 72 ${y - 17}, 72 ${y} C72 ${y + 18}, 35 ${y + 19}, 18 ${y + 9}`}
                      fill="none"
                      stroke="#111"
                      strokeWidth="3.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  );
                })}
              </svg>
            </div>

            {founderNotes.map((note, index) => {
              const isActive = activeNote === index;
              const distance = index - activeNote;

              return (
                <article
                  key={note.number}
                  className="absolute inset-x-0 top-0 h-[430px] overflow-hidden rounded-lg border border-gray-300/70 bg-[#fffdf8] shadow-[0_18px_55px_rgba(55,42,29,0.10)] transition-all duration-500 ease-out md:h-[480px]"
                  style={{
                    zIndex: isActive ? 40 : 20 - Math.abs(distance),
                    transform: isActive
                      ? 'translate3d(0,-8px,0) scale(1)'
                      : `translate3d(${distance * 13}px,${Math.abs(distance) * 10}px,0) scale(.98) rotate(${distance * 1.2}deg)`,
                    opacity: isActive ? 1 : 0.82,
                  }}
                >
                  <div className={`absolute inset-x-0 top-0 h-2 ${note.tone}`} />
                  <div className="grid h-full pl-24 md:grid-cols-[1fr_260px]">
                    <div className="relative flex flex-col justify-between p-7 md:p-10">
                      <div className="flex items-center justify-between border-b border-gray-300/70 pb-4">
                        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">Krato field note {note.number}</span>
                        <span className="text-xs text-gray-400">{note.label}</span>
                      </div>
                      <blockquote className="my-7 text-[clamp(1.35rem,2.35vw,2.45rem)] leading-[1.05] font-medium tracking-[-0.035em] text-gray-950">
                        “{note.quote}”
                      </blockquote>
                      <div>
                        <p className="text-sm font-semibold text-gray-950">{note.name}</p>
                        <p className="mt-1 text-xs text-gray-500">{note.role}</p>
                      </div>
                    </div>
                    <div className="hidden overflow-hidden border-l border-gray-300/70 md:block">
                      <img src={note.image} alt="" className="h-full w-full object-cover" />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
