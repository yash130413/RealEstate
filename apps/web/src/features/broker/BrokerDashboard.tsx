import { useState, useEffect } from 'react';
import { Search, Heart, MapPin, Bed, Bath, Maximize, Download, SlidersHorizontal, Grid3x3, List } from 'lucide-react';
import { Button, Card } from '../../components/ui';
import { StatCard } from '../../components/StatCard';
import { mockProperties } from '../../utils/mockData';
import { useAppStore } from '../../store';

export const BrokerDashboard = () => {
  const [properties, setProperties] = useState(mockProperties);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetch('/api/properties')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.properties?.length) setProperties(data.properties);
      })
      .catch(() => {});
  }, []);
  const [selectedCity, setSelectedCity] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const { savedProperties, toggleSaveProperty } = useAppStore();

  const cities = ['all', ...Array.from(new Set(properties.map((p) => p.location.city)))];
  const types = ['all', 'apartment', 'villa', 'commercial', 'plot'];

  const filteredProperties = properties.filter((property) => {
    const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase());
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
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Discover Properties</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Find the perfect property for your clients</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-md transition-all duration-200 ${
                viewMode === 'grid'
                  ? 'bg-white dark:bg-gray-700 shadow-sm'
                  : 'hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              <Grid3x3 className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-md transition-all duration-200 ${
                viewMode === 'list'
                  ? 'bg-white dark:bg-gray-700 shadow-sm'
                  : 'hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              <List className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Filters Section */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center gap-2 mb-4">
          <SlidersHorizontal className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Filters</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search properties..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-gray-100 transition-all duration-200"
            />
          </div>
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="px-4 py-2.5 text-sm bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-gray-100 transition-all duration-200"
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
            className="px-4 py-2.5 text-sm bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-gray-100 transition-all duration-200"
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
            className="px-4 py-2.5 text-sm bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-gray-100 transition-all duration-200"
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
          Showing <span className="font-semibold text-gray-900 dark:text-gray-100">{filteredProperties.length}</span> properties
        </p>
      </div>

      {/* Properties Grid */}
      <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
        {filteredProperties.map((property) => (
          <Card 
            key={property.id} 
            hover 
            className="overflow-hidden group cursor-pointer"
          >
            <div className="relative h-48 overflow-hidden bg-gray-100 dark:bg-gray-800">
              <img
                src={property.images[0]}
                alt={property.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Save Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleSaveProperty(property.id);
                }}
                className="absolute top-3 right-3 w-9 h-9 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white hover:scale-110 transition-all duration-200 shadow-lg z-10"
              >
                <Heart
                  className={`w-5 h-5 transition-all duration-200 ${
                    isSaved(property.id) ? 'fill-red-500 text-red-500 scale-110' : 'text-gray-600'
                  }`}
                />
              </button>

              {/* Property Type Badge */}
              <div className="absolute bottom-3 left-3">
                <span className="px-3 py-1.5 bg-white/95 backdrop-blur-sm rounded-full text-xs font-semibold text-gray-900 capitalize shadow-lg">
                  {property.type}
                </span>
              </div>

              {/* ROI Badge */}
              {property.roi && (
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1.5 bg-green-500/95 backdrop-blur-sm rounded-full text-xs font-semibold text-white shadow-lg">
                    {property.roi}% ROI
                  </span>
                </div>
              )}
            </div>

            <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-1">
                {property.title}
              </h3>
              
              <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mb-3">
                <MapPin className="w-4 h-4 mr-1 flex-shrink-0" />
                <span className="line-clamp-1">{property.location.city}</span>
              </div>
              
              <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
                {property.bedrooms && (
                  <div className="flex items-center">
                    <Bed className="w-4 h-4 mr-1" />
                    {property.bedrooms}
                  </div>
                )}
                {property.bathrooms && (
                  <div className="flex items-center">
                    <Bath className="w-4 h-4 mr-1" />
                    {property.bathrooms}
                  </div>
                )}
                <div className="flex items-center">
                  <Maximize className="w-4 h-4 mr-1" />
                  {property.area}
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Price</p>
                  <p className="text-xl font-bold text-gray-900 dark:text-gray-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    ₹{(property.price / 10000000).toFixed(2)}Cr
                  </p>
                </div>
                <Button size="sm" className="group-hover:scale-105 transition-transform duration-200">
                  View Details
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredProperties.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">No properties found matching your criteria</p>
        </div>
      )}
    </div>
  );
};
