import { useState, useEffect } from 'react';
import { Search, Heart, MapPin, Bed, Bath, Maximize, Download, SlidersHorizontal, Grid3x3, List, Send, MessageSquare } from 'lucide-react';
import { StatCard } from '../../components/StatCard';
import { useAppStore } from '../../store';
import { Property } from '../../types';
import { apiFetch } from '../../utils/api';

export type BrokerView = 'discover' | 'saved' | 'messages';

export const BrokerDashboard = ({ view = 'discover' }: { view?: BrokerView }) => {
  const [properties, setProperties] = useState<Property[]>([]);
  const searchQuery = useAppStore((state) => state.searchQuery);
  const setSearchQuery = useAppStore((state) => state.setSearchQuery);
  const [selectedCity, setSelectedCity] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeThread, setActiveThread] = useState(0);
  const [replyText, setReplyText] = useState('');
  const [threads, setThreads] = useState([
    {
      id: 't1',
      partner: 'Prestige Group',
      property: 'Luxury Skyline Apartments',
      time: '10m ago',
      messages: [
        { from: 'Builder', text: '3BHK corner units on 14th floor are open for site visits this week.' },
        { from: 'You', text: 'Great — I have a client interested in Bandra West. Sharing profile shortly.' },
      ],
    },
    {
      id: 't2',
      partner: 'Sobha Limited',
      property: 'Green Valley Villas',
      time: '2h ago',
      messages: [
        { from: 'Builder', text: 'Updated brochure and floor plans are ready for Whitefield villas.' },
      ],
    },
    {
      id: 't3',
      partner: 'DLF Limited',
      property: 'Tech Park Commercial Space',
      time: '1d ago',
      messages: [
        { from: 'Builder', text: '5,000 sq.ft Grade-A floorplate available with immediate handover.' },
      ],
    },
  ]);
  const { savedProperties, toggleSaveProperty } = useAppStore();

  useEffect(() => {
    apiFetch('/api/broker/properties')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.properties) setProperties(data.properties);
      })
      .catch(() => {});
  }, []);

  const cities = ['all', ...Array.from(new Set(properties.map((p) => p.location.city)))];
  const types = ['all', 'apartment', 'villa', 'commercial', 'plot'];

  const filteredProperties = properties.filter((property) => {
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      property.title.toLowerCase().includes(query) ||
      property.location.city.toLowerCase().includes(query);
    const matchesCity = selectedCity === 'all' || property.location.city === selectedCity;
    const matchesType = selectedType === 'all' || property.type === selectedType;
    
    let matchesPrice = true;
    if (priceRange !== 'all') {
      const price = property.price / 10000000;
      if (priceRange === '0-5') matchesPrice = price <= 5;
      else if (priceRange === '5-15') matchesPrice = price > 5 && price <= 15;
      else if (priceRange === '15+') matchesPrice = price > 15;
    }
    
    return matchesSearch && matchesCity && matchesType && matchesPrice;
  });

  const isSaved = (propertyId: string) => savedProperties.some((p) => p.propertyId === propertyId);

  const visibleProperties =
    view === 'saved'
      ? filteredProperties.filter((p) => isSaved(p.id))
      : filteredProperties;

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    setThreads((prev) =>
      prev.map((t, idx) =>
        idx === activeThread
          ? { ...t, messages: [...t.messages, { from: 'You', text: replyText.trim() }] }
          : t
      )
    );
    setReplyText('');
  };

  const bannerCopy: Record<BrokerView, { title: string; italic: string; subtitle: string }> = {
    discover: {
      title: 'Turn access into',
      italic: 'opportunity.',
      subtitle: 'Discover verified listings, compare available inventory and connect directly with the right builders.',
    },
    saved: {
      title: 'Your saved',
      italic: 'shortlist.',
      subtitle: 'Review the properties you bookmarked in Neon Postgres and prepare client pitches faster.',
    },
    messages: {
      title: 'Partner',
      italic: 'conversations.',
      subtitle: 'Coordinate site visits, pricing sheets, and deal handoffs directly with builders.',
    },
  };

  const banner = bannerCopy[view];

  const stats = [
    { 
      title: 'Available Properties',
      value: filteredProperties.length.toString(), 
      icon: Grid3x3, 
      change: 8.5,
      trend: 'up' as const,
    },
    { 
      title: 'Saved Properties',
      value: savedProperties.length.toString(), 
      icon: Heart, 
      change: 12.3,
      trend: 'up' as const,
    },
    { 
      title: 'Cities Covered',
      value: cities.length - 1, 
      icon: MapPin, 
      change: 5.2,
      trend: 'up' as const,
    },
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Broker Editorial Banner (#e1e7f6 / #9aaedc) */}
      <div className="rounded-2xl border border-[#c2cde9] bg-[#e1e7f6] p-6 md:p-8 text-gray-950 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-100">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#9aaedc] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-950">
              02 / For Brokers
            </span>
            <h1 className="mt-3 text-3xl md:text-4xl font-medium tracking-[-0.04em]">
              {banner.title}{' '}
              <span className="italic font-normal" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
                {banner.italic}
              </span>
            </h1>
            <p className="mt-2 max-w-xl text-sm text-gray-700 dark:text-gray-400">
              {banner.subtitle}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full border border-gray-950/20 bg-[#fffdfa] px-4 py-2.5 text-sm font-medium text-gray-950 transition-colors hover:bg-white dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
            >
              <Download className="w-4 h-4" />
              Export
            </button>
            <div className="flex items-center gap-1 bg-[#fffdfa] dark:bg-gray-800 border border-[#c2cde9] dark:border-gray-700 rounded-full p-1">
              <button
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={`p-2 rounded-full transition-all duration-200 ${
                  viewMode === 'grid'
                    ? 'bg-gray-950 text-white dark:bg-white dark:text-gray-950'
                    : 'text-gray-600 hover:text-gray-950 dark:text-gray-400'
                }`}
              >
                <Grid3x3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                aria-label="List view"
                className={`p-2 rounded-full transition-all duration-200 ${
                  viewMode === 'list'
                    ? 'bg-gray-950 text-white dark:bg-white dark:text-gray-950'
                    : 'text-gray-600 hover:text-gray-950 dark:text-gray-400'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {view === 'messages' ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[320px_1fr]">
          <div className="rounded-2xl border border-[#d8cfbf] bg-[#fffdfa] p-4 dark:border-gray-800 dark:bg-gray-900 space-y-2">
            <h3 className="px-2 pb-2 text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">
              Builder Threads
            </h3>
            {threads.map((thread, index) => (
              <button
                key={thread.id}
                type="button"
                onClick={() => setActiveThread(index)}
                className={`w-full rounded-xl p-3.5 text-left transition-all ${
                  activeThread === index
                    ? 'bg-[#e1e7f6] text-gray-950 dark:bg-[#9aaedc]/20 dark:text-white'
                    : 'hover:bg-[#f3ede3]/70 dark:hover:bg-gray-800'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{thread.partner}</span>
                  <span className="text-[11px] text-gray-500">{thread.time}</span>
                </div>
                <p className="mt-1 text-xs text-gray-600 dark:text-gray-400 truncate">
                  {thread.property}
                </p>
              </button>
            ))}
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#d8cfbf] bg-[#fffdfa] p-6 dark:border-gray-800 dark:bg-gray-900 min-h-[380px]">
            <div>
              <div className="flex items-center justify-between border-b border-[#d8cfbf]/60 pb-4 dark:border-gray-800">
                <div>
                  <h3 className="text-lg font-medium text-gray-950 dark:text-white">
                    {threads[activeThread].partner}
                  </h3>
                  <p className="text-xs text-gray-500">{threads[activeThread].property}</p>
                </div>
                <MessageSquare className="h-5 w-5 text-[#4f6cb8]" />
              </div>
              <div className="mt-5 space-y-3">
                {threads[activeThread].messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`max-w-md rounded-2xl px-4 py-3 text-sm ${
                      msg.from === 'You'
                        ? 'ml-auto bg-gray-950 text-white dark:bg-white dark:text-gray-950'
                        : 'bg-[#e1e7f6]/70 text-gray-950 dark:bg-gray-800 dark:text-gray-100'
                    }`}
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] opacity-65 mb-1">
                      {msg.from}
                    </p>
                    <p>{msg.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <form onSubmit={handleSendReply} className="mt-6 flex gap-3 border-t border-[#d8cfbf]/60 pt-4 dark:border-gray-800">
              <input
                type="text"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Write a message to the builder..."
                className="flex-1 rounded-full border border-[#d8cfbf] bg-[#f3ede3]/60 px-4 py-2.5 text-sm outline-none focus:border-gray-950 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-gray-950 px-5 py-2.5 text-sm font-medium text-white hover:bg-[#b04f2f] transition-colors"
              >
                Send <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>
      ) : (
        <>
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat) => (
              <StatCard key={stat.title} {...stat} role="broker" />
            ))}
          </div>

          {/* Filters Section */}
          <div className="bg-[#fffdfa] dark:bg-gray-900 rounded-2xl border border-[#d8cfbf] dark:border-gray-800 p-6">
            <div className="flex items-center gap-2 mb-4">
              <SlidersHorizontal className="w-4 h-4 text-[#4f6cb8]" />
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-500 dark:text-gray-400">Filters</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search properties..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#f3ede3]/60 dark:bg-gray-800 border border-[#d8cfbf] dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4f6cb8]/20 focus:border-gray-950 dark:text-gray-100 transition-all duration-200"
                />
              </div>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="px-4 py-2.5 text-sm bg-[#f3ede3]/60 dark:bg-gray-800 border border-[#d8cfbf] dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4f6cb8]/20 dark:text-gray-100 transition-all duration-200"
              >
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city === 'all' ? 'All Cities' : city}
                  </option>
                ))}
              </select>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="px-4 py-2.5 text-sm bg-[#f3ede3]/60 dark:bg-gray-800 border border-[#d8cfbf] dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4f6cb8]/20 dark:text-gray-100 transition-all duration-200"
              >
                {types.map((type) => (
                  <option key={type} value={type}>
                    {type === 'all' ? 'All Types' : type.charAt(0).toUpperCase() + type.slice(1)}
                  </option>
                ))}
              </select>
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="px-4 py-2.5 text-sm bg-[#f3ede3]/60 dark:bg-gray-800 border border-[#d8cfbf] dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4f6cb8]/20 dark:text-gray-100 transition-all duration-200"
              >
                <option value="all">All Prices</option>
                <option value="0-5">Under ₹5Cr</option>
                <option value="5-15">₹5Cr - ₹15Cr</option>
                <option value="15+">Above ₹15Cr</option>
              </select>
            </div>
          </div>

          {/* Results Header */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Showing <span className="font-semibold text-gray-900 dark:text-gray-100">{visibleProperties.length}</span>{' '}
              {view === 'saved' ? 'saved properties' : 'properties'}
            </p>
          </div>

          {visibleProperties.length === 0 ? (
            <div className="rounded-2xl border border-[#d8cfbf] bg-[#fffdfa] p-12 text-center dark:border-gray-800 dark:bg-gray-900">
              <Heart className="mx-auto h-8 w-8 text-[#b04f2f]/60" />
              <h3 className="mt-3 text-lg font-medium text-gray-950 dark:text-white">
                {view === 'saved' ? 'No saved properties yet' : 'No matching properties'}
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                {view === 'saved'
                  ? 'Click the heart icon on any listing in Discover to save it here.'
                  : 'Try adjusting your search or filter criteria.'}
              </p>
            </div>
          ) : (
            <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
              {visibleProperties.map((property) => (
          <div
            key={property.id}
            className="overflow-hidden rounded-2xl border border-[#d8cfbf] bg-[#fffdfa] dark:border-gray-800 dark:bg-gray-900 group cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(46,38,28,0.12)]"
          >
            <div className="relative h-48 overflow-hidden bg-[#e1e7f6] dark:bg-gray-800">
              <img
                src={property.images[0]}
                alt={property.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Save Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleSaveProperty(property.id);
                }}
                className="absolute top-3 right-3 w-9 h-9 bg-[#fffdfa]/95 backdrop-blur-sm rounded-full flex items-center justify-center hover:scale-110 transition-all duration-200 shadow-lg z-10"
              >
                <Heart
                  className={`w-4 h-4 transition-all duration-200 ${
                    isSaved(property.id) ? 'fill-[#b04f2f] text-[#b04f2f] scale-110' : 'text-gray-700'
                  }`}
                />
              </button>

              {/* Property Type Badge */}
              <div className="absolute bottom-3 left-3">
                <span className="px-3 py-1 bg-[#e1e7f6]/95 backdrop-blur-sm rounded-full text-xs font-semibold text-gray-950 capitalize shadow-sm">
                  {property.type}
                </span>
              </div>

              {/* ROI Badge */}
              {property.roi && (
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 bg-gray-950/90 backdrop-blur-sm rounded-full text-xs font-semibold text-white shadow-sm">
                    {property.roi}% ROI
                  </span>
                </div>
              )}
            </div>

            <div className="p-5">
              <h3 className="text-lg font-medium tracking-tight text-gray-950 dark:text-gray-100 mb-1.5 group-hover:text-[#4f6cb8] transition-colors line-clamp-1">
                {property.title}
              </h3>

              <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mb-3">
                <MapPin className="w-3.5 h-3.5 mr-1 flex-shrink-0" />
                <span className="line-clamp-1">{property.location.city}</span>
              </div>

              <div className="flex items-center gap-4 text-xs text-gray-600 dark:text-gray-400 mb-4 pb-4 border-b border-[#d8cfbf]/60 dark:border-gray-800">
                {property.bedrooms && (
                  <div className="flex items-center">
                    <Bed className="w-3.5 h-3.5 mr-1" />
                    {property.bedrooms}
                  </div>
                )}
                {property.bathrooms && (
                  <div className="flex items-center">
                    <Bath className="w-3.5 h-3.5 mr-1" />
                    {property.bathrooms}
                  </div>
                )}
                <div className="flex items-center">
                  <Maximize className="w-3.5 h-3.5 mr-1" />
                  {property.area}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-gray-500 dark:text-gray-400 mb-0.5">Price</p>
                  <p className="text-xl font-medium tracking-tight text-gray-950 dark:text-gray-100">
                    ₹{(property.price / 10000000).toFixed(2)}Cr
                  </p>
                </div>
                <button
                  type="button"
                  className="rounded-full bg-gray-950 px-4 py-2 text-xs font-medium text-white transition-all duration-300 group-hover:bg-[#b04f2f] dark:bg-white dark:text-gray-950"
                >
                  View Details
                </button>
              </div>
            </div>
          </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};
