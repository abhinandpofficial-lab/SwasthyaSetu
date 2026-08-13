import { cacheService } from './cacheService';
import { delay } from './mockApi';
import { Patient } from '../types';

export const patientService = {
  async getPatients(): Promise<Patient[]> {
    await delay(400);
    return cacheService.getPatients();
  },

  async getPatientById(id: string): Promise<Patient | undefined> {
    await delay(200);
    const patients = cacheService.getPatients();
    return patients.find((p) => p.id === id);
  },

  async updatePatient(patient: Patient): Promise<Patient> {
    await delay(500);
    const patients = cacheService.getPatients();
    const index = patients.findIndex((p) => p.id === patient.id);
    if (index !== -1) {
      patients[index] = patient;
    } else {
      patients.unshift(patient);
    }
    cacheService.savePatients(patients);
    return patient;
  },

  async createPatient(patientData: Omit<Patient, 'id' | 'totalVisits' | 'status'>): Promise<Patient> {
    await delay(600);
    const patients = cacheService.getPatients();
    const newId = `SS-P-${1001 + patients.length}`;
    const newPatient: Patient = {
      ...patientData,
      id: newId,
      status: 'Active',
      totalVisits: 0,
      govtIdMasked: 'XXXX XXXX ' + Math.floor(1000 + Math.random() * 9000),
    };
    patients.unshift(newPatient);
    cacheService.savePatients(patients);
    return newPatient;
  },

  async togglePatientStatus(id: string): Promise<Patient> {
    await delay(400);
    const patients = cacheService.getPatients();
    const patient = patients.find((p) => p.id === id);
    if (!patient) throw new Error('Patient not found');
    patient.status = patient.status === 'Active' ? 'Deactivated' : 'Active';
    cacheService.savePatients(patients);
    return patient;
  },
};
