import { useNavigate } from 'react-router-dom';
import { Building2, TrendingUp, Users, Shield } from 'lucide-react';
import { Button } from '../components/ui';
import { Footer } from '../components/Footer';
import heroImage from '../assets/pexels-kelly-2833657.jpg';

export const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <section className="relative min-h-[92vh] overflow-hidden text-white">
        <img
          src={heroImage}
          alt="Modern real estate architecture"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/35" />

        <nav className="absolute inset-x-0 top-0 z-20">
          <div className="mx-auto flex h-20 items-center justify-between px-6 md:px-10 lg:px-12">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="text-xl font-semibold text-white transition-opacity hover:opacity-70"
              aria-label="Go to landing page"
            >
              RealEstate
            </button>

            <p className="hidden text-sm text-white/90 md:block">Property insights, across every role</p>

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

        <div className="absolute inset-x-0 bottom-0 z-10 px-6 pb-10 md:px-10 md:pb-14 lg:px-12 lg:pb-16">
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
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                <Building2 className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">For Builders</h3>
              <p className="text-gray-600">
                Manage large-scale property inventories, track leads, and streamline operations.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">For Brokers</h3>
              <p className="text-gray-600">
                Discover verified properties, connect with builders, and close deals faster.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">For Investors</h3>
              <p className="text-gray-600">
                Analyze ROI, track market trends, and make data-driven investment decisions.
              </p>
            </div>
          </div>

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
