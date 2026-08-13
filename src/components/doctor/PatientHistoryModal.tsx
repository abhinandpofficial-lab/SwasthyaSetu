import React, { useEffect, useState } from 'react';
import { Modal } from '../common/Modal';
import { prescriptionService } from '../../services/prescriptionService';
import { appointmentService } from '../../services/appointmentService';
import { Prescription, Appointment, Patient } from '../../types';
import { formatDateIndian } from '../../utils/dateUtils';
import { FileText, Calendar, Activity, User, Phone, ChevronDown } from 'lucide-react';

interface PatientHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  patient: Patient | null;
}

export const PatientHistoryModal: React.FC<PatientHistoryModalProps> = ({
  isOpen,
  onClose,
  patient,
}) => {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    if (patient && isOpen) {
      Promise.all([
        prescriptionService.getPatientPrescriptions(patient.id),
        appointmentService.getPatientAppointments(patient.id),
      ]).then(([rxs, appts]) => {
        setPrescriptions(rxs);
        setAppointments(appts);
      });
    }
  }, [patient, isOpen]);

  if (!patient) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        <span className="flex items-center gap-2 text-teal-800">
          <User className="w-5 h-5 text-teal-600" /> Patient Clinical History File
        </span>
      }
      subtitle={`Patient ID: ${patient.id} • ${patient.name}`}
      maxWidth="3xl"
    >
      <div className="space-y-6 text-slate-800">
        {/* Patient Vitals Header */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Age / Gender</span>
            <span className="font-bold text-slate-900">{patient.age} Yrs / {patient.gender}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Blood Group</span>
            <span className="font-extrabold text-rose-600">{patient.bloodGroup}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Mobile</span>
            <span className="font-semibold text-slate-800">{patient.mobile}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Emergency Contact</span>
            <span className="font-semibold text-rose-700">{patient.emergencyContact}</span>
          </div>
        </div>

        {/* Timeline Records */}
        <div className="space-y-4">
          <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
            <Activity className="w-4 h-4 text-teal-600" /> Clinical Visit Timeline ({prescriptions.length} Records)
          </h3>

          {prescriptions.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-xs bg-slate-50 rounded-xl">
              No previous digital prescription records found for this patient.
            </div>
          ) : (
            <div className="space-y-3">
              {prescriptions.map((rx) => (
                <div key={rx.id} className="p-4 bg-white rounded-xl border border-slate-200 text-xs space-y-2">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="font-bold text-slate-900">{rx.doctorName} ({rx.doctorSpecialization})</span>
                    <span className="text-slate-400 font-medium">{formatDateIndian(rx.date)}</span>
                  </div>

                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Diagnosis</span>
                    <p className="font-bold text-teal-800">{rx.diagnosis}</p>
                  </div>

                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Prescribed Medicines</span>
                    <p className="text-slate-700">
                      {rx.medicines.map((m) => `${m.medicineName} (${m.frequency})`).join(', ')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};
