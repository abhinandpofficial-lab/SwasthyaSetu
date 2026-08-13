import {
  initialSettings,
  initialUsers,
  initialDoctors,
  initialPatients,
  initialAppointments,
  initialPrescriptions,
  initialNotifications,
} from '../data/seedData';
import {
  SystemSettings,
  User,
  Doctor,
  Patient,
  Appointment,
  Prescription,
  Notification,
  CacheStats,
} from '../types';

const KEYS = {
  SETTINGS: 'swasthyasetu_settings',
  USERS: 'swasthyasetu_users',
  DOCTORS: 'swasthyasetu_doctors',
  PATIENTS: 'swasthyasetu_patients',
  APPOINTMENTS: 'swasthyasetu_appointments',
  PRESCRIPTIONS: 'swasthyasetu_prescriptions',
  NOTIFICATIONS: 'swasthyasetu_notifications',
  CURRENT_USER: 'swasthyasetu_current_user',
};

class CacheService {
  constructor() {
    this.initCache();
  }

  public initCache(forceReset: boolean = false): void {
    try {
      if (forceReset || !localStorage.getItem(KEYS.SETTINGS)) {
        localStorage.setItem(KEYS.SETTINGS, JSON.stringify(initialSettings));
        localStorage.setItem(KEYS.USERS, JSON.stringify(initialUsers));
        localStorage.setItem(KEYS.DOCTORS, JSON.stringify(initialDoctors));
        localStorage.setItem(KEYS.PATIENTS, JSON.stringify(initialPatients));
        localStorage.setItem(KEYS.APPOINTMENTS, JSON.stringify(initialAppointments));
        localStorage.setItem(KEYS.PRESCRIPTIONS, JSON.stringify(initialPrescriptions));
        localStorage.setItem(KEYS.NOTIFICATIONS, JSON.stringify(initialNotifications));
        
        // Default logged in user: Ananya Nair (Patient)
        if (!localStorage.getItem(KEYS.CURRENT_USER) || forceReset) {
          localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(initialUsers[0]));
        }
      }
    } catch (err) {
      console.error('Error initializing cache:', err);
    }
  }

  public getSettings(): SystemSettings {
    const data = localStorage.getItem(KEYS.SETTINGS);
    return data ? JSON.parse(data) : initialSettings;
  }

  public updateSettings(settings: Partial<SystemSettings>): SystemSettings {
    const current = this.getSettings();
    const updated = { ...current, ...settings };
    localStorage.setItem(KEYS.SETTINGS, JSON.stringify(updated));
    return updated;
  }

  public getUsers(): User[] {
    const data = localStorage.getItem(KEYS.USERS);
    return data ? JSON.parse(data) : initialUsers;
  }

  public getCurrentUser(): User | null {
    const data = localStorage.getItem(KEYS.CURRENT_USER);
    return data ? JSON.parse(data) : initialUsers[0];
  }

  public setCurrentUser(user: User): void {
    localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(user));
  }

  public getDoctors(): Doctor[] {
    const data = localStorage.getItem(KEYS.DOCTORS);
    return data ? JSON.parse(data) : initialDoctors;
  }

  public saveDoctors(doctors: Doctor[]): void {
    localStorage.setItem(KEYS.DOCTORS, JSON.stringify(doctors));
  }

  public getPatients(): Patient[] {
    const data = localStorage.getItem(KEYS.PATIENTS);
    return data ? JSON.parse(data) : initialPatients;
  }

  public savePatients(patients: Patient[]): void {
    localStorage.setItem(KEYS.PATIENTS, JSON.stringify(patients));
  }

  public getAppointments(): Appointment[] {
    const data = localStorage.getItem(KEYS.APPOINTMENTS);
    return data ? JSON.parse(data) : initialAppointments;
  }

  public saveAppointments(appointments: Appointment[]): void {
    localStorage.setItem(KEYS.APPOINTMENTS, JSON.stringify(appointments));
  }

  public getPrescriptions(): Prescription[] {
    const data = localStorage.getItem(KEYS.PRESCRIPTIONS);
    return data ? JSON.parse(data) : initialPrescriptions;
  }

  public savePrescriptions(prescriptions: Prescription[]): void {
    localStorage.setItem(KEYS.PRESCRIPTIONS, JSON.stringify(prescriptions));
  }

  public getNotifications(): Notification[] {
    const data = localStorage.getItem(KEYS.NOTIFICATIONS);
    return data ? JSON.parse(data) : initialNotifications;
  }

  public saveNotifications(notifications: Notification[]): void {
    localStorage.setItem(KEYS.NOTIFICATIONS, JSON.stringify(notifications));
  }

  public getStats(): CacheStats {
    return {
      patientsCount: this.getPatients().length,
      doctorsCount: this.getDoctors().length,
      appointmentsCount: this.getAppointments().length,
      prescriptionsCount: this.getPrescriptions().length,
      notificationsCount: this.getNotifications().length,
      lastUpdated: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    };
  }

  public resetDemoData(): void {
    this.initCache(true);
  }

  public clearAllData(): void {
    Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
  }
}

export const cacheService = new CacheService();
