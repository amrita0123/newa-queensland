import { useState } from 'react';
import { CheckCircle2, Mail, MapPin } from 'lucide-react';
import { useCommunity } from '../context/CommunityContext';
import { validateContactForm } from '../utils/communityLogic';

const TOPICS = [
  'General Inquiry',
  'Membership & Student Verification',
  'Volunteering & Cultural Performances',
  'Classes & Workshops',
  'Sponsorship & Community Partnerships',
];

export function ContactPage() {
  const { addContactSubmission, member } = useCommunity();
  const [name, setName] = useState(member?.fullName ?? '');
  const [email, setEmail] = useState(member?.email ?? '');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sentId, setSentId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateContactForm({ name, email, message });
    if (!check.valid) {
      setErrors(check.errors);
      return;
    }
    setErrors({});
    const created = addContactSubmission({
      name: name.trim(),
      email: email.trim(),
      topic,
      message: message.trim(),
    });
    setSentId(created.id);
    setMessage('');
  };

  return (
    <div className="bg-[#F7F6F2] min-h-[70vh]">
      <section className="bg-white border-b border-[#E4E1D8] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-widest text-[#9B1C1C]">Contact</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#16181D]">
            Get in touch
          </h1>
          <p className="text-base text-[#52555E]">
            Questions about upcoming festivals, joining our Dhime group, volunteering, or cultural
            partnerships across Queensland? Reach our committee directly.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7">
          {sentId ? (
            <div className="bg-white border border-[#E4E1D8] rounded-lg p-8 space-y-4">
              <div className="flex items-center gap-2 text-lg font-display font-semibold text-[#16181D]">
                <CheckCircle2 className="w-6 h-6 text-[#166534]" aria-hidden="true" />
                Message received
              </div>
              <p className="text-sm text-[#52555E]">
                Thank you for reaching out about <strong>{topic}</strong>. Our committee volunteers
                respond within 2 business days (Reference:{' '}
                <span className="font-mono-num">{sentId}</span>).
              </p>
              <button
                type="button"
                onClick={() => setSentId(null)}
                className="px-4 py-2 rounded-md bg-[#16181D] text-white text-sm font-medium cursor-pointer"
              >
                Send another message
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
                  <label htmlFor="ct-name" className="block text-xs font-medium text-[#16181D] mb-1">
                    Full name
                  </label>
                  <input
                    id="ct-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4D0C5] focus:outline-none focus:border-[#9B1C1C]"
                  />
                  {errors.name && <p className="text-xs text-[#9B1C1C] mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="ct-email" className="block text-xs font-medium text-[#16181D] mb-1">
                    Email address
                  </label>
                  <input
                    id="ct-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4D0C5] focus:outline-none focus:border-[#9B1C1C]"
                  />
                  {errors.email && <p className="text-xs text-[#9B1C1C] mt-1">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="ct-topic" className="block text-xs font-medium text-[#16181D] mb-1">
                  Topic
                </label>
                <select
                  id="ct-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4D0C5] bg-white focus:outline-none focus:border-[#9B1C1C]"
                >
                  {TOPICS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="ct-message" className="block text-xs font-medium text-[#16181D] mb-1">
                  Message
                </label>
                <textarea
                  id="ct-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can our Queensland committee help?"
                  className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4D0C5] focus:outline-none focus:border-[#9B1C1C]"
                />
                {errors.message && <p className="text-xs text-[#9B1C1C] mt-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="px-6 py-3 rounded-md bg-[#9B1C1C] text-white text-sm font-medium hover:bg-[#7F1D1D] transition-colors cursor-pointer"
              >
                Send message
              </button>
            </form>
          )}
        </div>

        <aside className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-[#E4E1D8] rounded-lg p-6 sm:p-7 space-y-5">
            <h2 className="font-display text-2xl font-semibold text-[#16181D]">
              Direct community details
            </h2>
            <div className="space-y-4 text-sm text-[#52555E]">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#9B1C1C] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <div className="font-medium text-[#16181D]">General &amp; Committee Email</div>
                  <a
                    href="mailto:info@newaqueensland.org.au"
                    className="text-[#9B1C1C] hover:underline"
                  >
                    info@newaqueensland.org.au
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#9B1C1C] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <div className="font-medium text-[#16181D]">Queensland Gathering Hubs</div>
                  <p className="mt-0.5 leading-relaxed">
                    Kelvin Grove Community Hall (Music Practice) · West End Library Annex (Nepal
                    Bhasa) · South Bank &amp; Mt Gravatt Pavilions (Festivals)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}
