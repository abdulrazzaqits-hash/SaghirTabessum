import { useMemo, useState } from 'react';
import { Check, Copy, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { POET_PROFILE, type ScriptMode } from '../data/poetProfile';

interface MushairaInvitationSectionProps {
  scriptMode: ScriptMode;
}

const EVENT_TYPES = [
  'Mushaira',
  'Literary Seminar / Book Launch',
  'University / College Talk',
  'Interview / Media Appearance',
  'Cultural Festival',
] as const;

type EventType = (typeof EVENT_TYPES)[number];

export function MushairaInvitationSection({ scriptMode }: MushairaInvitationSectionProps) {
  const [organizerName, setOrganizerName] = useState('');
  const [organization, setOrganization] = useState('');
  const [eventType, setEventType] = useState<EventType>('Mushaira');
  const [cityCountry, setCityCountry] = useState('');
  const [proposedDate, setProposedDate] = useState('');
  const [venueDetails, setVenueDetails] = useState('');
  const [messageNotes, setMessageNotes] = useState('');
  const [submittedPreview, setSubmittedPreview] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [validationError, setValidationError] = useState('');

  const formattedSubject = useMemo(() => {
    const locationSuffix = cityCountry.trim() ? ` — ${cityCountry.trim()}` : '';
    const dateSuffix = proposedDate.trim() ? ` (${proposedDate.trim()})` : '';
    return `Invitation: ${eventType}${locationSuffix}${dateSuffix} — Saghir Tabessum`;
  }, [eventType, cityCountry, proposedDate]);

  const formattedBody = useMemo(() => {
    const lines = [
      'Respected Saghir Tabessum Sahib (صغیر تبسم),',
      '',
      `We are honored to invite you as a distinguished guest and poet for our upcoming ${eventType}.`,
      '',
      'EVENT DETAILS',
      `Organizer Name: ${organizerName.trim() || '[Your Name]'}`,
      `Organization / Institution: ${organization.trim() || '[Literary Society / University / Organizer]'}`,
      `Event Type: ${eventType}`,
      `City & Country: ${cityCountry.trim() || '[City, Country]'}`,
      `Proposed Date(s): ${proposedDate.trim() || '[Proposed Date(s)]'}`,
      `Venue: ${venueDetails.trim() || '[Venue Name & Address]'}`,
      '',
      'MESSAGE & HOSPITALITY NOTES',
      messageNotes.trim() ||
        'Please let us know your availability and preferred travel/hospitality arrangements so our organizing committee may coordinate accordingly.',
      '',
      'Warm regards,',
      organizerName.trim() || '[Organizer Name]',
      organization.trim() || '',
    ];
    return lines.filter((line, idx, arr) => !(line === '' && idx === arr.length - 1)).join('\n');
  }, [organizerName, organization, eventType, cityCountry, proposedDate, venueDetails, messageNotes]);

  const mailtoHref = useMemo(() => {
    const params = new URLSearchParams({
      subject: formattedSubject,
      body: formattedBody,
    });
    return `mailto:${POET_PROFILE.contact.email}?${params.toString().replace(/\+/g, '%20')}`;
  }, [formattedSubject, formattedBody]);

  const whatsappInviteHref = useMemo(() => {
    const text = encodeURIComponent(`${formattedSubject}\n\n${formattedBody}`);
    return `${POET_PROFILE.contact.whatsappUrl}?text=${text}`;
  }, [formattedSubject, formattedBody]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!organizerName.trim() || !cityCountry.trim()) {
      setValidationError(
        'Please enter at least the Organizer Name and City & Country before composing your invitation.'
      );
      return;
    }
    setValidationError('');
    setSubmittedPreview(true);
    window.location.href = mailtoHref;
  };

  const handleCopyInvitation = async () => {
    const fullText = `To: ${POET_PROFILE.contact.email}\nSubject: ${formattedSubject}\n\n${formattedBody}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Clipboard fallback silently handled
    }
  };

  return (
    <section id="invitations" className="py-16 lg:py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E2D9C9]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9A6B26] mb-2">
              05. Invitations &amp; Official Correspondence
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#171614]">
              Invite for Mushaira &amp; Literary Events
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4B4740] leading-relaxed">
              For national and international Mushairas, university lectures, book launches, cultural festivals, or broadcast interviews, compose an official invitation addressed directly to Saghir Tabessum.
            </p>
          </div>

          <p dir="rtl" className="font-nastaleeq text-2xl sm:text-3xl text-[#9A6B26] shrink-0">
            مشاعروں، سیمینارز اور ادبی تقریبات کے لیے دعوت نامہ
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Interactive Invitation Composer (7 cols) */}
          <div className="lg:col-span-7 bg-[#FBF8F3] border border-[#DFD5C5] p-6 sm:p-8 lg:p-9">
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="invite-organizer"
                    className="block text-xs font-medium uppercase tracking-wider text-[#4B4740] mb-2"
                  >
                    Organizer Name <span className="text-[#9A6B26]">*</span>
                  </label>
                  <input
                    id="invite-organizer"
                    type="text"
                    required
                    value={organizerName}
                    onChange={(e) => {
                      setOrganizerName(e.target.value);
                      if (validationError) setValidationError('');
                    }}
                    placeholder="e.g., Prof. Tariq Mehmood"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FBF8F3] border border-[#D8CEBC] text-[#171614] placeholder:text-[#8A8276] focus:outline-none focus:border-[#9A6B26] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="invite-organization"
                    className="block text-xs font-medium uppercase tracking-wider text-[#4B4740] mb-2"
                  >
                    Organization / Literary Society
                  </label>
                  <input
                    id="invite-organization"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="e.g., Punjabi Adabi Sangat / University Dept."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FBF8F3] border border-[#D8CEBC] text-[#171614] placeholder:text-[#8A8276] focus:outline-none focus:border-[#9A6B26] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="invite-event-type"
                    className="block text-xs font-medium uppercase tracking-wider text-[#4B4740] mb-2"
                  >
                    Event Type
                  </label>
                  <select
                    id="invite-event-type"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value as EventType)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FBF8F3] border border-[#D8CEBC] text-[#171614] focus:outline-none focus:border-[#9A6B26] transition-colors"
                  >
                    {EVENT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="invite-city"
                    className="block text-xs font-medium uppercase tracking-wider text-[#4B4740] mb-2"
                  >
                    City &amp; Country <span className="text-[#9A6B26]">*</span>
                  </label>
                  <input
                    id="invite-city"
                    type="text"
                    required
                    value={cityCountry}
                    onChange={(e) => {
                      setCityCountry(e.target.value);
                      if (validationError) setValidationError('');
                    }}
                    placeholder="e.g., Lahore, Pakistan / Toronto, Canada"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FBF8F3] border border-[#D8CEBC] text-[#171614] placeholder:text-[#8A8276] focus:outline-none focus:border-[#9A6B26] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="invite-date"
                    className="block text-xs font-medium uppercase tracking-wider text-[#4B4740] mb-2"
                  >
                    Proposed Event Date(s)
                  </label>
                  <input
                    id="invite-date"
                    type="text"
                    value={proposedDate}
                    onChange={(e) => setProposedDate(e.target.value)}
                    placeholder="e.g., March 21, 2027 · 6:00 PM"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FBF8F3] border border-[#D8CEBC] text-[#171614] placeholder:text-[#8A8276] focus:outline-none focus:border-[#9A6B26] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="invite-venue"
                    className="block text-xs font-medium uppercase tracking-wider text-[#4B4740] mb-2"
                  >
                    Venue Details
                  </label>
                  <input
                    id="invite-venue"
                    type="text"
                    value={venueDetails}
                    onChange={(e) => setVenueDetails(e.target.value)}
                    placeholder="e.g., Alhamra Arts Council Hall 1"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FBF8F3] border border-[#D8CEBC] text-[#171614] placeholder:text-[#8A8276] focus:outline-none focus:border-[#9A6B26] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="invite-message"
                  className="block text-xs font-medium uppercase tracking-wider text-[#4B4740] mb-2"
                >
                  Program &amp; Hospitality Notes
                </label>
                <textarea
                  id="invite-message"
                  rows={4}
                  value={messageNotes}
                  onChange={(e) => setMessageNotes(e.target.value)}
                  placeholder="Share program theme, fellow poets/speakers, travel or accommodation arrangements, and contact details..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FBF8F3] border border-[#D8CEBC] text-[#171614] placeholder:text-[#8A8276] focus:outline-none focus:border-[#9A6B26] transition-colors resize-y"
                />
              </div>

              {validationError && (
                <p
                  role="alert"
                  className="text-xs font-medium text-[#8B2626] bg-[#FDF2F2] border border-[#EBC6C6] px-4 py-3"
                >
                  {validationError}
                </p>
              )}

              {submittedPreview && (
                <div
                  role="status"
                  className="text-xs text-[#1E4438] bg-[#EEF5F1] border border-[#C6DDD1] px-4 py-3 flex items-center justify-between gap-3"
                >
                  <span>
                    Email draft opened for <strong>{POET_PROFILE.contact.email}</strong>. You may also copy the full invitation below or send via WhatsApp.
                  </span>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#171614] text-[#FBF8F3] hover:bg-[#9A6B26] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B26]"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Email Invitation</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyInvitation}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-[#171614] border border-[#D8CEBC] hover:border-[#9A6B26] hover:text-[#9A6B26] transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-4 h-4 text-[#1E4438]" />
                      <span className="text-[#1E4438]">Invitation Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Invitation Email</span>
                    </>
                  )}
                </button>

                <a
                  href={whatsappInviteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3.5 text-sm font-medium text-[#1E4438] hover:text-[#171614] transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send via WhatsApp</span>
                </a>
              </div>
            </form>

            {/* Live Pre-Formatted Invitation Preview */}
            <div className="mt-8 pt-6 border-t border-[#E2D9C9]">
              <div className="flex items-center justify-between gap-2 mb-3">
                <p className="text-xs font-medium uppercase tracking-wider text-[#6E685E]">
                  Formatted Email Summary Preview
                </p>
                <span className="font-mono text-[11px] text-[#9A6B26]">
                  To: {POET_PROFILE.contact.email}
                </span>
              </div>
              <div className="bg-[#F3EDE2]/70 border border-[#E2D9C9] p-4 sm:p-5 text-xs leading-relaxed text-[#2C2925] whitespace-pre-wrap font-mono">
                <p className="font-semibold text-[#171614] pb-2 mb-2 border-b border-[#DFD5C5]">
                  Subject: {formattedSubject}
                </p>
                {formattedBody}
              </div>
            </div>
          </div>

          {/* Right Column: Official Direct Contact Directory (5 cols) */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-[#F3EDE2]/75 border border-[#E2D9C9] p-6 sm:p-8">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9A6B26] mb-1">
                Direct Secretariat
              </p>
              <h3 className="font-serif text-3xl font-semibold text-[#171614]">
                Contact Saghir Tabessum
              </h3>
              {scriptMode === 'ur' && (
                <p dir="rtl" className="mt-1 font-nastaleeq-tight text-xl text-[#9A6B26] text-right">
                  براہِ راست رابطہ — ای میل، واٹس ایپ اور پتہ
                </p>
              )}

              <div className="mt-6 divide-y divide-[#DFD5C5] border-y border-[#DFD5C5]">
                {/* Email */}
                <div className="py-5">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#6E685E]">
                    <Mail className="w-3.5 h-3.5 text-[#9A6B26]" />
                    <span>Official Email</span>
                  </div>
                  <a
                    href={`mailto:${POET_PROFILE.contact.email}`}
                    className="mt-2 block font-mono text-sm sm:text-base font-medium text-[#171614] hover:text-[#9A6B26] transition-colors break-all"
                  >
                    {POET_PROFILE.contact.email}
                  </a>
                  <p className="mt-1 text-xs text-[#6E685E]">
                    Preferred for formal Mushaira invitations, book rights, and academic inquiries.
                  </p>
                </div>

                {/* Mobile & WhatsApp */}
                <div className="py-5">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#6E685E]">
                    <Phone className="w-3.5 h-3.5 text-[#9A6B26]" />
                    <span>Mobile &amp; WhatsApp</span>
                  </div>
                  <a
                    href={`tel:${POET_PROFILE.contact.phoneRaw}`}
                    className="mt-2 block font-mono text-base font-medium text-[#171614] hover:text-[#9A6B26] transition-colors tabular-nums"
                  >
                    {POET_PROFILE.contact.phoneDisplay}
                  </a>
                  <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-medium">
                    <a
                      href={`tel:${POET_PROFILE.contact.phoneRaw}`}
                      className="text-[#171614] underline underline-offset-4 hover:text-[#9A6B26] transition-colors"
                    >
                      Call Directly
                    </a>
                    <span className="text-[#C9BFA9]" aria-hidden="true">
                      /
                    </span>
                    <a
                      href={POET_PROFILE.contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#1E4438] underline underline-offset-4 hover:text-[#9A6B26] transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Message on WhatsApp</span>
                    </a>
                  </div>
                </div>

                {/* Mailing Address */}
                <div className="py-5">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#6E685E]">
                    <MapPin className="w-3.5 h-3.5 text-[#9A6B26]" />
                    <span>Correspondence Address</span>
                  </div>
                  <p className="mt-2 text-sm sm:text-base font-medium text-[#171614]">
                    {POET_PROFILE.contact.addressEn}
                  </p>
                  <p
                    dir="rtl"
                    className="mt-1 font-nastaleeq-tight text-lg text-[#4B4740] text-right"
                  >
                    {POET_PROFILE.contact.addressUr}
                  </p>
                </div>
              </div>
            </div>

            {/* Event Availability Note */}
            <div className="border border-[#E2D9C9] bg-[#FBF8F3] p-6">
              <h4 className="font-serif text-xl font-semibold text-[#171614]">
                Available Engagements
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-[#4B4740]">
                <li>National &amp; International Punjabi and Urdu Mushairas</li>
                <li>University Seminars &amp; Classical Punjabi Literature Lectures</li>
                <li>Book Launches, Literary Festivals &amp; Critical Panels</li>
                <li>Television, Radio &amp; Documentary Interviews</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
