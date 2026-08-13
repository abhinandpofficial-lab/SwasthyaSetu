import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { appointmentService } from '../../services/appointmentService';
import { doctorService } from '../../services/doctorService';
import { Appointment, Doctor } from '../../types';
import { OpdQueue } from './OpdQueue';
import {
  Users,
  CheckCircle2,
  Clock,
  XCircle,
  Stethoscope,
  Building2,
  ChevronRight,
  Activity,
  HeartPulse,
} from 'lucide-react';

export const DoctorDashboard: React.FC = () => {
  const { currentUser } = useAuth();
  const { showToast, triggerDataRefresh, dataVersion } = useApp();

  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    const docId = currentUser?.doctorId || 'SS-D-001';
    doctorService.getDoctorById(docId).then(setDoctor);
    appointmentService.getDoctorAppointments(docId).then(setAppointments);
  }, [currentUser, dataVersion]);

  const handleToggleAvailability = async (status: Doctor['availabilityStatus']) => {
    if (!doctor) return;
    await doctorService.updateDoctorAvailability(doctor.id, status);
    setDoctor({ ...doctor, availabilityStatus: status });
    triggerDataRefresh();
    showToast(`Updated doctor status to ${status}`, 'info');
  };

  const totalPatients = appointments.length;
  const completedCount = appointments.filter((a) => a.status === 'Completed').length;
  const waitingCount = appointments.filter((a) => a.status === 'Upcoming' || a.status === 'In Consultation').length;
  const noShowCount = appointments.filter((a) => a.status === 'No Show').length;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header Greeting */}
      <div className="bg-gradient-to-r from-slate-900 to-teal-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-wrap items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 text-teal-300 text-xs font-semibold border border-teal-500/20">
            <Stethoscope className="w-3.5 h-3.5 text-teal-400" />
            <span>Doctor OPD Workspace • {doctor?.clinicRoom || 'OPD Room 101'}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Good Morning, {currentUser?.name || 'Dr. Anjali Menon'} 👋
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Here is today's OPD overview. Track live patient token queues, manage clinical consultations, and issue digital prescriptions.
          </p>
        </div>

        {/* Availability Toggle */}
        <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/10 text-xs space-y-2 shrink-0">
          <span className="text-slate-300 block text-[10px] uppercase font-bold">OPD Availability Status</span>
          <div className="flex gap-1.5">
            <button
              onClick={() => handleToggleAvailability('Available Today')}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                doctor?.availabilityStatus === 'Available Today'
                  ? 'bg-emerald-500 text-slate-950 shadow-xs'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Available
            </button>
            <button
              onClick={() => handleToggleAvailability('Busy')}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                doctor?.availabilityStatus === 'Busy'
                  ? 'bg-amber-500 text-slate-950 shadow-xs'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Busy
            </button>
          </div>
        </div>
      </div>

      {/* OPD Metrics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Today's Patients</span>
            <div className="p-2 bg-teal-50 text-teal-600 rounded-xl">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900">{totalPatients}</div>
          <p className="text-[11px] text-slate-500 mt-1">Total tokens issued</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Waiting Tokens</span>
            <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-amber-600">{waitingCount}</div>
          <p className="text-[11px] text-slate-500 mt-1">In queue today</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Completed</span>
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-emerald-600">{completedCount}</div>
          <p className="text-[11px] text-slate-500 mt-1">Consultations finished</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">No-Shows</span>
            <div className="p-2 bg-rose-50 text-rose-600 rounded-xl">
              <XCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-rose-600">{noShowCount}</div>
          <p className="text-[11px] text-slate-500 mt-1">Missed appointments</p>
        </div>
      </div>

      {/* OPD Queue List */}
      <OpdQueue />
    </div>
  );
};
