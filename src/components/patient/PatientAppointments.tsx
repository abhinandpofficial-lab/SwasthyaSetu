import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { appointmentService } from '../../services/appointmentService';
import { Appointment } from '../../types';
import { formatDateIndian } from '../../utils/dateUtils';
import { formatRupee } from '../../utils/formatters';
import {
  Calendar,
  Clock,
  Ticket,
  Filter,
  XCircle,
  RefreshCw,
  Search,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

export const PatientAppointments: React.FC = () => {
  const { currentUser } = useAuth();
  const { showToast, triggerDataRefresh, dataVersion } = useApp();

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  // Reschedule state
  const [rescheduleModalAppt, setRescheduleModalAppt] = useState<Appointment | null>(null);
  const [newDate, setNewDate] = useState<string>('');
  const [newTime, setNewTime] = useState<string>('11:00 AM');

  useEffect(() => {
    if (!currentUser) return;
    const patientId = currentUser.patientId || 'SS-P-1002';

    appointmentService.getPatientAppointments(patientId).then((appts) => {
      setAppointments(appts);
      setLoading(false);
    });
  }, [currentUser, dataVersion]);

  const handleCancelAppointment = async (id: string) => {
    if (confirm('Are you sure you want to cancel this appointment?')) {
      try {
        await appointmentService.updateAppointmentStatus(id, 'Cancelled');
        triggerDataRefresh();
        showToast('Appointment cancelled successfully', 'info');
      } catch (err: any) {
        showToast(err.message || 'Error cancelling appointment', 'error');
      }
    }
  };

  const handleRescheduleSubmit = async () => {
    if (!rescheduleModalAppt || !newDate) return;
    try {
      await appointmentService.rescheduleAppointment(rescheduleModalAppt.id, newDate, newTime);
      setRescheduleModalAppt(null);
      triggerDataRefresh();
      showToast('Appointment rescheduled successfully', 'success');
    } catch (err: any) {
      showToast(err.message || 'Error rescheduling', 'error');
    }
  };

  const filteredAppts = appointments.filter((a) => {
    const matchesFilter = filterStatus === 'All' || a.status === filterStatus;
    const matchesSearch =
      a.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.tokenNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.id.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">My Appointments & Token History</h1>
          <p className="text-xs text-slate-500">Track scheduled OP consultations and token statuses</p>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search doctor or token..."
              className="pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500 w-48"
            />
          </div>

          <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-semibold">
            {['All', 'Upcoming', 'Completed', 'Cancelled'].map((st) => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  filterStatus === st ? 'bg-white text-teal-700 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Appointment Cards List */}
      {filteredAppts.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-slate-100 text-center space-y-3">
          <Calendar className="w-10 h-10 text-slate-300 mx-auto" />
          <p className="text-sm font-semibold text-slate-700">No appointments found</p>
          <p className="text-xs text-slate-400">There are no appointments matching your search filter.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredAppts.map((appt) => {
            const isUpcoming = appt.status === 'Upcoming' || appt.status === 'In Consultation';
            const isCompleted = appt.status === 'Completed';
            const isCancelled = appt.status === 'Cancelled';

            return (
              <div
                key={appt.id}
                className={`bg-white rounded-2xl p-5 border transition-all shadow-2xs ${
                  isUpcoming ? 'border-teal-200 ring-1 ring-teal-500/10' : 'border-slate-100'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono font-bold text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md">
                        {appt.id}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          isUpcoming
                            ? 'bg-teal-50 text-teal-700 border border-teal-200'
                            : isCompleted
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-rose-50 text-rose-700 border border-rose-200'
                        }`}
                      >
                        {appt.status}
                      </span>
                      <span className="text-xs text-slate-400 font-medium">{appt.type}</span>
                    </div>

                    <h3 className="font-bold text-slate-900 text-base">{appt.doctorName}</h3>
                    <p className="text-xs text-teal-600 font-semibold">{appt.doctorSpecialization}</p>

                    <div className="flex items-center gap-4 text-xs text-slate-600 pt-1">
                      <span className="flex items-center gap-1 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" /> {formatDateIndian(appt.date)}
                      </span>
                      <span className="flex items-center gap-1 font-medium">
                        <Clock className="w-3.5 h-3.5 text-slate-400" /> {appt.timeSlot}
                      </span>
                      <span className="font-extrabold text-slate-900">{formatRupee(appt.consultationFee)}</span>
                    </div>
                  </div>

                  {/* Token & Actions */}
                  <div className="flex flex-col items-end gap-3 shrink-0">
                    <div className="bg-teal-50/60 p-3 rounded-xl border border-teal-200 text-center min-w-[100px]">
                      <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block">
                        OPD Token
                      </span>
                      <span className="text-2xl font-black text-teal-700 tracking-wider block">
                        {appt.tokenNumber}
                      </span>
                    </div>

                    {isUpcoming && (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setRescheduleModalAppt(appt);
                            setNewDate(appt.date);
                            setNewTime(appt.timeSlot);
                          }}
                          className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors flex items-center gap-1"
                        >
                          <RefreshCw className="w-3 h-3" /> Reschedule
                        </button>
                        <button
                          onClick={() => handleCancelAppointment(appt.id)}
                          className="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition-colors flex items-center gap-1"
                        >
                          <XCircle className="w-3 h-3" /> Cancel
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Reschedule Modal */}
      {rescheduleModalAppt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <h3 className="font-bold text-slate-900 text-base">Reschedule Appointment</h3>
            <p className="text-xs text-slate-500">Select new date and slot for Dr. {rescheduleModalAppt.doctorName}</p>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">New Date:</label>
                <input
                  type="date"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">New Time Slot:</label>
                <select
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200"
                >
                  {['09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '04:00 PM', '04:30 PM'].map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                onClick={() => setRescheduleModalAppt(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs"
              >
                Cancel
              </button>
              <button
                onClick={handleRescheduleSubmit}
                className="px-4 py-2 rounded-xl bg-teal-600 text-white font-bold text-xs hover:bg-teal-700"
              >
                Confirm Reschedule
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
