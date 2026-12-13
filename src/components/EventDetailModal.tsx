import { useState } from 'react';
import { Calendar, CheckCircle2, MapPin, Users, X } from 'lucide-react';
import { useCommunity } from '../context/CommunityContext';
import { validateRsvpForm } from '../utils/communityLogic';
import { SafeImage } from './SafeImage';
import type { CommunityEvent } from '../types/community';

interface EventDetailModalProps {
  event: CommunityEvent;
  onClose: () => void;
}

export function EventDetailModal({ event, onClose }: EventDetailModalProps) {
  const { member, addEventRsvp, rsvps } = useCommunity();
  const [fullName, setFullName] = useState(member?.fullName ?? '');
  const [email, setEmail] = useState(member?.email ?? '');
  const [guests, setGuests] = useState(1);
  const [dietaryNotes, setDietaryNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRsvpId, setSubmittedRsvpId] = useState<string | null>(null);

  const existingRsvp = rsvps.find((r) => r.eventId === event.id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateRsvpForm({ fullName, email, guests });
    if (!check.valid) {
      setErrors(check.errors);
      return;
    }
    setErrors({});
    const created = addEventRsvp({
      eventId: event.id,
      eventTitle: event.title,
      fullName: fullName.trim(),
      email: email.trim(),
      guests,
      dietaryNotes: dietaryNotes.trim() || undefined,
    });
    setSubmittedRsvpId(created.id);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="event-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#16181D]/70 backdrop-blur-xs p-4 overflow-y-auto"
    >
      <div className="relative w-full max-w-3xl bg-white border border-[#E4E1D8] rounded-lg overflow-hidden my-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close event details"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-md bg-white/95 border border-[#E4E1D8] text-[#16181D] flex items-center justify-center hover:bg-[#16181D] hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 bg-[#EBE8DF]">
            <SafeImage
              src={event.image}
              alt={event.imageAlt}
              className="w-full h-56 md:h-full object-cover"
            />
          </div>

          <div className="md:col-span-7 p-6 sm:p-8 space-y-5 max-h-[82vh] overflow-y-auto">
            <div className="space-y-2 pr-8">
              <div className="text-xs font-medium text-[#9B1C1C]">
                {event.status === 'upcoming' ? 'Upcoming Event' : 'Past Celebration'} · {event.suburb}
              </div>
              <h2 id="event-modal-title" className="font-display text-2xl font-semibold text-[#16181D]">
                {event.title}
              </h2>
            </div>

            <div className="space-y-2 text-sm text-[#52555E] border-y border-[#E4E1D8] py-3">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#9B1C1C] shrink-0" aria-hidden="true" />
                <span>
                  {event.dateLabel} · {event.timeLabel}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#9B1C1C] shrink-0" aria-hidden="true" />
                <span>{event.venue}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-[#9B1C1C] shrink-0" aria-hidden="true" />
                <span className="font-mono-num">
                  {event.rsvpCount} community {event.status === 'upcoming' ? 'RSVPs' : 'attendees'} ·{' '}
                  {event.ticketInfo}
                </span>
              </div>
            </div>

            <p className="text-sm text-[#32353D] leading-relaxed">{event.description}</p>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#52555E] mb-2">
                Program Highlights
              </h3>
              <ul className="space-y-1.5 text-sm text-[#16181D]">
                {event.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#9B1C1C] mt-1" aria-hidden="true">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {event.status === 'upcoming' && (
              <div className="pt-3 border-t border-[#E4E1D8]">
                {submittedRsvpId || existingRsvp ? (
                  <div className="p-4 rounded-md bg-[#F7F6F2] border border-[#E4E1D8] space-y-1">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#16181D]">
                      <CheckCircle2 className="w-4 h-4 text-[#166534]" aria-hidden="true" />
                      RSVP Confirmed for {event.title}
                    </div>
                    <p className="text-xs text-[#52555E]">
                      Registered under {(existingRsvp?.fullName || fullName)} (
                      {existingRsvp?.guests || guests} guest
                      {(existingRsvp?.guests || guests) > 1 ? 's' : ''}). View your pass anytime in
                      the Member Portal.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-3">
                    <h3 className="font-display text-lg font-semibold text-[#16181D]">
                      Reserve your spot
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="rsvp-name" className="block text-xs font-medium text-[#16181D] mb-1">
                          Full name
                        </label>
                        <input
                          id="rsvp-name"
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Sunita Shrestha"
                          className="w-full px-3 py-2 text-sm rounded-md border border-[#D4D0C5] bg-white focus:outline-none focus:border-[#9B1C1C]"
                        />
                        {errors.fullName && (
                          <p className="text-xs text-[#9B1C1C] mt-1">{errors.fullName}</p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="rsvp-email" className="block text-xs font-medium text-[#16181D] mb-1">
                          Email address
                        </label>
                        <input
                          id="rsvp-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full px-3 py-2 text-sm rounded-md border border-[#D4D0C5] bg-white focus:outline-none focus:border-[#9B1C1C]"
                        />
                        {errors.email && (
                          <p className="text-xs text-[#9B1C1C] mt-1">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="rsvp-guests" className="block text-xs font-medium text-[#16181D] mb-1">
                          Number of guests
                        </label>
                        <input
                          id="rsvp-guests"
                          type="number"
                          min={1}
                          max={10}
                          value={guests}
                          onChange={(e) => setGuests(Number(e.target.value))}
                          className="w-full px-3 py-2 text-sm rounded-md border border-[#D4D0C5] bg-white font-mono-num focus:outline-none focus:border-[#9B1C1C]"
                        />
                        {errors.guests && (
                          <p className="text-xs text-[#9B1C1C] mt-1">{errors.guests}</p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="rsvp-dietary" className="block text-xs font-medium text-[#16181D] mb-1">
                          Dietary preference (optional)
                        </label>
                        <input
                          id="rsvp-dietary"
                          type="text"
                          value={dietaryNotes}
                          onChange={(e) => setDietaryNotes(e.target.value)}
                          placeholder="Vegetarian, nut-free, etc."
                          className="w-full px-3 py-2 text-sm rounded-md border border-[#D4D0C5] bg-white focus:outline-none focus:border-[#9B1C1C]"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto px-5 py-2.5 text-sm font-medium rounded-md bg-[#9B1C1C] text-white hover:bg-[#7F1D1D] transition-colors cursor-pointer"
                    >
                      Confirm RSVP
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
