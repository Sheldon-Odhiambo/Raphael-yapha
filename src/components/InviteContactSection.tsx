import { useState, useEffect, FormEvent } from 'react';
import { Mail, MapPin, CheckCircle2, Send, ExternalLink } from 'lucide-react';
import { LINKS, MEDIA_ASSETS } from '../data/ministryContent';
import { ResilientImage } from './ResilientImage';
import { FadeUpReveal } from './MotionPrimitives';

export type InquiryType =
  | 'Speaking Invitation'
  | 'Charity & Missions'
  | 'Pastoral Guidance'
  | 'Prayer Request';

interface FormState {
  name: string;
  contact: string;
  organization: string;
  eventDate: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  contact: '',
  organization: '',
  eventDate: '',
  message: '',
};

const INQUIRY_TYPES: InquiryType[] = [
  'Speaking Invitation',
  'Charity & Missions',
  'Pastoral Guidance',
  'Prayer Request',
];

interface InviteContactSectionProps {
  selectedPurpose?: InquiryType;
}

export function InviteContactSection({ selectedPurpose }: InviteContactSectionProps) {
  const [inquiryType, setInquiryType] = useState<InquiryType>(
    selectedPurpose ?? 'Speaking Invitation'
  );
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<{
    type: InquiryType;
    name: string;
    contact: string;
    organization: string;
    eventDate: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (selectedPurpose) {
      setInquiryType(selectedPurpose);
      setSubmittedRecord(null);
    }
  }, [selectedPurpose]);

  const validateContact = (value: string) => {
    const trimmed = value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[+\d\s().-]{7,20}$/;
    return emailPattern.test(trimmed) || phonePattern.test(trimmed);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (form.name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!validateContact(form.contact)) {
      setError('Please enter a valid email address or phone number.');
      return;
    }
    if (form.message.trim().length < 10) {
      setError('Please share a brief message regarding your invitation or request.');
      return;
    }

    setSubmittedRecord({
      type: inquiryType,
      name: form.name.trim(),
      contact: form.contact.trim(),
      organization: form.organization.trim(),
      eventDate: form.eventDate.trim(),
      message: form.message.trim(),
    });
    setForm(INITIAL_FORM);
  };

  const buildMailtoHref = () => {
    if (!submittedRecord) return `mailto:${LINKS.overseerEmail}`;
    const subject = encodeURIComponent(
      `[${submittedRecord.type}] ${submittedRecord.name}${
        submittedRecord.organization ? ` — ${submittedRecord.organization}` : ''
      }`
    );
    const body = encodeURIComponent(
      `Inquiry Type: ${submittedRecord.type}\nName: ${submittedRecord.name}\nContact: ${
        submittedRecord.contact
      }\nOrganization / Church: ${submittedRecord.organization || 'N/A'}\nEvent Date: ${
        submittedRecord.eventDate || 'N/A'
      }\n\nMessage:\n${submittedRecord.message}`
    );
    return `mailto:${LINKS.overseerEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="invite"
      className="relative py-20 sm:py-28 bg-[#061230] border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Pastoral Office Details */}
          <FadeUpReveal className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#38BDF8] mb-3">
                Invitations &amp; Pastoral Care
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight text-balance mb-4">
                Invite Raphael Yapha or Reach the Overseer’s Office
              </h2>
              <p className="text-base text-[#DBEAFE]/85 leading-relaxed">
                For conference speaking engagements, leadership summits, pastoral counsel, or
                personal prayer requests, kindly connect with the Overseer’s Office.
              </p>
            </div>

            <div className="rounded-2xl bg-[#0A1B44] border border-white/[0.08] overflow-hidden">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#061230] border-b border-white/[0.06]">
                <ResilientImage
                  src={MEDIA_ASSETS.officePortrait}
                  alt="Raphael Yapha — Office of the Overseer"
                  fallbackTitle="Raphael Yapha"
                  fit="contain-ambient"
                  priority
                  className="transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>

              <div className="p-6 sm:p-7 pt-4 space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#0E2459] border border-[#38BDF8]/25 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#38BDF8] mb-1">Direct Office Email</p>
                  <a
                    href={`mailto:${LINKS.overseerEmail}`}
                    className="text-sm sm:text-base font-medium text-white hover:text-[#38BDF8] transition-colors break-all"
                  >
                    {LINKS.overseerEmail}
                  </a>
                </div>
              </div>

              <div className="pt-5 border-t border-white/[0.08] flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#0E2459] border border-[#38BDF8]/25 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#38BDF8] mb-1">Sanctuary Location</p>
                  <p className="text-sm sm:text-base font-medium text-white">
                    Living Springs Sanctuary
                  </p>
                  <p className="text-sm text-[#DBEAFE]/80 leading-relaxed mt-0.5">
                    Maasai Lodge Road (behind Africa Fuels Petrol Station)
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-white/[0.08]">
                <p className="font-serif italic text-lg text-white/95 leading-relaxed">
                  “We count it a sacred trust to stand alongside churches, families, and leaders in
                  prayer and the ministry of the Word.”
                </p>
              </div>
              </div>
            </div>
          </FadeUpReveal>

          {/* Right Column: Invitation & Inquiry Form */}
          <FadeUpReveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-2xl bg-[#0A1B44] border border-white/[0.08] p-6 sm:p-9">
              {submittedRecord ? (
                <div className="py-6 space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full bg-[#38BDF8]/15 border border-[#38BDF8]/40 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-6 h-6 text-[#38BDF8]" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#38BDF8] mb-1">
                        {submittedRecord.type} Received
                      </p>
                      <h3 className="text-2xl font-bold text-white mb-2">
                        Thank you, {submittedRecord.name}
                      </h3>
                      <p className="text-sm sm:text-base text-[#DBEAFE]/85 leading-relaxed">
                        Your {submittedRecord.type.toLowerCase()} has been prepared for the
                        Overseer’s Office. You may also open it directly in your email client to
                        dispatch immediately to{' '}
                        <span className="text-white font-medium">{LINKS.overseerEmail}</span>.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#061230] border border-white/[0.08] p-5 text-sm space-y-2 text-[#DBEAFE]/90">
                    <p>
                      <span className="text-[#DBEAFE]/60">Contact:</span> {submittedRecord.contact}
                    </p>
                    {submittedRecord.organization && (
                      <p>
                        <span className="text-[#DBEAFE]/60">Organization / Church:</span>{' '}
                        {submittedRecord.organization}
                      </p>
                    )}
                    {submittedRecord.eventDate && (
                      <p>
                        <span className="text-[#DBEAFE]/60">Event Date:</span>{' '}
                        <span className="tabular-nums">{submittedRecord.eventDate}</span>
                      </p>
                    )}
                    <p className="pt-2 border-t border-white/[0.06] text-white/95">
                      {submittedRecord.message}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#061230] text-sm font-semibold transition-colors"
                    >
                      <span>Send via Email App</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="px-5 py-3 rounded-full bg-[#0E2459] hover:bg-[#143275] border border-white/10 text-sm font-medium text-white transition-colors"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Inquiry Type Selector */}
                  <div>
                    <label className="block text-xs font-medium text-[#DBEAFE]/80 mb-2.5">
                      Purpose of Inquiry
                    </label>
                    <div
                      role="tablist"
                      aria-label="Purpose of inquiry"
                      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2 p-1.5 rounded-xl bg-[#061230] border border-white/[0.08]"
                    >
                      {INQUIRY_TYPES.map((type) => {
                        const active = inquiryType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setInquiryType(type)}
                            className={`px-3 py-2.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                              active
                                ? 'bg-[#0E2459] text-white border border-[#38BDF8]/40'
                                : 'text-[#DBEAFE]/75 hover:text-white border border-transparent'
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="invite-name"
                        className="block text-xs font-medium text-[#DBEAFE]/85 mb-2"
                      >
                        Full Name <span className="text-[#38BDF8]">*</span>
                      </label>
                      <input
                        id="invite-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g., Pastor David Kamau"
                        className="w-full rounded-xl bg-[#061230] border border-white/12 px-4 py-3 text-sm text-white placeholder:text-[#DBEAFE]/40 focus:outline-none focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="invite-contact"
                        className="block text-xs font-medium text-[#DBEAFE]/85 mb-2"
                      >
                        Email or Phone <span className="text-[#38BDF8]">*</span>
                      </label>
                      <input
                        id="invite-contact"
                        type="text"
                        required
                        value={form.contact}
                        onChange={(e) => setForm({ ...form, contact: e.target.value })}
                        placeholder="email@domain.org or +254..."
                        className="w-full rounded-xl bg-[#061230] border border-white/12 px-4 py-3 text-sm text-white placeholder:text-[#DBEAFE]/40 focus:outline-none focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="invite-org"
                        className="block text-xs font-medium text-[#DBEAFE]/85 mb-2"
                      >
                        Organization / Church
                      </label>
                      <input
                        id="invite-org"
                        type="text"
                        value={form.organization}
                        onChange={(e) => setForm({ ...form, organization: e.target.value })}
                        placeholder="Ministry, fellowship, or institution"
                        className="w-full rounded-xl bg-[#061230] border border-white/12 px-4 py-3 text-sm text-white placeholder:text-[#DBEAFE]/40 focus:outline-none focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="invite-date"
                        className="block text-xs font-medium text-[#DBEAFE]/85 mb-2"
                      >
                        Event Date
                      </label>
                      <input
                        id="invite-date"
                        type="date"
                        value={form.eventDate}
                        onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                        className="w-full rounded-xl bg-[#061230] border border-white/12 px-4 py-3 text-sm text-white tabular-nums focus:outline-none focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8] transition-colors [color-scheme:dark]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="invite-message"
                      className="block text-xs font-medium text-[#DBEAFE]/85 mb-2"
                    >
                      Message <span className="text-[#38BDF8]">*</span>
                    </label>
                    <textarea
                      id="invite-message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share event theme, venue details, pastoral guidance context, or prayer request..."
                      className="w-full rounded-xl bg-[#061230] border border-white/12 px-4 py-3 text-sm text-white placeholder:text-[#DBEAFE]/40 focus:outline-none focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8] transition-colors resize-y"
                    />
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl bg-[#0E2459] border border-amber-400/40 px-4 py-3 text-sm text-amber-200"
                    >
                      {error}
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-[#DBEAFE]/65">
                      Addressed to the Office of Raphael Yapha.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#061230] text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Submit {inquiryType}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </FadeUpReveal>
        </div>
      </div>
    </section>
  );
}
