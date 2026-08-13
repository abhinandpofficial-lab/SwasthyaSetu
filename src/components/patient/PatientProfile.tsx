import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { patientService } from '../../services/patientService';
import { Patient } from '../../types';
import { maskGovtId } from '../../utils/formatters';
import { User, Shield, Phone, Mail, MapPin, Heart, Save, CheckCircle2 } from 'lucide-react';

export const PatientProfile: React.FC = () => {
  const { currentUser } = useAuth();
  const { showToast, triggerDataRefresh } = useApp();

  const [patient, setPatient] = useState<Patient | null>(null);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [formData, setFormData] = useState<Partial<Patient>>({});

  useEffect(() => {
    if (!currentUser) return;
    const patientId = currentUser.patientId || 'SS-P-1002';
    patientService.getPatientById(patientId).then((p) => {
      if (p) {
        setPatient(p);
        setFormData(p);
      }
    });
  }, [currentUser]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!patient) return;

    try {
      const updated = await patientService.updatePatient({
        ...patient,
        ...formData,
      } as Patient);

      setPatient(updated);
      setIsEditing(false);
      triggerDataRefresh();
      showToast('Profile updated successfully in web cache', 'success');
    } catch (err: any) {
      showToast(err.message || 'Error updating profile', 'error');
    }
  };

  if (!patient) return null;

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">Patient Profile & Government ID Record</h1>
          <p className="text-xs text-slate-500">Manage personal health profile and emergency contact details</p>
        </div>

        <button
          onClick={() => setIsEditing(!isEditing)}
          className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs transition-colors shadow-2xs"
        >
          {isEditing ? 'Cancel Edit' : 'Edit Profile'}
        </button>
      </div>

      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-xs space-y-6">
        {/* Profile Card Top */}
        <div className="flex items-center gap-4 pb-6 border-b border-slate-100">
          <img
            src={currentUser?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
            alt={patient.name}
            className="w-16 h-16 rounded-2xl object-cover ring-4 ring-teal-500/20"
          />
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-slate-900">{patient.name}</h2>
              <span className="font-mono font-bold text-[10px] bg-teal-50 text-teal-800 border border-teal-200 px-2 py-0.5 rounded-md">
                {patient.id}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              {patient.age} Yrs • {patient.gender} • Blood Group: <span className="font-bold text-rose-600">{patient.bloodGroup}</span>
            </p>
          </div>
        </div>

        {/* Profile Form */}
        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Full Name:</label>
              <input
                type="text"
                disabled={!isEditing}
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-slate-200 disabled:bg-slate-50 disabled:text-slate-600"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Mobile Number:</label>
              <input
                type="text"
                disabled={!isEditing}
                value={formData.mobile || ''}
                onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-slate-200 disabled:bg-slate-50 disabled:text-slate-600"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Email Address:</label>
              <input
                type="email"
                disabled={!isEditing}
                value={formData.email || ''}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-slate-200 disabled:bg-slate-50 disabled:text-slate-600"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Blood Group:</label>
              <select
                disabled={!isEditing}
                value={formData.bloodGroup || 'B+'}
                onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-slate-200 disabled:bg-slate-50 disabled:text-slate-600 font-bold"
              >
                {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map((bg) => (
                  <option key={bg} value={bg}>
                    {bg}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">District:</label>
              <input
                type="text"
                disabled={!isEditing}
                value={formData.district || ''}
                onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-slate-200 disabled:bg-slate-50 disabled:text-slate-600"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">State:</label>
              <input
                type="text"
                disabled={!isEditing}
                value={formData.state || ''}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-slate-200 disabled:bg-slate-50 disabled:text-slate-600"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-slate-700 font-semibold mb-1">Residential Address:</label>
              <input
                type="text"
                disabled={!isEditing}
                value={formData.address || ''}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-slate-200 disabled:bg-slate-50 disabled:text-slate-600"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Emergency Contact Number:</label>
              <input
                type="text"
                disabled={!isEditing}
                value={formData.emergencyContact || ''}
                onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-slate-200 disabled:bg-slate-50 disabled:text-slate-600 font-semibold text-rose-700"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Demo Government ID (Masked):</label>
              <input
                type="text"
                disabled
                value={patient.govtIdMasked}
                className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-100 font-mono text-slate-600 font-bold"
              />
            </div>
          </div>

          {isEditing && (
            <div className="flex justify-end pt-4 border-t border-slate-100">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs transition-colors shadow-md flex items-center gap-1.5"
              >
                <Save className="w-4 h-4" /> Save Profile Changes
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};
