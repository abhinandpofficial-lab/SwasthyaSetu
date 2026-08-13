import { cacheService } from './cacheService';
import { delay } from './mockApi';
import { Prescription } from '../types';

export const prescriptionService = {
  async getPrescriptions(): Promise<Prescription[]> {
    await delay(300);
    return cacheService.getPrescriptions();
  },

  async getPatientPrescriptions(patientId: string): Promise<Prescription[]> {
    await delay(300);
    const rxList = cacheService.getPrescriptions();
    return rxList.filter((p) => p.patientId === patientId);
  },

  async getPrescriptionById(id: string): Promise<Prescription | undefined> {
    await delay(200);
    const rxList = cacheService.getPrescriptions();
    return rxList.find((p) => p.id === id);
  },

  async createPrescription(rxData: Omit<Prescription, 'id'>): Promise<Prescription> {
    await delay(600);
    const rxList = cacheService.getPrescriptions();
    const newId = `RX-2026-${910 + rxList.length}`;
    const newRx: Prescription = {
      ...rxData,
      id: newId,
    };
    rxList.unshift(newRx);
    cacheService.savePrescriptions(rxList);

    // Notify patient about prescription
    const notifications = cacheService.getNotifications();
    notifications.unshift({
      id: `notif-${Date.now()}`,
      userId: rxData.patientId,
      roleTarget: 'patient',
      title: 'Digital Prescription Generated',
      message: `${rxData.doctorName} has issued prescription ${newId} for your recent visit.`,
      type: 'prescription',
      date: new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' }),
      read: false,
    });
    cacheService.saveNotifications(notifications);

    return newRx;
  },
};
