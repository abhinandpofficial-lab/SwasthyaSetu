import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { prescriptionService } from '../../services/prescriptionService';
import { Prescription } from '../../types';
import { formatDateIndian } from '../../utils/dateUtils';
import { FileText, Calendar, Stethoscope, ChevronRight, Activity, Clock } from 'lucide-react';

interface PatientHistoryProps {
  onSelectRxModal: (rx: Prescription) => void;
}

export const PatientHistory: React.FC<PatientHistoryProps> = ({ onSelectRxModal }) => {
  const { currentUser } = useAuth();
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!currentUser) return;
    const patientId = currentUser.patientId || 'SS-P-1002';
    prescriptionService.getPatientPrescriptions(patientId).then((rxs) => {
      setPrescriptions(rxs);
      setLoading(false);
    });
  }, [currentUser]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900">Medical Records & Visit History</h1>
        <p className="text-xs text-slate-500">Timeline of past consultations and digital prescription records</p>
      </div>

      {prescriptions.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-slate-100 text-center space-y-3">
          <FileText className="w-10 h-10 text-slate-300 mx-auto" />
          <p className="text-sm font-semibold text-slate-700">No medical history records yet</p>
        </div>
      ) : (
        <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200">
          {prescriptions.map((rx) => (
            <div key={rx.id} className="relative">
              {/* Timeline Bullet */}
              <div className="absolute -left-6 top-1.5 w-5 h-5 rounded-full bg-teal-600 text-white flex items-center justify-center ring-4 ring-white">
                <Activity className="w-3 h-3" />
              </div>

              <div
                onClick={() => onSelectRxModal(rx)}
                className="bg-white rounded-2xl p-5 border border-slate-100 hover:border-teal-300 shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-wrap items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-[10px] bg-teal-50 text-teal-800 border border-teal-200 px-2 py-0.5 rounded-md">
                      {rx.id}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {formatDateIndian(rx.date)}
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-sm">{rx.doctorName} ({rx.doctorSpecialization})</h3>
                  <p className="text-xs text-slate-700 font-semibold">Diagnosis: {rx.diagnosis}</p>
                  <p className="text-xs text-slate-500 italic">Chief Complaint: {rx.chiefComplaint}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs text-teal-600 font-bold flex items-center gap-1">
                    <span>View Digital Rx</span>
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
