import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Sidebar } from '../components/Sidebar';
import { Footer } from '../components/Footer';

export const DashboardLayout = () => {
  return (
    <div
      className="min-h-screen bg-[#f3ede3] text-gray-950 dark:bg-gray-950 dark:text-gray-100 flex flex-col"
      style={{ fontFamily: '"Avenir Next", "Helvetica Neue", Arial, sans-serif' }}
    >
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <main className="flex-1 overflow-y-auto">
            <div className="max-w-7xl mx-auto px-6 py-8">
              <Outlet />
            </div>
          </main>
          <Footer />
        </div>
      </div>
    </div>
  );
};
