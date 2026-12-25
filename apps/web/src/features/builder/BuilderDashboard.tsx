import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus,
  Building2,
  Users,
  TrendingUp,
  Download,
  UserPlus,
  FileText,
  DollarSign,
  Search,
  Mail,
  Phone,
} from 'lucide-react';
import { Button, Modal, Input, Select } from '../../components/ui';
import { StatCard } from '../../components/StatCard';
import { DataTable } from '../../components/DataTable';
import { ActivityFeed } from '../../components/ActivityFeed';
import { QuickActions } from '../../components/QuickActions';
import { ChartCard } from '../../components/ChartCard';
import { Property, Lead } from '../../types';
import { useAppStore } from '../../store';
import { apiFetch } from '../../utils/api';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export type BuilderView = 'overview' | 'properties' | 'leads' | 'analytics';

export const BuilderDashboard = ({ view = 'overview' }: { view?: BuilderView }) => {
  const navigate = useNavigate();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [properties, setProperties] = useState<Property[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [dateRange, setDateRange] = useState('7d');
  const [leadStatusFilter, setLeadStatusFilter] = useState<string>('all');
  const searchQuery = useAppStore((state) => state.searchQuery);
  const setSearchQuery = useAppStore((state) => state.setSearchQuery);

  useEffect(() => {
    apiFetch('/api/builder/properties')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.properties) setProperties(data.properties);
      })
      .catch(() => {});

    apiFetch('/api/builder/leads')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.leads) setLeads(data.leads);
      })
      .catch(() => {});
  }, []);

  const handleLeadStatusChange = async (leadId: string, nextStatus: Lead['status']) => {
    setLeads((prev) => prev.map((l) => (l.id === leadId ? { ...l, status: nextStatus } : l)));
    try {
      await apiFetch(`/api/builder/leads/${leadId}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: nextStatus }),
      });
    } catch {
      // Ignore transient network error
    }
  };

  const leadsData = [
    { date: 'Mon', leads: 12 },
    { date: 'Tue', leads: 19 },
    { date: 'Wed', leads: 15 },
    { date: 'Thu', leads: 25 },
    { date: 'Fri', leads: 22 },
    { date: 'Sat', leads: 30 },
    { date: 'Sun', leads: 28 },
  ];

  const revenueData = [
    { month: 'Jan', revenue: 45 },
    { month: 'Feb', revenue: 52 },
    { month: 'Mar', revenue: 48 },
    { month: 'Apr', revenue: 61 },
    { month: 'May', revenue: 55 },
    { month: 'Jun', revenue: 67 },
  ];

  const activities = [
    {
      id: '1',
      title: 'New lead received',
      description: 'Rajesh Kumar inquired about Luxury Skyline Apartments',
      timestamp: '2 minutes ago',
      icon: UserPlus,
      iconColor: 'bg-[#4d8b31]',
    },
    {
      id: '2',
      title: 'Property listing updated',
      description: 'Green Valley Villas - Price updated',
      timestamp: '1 hour ago',
      icon: Building2,
      iconColor: 'bg-gray-950',
    },
    {
      id: '3',
      title: 'Document uploaded',
      description: 'Floor plans added to Tech Park Commercial',
      timestamp: '3 hours ago',
      icon: FileText,
      iconColor: 'bg-[#b04f2f]',
    },
    {
      id: '4',
      title: 'Lead converted',
      description: 'Amit Patel signed agreement',
      timestamp: '5 hours ago',
      icon: TrendingUp,
      iconColor: 'bg-[#4d8b31]',
    },
  ];

  const quickActions = [
    { label: 'Add New Property', icon: Plus, onClick: () => setIsAddModalOpen(true), color: 'bg-gray-950' },
    { label: 'View All Leads', icon: Users, onClick: () => navigate('/dashboard/builder/leads'), color: 'bg-[#4d8b31]' },
    { label: 'View Analytics', icon: TrendingUp, onClick: () => navigate('/dashboard/builder/analytics'), color: 'bg-[#b04f2f]' },
  ];

  const tableColumns = [
    {
      key: 'title',
      label: 'Property',
      sortable: true,
      render: (value: string, row: Property) => (
        <div className="flex items-center gap-3">
          <img src={row.images[0]} alt={value} className="w-10 h-10 rounded-lg object-cover" />
          <div>
            <p className="font-medium text-gray-900 dark:text-gray-100">{value}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{row.area} sq.ft</p>
          </div>
        </div>
      ),
    },
    {
      key: 'location',
      label: 'Location',
      sortable: true,
      render: (value: { city: string }) => (
        <span className="text-sm text-gray-600 dark:text-gray-400">{value.city}</span>
      ),
    },
    {
      key: 'type',
      label: 'Type',
      sortable: true,
      render: (value: string) => (
        <span className="text-sm text-gray-900 dark:text-gray-100 capitalize">{value}</span>
      ),
    },
    {
      key: 'price',
      label: 'Price',
      sortable: true,
      render: (value: number) => (
        <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
          ₹{(value / 10000000).toFixed(2)}Cr
        </span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value: string) => (
        <span
          className={`px-3 py-1 inline-flex text-xs font-semibold rounded-full ${
            value === 'available'
              ? 'bg-[#dcecdf] text-[#1f4d28] dark:bg-green-900/30 dark:text-green-400'
              : value === 'sold'
              ? 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
              : 'bg-[#efe2d5] text-[#6d3c16]'
          }`}
        >
          {value}
        </span>
      ),
    },
  ];

  const stats = [
    {
      title: 'Total Properties',
      value: properties.length.toString(),
      icon: Building2,
      change: 12.5,
      trend: 'up' as const,
      sparklineData: [20, 25, 22, 30, 28, 35, 32],
    },
    {
      title: 'Active Leads',
      value: leads.length.toString(),
      icon: Users,
      change: 8.2,
      trend: 'up' as const,
      sparklineData: [15, 18, 16, 22, 25, 28, 30],
    },
    {
      title: 'Total Revenue',
      value: '₹12.5Cr',
      icon: DollarSign,
      change: 15.3,
      trend: 'up' as const,
      sparklineData: [40, 45, 42, 50, 55, 60, 67],
    },
    {
      title: 'Conversion Rate',
      value: '24.8%',
      icon: TrendingUp,
      change: 3.1,
      trend: 'up' as const,
      sparklineData: [18, 20, 19, 22, 23, 24, 25],
    },
  ];

  const query = searchQuery.trim().toLowerCase();
  const filteredProperties = properties.filter(
    (p) =>
      !query ||
      p.title.toLowerCase().includes(query) ||
      p.location.city.toLowerCase().includes(query)
  );

  const filteredLeads = leads.filter((l) => {
    const matchesStatus = leadStatusFilter === 'all' || l.status === leadStatusFilter;
    const matchesQuery =
      !query ||
      l.name.toLowerCase().includes(query) ||
      l.propertyTitle.toLowerCase().includes(query);
    return matchesStatus && matchesQuery;
  });

  const viewTitles: Record<BuilderView, { title: string; italic: string; subtitle: string }> = {
    overview: {
      title: 'Build with a',
      italic: 'clearer view.',
      subtitle: 'Control project inventory, monitor demand and move qualified opportunities from launch to handover.',
    },
    properties: {
      title: 'Project',
      italic: 'inventory.',
      subtitle: 'Manage all active developments, pricing, and availability in Neon Postgres.',
    },
    leads: {
      title: 'Qualified',
      italic: 'leads & inquiries.',
      subtitle: 'Track incoming buyer and broker interest and update deal stages in real time.',
    },
    analytics: {
      title: 'Performance',
      italic: 'analytics.',
      subtitle: 'Monitor weekly inquiry velocity, revenue trajectory, and conversion metrics.',
    },
  };

  const banner = viewTitles[view];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Builder Editorial Banner (#dcecdf / #95c96a) */}
      <div className="rounded-2xl border border-[#b8d8be] bg-[#dcecdf] p-6 md:p-8 text-gray-950 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-100">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#95c96a] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-950">
              01 / For Builders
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
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-4 py-2.5 text-sm bg-[#fffdfa] dark:bg-gray-800 border border-[#b8d8be] dark:border-gray-700 rounded-full focus:outline-none dark:text-gray-100"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
            </select>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full border border-gray-950/20 bg-[#fffdfa] px-4 py-2.5 text-sm font-medium text-gray-950 transition-colors hover:bg-white dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
            >
              <Download className="w-4 h-4" />
              Export
            </button>
            <button
              type="button"
              onClick={() => setIsAddModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-gray-950 px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#b04f2f] dark:bg-white dark:text-gray-950"
            >
              <Plus className="w-4 h-4" />
              Add Property
            </button>
          </div>
        </div>
      </div>

      {/* View: PROPERTIES */}
      {view === 'properties' && (
        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative max-w-sm w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search properties or cities..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#fffdfa] dark:bg-gray-900 border border-[#d8cfbf] dark:border-gray-800 rounded-full focus:outline-none focus:border-gray-950"
              />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-500">
              {filteredProperties.length} listings
            </p>
          </div>
          <DataTable columns={tableColumns} data={filteredProperties} />
        </div>
      )}

      {/* View: LEADS */}
      {view === 'leads' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {['all', 'new', 'contacted', 'qualified'].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setLeadStatusFilter(status)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                    leadStatusFilter === status
                      ? 'bg-gray-950 text-white dark:bg-white dark:text-gray-950'
                      : 'border border-[#d8cfbf] bg-[#fffdfa] text-gray-700 hover:bg-[#dcecdf]/60 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-500">
              {filteredLeads.length} leads
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredLeads.map((lead) => (
              <div
                key={lead.id}
                className="rounded-2xl border border-[#d8cfbf] bg-[#fffdfa] p-6 dark:border-gray-800 dark:bg-gray-900 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(46,38,28,0.09)] transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-medium text-gray-950 dark:text-gray-100">{lead.name}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">{lead.propertyTitle}</p>
                  </div>
                  <span className="rounded-full bg-[#dcecdf] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1f4d28]">
                    {lead.source}
                  </span>
                </div>

                <div className="mt-4 space-y-2 text-xs text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-gray-400" />
                    <span>{lead.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-gray-400" />
                    <span>{lead.phone}</span>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#d8cfbf]/60 dark:border-gray-800 flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-500">
                    Stage
                  </span>
                  <select
                    value={lead.status}
                    onChange={(e) => handleLeadStatusChange(lead.id, e.target.value as Lead['status'])}
                    className="rounded-full border border-[#d8cfbf] bg-[#f3ede3]/70 px-3 py-1 text-xs font-semibold text-gray-950 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="qualified">Qualified</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* View: ANALYTICS */}
      {view === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <StatCard key={stat.title} {...stat} role="builder" />
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ChartCard title="Leads Overview" subtitle="Weekly inquiry volume">
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={leadsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.5} />
                  <XAxis dataKey="date" stroke="#9ca3af" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
                  <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  <Line type="monotone" dataKey="leads" stroke="#4d8b31" strokeWidth={3} dot={{ fill: '#4d8b31', r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>
            <ChartCard title="Revenue Trend" subtitle="Monthly projected revenue (₹Cr)">
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.5} />
                  <XAxis dataKey="month" stroke="#9ca3af" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
                  <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  <Bar dataKey="revenue" fill="#95c96a" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </div>
      )}

      {/* View: OVERVIEW */}
      {view === 'overview' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <StatCard key={stat.title} {...stat} role="builder" />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div>
                <div className="mb-4">
                  <h2 className="text-lg font-medium text-gray-950 dark:text-gray-100">Properties</h2>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Manage your property listings</p>
                </div>
                <DataTable columns={tableColumns} data={properties} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ChartCard title="Leads Overview" subtitle="Last 7 days">
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={leadsData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.5} />
                      <XAxis dataKey="date" stroke="#9ca3af" style={{ fontSize: '12px' }} />
                      <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
                      <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }} />
                      <Line type="monotone" dataKey="leads" stroke="#4d8b31" strokeWidth={2.5} dot={{ fill: '#4d8b31', r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartCard>

                <ChartCard title="Revenue Trend" subtitle="Last 6 months">
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.5} />
                      <XAxis dataKey="month" stroke="#9ca3af" style={{ fontSize: '12px' }} />
                      <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
                      <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }} />
                      <Bar dataKey="revenue" fill="#95c96a" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartCard>
              </div>
            </div>

            <div className="space-y-6">
              <QuickActions actions={quickActions} />
              <ActivityFeed activities={activities} />
            </div>
          </div>
        </>
      )}

      <AddPropertyModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onCreated={(created) => setProperties((prev) => [created, ...prev])}
      />
    </div>
  );
};

const AddPropertyModal = ({
  isOpen,
  onClose,
  onCreated,
}: {
  isOpen: boolean;
  onClose: () => void;
  onCreated: (property: Property) => void;
}) => {
  const [formData, setFormData] = useState({
    title: '',
    type: 'apartment',
    price: '',
    area: '',
    city: '',
    bedrooms: '',
    bathrooms: '',
  });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await apiFetch('/api/builder/properties', {
        method: 'POST',
        body: JSON.stringify({
          title: formData.title,
          type: formData.type,
          price: Number(formData.price),
          area: Number(formData.area),
          city: formData.city,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.property) onCreated(data.property);
      }
      setFormData({ title: '', type: 'apartment', price: '', area: '', city: '', bedrooms: '', bathrooms: '' });
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Property" size="lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Property Title"
          placeholder="e.g., Luxury Skyline Apartments"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
        />
        <div className="grid grid-cols-2 gap-4">
          <Select
            label="Property Type"
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
            options={[
              { value: 'apartment', label: 'Apartment' },
              { value: 'villa', label: 'Villa' },
              { value: 'commercial', label: 'Commercial' },
              { value: 'plot', label: 'Plot' },
            ]}
          />
          <Input
            label="City"
            placeholder="e.g., Mumbai"
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            required
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Price (₹)"
            type="number"
            placeholder="12500000"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            required
          />
          <Input
            label="Area (sq.ft)"
            type="number"
            placeholder="1850"
            value={formData.area}
            onChange={(e) => setFormData({ ...formData, area: e.target.value })}
            required
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Bedrooms"
            type="number"
            placeholder="3"
            value={formData.bedrooms}
            onChange={(e) => setFormData({ ...formData, bedrooms: e.target.value })}
          />
          <Input
            label="Bathrooms"
            type="number"
            placeholder="2"
            value={formData.bathrooms}
            onChange={(e) => setFormData({ ...formData, bathrooms: e.target.value })}
          />
        </div>
        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? 'Saving...' : 'Add Property'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
