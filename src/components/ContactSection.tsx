import { useState, useEffect, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, MapPin } from 'lucide-react';
import { PROGRAMS, SCHOOL_INFO } from '../data/schoolData';

interface ContactSectionProps {
  selectedProgram: string;
  onProgramChange: (programName: string) => void;
}

interface FormState {
  parentName: string;
  phone: string;
  program: string;
  preferredDate: string;
  message: string;
}

export function ContactSection({
  selectedProgram,
  onProgramChange,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    parentName: '',
    phone: '',
    program: selectedProgram || PROGRAMS[0].name,
    preferredDate: '',
    message: '',
  });
  const [error, setError] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [addressCopied, setAddressCopied] = useState<boolean>(false);
  const [summaryCopied, setSummaryCopied] = useState<boolean>(false);

  useEffect(() => {
    if (selectedProgram) {
      setForm((prev) => ({ ...prev, program: selectedProgram }));
    }
  }, [selectedProgram]);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(SCHOOL_INFO.fullAddress);
      setAddressCopied(true);
      window.setTimeout(() => setAddressCopied(false), 2200);
    } catch {
      setAddressCopied(false);
    }
  };

  const handleCopySummary = async () => {
    const lines = [
      `Visit / Admission Enquiry — ${SCHOOL_INFO.fullName}`,
      `Parent Name: ${form.parentName.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Program: ${form.program}`,
      form.preferredDate ? `Preferred Date: ${form.preferredDate}` : '',
      form.message.trim() ? `Note: ${form.message.trim()}` : '',
    ].filter(Boolean);

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setSummaryCopied(true);
      window.setTimeout(() => setSummaryCopied(false), 2200);
    } catch {
      setSummaryCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleanedName = form.parentName.trim();
    const digitsOnly = form.phone.replace(/\D/g, '');

    if (cleanedName.length < 2) {
      setError('Please enter the parent or guardian name.');
      return;
    }

    if (digitsOnly.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setSummaryCopied(false);
    setForm({
      parentName: '',
      phone: '',
      program: PROGRAMS[0].name,
      preferredDate: '',
      message: '',
    });
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 bg-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: verified contact & location details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#64748B]">Contact &amp; Location</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
              Visit {SCHOOL_INFO.fullName}.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
              Reach the campus directly in RHCS Layout, Nagarbhavi 2nd Stage. Only publicly
              verified details are displayed below.
            </p>

            <div className="mt-8 border-t border-b border-[#E2E8F0] divide-y divide-[#E2E8F0]">
              {/* Address */}
              <div className="py-4">
                <p className="text-xs font-medium text-[#64748B]">Address</p>
                <p className="mt-1 text-sm font-medium text-[#0F172A] leading-relaxed">
                  {SCHOOL_INFO.addressLine1}
                  <br />
                  {SCHOOL_INFO.addressLine2}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <a
                    href={SCHOOL_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-medium text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open Google Listing</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-medium text-[#0F172A] bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] rounded-lg transition-colors whitespace-nowrap"
                  >
                    {addressCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#65A30D]" aria-hidden="true" />
                        <span>Address copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#475569]" aria-hidden="true" />
                        <span>Copy address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Honest TBA rows (never fabricate phone/email/timings) */}
              <div className="py-4">
                <p className="text-xs font-medium text-[#64748B]">Phone / WhatsApp</p>
                <p className="mt-1 text-sm text-[#475569]">
                  {SCHOOL_INFO.phoneDisplay} ·{' '}
                  <a
                    href={SCHOOL_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#0284C7] hover:text-[#0369A1] underline underline-offset-2"
                  >
                    check Google listing
                  </a>
                </p>
              </div>

              <div className="py-4">
                <p className="text-xs font-medium text-[#64748B]">Email</p>
                <p className="mt-1 text-sm text-[#475569]">{SCHOOL_INFO.emailDisplay}</p>
              </div>

              <div className="py-4">
                <p className="text-xs font-medium text-[#64748B]">Hours</p>
                <p className="mt-1 text-sm text-[#475569]">{SCHOOL_INFO.hoursDisplay}</p>
              </div>
            </div>
          </div>

          {/* Right column: validated visit inquiry form (honest preview mode) */}
          <div className="lg:col-span-7">
            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-[#0F172A]">
                Request a campus visit
              </h3>
              <p className="mt-1 text-sm text-[#64748B]">
                Preview inquiry form — ready to connect to the school’s phone, WhatsApp, or email
                on launch.
              </p>

              {submitted ? (
                <div className="mt-6 bg-white border border-[#E2E8F0] rounded-xl p-6">
                  <div className="flex items-center gap-2 text-[#65A30D] font-semibold text-sm">
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Enquiry summary prepared (preview mode)</span>
                  </div>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    Thank you, <span className="font-medium text-[#0F172A]">{form.parentName}</span>.
                    Once connected to High 5 Kids Play Home’s official contact details, submissions
                    will go straight to the school office. For now, you can copy this summary.
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 text-sm font-medium text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors"
                    >
                      {summaryCopied ? (
                        <>
                          <Check className="w-4 h-4" aria-hidden="true" />
                          <span>Summary copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>Copy enquiry summary</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="min-h-[42px] px-4 py-2 text-sm font-medium text-[#475569] hover:text-[#0F172A] rounded-lg hover:bg-[#F1F5F9] transition-colors"
                    >
                      Start another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="parentName"
                        className="block text-xs font-medium text-[#334155] mb-1.5"
                      >
                        Parent / Guardian Name
                      </label>
                      <input
                        id="parentName"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="e.g., Ananya Rao"
                        value={form.parentName}
                        onChange={(event) => {
                          setForm((prev) => ({ ...prev, parentName: event.target.value }));
                          if (error) setError('');
                        }}
                        className="w-full min-h-[44px] px-3.5 py-2 text-sm text-[#0F172A] bg-white border border-[#CBD5E1] rounded-lg placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-medium text-[#334155] mb-1.5"
                      >
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        placeholder="10-digit mobile number"
                        value={form.phone}
                        onChange={(event) => {
                          setForm((prev) => ({ ...prev, phone: event.target.value }));
                          if (error) setError('');
                        }}
                        className="w-full min-h-[44px] px-3.5 py-2 text-sm text-[#0F172A] bg-white border border-[#CBD5E1] rounded-lg placeholder:text-[#94A3B8] tabular-nums focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="program"
                        className="block text-xs font-medium text-[#334155] mb-1.5"
                      >
                        Program of Interest
                      </label>
                      <select
                        id="program"
                        value={form.program}
                        onChange={(event) => {
                          const next = event.target.value;
                          setForm((prev) => ({ ...prev, program: next }));
                          onProgramChange(next);
                        }}
                        className="w-full min-h-[44px] px-3.5 py-2 text-sm text-[#0F172A] bg-white border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20"
                      >
                        {PROGRAMS.map((item) => (
                          <option key={item.id} value={item.name}>
                            {item.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="preferredDate"
                        className="block text-xs font-medium text-[#334155] mb-1.5"
                      >
                        Preferred Visit Date (optional)
                      </label>
                      <input
                        id="preferredDate"
                        type="date"
                        value={form.preferredDate}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, preferredDate: event.target.value }))
                        }
                        className="w-full min-h-[44px] px-3.5 py-2 text-sm text-[#0F172A] bg-white border border-[#CBD5E1] rounded-lg tabular-nums focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-medium text-[#334155] mb-1.5"
                    >
                      Message or Questions (optional)
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      placeholder="Child’s age, preferred timings, or questions about daycare and admissions."
                      value={form.message}
                      onChange={(event) =>
                        setForm((prev) => ({ ...prev, message: event.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm text-[#0F172A] bg-white border border-[#CBD5E1] rounded-lg placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-[#BE123C]">
                      {error}
                    </p>
                  )}

                  <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2"
                    >
                      Prepare Visit Request
                    </button>

                    <span className="text-xs text-[#64748B]">
                      No data is sent in preview mode
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
