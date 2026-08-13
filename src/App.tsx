import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/common/Navbar';
import { DemoSwitcher } from './components/common/DemoSwitcher';
import { ToastContainer } from './components/common/ToastContainer';
import { SystemSimulationModal } from './components/common/SystemSimulationModal';
import { LandingPage } from './components/landing/LandingPage';

// Patient Views
import { PatientDashboard } from './components/patient/PatientDashboard';
import { DoctorDiscovery } from './components/patient/DoctorDiscovery';
import { PatientAppointments } from './components/patient/PatientAppointments';
import { PatientHistory } from './components/patient/PatientHistory';
import { PatientProfile } from './components/patient/PatientProfile';
import { BookAppointmentModal } from './components/patient/BookAppointmentModal';
import { PrescriptionModal } from './components/patient/PrescriptionModal';

// Doctor Views
import { DoctorDashboard } from './components/doctor/DoctorDashboard';
import { OpdQueue } from './components/doctor/OpdQueue';

// Admin Views
import { AdminDashboard } from './components/admin/AdminDashboard';
import { MlInsightsView } from './components/admin/MlInsightsView';
import { PatientManagement } from './components/admin/PatientManagement';

import { Prescription } from './types';
import { Stethoscope, ShieldCheck, Heart, Sliders } from 'lucide-react';

const AppContent: React.FC = () => {
  const { currentUser } = useAuth();
  const { activeView, setActiveView, devModalOpen, setDevModalOpen } = useApp();

  // Modal States
  const [bookingModalOpen, setBookingModalOpen] = useState<boolean>(false);
  const [preselectedDoctorId, setPreselectedDoctorId] = useState<string | undefined>(undefined);
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);

  const handleOpenBooking = (doctorId?: string) => {
    setPreselectedDoctorId(doctorId);
    setBookingModalOpen(true);
  };

  const handleSelectRx = (rx: Prescription) => {
    setSelectedPrescription(rx);
  };

  // If user is not logged in or active view is landing, show Landing Page
  if (!currentUser || activeView === 'landing') {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
        <Navbar onGoHome={() => setActiveView('landing')} />
        <LandingPage onOpenBooking={() => handleOpenBooking()} />
        
        {/* Booking Modal accessible from Landing page */}
        <BookAppointmentModal
          isOpen={bookingModalOpen}
          onClose={() => setBookingModalOpen(false)}
          preselectedDoctorId={preselectedDoctorId}
        />
        
        <SystemSimulationModal
          isOpen={devModalOpen}
          onClose={() => setDevModalOpen(false)}
        />

        <ToastContainer />

        {/* Persistent Demo Switcher Bar */}
        <DemoSwitcher />
      </div>
    );
  }

  // Render Portal Content based on User Role
  const renderRoleView = () => {
    const role = currentUser.role;

    if (role === 'patient') {
      switch (activeView) {
        case 'dashboard':
          return (
            <PatientDashboard
              onOpenBooking={() => handleOpenBooking()}
              onSelectRxModal={handleSelectRx}
            />
          );
        case 'book':
        case 'doctors':
          return (
            <DoctorDiscovery
              onSelectDoctorToBook={(docId) => handleOpenBooking(docId)}
            />
          );
        case 'appointments':
          return <PatientAppointments />;
        case 'history':
          return <PatientHistory onSelectRxModal={handleSelectRx} />;
        case 'profile':
          return <PatientProfile />;
        default:
          return (
            <PatientDashboard
              onOpenBooking={() => handleOpenBooking()}
              onSelectRxModal={handleSelectRx}
            />
          );
      }
    }

    if (role === 'doctor') {
      switch (activeView) {
        case 'dashboard':
          return <DoctorDashboard />;
        case 'queue':
          return <OpdQueue />;
        case 'patients':
          return <PatientManagement />;
        default:
          return <DoctorDashboard />;
      }
    }

    if (role === 'admin') {
      switch (activeView) {
        case 'dashboard':
          return <AdminDashboard />;
        case 'ai-insights':
          return <MlInsightsView />;
        case 'patients':
          return <PatientManagement />;
        case 'appointments':
          return <MlInsightsView />;
        default:
          return <AdminDashboard />;
      }
    }

    return <PatientDashboard onOpenBooking={() => handleOpenBooking()} onSelectRxModal={handleSelectRx} />;
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800 pb-20">
      <Navbar onGoHome={() => setActiveView('dashboard')} />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {renderRoleView()}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-6 mt-12 text-slate-500 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-teal-600 text-white font-black flex items-center justify-center text-xs">
              S
            </div>
            <span className="font-bold text-slate-800">SwasthyaSetu Clinic System</span>
            <span>• Kozhikode, Kerala</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <button
              onClick={() => setDevModalOpen(true)}
              className="hover:text-teal-600 flex items-center gap-1 font-semibold"
            >
              <Sliders className="w-3.5 h-3.5 text-amber-500" /> Demo Cache & System Controls
            </button>
            <span className="text-slate-300">|</span>
            <span>Simulation Mode</span>
          </div>
        </div>
      </footer>

      {/* Global Modals */}
      <BookAppointmentModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        preselectedDoctorId={preselectedDoctorId}
      />

      <PrescriptionModal
        isOpen={!!selectedPrescription}
        onClose={() => setSelectedPrescription(null)}
        prescription={selectedPrescription}
      />

      <SystemSimulationModal
        isOpen={devModalOpen}
        onClose={() => setDevModalOpen(false)}
      />

      <ToastContainer />

      {/* Demo Persona Switcher floating bar */}
      <DemoSwitcher />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </AuthProvider>
  );
}
