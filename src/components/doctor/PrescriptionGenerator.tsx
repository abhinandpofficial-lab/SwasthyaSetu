import React, { useState } from 'react';
import { MedicineItem, Prescription } from '../../types';
import { Plus, Trash2, Pill, CheckCircle2, FileText } from 'lucide-react';
import { formatRupee } from '../../utils/formatters';

interface PrescriptionGeneratorProps {
  patientName: string;
  patientAge: number;
  patientGender: string;
  patientMobile: string;
  doctorName: string;
  doctorQualification: string;
  doctorSpecialization: string;
  onGenerate: (data: {
    chiefComplaint: string;
    observations: string;
    diagnosis: string;
    medicines: MedicineItem[];
    advice: string;
    followUpDate?: string;
  }) => void;
}

export const PrescriptionGenerator: React.FC<PrescriptionGeneratorProps> = ({
  patientName,
  patientAge,
  patientGender,
  patientMobile,
  doctorName,
  doctorQualification,
  doctorSpecialization,
  onGenerate,
}) => {
  const [chiefComplaint, setChiefComplaint] = useState<string>('Fever and mild body ache for 2 days');
  const [observations, setObservations] = useState<string>('Temp: 100.1°F, BP: 120/80 mmHg, SpO2: 98%');
  const [diagnosis, setDiagnosis] = useState<string>('Acute Upper Respiratory Infection');
  const [advice, setAdvice] = useState<string>('Adequate rest and hydration. Drink warm fluids.');
  const [followUpDate, setFollowUpDate] = useState<string>('');

  const [medicines, setMedicines] = useState<MedicineItem[]>([
    {
      medicineName: 'Paracetamol 650 mg (Dolo 650)',
      dosage: '1 Tablet',
      frequency: 'Thrice daily (1-1-1)',
      durationDays: 3,
      instructions: 'After food',
    },
    {
      medicineName: 'Cetirizine 10 mg',
      dosage: '1 Tablet',
      frequency: 'Once daily (0-0-1)',
      durationDays: 5,
      instructions: 'At bedtime',
    },
  ]);

  const handleAddMedicine = () => {
    setMedicines([
      ...medicines,
      {
        medicineName: '',
        dosage: '1 Tablet',
        frequency: 'Twice daily (1-0-1)',
        durationDays: 5,
        instructions: 'After food',
      },
    ]);
  };

  const handleRemoveMedicine = (idx: number) => {
    setMedicines(medicines.filter((_, i) => i !== idx));
  };

  const handleMedicineChange = (idx: number, field: keyof MedicineItem, val: any) => {
    const updated = [...medicines];
    updated[idx] = { ...updated[idx], [field]: val };
    setMedicines(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate({
      chiefComplaint,
      observations,
      diagnosis,
      medicines,
      advice,
      followUpDate,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 text-xs text-slate-800">
      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Chief Complaint:</label>
          <input
            type="text"
            required
            value={chiefComplaint}
            onChange={(e) => setChiefComplaint(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-slate-200 bg-white"
            placeholder="e.g. Fever and throat pain"
          />
        </div>

        <div>
          <label className="block font-semibold text-slate-700 mb-1">Clinical Observations / Vitals:</label>
          <input
            type="text"
            value={observations}
            onChange={(e) => setObservations(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-slate-200 bg-white"
            placeholder="Temp, BP, Pulse..."
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block font-semibold text-slate-700 mb-1">Diagnosis:</label>
          <input
            type="text"
            required
            value={diagnosis}
            onChange={(e) => setDiagnosis(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-slate-200 bg-white font-bold text-slate-900"
            placeholder="e.g. Viral Pharyngitis"
          />
        </div>
      </div>

      {/* Medicines Builder */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
            <Pill className="w-4 h-4 text-teal-600" /> Prescribed Medicines ({medicines.length})
          </label>
          <button
            type="button"
            onClick={handleAddMedicine}
            className="px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-700 font-bold transition-colors flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" /> Add Medicine
          </button>
        </div>

        <div className="space-y-3">
          {medicines.map((med, idx) => (
            <div key={idx} className="p-3.5 bg-white rounded-xl border border-slate-200 space-y-2 relative shadow-2xs">
              <div className="grid grid-cols-12 gap-2 items-center">
                <div className="col-span-12 sm:col-span-4">
                  <label className="text-[10px] font-semibold text-slate-400 block mb-0.5">Medicine Name & Strength</label>
                  <input
                    type="text"
                    required
                    value={med.medicineName}
                    onChange={(e) => handleMedicineChange(idx, 'medicineName', e.target.value)}
                    placeholder="e.g. Dolo 650 mg"
                    className="w-full p-2 rounded-lg border border-slate-200 font-bold text-slate-900"
                  />
                </div>

                <div className="col-span-6 sm:col-span-2">
                  <label className="text-[10px] font-semibold text-slate-400 block mb-0.5">Dosage</label>
                  <input
                    type="text"
                    value={med.dosage}
                    onChange={(e) => handleMedicineChange(idx, 'dosage', e.target.value)}
                    placeholder="1 Tablet"
                    className="w-full p-2 rounded-lg border border-slate-200"
                  />
                </div>

                <div className="col-span-6 sm:col-span-3">
                  <label className="text-[10px] font-semibold text-slate-400 block mb-0.5">Frequency</label>
                  <select
                    value={med.frequency}
                    onChange={(e) => handleMedicineChange(idx, 'frequency', e.target.value)}
                    className="w-full p-2 rounded-lg border border-slate-200 font-semibold"
                  >
                    <option value="Once daily (1-0-0)">Once daily (1-0-0)</option>
                    <option value="Twice daily (1-0-1)">Twice daily (1-0-1)</option>
                    <option value="Thrice daily (1-1-1)">Thrice daily (1-1-1)</option>
                    <option value="At bedtime (0-0-1)">At bedtime (0-0-1)</option>
                    <option value="As needed (SOS)">As needed (SOS)</option>
                  </select>
                </div>

                <div className="col-span-6 sm:col-span-2">
                  <label className="text-[10px] font-semibold text-slate-400 block mb-0.5">Duration</label>
                  <div className="flex items-center gap-1">
                    <input
                      type="number"
                      min="1"
                      value={med.durationDays}
                      onChange={(e) => handleMedicineChange(idx, 'durationDays', Number(e.target.value))}
                      className="w-full p-2 rounded-lg border border-slate-200"
                    />
                    <span className="text-[10px] text-slate-500">Days</span>
                  </div>
                </div>

                <div className="col-span-6 sm:col-span-1 text-right pt-3">
                  {medicines.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveMedicine(idx)}
                      className="p-1.5 text-rose-500 hover:text-rose-700 rounded-lg hover:bg-rose-50 transition-colors"
                      title="Remove medicine"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              <div>
                <input
                  type="text"
                  value={med.instructions}
                  onChange={(e) => handleMedicineChange(idx, 'instructions', e.target.value)}
                  placeholder="Instructions (e.g. After food with warm water)"
                  className="w-full p-1.5 text-[11px] rounded-lg border border-slate-100 bg-slate-50 italic"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Advice & Followup */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Doctor Advice / Lifestyle Instructions:</label>
          <textarea
            value={advice}
            onChange={(e) => setAdvice(e.target.value)}
            rows={2}
            className="w-full p-2.5 rounded-xl border border-slate-200"
          />
        </div>

        <div>
          <label className="block font-semibold text-slate-700 mb-1">Next Follow-up Date (Optional):</label>
          <input
            type="date"
            value={followUpDate}
            onChange={(e) => setFollowUpDate(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-slate-200"
          />
        </div>
      </div>

      <div className="flex justify-end pt-4 border-t border-slate-100">
        <button
          type="submit"
          className="px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs transition-colors shadow-md flex items-center gap-2"
        >
          <FileText className="w-4 h-4" />
          <span>Generate Digital Prescription</span>
        </button>
      </div>
    </form>
  );
};
