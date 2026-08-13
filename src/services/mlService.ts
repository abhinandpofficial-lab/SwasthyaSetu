import { Appointment } from '../types';

export interface MlPredictionResult {
  probability: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  recommendation: string;
  factors: {
    leadTimeImpact: string;
    attendanceImpact: string;
    typeImpact: string;
  };
}

export const mlService = {
  predictNoShow(params: {
    leadTimeDays: number;
    previousNoShows: number;
    previousAttendancePct: number;
    type: 'OP Consultation' | 'Follow-up';
    timeSlot: string;
  }): MlPredictionResult {
    let score = 15; // baseline no-show probability

    // Factor 1: Lead Time
    if (params.leadTimeDays > 7) {
      score += 25;
    } else if (params.leadTimeDays > 3) {
      score += 15;
    } else if (params.leadTimeDays === 0) {
      score -= 5;
    }

    // Factor 2: Previous No-shows & Attendance
    if (params.previousNoShows > 0) {
      score += params.previousNoShows * 20;
    }
    if (params.previousAttendancePct < 60) {
      score += 20;
    } else if (params.previousAttendancePct > 90) {
      score -= 10;
    }

    // Factor 3: Type & Slot
    if (params.type === 'Follow-up') {
      score -= 10; // Follow-ups have higher compliance
    }
    if (params.timeSlot.includes('04:') || params.timeSlot.includes('05:')) {
      score += 5; // Late afternoon slots have slightly higher drop-off
    }

    // Clamp between 5% and 95%
    const probability = Math.min(Math.max(Math.round(score), 5), 95);

    let riskLevel: 'Low' | 'Medium' | 'High' = 'Low';
    let recommendation = 'Standard reminder via app notification';

    if (probability > 60) {
      riskLevel = 'High';
      recommendation = 'High Risk: Direct phone call verification & 24h SMS reminder recommended';
    } else if (probability > 30) {
      riskLevel = 'Medium';
      recommendation = 'Medium Risk: Send automated WhatsApp / SMS confirmation 12 hours prior';
    } else {
      riskLevel = 'Low';
      recommendation = 'Low Risk: Regular push notification 2 hours prior to scheduled slot';
    }

    return {
      probability,
      riskLevel,
      recommendation,
      factors: {
        leadTimeImpact: `${params.leadTimeDays} days lead time (${params.leadTimeDays > 5 ? 'High risk factor' : 'Normal'})`,
        attendanceImpact: `Past attendance: ${params.previousAttendancePct}% with ${params.previousNoShows} past no-shows`,
        typeImpact: `${params.type} slot`,
      },
    };
  },

  predictAppointmentNoShow(appointment: Partial<Appointment>): MlPredictionResult {
    const leadTimeDays = appointment.bookingLeadTimeDays ?? 2;
    const previousNoShows = appointment.cancellationCountHistory ?? 0;
    const previousAttendancePct = appointment.previousAttendancePct ?? 85;
    const type = appointment.type ?? 'OP Consultation';
    const timeSlot = appointment.timeSlot ?? '10:00 AM';

    return this.predictNoShow({
      leadTimeDays,
      previousNoShows,
      previousAttendancePct,
      type,
      timeSlot,
    });
  },
};
