import { cacheService } from './cacheService';
import { delay } from './mockApi';
import { Doctor } from '../types';

export const doctorService = {
  async getDoctors(): Promise<Doctor[]> {
    await delay(400);
    return cacheService.getDoctors();
  },

  async getDoctorById(id: string): Promise<Doctor | undefined> {
    await delay(200);
    const doctors = cacheService.getDoctors();
    return doctors.find((d) => d.id === id);
  },

  async updateDoctorAvailability(id: string, status: 'Available Today' | 'Busy' | 'On Leave'): Promise<Doctor> {
    await delay(300);
    const doctors = cacheService.getDoctors();
    const doc = doctors.find((d) => d.id === id);
    if (!doc) throw new Error('Doctor not found');
    doc.availabilityStatus = status;
    cacheService.saveDoctors(doctors);
    return doc;
  },

  async updateDoctor(doctor: Doctor): Promise<Doctor> {
    await delay(500);
    const doctors = cacheService.getDoctors();
    const index = doctors.findIndex((d) => d.id === doctor.id);
    if (index !== -1) {
      doctors[index] = doctor;
    } else {
      doctors.unshift(doctor);
    }
    cacheService.saveDoctors(doctors);
    return doctor;
  },

  async addDoctor(doctorData: Omit<Doctor, 'id' | 'rating'>): Promise<Doctor> {
    await delay(600);
    const doctors = cacheService.getDoctors();
    const newId = `SS-D-00${doctors.length + 1}`;
    const newDoc: Doctor = {
      ...doctorData,
      id: newId,
      rating: 4.8,
    };
    doctors.unshift(newDoc);
    cacheService.saveDoctors(doctors);
    return newDoc;
  },
};
