import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import { ShieldAlert, User, Stethoscope, ShieldCheck, Cpu } from 'lucide-react';

export const DemoSwitcher: React.FC = () => {
  const { currentUser, switchDemoRole } = useAuth();
  const { setDevModalOpen, showToast, setActiveView } = useApp();

  const handleRoleChange = async (role: UserRole) => {
    if (currentUser?.role === role) return;
    const user = await switchDemoRole(role);
    setActiveView('dashboard');
    showToast(`Switched to ${role.toUpperCase()} View (${user.name})`, 'info');
  };

  return (
    <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4 border-b border-slate-800 shadow-inner flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2 font-medium">
        <span className="inline-flex items-center gap-1 bg-teal-500/20 text-teal-300 px-2 py-0.5 rounded-full border border-teal-500/30 font-semibold tracking-wide uppercase text-[10px]">
          <ShieldAlert className="w-3 h-3 text-teal-400" />
          Academic Demo
        </span>
        <span className="hidden sm:inline text-slate-400">
          Simulated Indian Clinic Platform (MCA Project Prototype)
        </span>
      </div>

      <div className="flex items-center gap-1.5 flex-wrap">
        <span className="text-slate-400 mr-1 hidden md:inline">Quick Demo Role:</span>

        <button
          onClick={() => handleRoleChange('patient')}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all font-medium ${
            currentUser?.role === 'patient'
              ? 'bg-teal-600 text-white shadow-sm ring-1 ring-teal-400'
              : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
          }`}
        >
          <User className="w-3.5 h-3.5" />
          <span>Patient</span>
        </button>

        <button
          onClick={() => handleRoleChange('doctor')}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all font-medium ${
            currentUser?.role === 'doctor'
              ? 'bg-teal-600 text-white shadow-sm ring-1 ring-teal-400'
              : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
          }`}
        >
          <Stethoscope className="w-3.5 h-3.5" />
          <span>Doctor</span>
        </button>

        <button
          onClick={() => handleRoleChange('admin')}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all font-medium ${
            currentUser?.role === 'admin'
              ? 'bg-teal-600 text-white shadow-sm ring-1 ring-teal-400'
              : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Admin</span>
        </button>

        <button
          onClick={() => setDevModalOpen(true)}
          className="ml-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 transition-all font-medium"
          title="Open Cache & Simulation Controls"
        >
          <Cpu className="w-3.5 h-3.5" />
          <span>System Cache & ML Status</span>
        </button>
      </div>
    </div>
  );
};
