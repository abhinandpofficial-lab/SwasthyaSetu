import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { appointmentService } from '../../services/appointmentService';
import { patientService } from '../../services/patientService';
import { doctorService } from '../../services/doctorService';
import { Appointment, Patient, Doctor } from '../../types';
import { formatRupee } from '../../utils/formatters';
import {
  Users,
  Stethoscope,
  Calendar,
  CheckCircle2,
  XCircle,
  TrendingUp,
  BrainCircuit,
  Sliders,
  Activity,
  ArrowRight,
  BarChart3,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from 'recharts';

export const AdminDashboard: React.FC = () => {
  const { setActiveView, dataVersion, setDevModalOpen } = useApp();

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);

  useEffect(() => {
    Promise.all([
      appointmentService.getAppointments(),
      patientService.getPatients(),
      doctorService.getDoctors(),
    ]).then(([appts, pts, docs]) => {
      setAppointments(appts);
      setPatients(pts);
      setDoctors(docs);
    });
  }, [dataVersion]);

  const totalPatientsCount = patients.length;
  const totalDoctorsCount = doctors.length;
  const todayApptsCount = appointments.filter((a) => a.date === '2026-08-13' || a.date.includes('2026-08')).length;
  const completedCount = appointments.filter((a) => a.status === 'Completed').length;
  const cancelledCount = appointments.filter((a) => a.status === 'Cancelled').length;
  const noShowCount = appointments.filter((a) => a.status === 'No Show').length;

  const noShowRate = appointments.length > 0
    ? ((noShowCount / appointments.length) * 100).toFixed(1)
    : '0.0';

  // Chart 1: Donut chart data for appointment status
  const pieData = [
    { name: 'Completed', value: completedCount, color: '#10b981' },
    { name: 'Upcoming', value: appointments.filter((a) => a.status === 'Upcoming').length, color: '#0d9488' },
    { name: 'Cancelled', value: cancelledCount, color: '#f43f5e' },
    { name: 'No Show', value: noShowCount, color: '#f59e0b' },
  ];

  // Chart 2: Doctor Workload Bar Chart
  const doctorWorkloadData = doctors.map((doc) => {
    const docAppts = appointments.filter((a) => a.doctorId === doc.id).length;
    return {
      name: doc.name.replace('Dr. ', ''),
      appointments: docAppts,
    };
  });

  // Chart 3: Daily Appointment Trend Simulation
  const trendData = [
    { day: 'Mon', appointments: 18, completed: 15 },
    { day: 'Tue', appointments: 22, completed: 19 },
    { day: 'Wed', appointments: 24, completed: 21 },
    { day: 'Thu', appointments: 28, completed: 24 },
    { day: 'Fri', appointments: 25, completed: 22 },
    { day: 'Sat', appointments: 19, completed: 17 },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Admin Welcome Header */}
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-teal-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-wrap items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 text-teal-300 text-xs font-semibold border border-teal-500/20">
            <Activity className="w-3.5 h-3.5 text-teal-400" />
            <span>Central Clinic Management Portal</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            SwasthyaSetu Operational Dashboard
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Centralized statistics, doctor workload analytics, and simulated ML no-show risk management.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveView('ai-insights')}
            className="px-5 py-3 rounded-2xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold text-xs transition-all shadow-lg shadow-teal-500/20 flex items-center gap-2"
          >
            <BrainCircuit className="w-4 h-4" />
            <span>AI Risk Predictions</span>
          </button>

          <button
            onClick={() => setDevModalOpen(true)}
            className="px-4 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 transition-colors flex items-center gap-1.5"
          >
            <Sliders className="w-4 h-4 text-amber-400" />
            <span>Cache Controls</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-2xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Total Patients</span>
          <div className="text-2xl font-black text-slate-900 mt-1">{totalPatientsCount}</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-2xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Active Doctors</span>
          <div className="text-2xl font-black text-teal-700 mt-1">{totalDoctorsCount}</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-2xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Total Appointments</span>
          <div className="text-2xl font-black text-slate-900 mt-1">{appointments.length}</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-emerald-100 shadow-2xs">
          <span className="text-[10px] font-bold text-emerald-600 uppercase">Completed Visited</span>
          <div className="text-2xl font-black text-emerald-600 mt-1">{completedCount}</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-rose-100 shadow-2xs">
          <span className="text-[10px] font-bold text-rose-600 uppercase">Cancelled</span>
          <div className="text-2xl font-black text-rose-600 mt-1">{cancelledCount}</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-amber-100 shadow-2xs">
          <span className="text-[10px] font-bold text-amber-600 uppercase">No-Show Rate</span>
          <div className="text-2xl font-black text-amber-600 mt-1">{noShowRate}%</div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Chart 1: Daily Trend */}
        <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Weekly Appointment Trend</h3>
              <p className="text-xs text-slate-400">Total appointments vs completed consultations</p>
            </div>
            <span className="text-xs font-bold text-teal-600 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
              Active OPD Peak
            </span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff', fontSize: '11px' }}
                />
                <Line type="monotone" dataKey="appointments" stroke="#0d9488" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="completed" stroke="#10b981" strokeWidth={2} strokeDasharray="4 4" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Donut Status Distribution */}
        <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-4">
          <div>
            <h3 className="font-bold text-slate-900 text-sm">Appointment Status Distribution</h3>
            <p className="text-xs text-slate-400">Breakdown across all records</p>
          </div>

          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff', fontSize: '11px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-100">
            {pieData.map((item) => (
              <div key={item.name} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-slate-600 text-[11px] font-medium">{item.name}: <strong className="text-slate-900">{item.value}</strong></span>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 3: Doctor Workload */}
        <div className="lg:col-span-12 bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-4">
          <div>
            <h3 className="font-bold text-slate-900 text-sm">Doctor OPD Workload Distribution</h3>
            <p className="text-xs text-slate-400">Total consultations assigned per specialist</p>
          </div>

          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={doctorWorkloadData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff', fontSize: '11px' }}
                />
                <Bar dataKey="appointments" fill="#0d9488" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
