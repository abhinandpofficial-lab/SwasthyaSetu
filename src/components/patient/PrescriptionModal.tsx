import React from 'react';
import { Modal } from '../common/Modal';
import { Prescription } from '../../types';
import { formatDateIndian } from '../../utils/dateUtils';
import { FileText, Printer, Download, Pill, Stethoscope, Building2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface PrescriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  prescription: Prescription | null;
}

export const PrescriptionModal: React.FC<PrescriptionModalProps> = ({
  isOpen,
  onClose,
  prescription,
}) => {
  const { showToast } = useApp();

  if (!prescription) return null;

  const handlePrint = () => {
    window.print();
    showToast('Sent digital prescription to browser print queue', 'info');
  };

  const handleDownloadPdf = () => {
    showToast('Downloading demo digital prescription PDF...', 'success');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        <span className="flex items-center gap-2 text-teal-800">
          <FileText className="w-5 h-5 text-teal-600" /> Digital Prescription Slip
        </span>
      }
      subtitle={`Rx Reference: ${prescription.id}`}
      maxWidth="3xl"
    >
      <div className="space-y-6 text-slate-800 printable-rx">
        {/* Prescription Paper Container */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
          
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between border-b border-slate-200 pb-6 gap-4">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-teal-600 text-white font-extrabold flex items-center justify-center text-lg">
                  S
                </div>
                <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
                  Swasthya<span className="text-teal-600">Setu</span>
                </h1>
              </div>
              <p className="text-xs font-semibold text-slate-500 mt-0.5">
                Multispeciality Clinic • Kozhikode, Kerala
              </p>
              <p className="text-[10px] text-slate-400">Civil Station Road • Ph: +91 98470 12345</p>
            </div>

            <div className="text-right space-y-0.5">
              <h2 className="font-bold text-slate-900 text-sm">{prescription.doctorName}</h2>
              <p className="text-xs font-semibold text-teal-700">{prescription.doctorQualification}</p>
              <p className="text-[11px] text-slate-500">{prescription.doctorSpecialization}</p>
            </div>
          </div>

          {/* Patient Details Bar */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Patient Name</span>
              <span className="font-bold text-slate-900">{prescription.patientName}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Age / Gender</span>
              <span className="font-semibold text-slate-800">{prescription.patientAge} Yrs / {prescription.patientGender}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Prescription Date</span>
              <span className="font-semibold text-slate-800">{formatDateIndian(prescription.date)}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Prescription ID</span>
              <span className="font-mono font-bold text-teal-700">{prescription.id}</span>
            </div>
          </div>

          {/* Clinical Symptoms & Diagnosis */}
          <div className="grid sm:grid-cols-2 gap-4 text-xs">
            <div className="p-3 bg-teal-50/40 rounded-xl border border-teal-100">
              <span className="font-bold text-teal-900 block mb-1">Chief Complaint & Observations:</span>
              <p className="text-slate-700">{prescription.chiefComplaint}</p>
              {prescription.observations && (
                <p className="text-slate-500 text-[11px] mt-1 italic">{prescription.observations}</p>
              )}
            </div>

            <div className="p-3 bg-emerald-50/40 rounded-xl border border-emerald-100">
              <span className="font-bold text-emerald-900 block mb-1">Clinical Diagnosis:</span>
              <p className="font-semibold text-slate-800">{prescription.diagnosis}</p>
            </div>
          </div>

          {/* Rx Medicines Table */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 font-bold text-slate-900 text-xs text-teal-700">
              <Pill className="w-4 h-4 text-teal-600" />
              <span>Rx Prescribed Medicines</span>
            </div>

            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold">
                  <tr>
                    <th className="p-2.5">Medicine Name</th>
                    <th className="p-2.5">Dosage</th>
                    <th className="p-2.5">Frequency</th>
                    <th className="p-2.5">Duration</th>
                    <th className="p-2.5">Instructions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                  {prescription.medicines.map((m, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50">
                      <td className="p-2.5 font-bold text-slate-900">{m.medicineName}</td>
                      <td className="p-2.5">{m.dosage}</td>
                      <td className="p-2.5 text-teal-700 font-semibold">{m.frequency}</td>
                      <td className="p-2.5">{m.durationDays} Days</td>
                      <td className="p-2.5 text-slate-500 italic">{m.instructions}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Doctor Advice & Follow-Up */}
          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-start justify-between gap-4 text-xs">
            <div className="space-y-1 max-w-md">
              <span className="font-bold text-slate-900 block">General Medical Advice:</span>
              <p className="text-slate-600 italic leading-relaxed">{prescription.advice}</p>
              {prescription.followUpDate && (
                <p className="text-teal-700 font-semibold pt-1">
                  Suggested Follow-up Date: {formatDateIndian(prescription.followUpDate)}
                </p>
              )}
            </div>

            <div className="text-right pt-6 shrink-0">
              <div className="w-28 border-b border-slate-300 mb-1 ml-auto" />
              <p className="font-bold text-slate-900">{prescription.doctorName}</p>
              <p className="text-[10px] text-slate-400">Digitally Signed Doctor Seal</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-2">
          <p className="text-[10px] text-slate-400 italic">
            This digital prescription is generated by SwasthyaSetu simulated portal.
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors flex items-center gap-1.5"
            >
              <Printer className="w-4 h-4" /> Print
            </button>
            <button
              onClick={handleDownloadPdf}
              className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs transition-colors shadow-sm flex items-center gap-1.5"
            >
              <Download className="w-4 h-4" /> Download Demo PDF
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
