import React, { useState, useEffect } from 'react';
import { doctorService } from '../../services/doctorService';
import { Doctor } from '../../types';
import { formatRupee } from '../../utils/formatters';
import {
  Search,
  Filter,
  Star,
  Clock,
  Calendar,
  CheckCircle2,
  Stethoscope,
  MapPin,
} from 'lucide-react';

interface DoctorDiscoveryProps {
  onSelectDoctorToBook: (doctorId: string) => void;
}

export const DoctorDiscovery: React.FC<DoctorDiscoveryProps> = ({
  onSelectDoctorToBook,
}) => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedSpec, setSelectedSpec] = useState<string>('All');
  const [availabilityFilter, setAvailabilityFilter] = useState<string>('All');

  useEffect(() => {
    doctorService.getDoctors().then(setDoctors);
  }, []);

  const specializations = [
    'All',
    'General Medicine',
    'Cardiology',
    'Dermatology',
    'Pediatrics',
    'Orthopedics',
    'Gynecology',
    'ENT',
    'Neurology',
  ];

  const filteredDoctors = doctors.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.qualification.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSpec = selectedSpec === 'All' || doc.specialization === selectedSpec;
    const matchesAvail =
      availabilityFilter === 'All' ||
      (availabilityFilter === 'Available' && doc.availabilityStatus === 'Available Today');

    return matchesSearch && matchesSpec && matchesAvail;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">Find Specialist Doctors</h1>
          <p className="text-xs text-slate-500">Discover top clinical consultants in Kozhikode and book OP slots</p>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-xs w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search doctor or specialty..."
            className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl border border-slate-200 bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500"
          />
        </div>
      </div>

      {/* Specialization Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none text-xs font-semibold">
        <span className="text-slate-400 shrink-0 flex items-center gap-1 mr-1">
          <Filter className="w-3.5 h-3.5" /> Specialties:
        </span>
        {specializations.map((spec) => (
          <button
            key={spec}
            onClick={() => setSelectedSpec(spec)}
            className={`px-3 py-1.5 rounded-full shrink-0 transition-all ${
              selectedSpec === spec
                ? 'bg-teal-600 text-white shadow-xs'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
            }`}
          >
            {spec}
          </button>
        ))}
      </div>

      {/* Doctors Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map((doc) => {
          const isAvailable = doc.availabilityStatus === 'Available Today';

          return (
            <div
              key={doc.id}
              className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="relative">
                  <img
                    src={doc.photoUrl}
                    alt={doc.name}
                    className="w-full h-48 rounded-xl object-cover"
                  />
                  <span className="absolute top-2.5 right-2.5 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full text-[10px] font-bold text-slate-800 flex items-center gap-1 shadow-2xs">
                    <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                    {doc.rating}
                  </span>
                </div>

                <div>
                  <h3 className="font-bold text-slate-900 text-base">{doc.name}</h3>
                  <p className="text-xs text-teal-600 font-semibold">{doc.specialization}</p>
                  <p className="text-[11px] text-slate-500 mt-1">{doc.qualification}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{doc.experienceYears} Years Clinical Experience</p>
                </div>

                <div className="pt-2 border-t border-slate-100 space-y-1 text-xs text-slate-600">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{doc.clinicRoom}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span className={isAvailable ? 'text-emerald-600 font-semibold' : 'text-amber-600 font-semibold'}>
                      {doc.availabilityStatus}
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 block font-medium">OP Fee</span>
                  <span className="font-extrabold text-slate-900 text-sm">{formatRupee(doc.consultationFee)}</span>
                </div>

                <button
                  onClick={() => onSelectDoctorToBook(doc.id)}
                  disabled={!isAvailable}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all shadow-xs flex items-center gap-1.5 ${
                    isAvailable
                      ? 'bg-teal-600 hover:bg-teal-700 text-white shadow-teal-600/20'
                      : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Slot</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
