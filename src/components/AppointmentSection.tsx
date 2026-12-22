import { FormEvent, useEffect, useState } from 'react';
import { CalendarDays, CheckCircle2, MessageCircle, AlertCircle } from 'lucide-react';
import {
  ACTIVE_SERVICES,
  PREFERRED_TIME_SLOTS,
  SALON_BRAND,
  buildWhatsAppUrl,
} from '../config/salon';
import { Reveal } from './Reveal';

interface AppointmentSectionProps {
  selectedService: string;
}

interface SubmissionSuccess {
  referenceId: string;
  createdAt: string;
  summary: {
    fullName: string;
    mobileNumber: string;
    email: string;
    service: string;
    preferredDate: string;
    preferredTime: string;
    message: string;
  };
}

function getTodayIso(): string {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60_000;
  return new Date(now.getTime() - offsetMs).toISOString().slice(0, 10);
}

export function AppointmentSection({ selectedService }: AppointmentSectionProps) {
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(selectedService || ACTIVE_SERVICES[0]?.name || '');
  const [preferredDate, setPreferredDate] = useState(getTodayIso());
  const [preferredTime, setPreferredTime] = useState(PREFERRED_TIME_SLOTS[1] || '11:00 AM');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [confirmation, setConfirmation] = useState<SubmissionSuccess | null>(null);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
      setConfirmation(null);
    }
  }, [selectedService]);

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    const digits = mobileNumber.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) {
      errors.mobileNumber = 'Please enter a valid mobile number (7 to 15 digits).';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!service.trim()) {
      errors.service = 'Please select a service.';
    }
    if (!preferredDate) {
      errors.preferredDate = 'Please select your preferred date.';
    }
    if (!preferredTime) {
      errors.preferredTime = 'Please select your preferred time.';
    }
    return errors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg('');

    const errors = validateClient();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSubmitting(true);

    const payload = {
      fullName: fullName.trim(),
      mobileNumber: mobileNumber.trim(),
      email: email.trim(),
      service: service.trim(),
      preferredDate,
      preferredTime,
      message: message.trim(),
    };

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (data?.fieldErrors && typeof data.fieldErrors === 'object') {
          setFieldErrors(data.fieldErrors as Record<string, string>);
        }
        setErrorMsg(
          typeof data?.error === 'string'
            ? data.error
            : 'Unable to submit your appointment request right now. Please try again.',
        );
        return;
      }

      setConfirmation({
        referenceId: data.referenceId as string,
        createdAt: data.createdAt as string,
        summary: payload,
      });
      setFieldErrors({});
      setFullName('');
      setMobileNumber('');
      setEmail('');
      setMessage('');
    } catch {
      setErrorMsg('Connection error. Please check your internet connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappMessage = confirmation
    ? [
        `Hello ${SALON_BRAND.name}, I would like to confirm my appointment request.`,
        `Reference: ${confirmation.referenceId}`,
        `Name: ${confirmation.summary.fullName}`,
        `Mobile: ${confirmation.summary.mobileNumber}`,
        `Service: ${confirmation.summary.service}`,
        `Preferred Date: ${confirmation.summary.preferredDate}`,
        `Preferred Time: ${confirmation.summary.preferredTime}`,
        confirmation.summary.email ? `Email: ${confirmation.summary.email}` : '',
        confirmation.summary.message ? `Note: ${confirmation.summary.message}` : '',
      ]
        .filter(Boolean)
        .join('\n')
    : '';

  const whatsappHref = confirmation ? buildWhatsAppUrl(whatsappMessage) : null;

  return (
    <section
      id="appointment"
      aria-labelledby="appointment-heading"
      className="bg-[#171717] py-20 text-[#EADFD2] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Context */}
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#B99A70]">
              Appointments
            </p>
            <h2
              id="appointment-heading"
              className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] text-[#FFFFFF] text-balance"
            >
              Request your preferred time at Walk In Unisex Salon.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.75] text-[#EADFD2]/82">
              Share the service you have in mind along with a convenient date and time. Your request is saved securely to our salon inquiry log and assigned a reference number immediately.
            </p>

            <div className="mt-10 space-y-6 border-t border-[#EADFD2]/15 pt-8 text-sm">
              <div>
                <p className="font-serif text-xl text-[#FFFFFF]">01. Submit Your Request</p>
                <p className="mt-1.5 leading-relaxed text-[#EADFD2]/72">
                  Choose any service, preferred date, and time window — no account required.
                </p>
              </div>
              <div>
                <p className="font-serif text-xl text-[#FFFFFF]">02. Instant Reference Saved</p>
                <p className="mt-1.5 leading-relaxed text-[#EADFD2]/72">
                  Each submitted inquiry receives a unique booking reference from our server.
                </p>
              </div>
              <div>
                <p className="font-serif text-xl text-[#FFFFFF]">03. Direct Confirmation</p>
                <p className="mt-1.5 leading-relaxed text-[#EADFD2]/72">
                  Final appointment times are confirmed directly by the salon team via phone or WhatsApp once contact details are active.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right: Form Card */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <div className="bg-[#FFFFFF] p-6 text-[#171717] sm:p-10">
              {confirmation ? (
                <div className="py-4" role="status" aria-live="polite">
                  <div className="flex items-center gap-3 text-[#7B603B]">
                    <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                    <span className="text-xs font-semibold tracking-[0.16em]">
                      Request Saved
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-3xl font-medium text-[#171717]">
                    Thank you, {confirmation.summary.fullName}.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#171717]/78">
                    Your appointment request has been saved to the salon inquiry system under reference{' '}
                    <strong className="font-semibold tabular-nums text-[#171717]">
                      {confirmation.referenceId}
                    </strong>
                    . This is a request — your slot is confirmed once the salon team replies to you.
                  </p>

                  <dl className="mt-7 grid grid-cols-1 gap-4 border-y border-[#171717]/12 py-6 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-[#171717]/58">Service</dt>
                      <dd className="mt-0.5 font-medium text-[#171717]">{confirmation.summary.service}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#171717]/58">Mobile Number</dt>
                      <dd className="mt-0.5 font-medium tabular-nums text-[#171717]">
                        {confirmation.summary.mobileNumber}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#171717]/58">Preferred Date</dt>
                      <dd className="mt-0.5 font-medium tabular-nums text-[#171717]">
                        {confirmation.summary.preferredDate}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#171717]/58">Preferred Time</dt>
                      <dd className="mt-0.5 font-medium text-[#171717]">
                        {confirmation.summary.preferredTime}
                      </dd>
                    </div>
                  </dl>

                  {whatsappHref ? (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-7 inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#B99A70] px-6 py-3 text-sm font-semibold tracking-[0.06em] text-[#171717] transition-colors hover:bg-[#CEB38D]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Send Request via WhatsApp
                    </a>
                  ) : (
                    <p className="mt-6 border border-[#171717]/12 bg-[#F3ECE3] px-4 py-3 text-xs leading-relaxed text-[#171717]/78">
                      Your request is saved on the server. Direct WhatsApp forwarding will appear here once the salon’s official WhatsApp number is added in{' '}
                      <code className="font-mono text-[11px] text-[#171717]">src/config/salon.ts</code>.
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() => setConfirmation(null)}
                    className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center border border-[#171717]/20 px-6 py-2.5 text-xs font-semibold tracking-[0.08em] text-[#171717] transition-colors hover:border-[#171717]"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="border-b border-[#171717]/12 pb-5">
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#7B603B]">
                      <CalendarDays className="h-4 w-4" aria-hidden="true" />
                      <span>Appointment Inquiry Form</span>
                    </div>
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 border border-[#8B2E2E]/30 bg-[#FDF3F2] px-4 py-3 text-sm text-[#7A2020]"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-semibold tracking-[0.06em] text-[#171717]">
                        Full Name <span className="text-[#7B603B]">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-2 min-h-[46px] w-full border border-[#171717]/20 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-[#171717]/40 transition-colors focus:border-[#B99A70] focus:outline-none"
                      />
                      {fieldErrors.fullName && (
                        <p className="mt-1.5 text-xs text-[#7A2020]">{fieldErrors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="mobileNumber" className="block text-xs font-semibold tracking-[0.06em] text-[#171717]">
                        Mobile Number <span className="text-[#7B603B]">*</span>
                      </label>
                      <input
                        id="mobileNumber"
                        name="mobileNumber"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                        placeholder="Your mobile number"
                        className="mt-2 min-h-[46px] w-full border border-[#171717]/20 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-[#171717]/40 transition-colors focus:border-[#B99A70] focus:outline-none"
                      />
                      {fieldErrors.mobileNumber && (
                        <p className="mt-1.5 text-xs text-[#7A2020]">{fieldErrors.mobileNumber}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold tracking-[0.06em] text-[#171717]">
                        Email Address <span className="font-normal text-[#171717]/50">(Optional)</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-2 min-h-[46px] w-full border border-[#171717]/20 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-[#171717]/40 transition-colors focus:border-[#B99A70] focus:outline-none"
                      />
                      {fieldErrors.email && (
                        <p className="mt-1.5 text-xs text-[#7A2020]">{fieldErrors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="service" className="block text-xs font-semibold tracking-[0.06em] text-[#171717]">
                        Select Service <span className="text-[#7B603B]">*</span>
                      </label>
                      <select
                        id="service"
                        name="service"
                        required
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="mt-2 min-h-[46px] w-full border border-[#171717]/20 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#171717] transition-colors focus:border-[#B99A70] focus:outline-none"
                      >
                        {ACTIVE_SERVICES.map((item) => (
                          <option key={item.id} value={item.name}>
                            {item.name}
                          </option>
                        ))}
                      </select>
                      {fieldErrors.service && (
                        <p className="mt-1.5 text-xs text-[#7A2020]">{fieldErrors.service}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="preferredDate" className="block text-xs font-semibold tracking-[0.06em] text-[#171717]">
                        Preferred Appointment Date <span className="text-[#7B603B]">*</span>
                      </label>
                      <input
                        id="preferredDate"
                        name="preferredDate"
                        type="date"
                        required
                        min={getTodayIso()}
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="mt-2 min-h-[46px] w-full border border-[#171717]/20 bg-[#FFFFFF] px-3.5 py-2.5 text-sm tabular-nums text-[#171717] transition-colors focus:border-[#B99A70] focus:outline-none"
                      />
                      {fieldErrors.preferredDate && (
                        <p className="mt-1.5 text-xs text-[#7A2020]">{fieldErrors.preferredDate}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="preferredTime" className="block text-xs font-semibold tracking-[0.06em] text-[#171717]">
                        Preferred Time <span className="text-[#7B603B]">*</span>
                      </label>
                      <select
                        id="preferredTime"
                        name="preferredTime"
                        required
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="mt-2 min-h-[46px] w-full border border-[#171717]/20 bg-[#FFFFFF] px-3.5 py-2.5 text-sm tabular-nums text-[#171717] transition-colors focus:border-[#B99A70] focus:outline-none"
                      >
                        {PREFERRED_TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {fieldErrors.preferredTime && (
                        <p className="mt-1.5 text-xs text-[#7A2020]">{fieldErrors.preferredTime}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold tracking-[0.06em] text-[#171717]">
                      Additional Message <span className="font-normal text-[#171717]/50">(Optional)</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      maxLength={800}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share styling preferences, questions, or occasion details..."
                      className="mt-2 w-full resize-y border border-[#171717]/20 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-[#171717]/40 transition-colors focus:border-[#B99A70] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex min-h-[52px] w-full items-center justify-center bg-[#B99A70] px-6 py-3.5 text-xs font-bold tracking-[0.14em] text-[#171717] transition-colors duration-200 hover:bg-[#CEB38D] disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    {submitting ? 'SAVING REQUEST...' : 'REQUEST AN APPOINTMENT'}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
