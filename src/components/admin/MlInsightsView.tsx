import React, { useState, useEffect } from 'react';
import { appointmentService } from '../../services/appointmentService';
import { notificationService } from '../../services/notificationService';
import { useApp } from '../../context/AppContext';
import { Appointment } from '../../types';
import { formatDateIndian } from '../../utils/dateUtils';
import {
  BrainCircuit,
  AlertTriangle,
  Send,
  CheckCircle2,
  TrendingDown,
  Info,
  Calendar,
  Clock,
  Sparkles,
} from 'lucide-react';

export const MlInsightsView: React.FC = () => {
  const { showToast, triggerDataRefresh, dataVersion } = useApp();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filterRisk, setFilterRisk] = useState<string>('All');

  useEffect(() => {
    appointmentService.getAppointments().then(setAppointments);
  }, [dataVersion]);

  const handleSendReminder = async (appt: Appointment) => {
    try {
      await notificationService.sendNotification({
        userId: appt.patientId,
        roleTarget: 'patient',
        title: 'Appointment Reminder',
        message: `Dear ${appt.patientName}, this is an automated reminder for your appointment with ${appt.doctorName} on ${formatDateIndian(appt.date)} at ${appt.timeSlot}. Token: ${appt.tokenNumber}. Please arrive 10 mins early.`,
        type: 'reminder',
      });

      triggerDataRefresh();
      showToast(`Automated reminder sent to ${appt.patientName} (${appt.patientMobile})`, 'success');
    } catch (err: any) {
      showToast(err.message || 'Error sending reminder', 'error');
    }
  };

  const total = appointments.length;
  const lowRiskList = appointments.filter((a) => a.riskLevel === 'Low');
  const mediumRiskList = appointments.filter((a) => a.riskLevel === 'Medium');
  const highRiskList = appointments.filter((a) => a.riskLevel === 'High');

  const filtered = appointments.filter((a) => {
    if (filterRisk === 'All') return true;
    return a.riskLevel === filterRisk;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-wrap items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold border border-indigo-500/30">
            <BrainCircuit className="w-3.5 h-3.5 text-indigo-400" />
            <span>AI Simulation / Demo Prediction Module</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            AI Appointment Attendance & No-Show Insights
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Simulates Machine Learning model inference (trained on booking lead time, past cancellation history, slot hour, and consultation type) to flag high-risk no-shows and trigger automated reminders.
          </p>
        </div>

        <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 text-xs space-y-1 text-center shrink-0">
          <span className="text-[10px] uppercase font-bold text-slate-300 block">Scored Model Accuracy</span>
          <span className="text-2xl font-black text-indigo-300">88.4%</span>
          <span className="text-[10px] text-slate-400 block">Scikit-Learn Classifier Simulation</span>
        </div>
      </div>

      {/* Risk Metrics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Total Analyzed</div>
          <div className="text-3xl font-extrabold text-slate-900">{total}</div>
          <p className="text-[11px] text-slate-500 mt-1">Appointments in dataset</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-xs">
          <div className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1">Low Risk (0–30%)</div>
          <div className="text-3xl font-extrabold text-emerald-600">{lowRiskList.length}</div>
          <p className="text-[11px] text-slate-500 mt-1">High compliance predicted</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-amber-100 shadow-xs">
          <div className="text-xs font-bold text-amber-600 uppercase tracking-wider mb-1">Medium Risk (31–60%)</div>
          <div className="text-3xl font-extrabold text-amber-600">{mediumRiskList.length}</div>
          <p className="text-[11px] text-slate-500 mt-1">Moderate follow-up needed</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-rose-100 shadow-xs">
          <div className="text-xs font-bold text-rose-600 uppercase tracking-wider mb-1">High Risk (61–100%)</div>
          <div className="text-3xl font-extrabold text-rose-600">{highRiskList.length}</div>
          <p className="text-[11px] text-slate-500 mt-1">Requires immediate reminder</p>
        </div>
      </div>

      {/* Risk Filter Bar */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-semibold">
          {['All', 'High', 'Medium', 'Low'].map((rk) => (
            <button
              key={rk}
              onClick={() => setFilterRisk(rk)}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                filterRisk === rk ? 'bg-white text-slate-900 shadow-2xs font-bold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {rk === 'All' ? 'All Risk Levels' : `${rk} Risk Only`}
            </button>
          ))}
        </div>

        <span className="text-xs text-slate-400 italic hidden sm:inline">
          Showing {filtered.length} appointment predictions
        </span>
      </div>

      {/* AI Predictions Table */}
      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
              <tr>
                <th className="p-4">Appointment / Patient</th>
                <th className="p-4">Doctor & Date</th>
                <th className="p-4">Lead Time</th>
                <th className="p-4">No-Show Probability</th>
                <th className="p-4">AI Recommendation</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
              {filtered.map((appt) => {
                const isHigh = appt.riskLevel === 'High';
                const isMedium = appt.riskLevel === 'Medium';

                return (
                  <tr key={appt.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4">
                      <div className="font-bold text-slate-900 text-sm">{appt.patientName}</div>
                      <div className="text-[11px] text-slate-400">
                        {appt.patientMobile} • Token: <span className="font-mono font-bold text-teal-700">{appt.tokenNumber}</span>
                      </div>
                    </td>

                    <td className="p-4">
                      <div className="font-bold text-slate-800">{appt.doctorName}</div>
                      <div className="text-[11px] text-slate-500">
                        {formatDateIndian(appt.date)} at {appt.timeSlot}
                      </div>
                    </td>

                    <td className="p-4">
                      <span className="font-semibold text-slate-700">{appt.bookingLeadTimeDays} Days Lead Time</span>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-extrabold ${
                            isHigh
                              ? 'bg-rose-50 text-rose-700 border border-rose-200'
                              : isMedium
                              ? 'bg-amber-50 text-amber-700 border border-amber-200'
                              : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          }`}
                        >
                          {appt.noShowProbability}% ({appt.riskLevel} Risk)
                        </span>
                      </div>
                    </td>

                    <td className="p-4 text-slate-600 max-w-xs leading-relaxed">
                      {appt.aiRecommendation}
                    </td>

                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleSendReminder(appt)}
                        className="px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs transition-colors shadow-2xs flex items-center gap-1 ml-auto"
                      >
                        <Send className="w-3.5 h-3.5" /> Send Reminder
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
