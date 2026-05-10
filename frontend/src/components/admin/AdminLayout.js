import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiGrid, FiShoppingBag, FiCalendar, FiUsers, FiMessageSquare,
  FiBarChart2, FiTag, FiMenu, FiX, FiLogOut, FiSettings,
  FiFileText, FiCoffee, FiHome
} from 'react-icons/fi';
import { GiKnifeFork, GiTable } from 'react-icons/gi';
import { useAuth } from '../../context/AuthContext';

const navItems = [
  { path: '/admin', label: 'Dashboard', icon: FiGrid },
  { path: '/admin/orders', label: 'Orders', icon: FiShoppingBag },
  { path: '/admin/dishes', label: 'Dishes', icon: FiCoffee },
  { path: '/admin/reservations', label: 'Reservations', icon: FiCalendar },
  { path: '/admin/tables', label: 'Tables & QR', icon: GiTable },
  { path: '/admin/staff', label: 'Staff', icon: FiUsers },
  { path: '/admin/customers', label: 'Customers', icon: FiUsers },
  { path: '/admin/offers', label: 'Offers', icon: FiTag },
  { path: '/admin/feedback', label: 'Feedback', icon: FiMessageSquare },
  { path: '/admin/reports', label: 'Reports', icon: FiFileText },
];

const AdminLayout = ({ children, title }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex">
      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed left-0 top-0 h-full w-64 glass-dark border-r border-white/5 z-40 flex flex-col"
          >
            {/* Logo */}
            <div className="p-5 border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 gold-gradient rounded-full flex items-center justify-center">
                  <GiKnifeFork className="text-black text-lg" />
                </div>
                <div>
                  <p className="font-serif text-lg font-bold text-white">LuxeDine</p>
                  <p className="text-[10px] text-amber-400 uppercase tracking-wider">Admin Panel</p>
                </div>
              </div>
            </div>

            {/* Nav */}
            <nav className="flex-1 p-4 space-y-1 overflow-y-auto scrollbar-hide">
              {navItems.map(({ path, label, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    location.pathname === path
                      ? 'bg-amber-500/15 text-amber-400 border border-amber-500/20'
                      : 'text-gray-400 hover:text-amber-400 hover:bg-white/5'
                  }`}
                >
                  <Icon className="text-base shrink-0" />
                  {label}
                </Link>
              ))}
            </nav>

            {/* Footer */}
            <div className="p-4 border-t border-white/5 space-y-2">
              <Link to="/" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-gray-400 hover:text-amber-400 hover:bg-white/5 transition-all">
                <FiHome /> View Website
              </Link>
              <button onClick={() => { logout(); navigate('/login'); }} className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-red-400 hover:bg-red-500/10 transition-all w-full">
                <FiLogOut /> Logout
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-0'}`}>
        {/* Top Bar */}
        <header className="sticky top-0 z-30 glass-dark border-b border-white/5 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 text-gray-400 hover:text-amber-400 hover:bg-white/5 rounded-lg transition-all">
              {sidebarOpen ? <FiX /> : <FiMenu />}
            </button>
            <h1 className="font-serif text-xl font-bold text-white">{title}</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 glass px-3 py-2 rounded-full">
              <div className="w-7 h-7 gold-gradient rounded-full flex items-center justify-center text-black text-xs font-bold">
                {user?.name?.charAt(0)}
              </div>
              <span className="text-sm text-gray-300 hidden md:block">{user?.name}</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
