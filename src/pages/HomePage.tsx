import { useState } from 'react';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { useCommunity } from '../context/CommunityContext';
import { ASSETS, MEMBERSHIP_PLANS } from '../data/seedData';
import { formatAudCurrency } from '../utils/communityLogic';
import { EventDetailModal } from '../components/EventDetailModal';
import type { CommunityEvent } from '../types/community';

export function HomePage() {
  const { navigate, events, gallery, feedbacks } = useCommunity();
  const [selectedGift, setSelectedGift] = useState<number>(25);
  const [modalEvent, setModalEvent] = useState<CommunityEvent | null>(null);

  const upcomingEvents = events.filter((e) => e.status === 'upcoming');
  const nextEvent = upcomingEvents[0];
  const publicVoices = feedbacks.filter((f) => f.sharePublicly).slice(0, 3);
  const featuredGallery = gallery.slice(0, 3);

  return (
    <div>
      {/* 1. Architectural Broadsheet Hero */}
      <section className="border-b border-[#E4E1D8] bg-[#F7F6F2] bg-architectural-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Proposition Column */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6 sm:space-y-8">
              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-center gap-3.5">
                  <img
                    src={ASSETS.logoPng}
                    alt="Newa Queensland Official Emblem"
                    className="w-12 h-12 sm:w-16 sm:h-16 object-contain shrink-0"
                  />
                  <div className="text-xs font-medium tracking-wide text-[#52555E]">
                    <div>Newa Queensland Inc.</div>
                    <div className="text-[#9B1C1C]">Brisbane · Gold Coast · Sunshine Coast</div>
                  </div>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold leading-[1.08] tracking-tight text-[#16181D] text-balance max-w-2xl">
                  Preserving Newa Heritage Across Queensland
                </h1>

                <p className="text-base sm:text-lg text-[#52555E] leading-relaxed max-w-xl">
                  A welcoming cultural home for Newari language, Dhime percussion, Samay Baji feasts,
                  and seasonal Jatra traditions shared beside the Brisbane River and beyond.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => navigate('/membership')}
                    className="px-6 py-3 rounded-md bg-[#9B1C1C] text-white text-sm font-medium hover:bg-[#7F1D1D] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B1C1C]"
                  >
                    Become a member
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/events')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-[#D4D0C5] bg-white text-[#16181D] text-sm font-medium hover:border-[#16181D] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    See upcoming events
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Operational Community Strip */}
              <div className="pt-6 border-t border-[#E4E1D8] grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
                <div>
                  <div className="text-xs text-[#52555E]">Next Gathering</div>
                  <div className="font-medium text-[#16181D] mt-0.5">
                    {nextEvent ? nextEvent.dateLabel : 'Coming Soon'}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#52555E]">Weekly Classes</div>
                  <button
                    type="button"
                    onClick={() => navigate('/classes')}
                    className="font-medium text-[#9B1C1C] hover:underline mt-0.5 text-left cursor-pointer"
                  >
                    Dhime, Bansuri &amp; Nepal Bhasa
                  </button>
                </div>
                <div>
                  <div className="text-xs text-[#52555E]">Annual Membership</div>
                  <div className="font-mono-num font-medium text-[#16181D] mt-0.5">
                    From $25 / yr
                  </div>
                </div>
              </div>
            </div>

            {/* Right Framed Exhibition Column */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="flex-1 flex flex-col bg-white border border-[#E4E1D8] rounded-lg overflow-hidden">
                <div className="relative flex-1 min-h-[300px] bg-[#EBE8DF]">
                  <SafeImage
                    src={ASSETS.heroCelebration}
                    alt="Newa Queensland community members in Haku Patasi and Daura Suruwal with Dhime drums beside the Brisbane River and Story Bridge"
                    className="w-full h-full object-cover"
                  />
                </div>
                {nextEvent && (
                  <button
                    type="button"
                    onClick={() => setModalEvent(nextEvent)}
                    className="w-full text-left p-5 bg-white border-t border-[#E4E1D8] hover:bg-[#FAF9F6] transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center justify-between gap-4 text-xs text-[#9B1C1C] font-medium">
                      <span>Featured Next Event · {nextEvent.suburb}</span>
                      <span className="font-mono-num text-[#52555E]">
                        {nextEvent.rsvpCount} RSVPs
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-center justify-between gap-3">
                      <span className="font-display text-lg font-semibold text-[#16181D] group-hover:text-[#9B1C1C] transition-colors">
                        {nextEvent.title}
                      </span>
                      <ArrowRight
                        className="w-4 h-4 text-[#52555E] group-hover:text-[#9B1C1C] shrink-0 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-1 text-xs text-[#52555E]">
                      {nextEvent.dateLabel} · {nextEvent.venue}
                    </p>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Upcoming Events & Classes Index */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#E4E1D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E4E1D8]">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[#9B1C1C]">
                What&apos;s On
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#16181D] mt-1">
                Upcoming events &amp; workshops
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/events')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#9B1C1C] hover:text-[#7F1D1D] whitespace-nowrap cursor-pointer"
            >
              All events, including past celebrations
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
            {upcomingEvents.slice(0, 3).map((ev) => (
              <article
                key={ev.id}
                className="flex flex-col bg-[#F7F6F2] border border-[#E4E1D8] rounded-lg overflow-hidden"
              >
                <div className="aspect-[4/3] bg-[#EBE8DF]">
                  <SafeImage
                    src={ev.image}
                    alt={ev.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="text-xs text-[#52555E]">
                      Upcoming · {ev.suburb}
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#16181D]">
                      {ev.title}
                    </h3>
                    <p className="text-sm text-[#52555E] leading-relaxed">{ev.summary}</p>
                  </div>

                  <div className="pt-4 border-t border-[#E4E1D8] space-y-3">
                    <div className="space-y-1 text-xs text-[#52555E]">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-[#9B1C1C]" aria-hidden="true" />
                        <span>{ev.dateLabel}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#9B1C1C]" aria-hidden="true" />
                        <span>{ev.venue}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setModalEvent(ev)}
                      aria-label={`Details and RSVP for ${ev.title}`}
                      className="w-full py-2.5 px-4 rounded-md bg-white border border-[#D4D0C5] text-sm font-medium text-[#16181D] hover:border-[#9B1C1C] hover:text-[#9B1C1C] transition-colors cursor-pointer"
                    >
                      Details &amp; RSVP
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Dark Charcoal Mission & Heritage Crest Band */}
      <section className="py-20 bg-[#16181D] text-white bg-charcoal-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-4 flex flex-col items-center lg:items-start">
              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-white p-3 border border-white/15">
                <img
                  src={ASSETS.logoPng}
                  alt="Newa Queensland Inc. Official Crest featuring Kumari Rath, Story Bridge, Lakhey, and Dhime"
                  className="w-full h-full object-contain"
                />
              </div>
              <p className="mt-4 text-xs text-[#A3A6B0] text-center lg:text-left max-w-xs">
                Our emblem unites the Kathmandu Valley&apos;s Kumari Rath, Lakhey, and Dhime with
                Brisbane&apos;s Story Bridge and riverfront skyline.
              </p>
            </div>

            <div className="lg:col-span-8 space-y-8">
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-[#E8B86D]">
                  Our Mission
                </p>
                <blockquote className="font-display text-2xl sm:text-3xl lg:text-4xl font-medium leading-snug text-white mt-3 text-balance">
                  &ldquo;To foster, practice, and pass on Newari heritage, Nepal Bhasa language,
                  traditional music, and community solidarity across Queensland.&rdquo;
                </blockquote>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-white/10">
                <div>
                  <div className="text-xs font-mono-num text-[#E8B86D]">01</div>
                  <h3 className="font-display text-lg font-semibold mt-1">Language &amp; Script</h3>
                  <p className="text-sm text-[#B8BCC6] mt-1 leading-relaxed">
                    Weekly Nepal Bhasa &amp; Ranjana script workshops for Queensland youth and
                    families.
                  </p>
                </div>
                <div>
                  <div className="text-xs font-mono-num text-[#E8B86D]">02</div>
                  <h3 className="font-display text-lg font-semibold mt-1">Dhime &amp; Bansuri</h3>
                  <p className="text-sm text-[#B8BCC6] mt-1 leading-relaxed">
                    Preserving living Newa percussion and wind ensembles for civic festivals and
                    Jatras.
                  </p>
                </div>
                <div>
                  <div className="text-xs font-mono-num text-[#E8B86D]">03</div>
                  <h3 className="font-display text-lg font-semibold mt-1">Festivals &amp; Bhoye</h3>
                  <p className="text-sm text-[#B8BCC6] mt-1 leading-relaxed">
                    Celebrating Indra Jatra, Mha Puja, Gai Jatra, and Yomari Punhi with shared
                    feasts.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Curated Community Gallery Preview */}
      <section className="py-16 lg:py-20 bg-[#F7F6F2] border-b border-[#E4E1D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[#9B1C1C]">
                Gallery
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#16181D] mt-1">
                Moments from our community
              </h2>
              <p className="text-sm text-[#52555E] mt-2">
                Photographs from our festivals, music ensembles, and gatherings across Brisbane.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/gallery')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#9B1C1C] hover:text-[#7F1D1D] whitespace-nowrap cursor-pointer"
            >
              Browse the gallery
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {featuredGallery.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate('/gallery')}
                className={`${
                  idx === 0 ? 'md:col-span-6' : 'md:col-span-3'
                } group text-left bg-white border border-[#E4E1D8] rounded-lg overflow-hidden hover:border-[#9B1C1C] transition-colors cursor-pointer`}
              >
                <div className={`${idx === 0 ? 'aspect-[16/10]' : 'aspect-[4/3] md:aspect-[3/4]'} bg-[#EBE8DF] overflow-hidden`}>
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                  />
                </div>
                <div className="p-4">
                  <div className="text-xs text-[#52555E]">
                    {item.category} · {item.dateLabel}
                  </div>
                  <div className="font-display text-base font-semibold text-[#16181D] mt-1">
                    {item.title}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Membership Overview & Structured Pricing Index */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#E4E1D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-medium uppercase tracking-widest text-[#9B1C1C]">
                Membership
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#16181D]">
                Become a member of Newa Queensland
              </h2>
              <p className="text-base text-[#52555E] leading-relaxed">
                Help keep Newari heritage thriving across Queensland. Members receive discounted
                entry to festivals and feasts, reduced class fees, early event updates, and voting
                rights at our Annual General Meeting.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/membership')}
                  className="px-6 py-3 rounded-md bg-[#9B1C1C] text-white text-sm font-medium hover:bg-[#7F1D1D] transition-colors cursor-pointer"
                >
                  Become a member
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/classes')}
                  className="px-5 py-3 rounded-md border border-[#D4D0C5] text-sm font-medium text-[#16181D] hover:border-[#16181D] transition-colors cursor-pointer"
                >
                  Explore classes
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ul
                aria-label="Membership prices"
                className="border border-[#E4E1D8] rounded-lg divide-y divide-[#E4E1D8] bg-[#F7F6F2]"
              >
                {MEMBERSHIP_PLANS.map((plan) => (
                  <li key={plan.id}>
                    <button
                      type="button"
                      onClick={() => navigate('/membership', { plan: plan.id })}
                      className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-white transition-colors cursor-pointer group"
                    >
                      <div>
                        <div className="font-medium text-[#16181D] group-hover:text-[#9B1C1C] transition-colors">
                          {plan.name}
                        </div>
                        <div className="text-xs text-[#52555E] mt-0.5">{plan.audienceNote}</div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-mono-num font-semibold text-[#16181D]">
                          {formatAudCurrency(plan.price)}
                        </div>
                        <div className="text-xs text-[#52555E]">
                          {plan.billingCycle === 'yearly' ? '/ year' : 'once'}
                        </div>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Split Action Band: Support Us + Community Voices */}
      <section className="py-16 lg:py-20 bg-[#F7F6F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Support Us Quick Gift */}
          <div className="lg:col-span-5 bg-white border border-[#E4E1D8] rounded-lg p-7 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-widest text-[#9B1C1C]">
                Support us
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#16181D]">
                Help us keep the festivals going
              </h2>
              <p className="text-sm text-[#52555E] leading-relaxed">
                We are a volunteer-run Queensland community association. Every gift supports
                instruments, youth classes, and free cultural showcases.
              </p>
            </div>

            <div className="space-y-4">
              <div className="text-xs font-medium text-[#16181D]">Give a one-off gift (AUD)</div>
              <div role="group" aria-label="Give a one-off gift" className="grid grid-cols-4 gap-2">
                {[10, 25, 50, 100].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setSelectedGift(amt)}
                    className={`py-2.5 rounded-md border text-sm font-mono-num font-medium transition-colors cursor-pointer ${
                      selectedGift === amt
                        ? 'bg-[#16181D] text-white border-[#16181D]'
                        : 'bg-[#F7F6F2] text-[#16181D] border-[#D4D0C5] hover:border-[#16181D]'
                    }`}
                  >
                    ${amt}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigate('/support', { giftAmount: selectedGift })}
                  className="px-5 py-2.5 rounded-md bg-[#9B1C1C] text-white text-sm font-medium hover:bg-[#7F1D1D] transition-colors cursor-pointer"
                >
                  Continue with ${selectedGift}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/support')}
                  className="text-sm font-medium text-[#52555E] hover:text-[#16181D] underline underline-offset-4 cursor-pointer"
                >
                  Give a different amount
                </button>
              </div>
            </div>
          </div>

          {/* Community Voices */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-[#9B1C1C]">
                  Community voices
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#16181D] mt-1">
                  What people say
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('/feedback')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#9B1C1C] hover:text-[#7F1D1D] whitespace-nowrap cursor-pointer"
              >
                Share your feedback
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-4">
              {publicVoices.map((voice) => (
                <blockquote
                  key={voice.id}
                  className="bg-white border border-[#E4E1D8] rounded-lg p-6 space-y-3"
                >
                  <p className="text-sm sm:text-base text-[#16181D] leading-relaxed">
                    &ldquo;{voice.message}&rdquo;
                  </p>
                  <footer className="text-xs text-[#52555E]">
                    <span className="font-semibold text-[#16181D]">{voice.name}</span>
                    {voice.roleOrSuburb ? ` · ${voice.roleOrSuburb}` : ''} · {voice.eventAttended}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {modalEvent && <EventDetailModal event={modalEvent} onClose={() => setModalEvent(null)} />}
    </div>
  );
}
