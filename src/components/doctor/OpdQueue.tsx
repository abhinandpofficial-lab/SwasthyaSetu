import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { appointmentService } from '../../services/appointmentService';
import { patientService } from '../../services/patientService';
import { prescriptionService } from '../../services/prescriptionService';
import { Appointment, Patient, Prescription } from '../../types';
import { PatientHistoryModal } from './PatientHistoryModal';
import { PrescriptionGenerator } from './PrescriptionGenerator';
import { Modal } from '../common/Modal';
import {
  Ticket,
  User,
  Clock,
  CheckCircle2,
  XCircle,
  PlayCircle,
  FileText,
  Activity,
  AlertCircle,
  Stethoscope,
} from 'lucide-react';

export const OpdQueue: React.FC = () => {
  const { currentUser } = useAuth();
  const { showToast, triggerDataRefresh, dataVersion } = useApp();

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [selectedPatientForHistory, setSelectedPatientForHistory] = useState<Patient | null>(null);

  // Consultation active state
  const [activeApptForConsultation, setActiveApptForConsultation] = useState<Appointment | null>(null);

  useEffect(() => {
    const docId = currentUser?.doctorId || 'SS-D-001';
    appointmentService.getDoctorAppointments(docId).then(setAppointments);
  }, [currentUser, dataVersion]);

  const handleStartConsultation = async (appt: Appointment) => {
    try {
      await appointmentService.updateAppointmentStatus(appt.id, 'In Consultation');
      setActiveApptForConsultation(appt);
      triggerDataRefresh();
      showToast(`Started OP consultation for Token ${appt.tokenNumber} (${appt.patientName})`, 'info');
    } catch (err: any) {
      showToast(err.message || 'Error updating status', 'error');
    }
  };

  const handleCompleteConsultation = async (id: string) => {
    try {
      await appointmentService.updateAppointmentStatus(id, 'Completed');
      setActiveApptForConsultation(null);
      triggerDataRefresh();
      showToast('Consultation marked as Completed!', 'success');
    } catch (err: any) {
      showToast(err.message || 'Error completing consultation', 'error');
    }
  };

  const handleMarkNoShow = async (id: string) => {
    if (confirm('Mark this patient as No Show for today?')) {
      try {
        await appointmentService.updateAppointmentStatus(id, 'No Show');
        triggerDataRefresh();
        showToast('Appointment marked as No Show', 'warning');
      } catch (err: any) {
        showToast(err.message || 'Error marking no show', 'error');
      }
    }
  };

  const handleOpenPatientHistory = async (patientId: string) => {
    const p = await patientService.getPatientById(patientId);
    if (p) {
      setSelectedPatientForHistory(p);
    } else {
      setSelectedPatientForHistory({
        id: patientId,
        name: 'Patient Record',
        age: 30,
        gender: 'Female',
        mobile: '+91 98765 43210',
        email: 'patient@demo.com',
        bloodGroup: 'B+',
        address: 'Kozhikode, Kerala',
        district: 'Kozhikode',
        state: 'Kerala',
        emergencyContact: '+91 98765 88888',
        govtIdMasked: 'XXXX XXXX 8832',
        status: 'Active',
        totalVisits: 3,
      });
    }
  };

  const handleGeneratePrescriptionSubmit = async (data: any) => {
    if (!activeApptForConsultation) return;

    try {
      await prescriptionService.createPrescription({
        appointmentId: activeApptForConsultation.id,
        patientId: activeApptForConsultation.patientId,
        patientName: activeApptForConsultation.patientName,
        patientAge: activeApptForConsultation.patientAge,
        patientGender: activeApptForConsultation.patientGender,
        patientMobile: activeApptForConsultation.patientMobile,
        doctorId: currentUser?.doctorId || 'SS-D-001',
        doctorName: currentUser?.name || 'Dr. Anjali Menon',
        doctorQualification: 'MBBS, MD (General Medicine)',
        doctorSpecialization: activeApptForConsultation.doctorSpecialization,
        date: new Date().toISOString().split('T')[0],
        ...data,
      });

      await appointmentService.updateAppointmentStatus(activeApptForConsultation.id, 'Completed');
      setActiveApptForConsultation(null);
      triggerDataRefresh();
      showToast('Prescription generated & consultation marked completed!', 'success');
    } catch (err: any) {
      showToast(err.message || 'Error generating prescription', 'error');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">Today's Live OPD Queue</h1>
          <p className="text-xs text-slate-500">
            Real-time patient tokens for {currentUser?.name || 'Dr. Anjali Menon'} ({appointments.length} Total Patients Today)
          </p>
        </div>
      </div>

      {/* OPD Table / Queue List */}
      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
              <tr>
                <th className="p-4">Token</th>
                <th className="p-4">Patient Details</th>
                <th className="p-4">Time Slot</th>
                <th className="p-4">Type</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Consultation Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
              {appointments.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">
                    No OPD tokens scheduled for today.
                  </td>
                </tr>
              ) : (
                appointments.map((appt) => {
                  const isCompleted = appt.status === 'Completed';
                  const isInConsultation = appt.status === 'In Consultation';
                  const isNoShow = appt.status === 'No Show';
                  const isUpcoming = appt.status === 'Upcoming';

                  return (
                    <tr
                      key={appt.id}
                      className={`hover:bg-slate-50/80 transition-colors ${
                        isInConsultation ? 'bg-teal-50/40 font-semibold' : ''
                      }`}
                    >
                      <td className="p-4">
                        <span className="font-mono font-black text-sm text-teal-700 bg-teal-50 border border-teal-200 px-2.5 py-1 rounded-xl">
                          {appt.tokenNumber}
                        </span>
                      </td>

                      <td className="p-4">
                        <div className="font-bold text-slate-900 text-sm">{appt.patientName}</div>
                        <div className="text-[11px] text-slate-400">
                          {appt.patientAge} Yrs / {appt.patientGender} • {appt.patientMobile}
                        </div>
                      </td>

                      <td className="p-4 text-slate-600 font-semibold">{appt.timeSlot}</td>

                      <td className="p-4">
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-semibold text-[10px]">
                          {appt.type}
                        </span>
                      </td>

                      <td className="p-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            isInConsultation
                              ? 'bg-amber-100 text-amber-800 border border-amber-300 animate-pulse'
                              : isCompleted
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : isNoShow
                              ? 'bg-rose-50 text-rose-700 border border-rose-200'
                              : 'bg-teal-50 text-teal-700 border border-teal-200'
                          }`}
                        >
                          {appt.status}
                        </span>
                      </td>

                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleOpenPatientHistory(appt.patientId)}
                            className="p-2 text-slate-500 hover:text-teal-700 hover:bg-slate-100 rounded-xl transition-colors"
                            title="View Clinical History"
                          >
                            <FileText className="w-4 h-4" />
                          </button>

                          {isUpcoming && (
                            <button
                              onClick={() => handleStartConsultation(appt)}
                              className="px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs transition-colors shadow-2xs flex items-center gap-1"
                            >
                              <PlayCircle className="w-3.5 h-3.5" /> Start Consult
                            </button>
                          )}

                          {isInConsultation && (
                            <button
                              onClick={() => setActiveApptForConsultation(appt)}
                              className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs transition-colors shadow-2xs flex items-center gap-1"
                            >
                              <Stethoscope className="w-3.5 h-3.5" /> Resume Consult
                            </button>
                          )}

                          {(isUpcoming || isInConsultation) && (
                            <button
                              onClick={() => handleMarkNoShow(appt.id)}
                              className="px-2.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs transition-colors"
                              title="Mark No Show"
                            >
                              No Show
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Patient History Modal */}
      <PatientHistoryModal
        isOpen={!!selectedPatientForHistory}
        onClose={() => setSelectedPatientForHistory(null)}
        patient={selectedPatientForHistory}
      />

      {/* Live Consultation Modal with Prescription Generator */}
      {activeApptForConsultation && (
        <Modal
          isOpen={!!activeApptForConsultation}
          onClose={() => setActiveApptForConsultation(null)}
          title={
            <span className="flex items-center gap-2 text-teal-800">
              <Stethoscope className="w-5 h-5 text-teal-600" /> Active OP Consultation Workspace
            </span>
          }
          subtitle={`Token: ${activeApptForConsultation.tokenNumber} • Patient: ${activeApptForConsultation.patientName}`}
          maxWidth="4xl"
        >
          <div className="space-y-6">
            <div className="bg-teal-50 p-4 rounded-xl border border-teal-200 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div>
                <span className="font-bold text-slate-900 text-sm">{activeApptForConsultation.patientName}</span>
                <span className="text-slate-500 ml-2">
                  ({activeApptForConsultation.patientAge} Yrs / {activeApptForConsultation.patientGender})
                </span>
                <p className="text-teal-700 font-medium mt-0.5">Mobile: {activeApptForConsultation.patientMobile}</p>
              </div>

              <button
                onClick={() => handleOpenPatientHistory(activeApptForConsultation.patientId)}
                className="px-3 py-1.5 rounded-xl bg-white text-teal-700 font-bold border border-teal-200 hover:bg-teal-100 text-xs"
              >
                View History Timeline
              </button>
            </div>

            {/* Prescription Generator Form */}
            <PrescriptionGenerator
              patientName={activeApptForConsultation.patientName}
              patientAge={activeApptForConsultation.patientAge}
              patientGender={activeApptForConsultation.patientGender}
              patientMobile={activeApptForConsultation.patientMobile}
              doctorName={currentUser?.name || 'Dr. Anjali Menon'}
              doctorQualification="MBBS, MD (General Medicine)"
              doctorSpecialization={activeApptForConsultation.doctorSpecialization}
              onGenerate={handleGeneratePrescriptionSubmit}
            />
          </div>
        </Modal>
      )}
    </div>
  );
};
