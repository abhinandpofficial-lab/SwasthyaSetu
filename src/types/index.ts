export type UserRole = 'patient' | 'doctor' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatarUrl?: string;
  mobile: string;
  patientId?: string;
  doctorId?: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  mobile: string;
  email: string;
  bloodGroup: string;
  address: string;
  district: string;
  state: string;
  emergencyContact: string;
  govtIdMasked: string;
  status: 'Active' | 'Deactivated';
  lastVisit?: string;
  totalVisits: number;
}

export interface Doctor {
  id: string;
  name: string;
  qualification: string;
  specialization: string;
  experienceYears: number;
  rating: number;
  consultationFee: number;
  followUpFee: number;
  availabilityStatus: 'Available Today' | 'Busy' | 'On Leave';
  photoUrl: string;
  phone: string;
  email: string;
  clinicRoom: string;
  scheduleSlots: string[];
}

export type AppointmentStatus = 'Upcoming' | 'In Consultation' | 'Completed' | 'Cancelled' | 'No Show';

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientAge: number;
  patientGender: string;
  patientMobile: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialization: string;
  date: string; // YYYY-MM-DD or formatted Indian date
  timeSlot: string;
  tokenNumber: string;
  type: 'OP Consultation' | 'Follow-up';
  status: AppointmentStatus;
  consultationFee: number;
  paymentStatus: 'Paid – Demo Transaction' | 'Pending' | 'Waived';
  noShowProbability: number; // 0-100 percentage
  riskLevel: 'Low' | 'Medium' | 'High';
  aiRecommendation: string;
  bookingLeadTimeDays: number;
  cancellationCountHistory: number;
  previousAttendancePct: number;
  createdAt: string;
  symptomsNote?: string;
}

export interface MedicineItem {
  medicineName: string;
  dosage: string;
  frequency: string; // e.g. "Twice daily (1-0-1)", "Once daily", "Thrice daily"
  durationDays: number;
  instructions: string; // e.g. "After food", "Before sleep"
}

export interface Prescription {
  id: string;
  appointmentId: string;
  patientId: string;
  patientName: string;
  patientAge: number;
  patientGender: string;
  patientMobile: string;
  doctorId: string;
  doctorName: string;
  doctorQualification: string;
  doctorSpecialization: string;
  date: string;
  chiefComplaint: string;
  observations: string;
  diagnosis: string;
  medicines: MedicineItem[];
  advice: string;
  followUpDate?: string;
}

export interface Notification {
  id: string;
  userId: string;
  roleTarget: 'all' | 'patient' | 'doctor' | 'admin';
  title: string;
  message: string;
  type: 'appointment' | 'prescription' | 'reminder' | 'schedule' | 'ai_alert' | 'system';
  date: string;
  read: boolean;
}

export interface SystemSettings {
  clinicName: string;
  tagline: string;
  address: string;
  district: string;
  state: string;
  phone: string;
  email: string;
  timings: string;
  tokenPrefix: string;
  simulationDelayMs: number;
  forceErrorMode: boolean;
}

export interface CacheStats {
  patientsCount: number;
  doctorsCount: number;
  appointmentsCount: number;
  prescriptionsCount: number;
  notificationsCount: number;
  lastUpdated: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
}
