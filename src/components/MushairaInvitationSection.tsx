import { useMemo, useState } from 'react';
import { Check, Copy, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { POET_PROFILE, type ScriptMode } from '../data/poetProfile';

interface MushairaInvitationSectionProps {
  scriptMode: ScriptMode;
}

const EVENT_TYPES = [
  'Mushaira',
  'Book Launch / Seminar',
  'University Lecture',
  'Media / TV Interview',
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
      `We are deeply honoured to invite you as a distinguished guest and poet for our upcoming ${eventType}.`,
      '',
      'EVENT DETAILS',
      `Organizer Name: ${organizerName.trim() || '[Your Name]'}`,
      `Organization / Institution: ${organization.trim() || '[Literary Society / University / Organizer]'}`,
      `Event Type: ${eventType}`,
      `City & Country: ${cityCountry.trim() || '[City, Country]'}`,
      `Proposed Date(s): ${proposedDate.trim() || '[Proposed Date(s)]'}`,
      `Venue: ${venueDetails.trim() || '[Venue Name & Address]'}`,
      '',
      'PROGRAM & HOSPITALITY NOTES',
      messageNotes.trim() ||
        'Please share your availability and preferred travel or hospitality arrangements so our organizing committee may coordinate with care.',
      '',
      'With highest regards,',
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
        'Please provide the Organizer Name and City & Country before sending your invitation.'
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
      // Clipboard restricted fallback
    }
  };

  return (
    <section id="invitations" className="py-20 lg:py-28 bg-[#FAF6EE] text-[#161412] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-9 border-b border-[#DFD5C3]"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#9A6E28] mb-3">
              05 · Mushaira Bookings &amp; Secretariat
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#161412]">
              Invite Saghir Tabessum
            </h2>
            <p className="mt-3.5 text-sm sm:text-base text-[#4A453D] leading-relaxed">
              Extend an official invitation for international or domestic Mushairas, university literary talks, book launches, cultural festivals, or broadcast interviews.
            </p>
          </div>

          <p dir="rtl" className="font-nastaleeq text-2xl sm:text-3xl text-[#9A6E28] shrink-0">
            مشاعروں، سیمینارز اور ادبی تقریبات کے لیے دعوت نامہ
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Luxury Invitation Composer (7 cols) */}
          <div className="lg:col-span-7 bg-[#F5EFE3] border border-[#DDD2BE] p-6 sm:p-9 lg:p-10">
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Interactive Event Type Selector */}
              <div>
                <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#9A6E28] mb-3">
                  Select Occasion
                </span>
                <div className="flex flex-wrap gap-2">
                  {EVENT_TYPES.map((type) => {
                    const isSelected = eventType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setEventType(type)}
                        className={`px-3.5 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                          isSelected
                            ? 'bg-[#161412] text-[#FAF6EE] border-[#161412]'
                            : 'bg-[#FAF6EE] text-[#4A453D] border-[#D8CCB7] hover:border-[#9A6E28] hover:text-[#161412]'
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
                    htmlFor="invite-organizer"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4A453D] mb-2"
                  >
                    Organizer Name <span className="text-[#9A6E28]">*</span>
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
                    className="w-full px-4 py-3 text-sm bg-[#FAF6EE] border border-[#D8CCB7] text-[#161412] placeholder:text-[#8E8577] focus:outline-none focus:border-[#9A6E28] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="invite-organization"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4A453D] mb-2"
                  >
                    Organization / Society
                  </label>
                  <input
                    id="invite-organization"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="e.g., Alhamra Arts Council / University"
                    className="w-full px-4 py-3 text-sm bg-[#FAF6EE] border border-[#D8CCB7] text-[#161412] placeholder:text-[#8E8577] focus:outline-none focus:border-[#9A6E28] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="invite-city"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4A453D] mb-2"
                  >
                    City &amp; Country <span className="text-[#9A6E28]">*</span>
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
                    placeholder="e.g., Lahore, Pakistan / London, UK"
                    className="w-full px-4 py-3 text-sm bg-[#FAF6EE] border border-[#D8CCB7] text-[#161412] placeholder:text-[#8E8577] focus:outline-none focus:border-[#9A6E28] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="invite-date"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4A453D] mb-2"
                  >
                    Proposed Date(s)
                  </label>
                  <input
                    id="invite-date"
                    type="text"
                    value={proposedDate}
                    onChange={(e) => setProposedDate(e.target.value)}
                    placeholder="e.g., March 21, 2027 · 6:00 PM"
                    className="w-full px-4 py-3 text-sm bg-[#FAF6EE] border border-[#D8CCB7] text-[#161412] placeholder:text-[#8E8577] focus:outline-none focus:border-[#9A6E28] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="invite-venue"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#4A453D] mb-2"
                >
                  Venue Details
                </label>
                <input
                  id="invite-venue"
                  type="text"
                  value={venueDetails}
                  onChange={(e) => setVenueDetails(e.target.value)}
                  placeholder="Auditorium, Cultural Centre, University Hall, or Studio Name"
                  className="w-full px-4 py-3 text-sm bg-[#FAF6EE] border border-[#D8CCB7] text-[#161412] placeholder:text-[#8E8577] focus:outline-none focus:border-[#9A6E28] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="invite-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#4A453D] mb-2"
                >
                  Invitation Note &amp; Hospitality Arrangements
                </label>
                <textarea
                  id="invite-message"
                  rows={4}
                  value={messageNotes}
                  onChange={(e) => setMessageNotes(e.target.value)}
                  placeholder="Share event theme, fellow guests, travel & accommodation arrangements, and return contact details..."
                  className="w-full px-4 py-3 text-sm bg-[#FAF6EE] border border-[#D8CCB7] text-[#161412] placeholder:text-[#8E8577] focus:outline-none focus:border-[#9A6E28] transition-colors resize-y"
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
                  className="text-xs text-[#122620] bg-[#EAF3EE] border border-[#BDD6C7] px-4 py-3"
                >
                  Official invitation email draft prepared for <strong>{POET_PROFILE.contact.email}</strong>. You may also copy the letter below or dispatch via WhatsApp.
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.06em] uppercase bg-[#161412] text-[#FAF6EE] hover:bg-[#9A6E28] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6E28]"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Official Email</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyInvitation}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-xs sm:text-sm font-medium text-[#161412] bg-[#FAF6EE] border border-[#D4C8B4] hover:border-[#9A6E28] hover:text-[#9A6E28] transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-4 h-4 text-[#122620]" />
                      <span className="text-[#122620]">Invitation Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Invitation</span>
                    </>
                  )}
                </button>

                <a
                  href={whatsappInviteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3.5 text-xs sm:text-sm font-semibold text-[#122620] hover:text-[#9A6E28] transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Dispatch</span>
                </a>
              </div>
            </form>

            {/* Embossed Invitation Letter Preview */}
            <div className="mt-9 pt-7 border-t border-[#DDD2BE]">
              <div className="flex items-center justify-between gap-2 mb-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9A6E28]">
                  Live Invitation Letter Preview
                </p>
                <span className="font-mono text-[11px] text-[#70685D]">
                  {POET_PROFILE.contact.email}
                </span>
              </div>
              <div className="bg-[#FAF6EE] border border-[#DDD2BE] p-5 text-xs leading-relaxed text-[#2D2924] whitespace-pre-wrap font-mono">
                <p className="font-semibold text-[#161412] pb-2.5 mb-2.5 border-b border-[#E6DDCC]">
                  Subject: {formattedSubject}
                </p>
                {formattedBody}
              </div>
            </div>
          </div>

          {/* Right Column: Obsidian & Gold Direct Secretariat Card (5 cols) */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-[#12100E] text-[#FAF6EE] border border-[#D4AF6A]/35 p-7 sm:p-9 relative">
              <span
                aria-hidden="true"
                className="absolute -top-px -left-px w-6 h-6 border-t-2 border-l-2 border-[#D4AF6A]"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-px -right-px w-6 h-6 border-b-2 border-r-2 border-[#D4AF6A]"
              />

              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#D4AF6A] mb-1.5">
                Direct Secretariat
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF6EE]">
                Saghir Tabessum
              </h3>
              {scriptMode === 'ur' && (
                <p dir="rtl" className="mt-1 font-nastaleeq-tight text-2xl text-[#D4AF6A] text-right">
                  براہِ راست رابطہ
                </p>
              )}

              <div className="mt-7 divide-y divide-white/10 border-y border-white/10">
                {/* Email */}
                <div className="py-5">
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#D4AF6A]">
                    <Mail className="w-3.5 h-3.5" />
                    <span>Official Email</span>
                  </div>
                  <a
                    href={`mailto:${POET_PROFILE.contact.email}`}
                    className="mt-2 block font-mono text-sm sm:text-base font-medium text-[#FAF6EE] hover:text-[#D4AF6A] transition-colors break-all"
                  >
                    {POET_PROFILE.contact.email}
                  </a>
                  <p className="mt-1.5 text-xs text-[#9E9587]">
                    For Mushaira invitations, publishing permissions, and university seminars.
                  </p>
                </div>

                {/* Mobile & WhatsApp */}
                <div className="py-5">
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#D4AF6A]">
                    <Phone className="w-3.5 h-3.5" />
                    <span>Mobile &amp; WhatsApp</span>
                  </div>
                  <a
                    href={`tel:${POET_PROFILE.contact.phoneRaw}`}
                    className="mt-2 block font-mono text-base sm:text-lg font-medium text-[#FAF6EE] hover:text-[#D4AF6A] transition-colors tabular-nums"
                  >
                    {POET_PROFILE.contact.phoneDisplay}
                  </a>
                  <div className="mt-3.5 flex flex-wrap items-center gap-4 text-xs font-medium">
                    <a
                      href={`tel:${POET_PROFILE.contact.phoneRaw}`}
                      className="text-[#FAF6EE] underline underline-offset-4 hover:text-[#D4AF6A] transition-colors"
                    >
                      Call Directly
                    </a>
                    <span className="text-white/25" aria-hidden="true">
                      /
                    </span>
                    <a
                      href={POET_PROFILE.contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#D4AF6A] underline underline-offset-4 hover:text-[#FAF6EE] transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Message on WhatsApp</span>
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="py-5">
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#D4AF6A]">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Residence &amp; Correspondence</span>
                  </div>
                  <p className="mt-2 text-sm sm:text-base text-[#FAF6EE]">
                    {POET_PROFILE.contact.addressEn}
                  </p>
                  <p
                    dir="rtl"
                    className="mt-1.5 font-nastaleeq-tight text-lg text-[#D4AF6A] text-right"
                  >
                    {POET_PROFILE.contact.addressUr}
                  </p>
                </div>
              </div>
            </div>

            {/* Engagements Box */}
            <div className="bg-[#F2ECE0] border border-[#DDD2BE] p-6 sm:p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9A6E28] mb-2">
                Speaking &amp; Recitation
              </p>
              <h4 className="font-serif text-2xl font-semibold text-[#161412]">
                Literary Engagements
              </h4>
              <ul className="mt-3.5 space-y-2.5 text-sm text-[#4A453D]">
                <li>International &amp; National Punjabi and Urdu Mushairas</li>
                <li>University Keynote Talks on Classical &amp; Modern Punjabi Verse</li>
                <li>Book Launches, Literary Festivals &amp; Cross-Border Forums</li>
                <li>Television, Radio &amp; Documentary Broadcasts</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
