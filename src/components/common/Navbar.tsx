import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { NotificationDropdown } from './NotificationDropdown';
import {
  Activity,
  User,
  Calendar,
  Search,
  FileText,
  Users,
  Stethoscope,
  BarChart3,
  BrainCircuit,
  LogOut,
  Home,
  Shield,
  Menu,
  X,
} from 'lucide-react';

interface NavbarProps {
  onGoHome?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onGoHome }) => {
  const { currentUser, logout } = useAuth();
  const { activeView, setActiveView } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState<boolean>(false);

  const getNavLinks = () => {
    if (!currentUser) return [];

    if (currentUser.role === 'patient') {
      return [
        { id: 'dashboard', label: 'Overview', icon: Home },
        { id: 'book', label: 'Book Appointment', icon: Calendar },
        { id: 'doctors', label: 'Find Doctor', icon: Search },
        { id: 'appointments', label: 'My Appointments', icon: Activity },
        { id: 'history', label: 'Medical Records', icon: FileText },
        { id: 'profile', label: 'Profile', icon: User },
      ];
    }

    if (currentUser.role === 'doctor') {
      return [
        { id: 'dashboard', label: 'OPD Queue & Stats', icon: Home },
        { id: 'queue', label: 'Live Queue', icon: Activity },
        { id: 'patients', label: 'Patient Lookup', icon: Users },
        { id: 'schedule', label: 'My Timings & Room', icon: Stethoscope },
      ];
    }

    if (currentUser.role === 'admin') {
      return [
        { id: 'dashboard', label: 'Clinic Stats', icon: Home },
        { id: 'ai-insights', label: 'AI Risk Prediction', icon: BrainCircuit },
        { id: 'appointments', label: 'Appointments Master', icon: Calendar },
        { id: 'patients', label: 'Patients', icon: Users },
        { id: 'doctors', label: 'Doctors', icon: Stethoscope },
        { id: 'reports', label: 'Operational Reports', icon: BarChart3 },
      ];
    }

    return [];
  };

  const navLinks = getNavLinks();

  return (
    <header className="bg-white border-b border-slate-100 sticky top-0 z-30 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 cursor-pointer shrink-0" onClick={onGoHome || (() => setActiveView('dashboard'))}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-600 to-emerald-600 text-white flex items-center justify-center shadow-md shadow-teal-500/20 font-bold text-xl">
              S
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-slate-900 tracking-tight text-lg">
                  Swasthya<span className="text-teal-600">Setu</span>
                </span>
                {currentUser && (
                  <span className="capitalize px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-50 text-teal-700 border border-teal-200/60 hidden sm:inline-block">
                    {currentUser.role} Portal
                  </span>
                )}
              </div>
              <p className="text-[10px] text-slate-500 hidden sm:block font-medium">
                Smart Clinic Management System
              </p>
            </div>
          </div>

          {/* Desktop Nav Links */}
          {currentUser && (
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = activeView === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => setActiveView(link.id)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-teal-50 text-teal-700 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-teal-600' : 'text-slate-400'}`} />
                    <span>{link.label}</span>
                  </button>
                );
              })}
            </nav>
          )}

          {/* Right Header Controls */}
          <div className="flex items-center gap-2">
            {currentUser ? (
              <>
                <NotificationDropdown />

                {/* User Menu Snippet */}
                <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
                  <img
                    src={currentUser.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
                    alt={currentUser.name}
                    className="w-8 h-8 rounded-xl object-cover ring-2 ring-teal-500/20"
                  />
                  <div className="hidden md:block text-left">
                    <p className="text-xs font-bold text-slate-800 leading-tight">{currentUser.name}</p>
                    <p className="text-[10px] text-slate-500 capitalize">{currentUser.role}</p>
                  </div>

                  <button
                    onClick={() => logout()}
                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors ml-1"
                    title="Sign Out"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 lg:hidden ml-1"
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </>
            ) : (
              <button
                onClick={onGoHome}
                className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs transition-all shadow-md shadow-teal-600/20 flex items-center gap-1.5"
              >
                <Shield className="w-4 h-4" />
                <span>Demo Sign In</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {currentUser && mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-100 px-4 pt-2 pb-4 space-y-1 animate-slide-down">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeView === link.id;
            return (
              <button
                key={link.id}
                onClick={() => {
                  setActiveView(link.id);
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-2.5 w-full px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive ? 'bg-teal-50 text-teal-700' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-teal-600' : 'text-slate-400'}`} />
                <span>{link.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
