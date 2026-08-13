import { cacheService } from './cacheService';
import { mlService } from './mlService';
import { delay } from './mockApi';
import { Appointment, AppointmentStatus } from '../types';

export const appointmentService = {
  async getAppointments(): Promise<Appointment[]> {
    await delay(400);
    return cacheService.getAppointments();
  },

  async getAppointmentById(id: string): Promise<Appointment | undefined> {
    await delay(200);
    const appointments = cacheService.getAppointments();
    return appointments.find((a) => a.id === id);
  },

  async getPatientAppointments(patientId: string): Promise<Appointment[]> {
    await delay(300);
    const appointments = cacheService.getAppointments();
    return appointments.filter((a) => a.patientId === patientId);
  },

  async getDoctorAppointments(doctorId: string, date?: string): Promise<Appointment[]> {
    await delay(300);
    const appointments = cacheService.getAppointments();
    return appointments.filter((a) => {
      const docMatch = a.doctorId === doctorId;
      if (!date) return docMatch;
      return docMatch && a.date === date;
    });
  },

  async bookAppointment(params: {
    patientId: string;
    patientName: string;
    patientAge: number;
    patientGender: string;
    patientMobile: string;
    doctorId: string;
    doctorName: string;
    doctorSpecialization: string;
    date: string;
    timeSlot: string;
    type: 'OP Consultation' | 'Follow-up';
    consultationFee: number;
    symptomsNote?: string;
  }): Promise<Appointment> {
    await delay(800); // realistic delay for reservation & token generation

    const appointments = cacheService.getAppointments();
    
    // Generate Token Number (e.g., A-025 based on doctor specialization prefix)
    const specPrefix = params.doctorSpecialization.substring(0, 1).toUpperCase();
    const sameDayDocAppts = appointments.filter(
      (a) => a.doctorId === params.doctorId && a.date === params.date
    );
    const tokenSeq = String(sameDayDocAppts.length + 25).padStart(3, '0');
    const tokenNumber = `${specPrefix}-${tokenSeq}`;

    // Compute Lead time in days
    const today = new Date();
    const apptDate = new Date(params.date);
    const diffTime = Math.abs(apptDate.getTime() - today.getTime());
    const leadTimeDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    // Run Simulated ML No-Show Prediction
    const prediction = mlService.predictNoShow({
      leadTimeDays,
      previousNoShows: 0,
      previousAttendancePct: 90,
      type: params.type,
      timeSlot: params.timeSlot,
    });

    const newId = `SS-2026-00${appointments.length + 130}`;
    const newAppointment: Appointment = {
      id: newId,
      patientId: params.patientId,
      patientName: params.patientName,
      patientAge: params.patientAge,
      patientGender: params.patientGender,
      patientMobile: params.patientMobile,
      doctorId: params.doctorId,
      doctorName: params.doctorName,
      doctorSpecialization: params.doctorSpecialization,
      date: params.date,
      timeSlot: params.timeSlot,
      tokenNumber,
      type: params.type,
      status: 'Upcoming',
      consultationFee: params.consultationFee,
      paymentStatus: 'Paid – Demo Transaction',
      noShowProbability: prediction.probability,
      riskLevel: prediction.riskLevel,
      aiRecommendation: prediction.recommendation,
      bookingLeadTimeDays: leadTimeDays,
      cancellationCountHistory: 0,
      previousAttendancePct: 90,
      createdAt: new Date().toISOString().split('T')[0],
      symptomsNote: params.symptomsNote || 'Routine OPD consultation',
    };

    appointments.unshift(newAppointment);
    cacheService.saveAppointments(appointments);

    // Save automatic notification to user
    const notifications = cacheService.getNotifications();
    notifications.unshift({
      id: `notif-${Date.now()}`,
      userId: params.patientId,
      roleTarget: 'patient',
      title: 'Appointment Confirmed',
      message: `Your ${params.type} with ${params.doctorName} is confirmed for ${params.date} at ${params.timeSlot}. Token: ${tokenNumber}.`,
      type: 'appointment',
      date: new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' }),
      read: false,
    });
    cacheService.saveNotifications(notifications);

    return newAppointment;
  },

  async updateAppointmentStatus(id: string, status: AppointmentStatus): Promise<Appointment> {
    await delay(400);
    const appointments = cacheService.getAppointments();
    const appt = appointments.find((a) => a.id === id);
    if (!appt) throw new Error('Appointment not found');

    appt.status = status;
    cacheService.saveAppointments(appointments);

    // If completed or cancelled, notify patient
    if (status === 'Cancelled' || status === 'Completed') {
      const notifications = cacheService.getNotifications();
      notifications.unshift({
        id: `notif-${Date.now()}`,
        userId: appt.patientId,
        roleTarget: 'patient',
        title: status === 'Cancelled' ? 'Appointment Cancelled' : 'Consultation Completed',
        message: status === 'Cancelled' 
          ? `Your appointment (${appt.id}) with ${appt.doctorName} on ${appt.date} was cancelled.` 
          : `Your consultation with ${appt.doctorName} has been completed. Check your dashboard for prescription details.`,
        type: 'appointment',
        date: new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' }),
        read: false,
      });
      cacheService.saveNotifications(notifications);
    }

    return appt;
  },

  async rescheduleAppointment(id: string, newDate: string, newTimeSlot: string): Promise<Appointment> {
    await delay(600);
    const appointments = cacheService.getAppointments();
    const appt = appointments.find((a) => a.id === id);
    if (!appt) throw new Error('Appointment not found');

    appt.date = newDate;
    appt.timeSlot = newTimeSlot;
    appt.status = 'Upcoming';
    cacheService.saveAppointments(appointments);

    const notifications = cacheService.getNotifications();
    notifications.unshift({
      id: `notif-${Date.now()}`,
      userId: appt.patientId,
      roleTarget: 'patient',
      title: 'Appointment Rescheduled',
      message: `Your appointment with ${appt.doctorName} is now rescheduled to ${newDate} at ${newTimeSlot}. Token: ${appt.tokenNumber}.`,
      type: 'appointment',
      date: new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' }),
      read: false,
    });
    cacheService.saveNotifications(notifications);

    return appt;
  },
};
