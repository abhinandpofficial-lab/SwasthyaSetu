import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { appointmentService } from '../../services/appointmentService';
import { prescriptionService } from '../../services/prescriptionService';
import { Appointment, Prescription } from '../../types';
import { formatDateIndian } from '../../utils/dateUtils';
import { formatRupee } from '../../utils/formatters';
import {
  Calendar,
  Ticket,
  Clock,
  FileText,
  Activity,
  PlusCircle,
  Search,
  ChevronRight,
  UserCheck,
  Stethoscope,
  HeartPulse,
} from 'lucide-react';

interface PatientDashboardProps {
  onOpenBooking: () => void;
  onSelectRxModal: (rx: Prescription) => void;
}

export const PatientDashboard: React.FC<PatientDashboardProps> = ({
  onOpenBooking,
  onSelectRxModal,
}) => {
  const { currentUser } = useAuth();
  const { setActiveView, dataVersion } = useApp();

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!currentUser) return;
    const patientId = currentUser.patientId || 'SS-P-1002';

    Promise.all([
      appointmentService.getPatientAppointments(patientId),
      prescriptionService.getPatientPrescriptions(patientId),
    ]).then(([appts, rxs]) => {
      setAppointments(appts);
      setPrescriptions(rxs);
      setLoading(false);
    });
  }, [currentUser, dataVersion]);

  const upcomingAppt = appointments.find((a) => a.status === 'Upcoming' || a.status === 'In Consultation');
  const pastAppts = appointments.filter((a) => a.status === 'Completed');

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header Greeting */}
      <div className="bg-gradient-to-r from-teal-700 to-emerald-800 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-wrap items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-teal-100 text-xs font-medium backdrop-blur-xs">
            <HeartPulse className="w-3.5 h-3.5 text-emerald-300" />
            <span>SwasthyaSetu Health Hub</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Good Morning, {currentUser?.name?.split(' ')[0] || 'Ananya'} 👋
          </h1>
          <p className="text-teal-100/90 text-xs sm:text-sm leading-relaxed">
            Here is your health appointment overview. You can book OP consultations, view active token numbers, and access digital prescriptions.
          </p>
        </div>

        <button
          onClick={onOpenBooking}
          className="px-6 py-3.5 rounded-2xl bg-white text-teal-900 hover:bg-teal-50 font-extrabold text-xs transition-all shadow-lg shadow-black/10 flex items-center gap-2 shrink-0 hover:scale-[1.02]"
        >
          <PlusCircle className="w-4 h-4 text-teal-600" />
          <span>Book New OP Slot</span>
        </button>
      </div>

      {/* Main Stats / Cards Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Card 1: Active Appointment Token */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-all lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-600 flex items-center gap-1.5">
              <Ticket className="w-4 h-4" /> Next Scheduled Appointment
            </span>
            {upcomingAppt && (
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-teal-50 text-teal-700 border border-teal-200">
                Token Active
              </span>
            )}
          </div>

          {upcomingAppt ? (
            <div className="bg-gradient-to-br from-slate-50 to-teal-50/40 p-4 rounded-xl border border-teal-100 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-bold text-slate-900 text-sm">{upcomingAppt.doctorName}</h3>
                <p className="text-xs text-teal-700 font-semibold">{upcomingAppt.doctorSpecialization}</p>
                <div className="flex items-center gap-3 text-xs text-slate-600 pt-1">
                  <span className="flex items-center gap-1 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" /> {formatDateIndian(upcomingAppt.date)}
                  </span>
                  <span className="flex items-center gap-1 font-medium">
                    <Clock className="w-3.5 h-3.5 text-slate-400" /> {upcomingAppt.timeSlot}
                  </span>
                </div>
              </div>

              <div className="bg-white p-3 rounded-xl border border-teal-200 text-center shadow-2xs shrink-0 min-w-[100px]">
                <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block">Token</span>
                <span className="text-2xl font-black text-teal-600 tracking-wider block">{upcomingAppt.tokenNumber}</span>
                <span className="text-[10px] font-semibold text-slate-500 block">{upcomingAppt.type}</span>
              </div>
            </div>
          ) : (
            <div className="p-6 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200">
              <p className="text-xs text-slate-500">No active upcoming appointments.</p>
              <button
                onClick={onOpenBooking}
                className="mt-3 text-xs text-teal-600 hover:text-teal-700 font-bold hover:underline"
              >
                + Book an OP Consultation
              </button>
            </div>
          )}
        </div>

        {/* Card 2: Prescriptions Count */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Digital Prescriptions</span>
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
              <FileText className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-slate-900">{prescriptions.length}</div>
            <p className="text-xs text-slate-500 mt-1">Available for print or download</p>
          </div>
          <button
            onClick={() => setActiveView('history')}
            className="mt-4 text-xs font-bold text-teal-600 hover:text-teal-700 flex items-center gap-1"
          >
            <span>View All Records</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Card 3: Total Consultations */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Completed Visits</span>
            <div className="p-2 bg-teal-50 text-teal-600 rounded-xl">
              <Activity className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-slate-900">{pastAppts.length}</div>
            <p className="text-xs text-slate-500 mt-1">Total OP history records</p>
          </div>
          <button
            onClick={() => setActiveView('appointments')}
            className="mt-4 text-xs font-bold text-teal-600 hover:text-teal-700 flex items-center gap-1"
          >
            <span>My Appointments History</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

      {/* Recent Prescriptions Preview Section */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-bold text-slate-900 text-base">Recent Digital Prescriptions</h2>
            <p className="text-xs text-slate-500">Issued by SwasthyaSetu attending specialists</p>
          </div>
          <button
            onClick={() => setActiveView('history')}
            className="text-xs font-bold text-teal-600 hover:text-teal-700 flex items-center gap-1"
          >
            <span>View All</span> <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {prescriptions.length === 0 ? (
          <div className="p-8 text-center text-slate-400 text-xs bg-slate-50 rounded-xl">
            No digital prescriptions recorded yet.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {prescriptions.slice(0, 2).map((rx) => (
              <div
                key={rx.id}
                onClick={() => onSelectRxModal(rx)}
                className="p-4 rounded-xl border border-slate-200 hover:border-teal-400 bg-slate-50/50 hover:bg-teal-50/30 transition-all cursor-pointer flex items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-mono font-bold text-[10px]">
                      {rx.id}
                    </span>
                    <span className="text-[10px] text-slate-400">{formatDateIndian(rx.date)}</span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-xs">{rx.doctorName}</h4>
                  <p className="text-xs text-slate-600 line-clamp-1">Diagnosis: {rx.diagnosis}</p>
                </div>
                <button className="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-bold text-[11px] shrink-0">
                  View Rx
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
