import React, { useState, useEffect } from 'react';
import { patientService } from '../../services/patientService';
import { Patient } from '../../types';
import { useApp } from '../../context/AppContext';
import { Search, Users, Phone, Mail, MapPin, UserX, UserCheck, Shield } from 'lucide-react';

export const PatientManagement: React.FC = () => {
  const { showToast, triggerDataRefresh, dataVersion } = useApp();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');

  useEffect(() => {
    patientService.getPatients().then(setPatients);
  }, [dataVersion]);

  const handleToggleStatus = async (id: string) => {
    try {
      const updated = await patientService.togglePatientStatus(id);
      triggerDataRefresh();
      showToast(`Patient account marked ${updated.status}`, 'info');
    } catch (err: any) {
      showToast(err.message || 'Error updating status', 'error');
    }
  };

  const filteredPatients = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.mobile.includes(searchTerm)
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">Patient Directory & Registration Master</h1>
          <p className="text-xs text-slate-500">Manage registered clinic patients and account statuses</p>
        </div>

        <div className="relative max-w-xs w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search name, ID or mobile..."
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
              <tr>
                <th className="p-4">Patient ID / Name</th>
                <th className="p-4">Demographics</th>
                <th className="p-4">Contact & Address</th>
                <th className="p-4">Blood Group</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
              {filteredPatients.map((pt) => {
                const isActive = pt.status === 'Active';
                return (
                  <tr key={pt.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4">
                      <div className="font-mono font-bold text-teal-700 text-[11px]">{pt.id}</div>
                      <div className="font-bold text-slate-900 text-sm">{pt.name}</div>
                    </td>

                    <td className="p-4">
                      <span>{pt.age} Yrs / {pt.gender}</span>
                    </td>

                    <td className="p-4">
                      <div>{pt.mobile}</div>
                      <div className="text-[11px] text-slate-400">{pt.address}, {pt.district}</div>
                    </td>

                    <td className="p-4">
                      <span className="font-extrabold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-200">
                        {pt.bloodGroup}
                      </span>
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          isActive
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-rose-50 text-rose-700 border border-rose-200'
                        }`}
                      >
                        {pt.status}
                      </span>
                    </td>

                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleToggleStatus(pt.id)}
                        className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-colors shadow-2xs ${
                          isActive
                            ? 'bg-rose-50 hover:bg-rose-100 text-rose-700'
                            : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700'
                        }`}
                      >
                        {isActive ? 'Deactivate' : 'Activate'}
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
