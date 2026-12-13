import { useState } from 'react';
import { Calendar, MapPin, Search, Users } from 'lucide-react';
import { EventDetailModal } from '../components/EventDetailModal';
import { SafeImage } from '../components/SafeImage';
import { useCommunity } from '../context/CommunityContext';
import type { CommunityEvent, EventStatus } from '../types/community';
import { filterEvents } from '../utils/communityLogic';

export function EventsPage() {
  const { events, navigate, rsvps } = useCommunity();
  const [statusFilter, setStatusFilter] = useState<'all' | EventStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEvent, setSelectedEvent] = useState<CommunityEvent | null>(null);

  const filtered = filterEvents(events, statusFilter, searchQuery);
  const upcomingList = filtered.filter((e) => e.status === 'upcoming');
  const pastList = filtered.filter((e) => e.status === 'past');

  const renderCard = (ev: CommunityEvent) => {
    const isRegistered = rsvps.some((r) => r.eventId === ev.id);
    return (
      <article
        key={ev.id}
        className="flex flex-col bg-white border border-[#E4E1D8] rounded-lg overflow-hidden"
      >
        <div className="aspect-[4/3] bg-[#EBE8DF]">
          <SafeImage src={ev.image} alt={ev.imageAlt} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-medium text-[#9B1C1C]">
                {ev.status === 'upcoming' ? 'Upcoming' : 'Past Celebration'} · {ev.suburb}
              </span>
              {isRegistered && (
                <span className="font-medium text-[#166534]">Registered</span>
              )}
            </div>
            <h3 className="font-display text-xl font-semibold text-[#16181D]">{ev.title}</h3>
            <p className="text-sm text-[#52555E] leading-relaxed">{ev.summary}</p>
          </div>

          <div className="pt-4 border-t border-[#E4E1D8] space-y-3">
            <div className="space-y-1.5 text-xs text-[#52555E]">
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-[#9B1C1C]" aria-hidden="true" />
                <span>
                  {ev.dateLabel} · {ev.timeLabel}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#9B1C1C]" aria-hidden="true" />
                <span>{ev.venue}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-3.5 h-3.5 text-[#9B1C1C]" aria-hidden="true" />
                <span className="font-mono-num">
                  {ev.rsvpCount} {ev.status === 'upcoming' ? 'RSVPs' : 'attendees'}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedEvent(ev)}
              aria-label={
                ev.status === 'upcoming'
                  ? `View details and RSVP for ${ev.title}`
                  : `View event archive for ${ev.title}`
              }
              className="w-full py-2.5 px-4 rounded-md bg-[#16181D] text-white text-sm font-medium hover:bg-[#9B1C1C] transition-colors cursor-pointer"
            >
              {ev.status === 'upcoming' ? 'View Details & RSVP' : 'View Event Archive'}
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="bg-[#F7F6F2] min-h-[70vh]">
      <section className="bg-white border-b border-[#E4E1D8] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-widest text-[#9B1C1C]">
                Events
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#16181D]">
                Gather with us across Queensland
              </h1>
              <p className="text-base text-[#52555E]">
                Festivals, Dhime music nights, Samay Baji feasts, and seasonal Jatras — everyone is
                welcome.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/classes')}
              className="px-4 py-2.5 rounded-md border border-[#D4D0C5] bg-[#F7F6F2] text-sm font-medium text-[#16181D] hover:border-[#16181D] transition-colors whitespace-nowrap self-start md:self-auto cursor-pointer"
            >
              View Weekly Classes
            </button>
          </div>

          {/* Filter & Search Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#E4E1D8]">
            <div
              role="group"
              aria-label="Filter events by status"
              className="inline-flex items-center gap-1 p-1 bg-[#F7F6F2] border border-[#E4E1D8] rounded-md self-start"
            >
              {(
                [
                  { id: 'all', label: 'All Events' },
                  { id: 'upcoming', label: 'Upcoming' },
                  { id: 'past', label: 'Past Celebrations' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    statusFilter === tab.id
                      ? 'bg-[#16181D] text-white'
                      : 'text-[#52555E] hover:text-[#16181D]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <Search
                className="w-4 h-4 text-[#52555E] absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <label htmlFor="event-search" className="sr-only">
                Search events by title or Brisbane suburb
              </label>
              <input
                id="event-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search festival or suburb..."
                className="w-full pl-9 pr-3 py-2 text-sm rounded-md border border-[#D4D0C5] bg-white focus:outline-none focus:border-[#9B1C1C]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        {filtered.length === 0 ? (
          <div className="bg-white border border-[#E4E1D8] rounded-lg p-12 text-center space-y-3">
            <h2 className="font-display text-2xl font-semibold text-[#16181D]">
              No matching events found
            </h2>
            <p className="text-sm text-[#52555E]">
              Try clearing your search or switching back to all events.
            </p>
            <button
              type="button"
              onClick={() => {
                setStatusFilter('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-md bg-[#16181D] text-white text-sm font-medium cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <>
            {upcomingList.length > 0 && (
              <div className="space-y-6">
                <h2 className="font-display text-2xl font-semibold text-[#16181D]">Upcoming</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {upcomingList.map(renderCard)}
                </div>
              </div>
            )}

            {pastList.length > 0 && (
              <div className="space-y-6">
                <h2 className="font-display text-2xl font-semibold text-[#16181D]">
                  Past celebrations
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {pastList.map(renderCard)}
                </div>
              </div>
            )}
          </>
        )}
      </section>

      {selectedEvent && (
        <EventDetailModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
      )}
    </div>
  );
}
