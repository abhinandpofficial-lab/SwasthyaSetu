import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { doctorService } from '../../services/doctorService';
import { appointmentService } from '../../services/appointmentService';
import { Doctor, Appointment } from '../../types';
import { formatRupee } from '../../utils/formatters';
import { formatDateIndian, getTodayDateString, getTomorrowDateString } from '../../utils/dateUtils';
import {
  Calendar,
  Clock,
  User,
  Stethoscope,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sparkles,
  Ticket,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';

interface BookAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedDoctorId?: string;
  onSuccess?: (appointment: Appointment) => void;
}

export const BookAppointmentModal: React.FC<BookAppointmentModalProps> = ({
  isOpen,
  onClose,
  preselectedDoctorId,
  onSuccess,
}) => {
  const { currentUser } = useAuth();
  const { showToast, triggerDataRefresh } = useApp();

  const [step, setStep] = useState<number>(1);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>(getTodayDateString());
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('10:30 AM');
  const [consultationType, setConsultationType] = useState<'OP Consultation' | 'Follow-up'>('OP Consultation');
  const [symptomsNote, setSymptomsNote] = useState<string>('');

  // Booking loader sequence
  const [isBooking, setIsBooking] = useState<boolean>(false);
  const [loadingStepText, setLoadingStepText] = useState<string>('');
  const [confirmedAppt, setConfirmedAppt] = useState<Appointment | null>(null);

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setConfirmedAppt(null);
      setIsBooking(false);
      doctorService.getDoctors().then((docs) => {
        setDoctors(docs);
        if (preselectedDoctorId) {
          const matched = docs.find((d) => d.id === preselectedDoctorId);
          if (matched) setSelectedDoctor(matched);
        } else if (docs.length > 0) {
          setSelectedDoctor(docs[0]);
        }
      });
    }
  }, [isOpen, preselectedDoctorId]);

  const handleNextStep = () => {
    if (step === 1 && !selectedDoctor) {
      showToast('Please select a doctor', 'warning');
      return;
    }
    if (step === 2 && !selectedDate) {
      showToast('Please select an appointment date', 'warning');
      return;
    }
    if (step === 3 && !selectedTimeSlot) {
      showToast('Please select a time slot', 'warning');
      return;
    }
    setStep((s) => s + 1);
  };

  const handlePrevStep = () => {
    setStep((s) => Math.max(s - 1, 1));
  };

  const handleConfirmBooking = async () => {
    if (!currentUser || !selectedDoctor) return;

    setIsBooking(true);

    // Simulated realistic sequence requested by prompt
    setLoadingStepText('Checking doctor availability in OPD calendar...');
    await new Promise((r) => setTimeout(r, 600));

    setLoadingStepText('Reserving appointment slot...');
    await new Promise((r) => setTimeout(r, 600));

    setLoadingStepText('Generating OPD Token number...');
    await new Promise((r) => setTimeout(r, 600));

    setLoadingStepText('Finalizing booking record in cache...');
    await new Promise((r) => setTimeout(r, 600));

    try {
      const fee = consultationType === 'OP Consultation' ? selectedDoctor.consultationFee : selectedDoctor.followUpFee;

      const appt = await appointmentService.bookAppointment({
        patientId: currentUser.patientId || 'SS-P-1002',
        patientName: currentUser.name,
        patientAge: 28,
        patientGender: 'Female',
        patientMobile: currentUser.mobile || '+91 98765 43210',
        doctorId: selectedDoctor.id,
        doctorName: selectedDoctor.name,
        doctorSpecialization: selectedDoctor.specialization,
        date: selectedDate,
        timeSlot: selectedTimeSlot,
        type: consultationType,
        consultationFee: fee,
        symptomsNote,
      });

      setIsBooking(false);
      setConfirmedAppt(appt);
      triggerDataRefresh();
      showToast(`Appointment Confirmed! Token: ${appt.tokenNumber}`, 'success');
      if (onSuccess) onSuccess(appt);
    } catch (err: any) {
      setIsBooking(false);
      showToast(err.message || 'Failed to book appointment', 'error');
    }
  };

  const fee = selectedDoctor
    ? consultationType === 'OP Consultation'
      ? selectedDoctor.consultationFee
      : selectedDoctor.followUpFee
    : 500;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        confirmedAppt ? (
          <span className="text-emerald-700 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5" /> Appointment Confirmed
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-teal-600" /> Book OP Appointment
          </span>
        )
      }
      subtitle={confirmedAppt ? 'SwasthyaSetu Token Slip' : `Step ${step} of 5 – Quick OPD Registration`}
      maxWidth="2xl"
    >
      {/* If Confirmed Screen */}
      {confirmedAppt ? (
        <div className="space-y-6 text-slate-800">
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-3">
            <div className="w-14 h-14 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-xl font-extrabold text-emerald-900">Appointment Reserved</h3>
            <p className="text-xs text-emerald-700">
              Your appointment request has been processed and saved to the clinic web cache.
            </p>

            {/* Token Badge */}
            <div className="bg-white border border-emerald-200 rounded-xl p-4 inline-block max-w-xs mx-auto w-full shadow-2xs">
              <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block">
                OPD Token Number
              </span>
              <span className="text-3xl font-black text-teal-600 tracking-wider block my-1">
                {confirmedAppt.tokenNumber}
              </span>
              <span className="text-xs font-semibold text-slate-600 block">
                Appointment ID: {confirmedAppt.id}
              </span>
            </div>
          </div>

          {/* Details Summary */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 text-xs space-y-2.5">
            <div className="flex justify-between">
              <span className="text-slate-500 font-medium">Doctor:</span>
              <span className="font-bold text-slate-800">{confirmedAppt.doctorName} ({confirmedAppt.doctorSpecialization})</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-medium">Date & Time:</span>
              <span className="font-bold text-slate-800">{formatDateIndian(confirmedAppt.date)} at {confirmedAppt.timeSlot}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-medium">Type:</span>
              <span className="font-semibold text-teal-700">{confirmedAppt.type}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-slate-200 text-sm">
              <span className="font-bold text-slate-700">Consultation Fee:</span>
              <span className="font-extrabold text-emerald-600">{formatRupee(confirmedAppt.consultationFee)}</span>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs transition-colors shadow-sm"
            >
              Done & View Dashboard
            </button>
          </div>
        </div>
      ) : isBooking ? (
        /* Booking Loading Animation */
        <div className="py-12 text-center space-y-4">
          <Loader2 className="w-10 h-10 text-teal-600 animate-spin mx-auto" />
          <h3 className="font-bold text-slate-800 text-base">{loadingStepText}</h3>
          <p className="text-xs text-slate-400">Simulating SwasthyaSetu backend API processing...</p>
        </div>
      ) : (
        /* Wizard Steps */
        <div className="space-y-6">
          {/* Progress Indicator */}
          <div className="grid grid-cols-5 gap-1.5 mb-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all ${
                  step >= i ? 'bg-teal-600' : 'bg-slate-200'
                }`}
              />
            ))}
          </div>

          {/* Step 1: Select Doctor */}
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="font-bold text-slate-800 text-sm">Step 1: Select Specialist Doctor</h3>
              <div className="grid gap-3 max-h-72 overflow-y-auto pr-1">
                {doctors.map((doc) => {
                  const isSelected = selectedDoctor?.id === doc.id;
                  return (
                    <div
                      key={doc.id}
                      onClick={() => setSelectedDoctor(doc)}
                      className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        isSelected
                          ? 'bg-teal-50/60 border-teal-500 ring-2 ring-teal-500/20'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={doc.photoUrl}
                          alt={doc.name}
                          className="w-12 h-12 rounded-xl object-cover"
                        />
                        <div>
                          <h4 className="font-bold text-slate-900 text-xs">{doc.name}</h4>
                          <p className="text-[11px] text-teal-600 font-semibold">{doc.specialization}</p>
                          <p className="text-[10px] text-slate-400">{doc.qualification} • {doc.experienceYears} Years Exp</p>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-extrabold text-slate-900 text-xs block">{formatRupee(doc.consultationFee)}</span>
                        <span className="text-[10px] text-emerald-600 font-medium">{doc.availabilityStatus}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 2: Select Date */}
          {step === 2 && (
            <div className="space-y-4">
              <h3 className="font-bold text-slate-800 text-sm">Step 2: Select Appointment Date</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { label: 'Today', value: getTodayDateString() },
                  { label: 'Tomorrow', value: getTomorrowDateString() },
                  { label: 'Day After', value: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0] },
                ].map((d) => (
                  <button
                    key={d.value}
                    onClick={() => setSelectedDate(d.value)}
                    className={`p-4 rounded-xl border text-center transition-all ${
                      selectedDate === d.value
                        ? 'bg-teal-600 text-white font-bold border-teal-600 shadow-sm'
                        : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                    }`}
                  >
                    <span className="text-xs block font-bold">{d.label}</span>
                    <span className="text-[11px] opacity-80 block mt-1">{formatDateIndian(d.value)}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Select Time Slot */}
          {step === 3 && (
            <div className="space-y-4">
              <h3 className="font-bold text-slate-800 text-sm">Step 3: Select Time Slot</h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                {(selectedDoctor?.scheduleSlots || ['09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '04:00 PM']).map((slot) => (
                  <button
                    key={slot}
                    onClick={() => setSelectedTimeSlot(slot)}
                    className={`p-3 rounded-xl border text-xs font-semibold text-center transition-all ${
                      selectedTimeSlot === slot
                        ? 'bg-teal-600 text-white border-teal-600 shadow-xs'
                        : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Consultation Type & Symptoms */}
          {step === 4 && (
            <div className="space-y-4">
              <h3 className="font-bold text-slate-800 text-sm">Step 4: Consultation Type & Clinical Symptoms</h3>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setConsultationType('OP Consultation')}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    consultationType === 'OP Consultation'
                      ? 'bg-teal-50 border-teal-500 ring-2 ring-teal-500/20'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <span className="font-bold text-xs text-slate-900 block">OP Consultation</span>
                  <span className="text-[11px] text-slate-500 block mt-1">First-time or new symptom visit</span>
                  <span className="font-bold text-teal-600 text-xs block mt-2">
                    Fee: {formatRupee(selectedDoctor?.consultationFee || 500)}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setConsultationType('Follow-up')}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    consultationType === 'Follow-up'
                      ? 'bg-teal-50 border-teal-500 ring-2 ring-teal-500/20'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <span className="font-bold text-xs text-slate-900 block">Follow-up Visit</span>
                  <span className="text-[11px] text-slate-500 block mt-1">Reviewing previous treatment</span>
                  <span className="font-bold text-teal-600 text-xs block mt-2">
                    Fee: {formatRupee(selectedDoctor?.followUpFee || 300)}
                  </span>
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Primary Symptoms / Reason for Visit (Optional):
                </label>
                <textarea
                  value={symptomsNote}
                  onChange={(e) => setSymptomsNote(e.target.value)}
                  placeholder="e.g. Mild fever, dry cough, stomach pain..."
                  rows={2}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>
          )}

          {/* Step 5: Final Review & Confirm */}
          {step === 5 && selectedDoctor && (
            <div className="space-y-4">
              <h3 className="font-bold text-slate-800 text-sm">Step 5: Confirm Appointment Booking</h3>

              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-3 text-xs">
                <div className="flex items-center gap-3 pb-3 border-b border-slate-200">
                  <img
                    src={selectedDoctor.photoUrl}
                    alt={selectedDoctor.name}
                    className="w-12 h-12 rounded-xl object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{selectedDoctor.name}</h4>
                    <p className="text-teal-600 font-semibold">{selectedDoctor.specialization}</p>
                    <p className="text-[10px] text-slate-500">{selectedDoctor.clinicRoom}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-slate-700">
                  <div>
                    <span className="text-slate-400 block text-[10px]">Date</span>
                    <span className="font-bold">{formatDateIndian(selectedDate)}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Time Slot</span>
                    <span className="font-bold">{selectedTimeSlot}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Consultation Type</span>
                    <span className="font-bold">{consultationType}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Consultation Fee</span>
                    <span className="font-extrabold text-emerald-600 text-sm">{formatRupee(fee)}</span>
                  </div>
                </div>

                {symptomsNote && (
                  <div className="pt-2 border-t border-slate-200">
                    <span className="text-slate-400 block text-[10px]">Symptoms Note</span>
                    <p className="text-slate-800 italic">{symptomsNote}</p>
                  </div>
                )}
              </div>

              <div className="p-3 bg-teal-50 text-teal-800 rounded-xl text-[11px] flex items-center gap-2 border border-teal-200">
                <Ticket className="w-4 h-4 text-teal-600 shrink-0" />
                <span>An OPD Token number will be generated immediately upon confirmation.</span>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            {step > 1 ? (
              <button
                type="button"
                onClick={handlePrevStep}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
            ) : (
              <div />
            )}

            {step < 5 ? (
              <button
                type="button"
                onClick={handleNextStep}
                className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs transition-colors flex items-center gap-1 shadow-sm"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleConfirmBooking}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs transition-all shadow-md shadow-emerald-600/20 flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" /> Confirm & Issue Token
              </button>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
};
