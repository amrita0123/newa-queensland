import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useCommunity } from '../context/CommunityContext';
import { validateFeedbackForm } from '../utils/communityLogic';

export function FeedbackPage() {
  const { feedbacks, addFeedback, events, member } = useCommunity();
  const [name, setName] = useState(member?.fullName ?? '');
  const [email, setEmail] = useState(member?.email ?? '');
  const [eventAttended, setEventAttended] = useState(events[0]?.title ?? 'Community Gathering');
  const [roleOrSuburb, setRoleOrSuburb] = useState(member?.suburb ?? '');
  const [message, setMessage] = useState('');
  const [sharePublicly, setSharePublicly] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateFeedbackForm({ name, email, message });
    if (!check.valid) {
      setErrors(check.errors);
      return;
    }
    setErrors({});
    addFeedback({
      name: name.trim(),
      email: email.trim(),
      eventAttended,
      roleOrSuburb: roleOrSuburb.trim() || undefined,
      message: message.trim(),
      sharePublicly,
    });
    setMessage('');
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F7F6F2] min-h-[70vh]">
      <section className="bg-white border-b border-[#E4E1D8] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-widest text-[#9B1C1C]">Feedback</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#16181D]">
            Tell us what you think
          </h1>
          <p className="text-base text-[#52555E]">
            Been to one of our Queensland events or classes? Share your reflections to help our
            committee improve future gatherings.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6">
          {submitted ? (
            <div className="bg-white border border-[#E4E1D8] rounded-lg p-8 space-y-4">
              <div className="flex items-center gap-2 text-lg font-display font-semibold text-[#16181D]">
                <CheckCircle2 className="w-6 h-6 text-[#166534]" aria-hidden="true" />
                Thank you for sharing your feedback!
              </div>
              <p className="text-sm text-[#52555E]">
                {sharePublicly
                  ? 'Your reflection is now published in Community Voices alongside fellow Queensland members.'
                  : 'Your private note has been recorded for our executive committee.'}
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-4 py-2 rounded-md bg-[#16181D] text-white text-sm font-medium cursor-pointer"
              >
                Send another reflection
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white border border-[#E4E1D8] rounded-lg p-6 sm:p-8 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="fb-name" className="block text-xs font-medium text-[#16181D] mb-1">
                    Your name
                  </label>
                  <input
                    id="fb-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Maya Tuladhar"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4D0C5] focus:outline-none focus:border-[#9B1C1C]"
                  />
                  {errors.name && <p className="text-xs text-[#9B1C1C] mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="fb-email" className="block text-xs font-medium text-[#16181D] mb-1">
                    Email address
                  </label>
                  <input
                    id="fb-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4D0C5] focus:outline-none focus:border-[#9B1C1C]"
                  />
                  {errors.email && <p className="text-xs text-[#9B1C1C] mt-1">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="fb-event" className="block text-xs font-medium text-[#16181D] mb-1">
                    Event or class attended
                  </label>
                  <select
                    id="fb-event"
                    value={eventAttended}
                    onChange={(e) => setEventAttended(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4D0C5] bg-white focus:outline-none focus:border-[#9B1C1C]"
                  >
                    {events.map((ev) => (
                      <option key={ev.id} value={ev.title}>
                        {ev.title}
                      </option>
                    ))}
                    <option value="Weekly Cultural Classes">Weekly Cultural Classes</option>
                    <option value="General Community">General Community</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="fb-suburb" className="block text-xs font-medium text-[#16181D] mb-1">
                    Suburb or role (optional)
                  </label>
                  <input
                    id="fb-suburb"
                    type="text"
                    value={roleOrSuburb}
                    onChange={(e) => setRoleOrSuburb(e.target.value)}
                    placeholder="e.g. New Farm, Brisbane"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4D0C5] focus:outline-none focus:border-[#9B1C1C]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="fb-message" className="block text-xs font-medium text-[#16181D] mb-1">
                  Your feedback
                </label>
                <textarea
                  id="fb-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what stood out or how we can make future events even warmer..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4D0C5] focus:outline-none focus:border-[#9B1C1C]"
                />
                {errors.message && <p className="text-xs text-[#9B1C1C] mt-1">{errors.message}</p>}
              </div>

              <label className="flex items-start gap-2.5 text-sm text-[#16181D] cursor-pointer">
                <input
                  type="checkbox"
                  checked={sharePublicly}
                  onChange={(e) => setSharePublicly(e.target.checked)}
                  className="mt-1 accent-[#9B1C1C]"
                />
                <span>
                  Share my feedback publicly in <strong>Community Voices</strong> on the homepage
                </span>
              </label>

              <button
                type="submit"
                className="px-6 py-3 rounded-md bg-[#9B1C1C] text-white text-sm font-medium hover:bg-[#7F1D1D] transition-colors cursor-pointer"
              >
                Send feedback
              </button>
            </form>
          )}
        </div>

        <div className="lg:col-span-6 space-y-5">
          <h2 className="font-display text-2xl font-semibold text-[#16181D]">
            Recent Community Voices
          </h2>
          <div className="space-y-4">
            {feedbacks
              .filter((f) => f.sharePublicly)
              .map((voice) => (
                <blockquote
                  key={voice.id}
                  className="bg-white border border-[#E4E1D8] rounded-lg p-6 space-y-2.5"
                >
                  <p className="text-sm text-[#16181D] leading-relaxed">&ldquo;{voice.message}&rdquo;</p>
                  <footer className="text-xs text-[#52555E]">
                    <span className="font-semibold text-[#16181D]">{voice.name}</span>
                    {voice.roleOrSuburb ? ` · ${voice.roleOrSuburb}` : ''} · {voice.eventAttended}
                  </footer>
                </blockquote>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}
