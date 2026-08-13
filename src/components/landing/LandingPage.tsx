import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { initialDoctors } from '../../data/seedData';
import { formatRupee } from '../../utils/formatters';
import {
  Stethoscope,
  Calendar,
  FileText,
  BrainCircuit,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  User,
  Star,
  MapPin,
  Clock,
  Phone,
  Lock,
  Building2,
  CheckCircle2,
} from 'lucide-react';

interface LandingPageProps {
  onLoginClick?: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLoginClick }) => {
  const { login } = useAuth();
  const { showToast, setActiveView } = useApp();
  const [selectedRole, setSelectedRole] = useState<'patient' | 'doctor' | 'admin'>('patient');

  const handleQuickDemoLogin = async (role: 'patient' | 'doctor' | 'admin') => {
    const emailMap = {
      patient: 'patient@demo.com',
      doctor: 'doctor@demo.com',
      admin: 'admin@demo.com',
    };
    await login(emailMap[role], role);
    setActiveView('dashboard');
    showToast(`Welcome to SwasthyaSetu (${role.toUpperCase()} Portal)`, 'success');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-850 to-slate-900 text-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(13,148,136,0.15),transparent_50%)] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Hero Text */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-300 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                <span>Smart Clinic Management System • Indian Health Tech</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Swasthya<span className="text-teal-400">Setu</span>
              </h1>

              <p className="text-lg sm:text-xl font-medium text-teal-100/90 leading-snug">
                “Technology that connects patients, doctors and better healthcare.”
              </p>

              <p className="text-slate-300 text-sm leading-relaxed max-w-2xl">
                Book OP consultations, track token queues in real-time, generate digital prescriptions, and analyze clinic attendance with simulated Machine Learning no-show predictions.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => handleQuickDemoLogin('patient')}
                  className="px-6 py-3.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-teal-500/25 flex items-center gap-2 hover:translate-y-[-1px]"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Appointment Demo</span>
                </button>

                <button
                  onClick={() => handleQuickDemoLogin('doctor')}
                  className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-bold text-xs transition-all flex items-center gap-2"
                >
                  <Stethoscope className="w-4 h-4 text-teal-400" />
                  <span>Doctor OPD Queue</span>
                </button>

                <button
                  onClick={() => handleQuickDemoLogin('admin')}
                  className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-bold text-xs transition-all flex items-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Admin Dashboard</span>
                </button>
              </div>

              {/* Clinic Live Metrics */}
              <div className="pt-8 grid grid-cols-3 gap-4 border-t border-slate-800">
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-white">8+</div>
                  <div className="text-xs text-slate-400">Specialist Doctors</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-teal-400">80+</div>
                  <div className="text-xs text-slate-400">OPD Appointments</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-emerald-400">100%</div>
                  <div className="text-xs text-slate-400">Web Cache Persistence</div>
                </div>
              </div>
            </div>

            {/* Right Quick Demo Login Card */}
            <div className="lg:col-span-5">
              <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-6 text-slate-800 border border-slate-100">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-teal-50 text-teal-600 rounded-xl">
                      <Lock className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="font-bold text-slate-900 text-base">Quick Demo Sign In</h2>
                      <p className="text-xs text-slate-500">1-Click Role Login Simulation</p>
                    </div>
                  </div>
                  <span className="text-[10px] bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full font-semibold">
                    Preset Credentials
                  </span>
                </div>

                {/* Role Tabs */}
                <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl mb-5 text-xs font-semibold">
                  <button
                    onClick={() => setSelectedRole('patient')}
                    className={`py-2 rounded-lg transition-all ${
                      selectedRole === 'patient' ? 'bg-white text-teal-700 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Patient
                  </button>
                  <button
                    onClick={() => setSelectedRole('doctor')}
                    className={`py-2 rounded-lg transition-all ${
                      selectedRole === 'doctor' ? 'bg-white text-teal-700 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Doctor
                  </button>
                  <button
                    onClick={() => setSelectedRole('admin')}
                    className={`py-2 rounded-lg transition-all ${
                      selectedRole === 'admin' ? 'bg-white text-teal-700 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Admin
                  </button>
                </div>

                {/* Demo Account Info Box */}
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-3 mb-5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium">Demo Email:</span>
                    <span className="font-mono font-bold text-slate-800">
                      {selectedRole}@demo.com
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium">Password:</span>
                    <span className="font-mono font-bold text-slate-800">
                      {selectedRole}123
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium">Preseeded Profile:</span>
                    <span className="font-semibold text-teal-700">
                      {selectedRole === 'patient'
                        ? 'Ananya Nair (Patient)'
                        : selectedRole === 'doctor'
                        ? 'Dr. Anjali Menon (MD)'
                        : 'Clinic Administrator'}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => handleQuickDemoLogin(selectedRole)}
                  className="w-full py-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm transition-all shadow-md shadow-teal-600/20 flex items-center justify-center gap-2"
                >
                  <span>Enter as {selectedRole.toUpperCase()}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* OPD Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Smarter Clinic Operations, End to End
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            Designed specifically for modern Indian clinic workflows with tokens, consultation records, and ML attendance insights.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-all">
            <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center mb-4 font-bold">
              <Calendar className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-base mb-2">OPD Token System</h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Automated token generation (e.g. A-024) upon booking. Real-time OPD queue management for doctors to track completed, waiting, and no-show patients.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-all">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-4 font-bold">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-base mb-2">Digital Prescriptions</h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Doctors build clinical prescriptions with dosage, frequency, and instructions. Patients view, print, or download prescription previews anytime.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-all">
            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-4 font-bold">
              <BrainCircuit className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-base mb-2">ML No-Show Prediction</h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Simulates Machine Learning algorithm factors (lead time, attendance history) to classify appointments as Low, Medium, or High Risk with automated reminders.
            </p>
          </div>
        </div>
      </section>

      {/* Doctor Specialists Showcase */}
      <section className="py-16 bg-slate-100/70 border-y border-slate-200/60 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold text-teal-600 uppercase tracking-wider">Expert Healthcare</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">Our Specialist Doctors</h2>
            </div>
            <button
              onClick={() => handleQuickDemoLogin('patient')}
              className="text-xs font-bold text-teal-600 hover:text-teal-700 flex items-center gap-1"
            >
              <span>View All Doctors & Book</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {initialDoctors.slice(0, 4).map((doc) => (
              <div key={doc.id} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
                <div>
                  <div className="relative mb-4">
                    <img
                      src={doc.photoUrl}
                      alt={doc.name}
                      className="w-full h-44 rounded-xl object-cover"
                    />
                    <span className="absolute top-2 right-2 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded-full text-[10px] font-bold text-slate-800 flex items-center gap-1 shadow-2xs">
                      <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                      {doc.rating}
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-sm">{doc.name}</h3>
                  <p className="text-xs text-teal-600 font-semibold">{doc.specialization}</p>
                  <p className="text-[11px] text-slate-500 mt-1">{doc.qualification}</p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Consultation Fee</span>
                    <span className="font-extrabold text-slate-900 text-sm">{formatRupee(doc.consultationFee)}</span>
                  </div>
                  <button
                    onClick={() => handleQuickDemoLogin('patient')}
                    className="px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-700 text-xs font-bold transition-colors"
                  >
                    Book Slot
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 text-xs">
          <div>
            <div className="flex items-center gap-2 text-white font-extrabold text-base mb-2">
              <div className="w-7 h-7 rounded-lg bg-teal-500 text-slate-900 flex items-center justify-center font-bold">
                S
              </div>
              <span>SwasthyaSetu Clinic</span>
            </div>
            <p className="text-slate-400 leading-relaxed mb-3">
              SwasthyaSetu Multispeciality Clinic<br />
              Civil Station Road, Eranhipalam, Kozhikode, Kerala – 673006
            </p>
            <p className="text-slate-500">Contact: +91 98470 12345 • support@swasthyasetu.demo</p>
          </div>

          <div>
            <h4 className="font-bold text-white text-sm mb-2">Academic Demonstration Notice</h4>
            <p className="text-slate-400 leading-relaxed">
              This application is an academic software prototype for demonstration purposes. All patient profiles, doctor records, prescriptions, and AI no-show predictions are generated locally using client-side Web Cache (localStorage) and simulated services.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-white text-sm mb-2">Simulated Tech Stack</h4>
            <ul className="space-y-1.5 text-slate-400">
              <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-teal-400" /> React 19 + TypeScript + Vite</li>
              <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-teal-400" /> Local Web Cache Service Layer</li>
              <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-teal-400" /> Simulated ML Attendance Predictor</li>
              <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-teal-400" /> Printable Digital Rx Engine</li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-slate-800 text-center text-[11px] text-slate-500">
          SwasthyaSetu © 2026 • MCA Academic Prototype • All rights reserved.
        </div>
      </footer>
    </div>
  );
};
