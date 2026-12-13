import { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, CreditCard, MapPin, User, X } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { useCommunity } from '../context/CommunityContext';
import type { CulturalClass } from '../types/community';
import {
  fetchPaymentStatus,
  startStripeCheckout,
  verifyStripeSession,
} from '../utils/checkoutClient';
import { formatAudCurrency, validateEmail } from '../utils/communityLogic';

export function ClassesPage() {
  const { classes, member, enrollments, addClassEnrollment, navigate } = useCommunity();
  const [enrollingClass, setEnrollingClass] = useState<CulturalClass | null>(null);
  const [fullName, setFullName] = useState(member?.fullName ?? '');
  const [email, setEmail] = useState(member?.email ?? '');
  const [experienceLevel, setExperienceLevel] = useState('Beginner');
  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [pageBanner, setPageBanner] = useState<{ type: 'success' | 'notice'; text: string } | null>(
    null
  );
  const [stripeConfigured, setStripeConfigured] = useState<boolean | null>(null);
  const [checkoutBusy, setCheckoutBusy] = useState(false);

  useEffect(() => {
    fetchPaymentStatus().then((status) => setStripeConfigured(status.configured));

    const params = new URLSearchParams(window.location.search);
    const checkoutState = params.get('checkout');
    const sessionId = params.get('session_id');
    if (checkoutState === 'cancelled') {
      setPageBanner({
        type: 'notice',
        text: 'Stripe checkout was cancelled. No class payment was taken.',
      });
      window.history.replaceState({}, '', '/classes');
    } else if (checkoutState === 'success' && sessionId) {
      verifyStripeSession(sessionId).then((verified) => {
        if (verified && verified.paymentStatus === 'paid') {
          const classId = verified.metadata?.classId || '';
          const matchedClass = classes.find((c) => c.id === classId);
          if (matchedClass) {
            addClassEnrollment({
              classId: matchedClass.id,
              classTitle: matchedClass.title,
              fullName: verified.metadata?.customerName || member?.fullName || 'Community Learner',
              email: verified.customerEmail || member?.email || 'learner@newaqueensland.org.au',
              experienceLevel: 'Beginner',
            });
            setPageBanner({
              type: 'success',
              text: `Payment verified and enrolled in ${matchedClass.title}!`,
            });
          } else {
            setPageBanner({
              type: 'success',
              text: 'Stripe class payment verified.',
            });
          }
        } else {
          setPageBanner({
            type: 'notice',
            text: 'We could not verify a completed payment for this session.',
          });
        }
        window.history.replaceState({}, '', '/classes');
      });
    }
  }, []);

  const handleOpenEnroll = (cls: CulturalClass) => {
    setEnrollingClass(cls);
    setFullName(member?.fullName ?? '');
    setEmail(member?.email ?? '');
    setFormError('');
    setSuccessMessage('');
  };

  const modalAmountDue = enrollingClass
    ? member
      ? enrollingClass.memberFee
      : enrollingClass.monthlyFee
    : 0;

  const requiresOnlinePayment =
    Boolean(enrollingClass) && enrollingClass?.status !== 'waitlist' && modalAmountDue > 0;

  const handleEnrollSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!enrollingClass) return;
    if (fullName.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!validateEmail(email)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    setFormError('');

    if (requiresOnlinePayment && stripeConfigured) {
      setCheckoutBusy(true);
      const res = await startStripeCheckout({
        kind: 'class',
        classId: enrollingClass.id,
        isMember: Boolean(member),
        customerEmail: email.trim(),
        customerName: fullName.trim(),
        returnPath: '/classes',
      });
      setCheckoutBusy(false);
      if (res.url) {
        window.location.assign(res.url);
        return;
      }
      setFormError(res.error || 'Could not start Stripe Checkout.');
      return;
    }

    addClassEnrollment({
      classId: enrollingClass.id,
      classTitle: enrollingClass.title,
      fullName: fullName.trim(),
      email: email.trim(),
      experienceLevel,
    });
    setSuccessMessage(
      enrollingClass.status === 'waitlist'
        ? `Added to waitlist for ${enrollingClass.title}.`
        : `Enrolled in ${enrollingClass.title}!`
    );
  };

  return (
    <div className="bg-[#F7F6F2] min-h-[70vh]">
      <section className="bg-white border-b border-[#E4E1D8] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-widest text-[#9B1C1C]">
              Classes &amp; Workshops
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#16181D]">
              Learn with the community
            </h1>
            <p className="text-base text-[#52555E] leading-relaxed">
              Ongoing cultural instruction run by Newa Queensland volunteers and heritage mentors.
              Members receive subsidised rates and complimentary Nepal Bhasa language sessions.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/membership')}
            className="px-4 py-2.5 rounded-md border border-[#D4D0C5] bg-[#F7F6F2] text-sm font-medium text-[#16181D] hover:border-[#16181D] transition-colors whitespace-nowrap self-start md:self-auto cursor-pointer"
          >
            Unlock member class rates
          </button>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-6">
        {pageBanner && (
          <div
            role="status"
            className={`p-4 rounded-md border text-sm ${
              pageBanner.type === 'success'
                ? 'bg-[#166534]/5 border-[#166534]/30 text-[#166534]'
                : 'bg-[#9B1C1C]/5 border-[#9B1C1C]/30 text-[#9B1C1C]'
            }`}
          >
            {pageBanner.text}
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {classes.map((cls) => {
            const alreadyEnrolled = enrollments.some((e) => e.classId === cls.id);
            return (
              <article
                key={cls.id}
                className="bg-white border border-[#E4E1D8] rounded-lg overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/9] bg-[#EBE8DF]">
                  <SafeImage
                    src={cls.image}
                    alt={cls.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-[#9B1C1C]">
                        {cls.category} · {cls.level}
                      </span>
                      <span className="font-mono-num text-[#52555E]">
                        {cls.status === 'waitlist'
                          ? 'Waitlist open'
                          : `${cls.spotsRemaining} spots left`}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl font-semibold text-[#16181D]">
                      {cls.title}
                    </h2>
                    <p className="text-sm text-[#52555E] leading-relaxed">{cls.description}</p>

                    <div className="pt-2 space-y-1.5 text-xs text-[#52555E]">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-[#9B1C1C]" aria-hidden="true" />
                        <span>{cls.schedule}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#9B1C1C]" aria-hidden="true" />
                        <span>{cls.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <User className="w-3.5 h-3.5 text-[#9B1C1C]" aria-hidden="true" />
                        <span>Mentor: {cls.instructor}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E4E1D8] flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="text-xs text-[#52555E]">Monthly contribution</div>
                      <div className="font-mono-num text-base font-semibold text-[#16181D]">
                        {cls.memberFee === 0
                          ? 'Free for members'
                          : `${formatAudCurrency(cls.memberFee)} members`}{' '}
                        <span className="text-xs font-normal text-[#52555E]">
                          ({formatAudCurrency(cls.monthlyFee)} general)
                        </span>
                      </div>
                    </div>

                    {alreadyEnrolled ? (
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#166534]">
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        Registered
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleOpenEnroll(cls)}
                        className="px-5 py-2.5 rounded-md bg-[#16181D] text-white text-sm font-medium hover:bg-[#9B1C1C] transition-colors cursor-pointer"
                      >
                        {cls.status === 'waitlist' ? 'Join Waitlist' : 'Enrol Now'}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {enrollingClass && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="class-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#16181D]/70 p-4"
        >
          <div className="relative w-full max-w-md bg-white border border-[#E4E1D8] rounded-lg p-6 sm:p-8 space-y-5">
            <button
              type="button"
              onClick={() => setEnrollingClass(null)}
              aria-label="Close class enrolment"
              className="absolute top-4 right-4 w-9 h-9 rounded-md border border-[#E4E1D8] flex items-center justify-center text-[#16181D] hover:bg-[#F7F6F2] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="pr-8">
              <div className="text-xs font-medium text-[#9B1C1C]">{enrollingClass.schedule}</div>
              <h2 id="class-modal-title" className="font-display text-2xl font-semibold text-[#16181D] mt-1">
                {enrollingClass.title}
              </h2>
            </div>

            {successMessage ? (
              <div className="p-4 rounded-md bg-[#F7F6F2] border border-[#E4E1D8] space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#166534]">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  {successMessage}
                </div>
                <p className="text-xs text-[#52555E]">
                  Confirmation details have been saved to your browser session and Member Portal.
                </p>
                <button
                  type="button"
                  onClick={() => setEnrollingClass(null)}
                  className="px-4 py-2 rounded-md bg-[#16181D] text-white text-sm font-medium cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleEnrollSubmit} noValidate className="space-y-4">
                <div>
                  <label htmlFor="cls-name" className="block text-xs font-medium text-[#16181D] mb-1">
                    Full name
                  </label>
                  <input
                    id="cls-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-3 py-2 text-sm rounded-md border border-[#D4D0C5] focus:outline-none focus:border-[#9B1C1C]"
                  />
                </div>
                <div>
                  <label htmlFor="cls-email" className="block text-xs font-medium text-[#16181D] mb-1">
                    Email address
                  </label>
                  <input
                    id="cls-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3 py-2 text-sm rounded-md border border-[#D4D0C5] focus:outline-none focus:border-[#9B1C1C]"
                  />
                </div>
                <div>
                  <label htmlFor="cls-level" className="block text-xs font-medium text-[#16181D] mb-1">
                    Experience level
                  </label>
                  <select
                    id="cls-level"
                    value={experienceLevel}
                    onChange={(e) => setExperienceLevel(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-md border border-[#D4D0C5] bg-white focus:outline-none focus:border-[#9B1C1C]"
                  >
                    <option value="Beginner">Beginner (No prior experience)</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Youth / Child">Youth / Child enrolment</option>
                  </select>
                </div>

                {formError && <p className="text-xs text-[#9B1C1C]">{formError}</p>}

                {requiresOnlinePayment && stripeConfigured === false && (
                  <div className="p-3 rounded-md border border-[#D4D0C5] bg-[#F7F6F2] text-xs text-[#52555E] leading-relaxed">
                    Online Card, Apple Pay, and Google Pay via Stripe activates once{' '}
                    <code className="font-mono-num text-[#16181D]">STRIPE_SECRET_KEY</code> is added
                    in Settings &rarr; Secrets. Confirming now saves your spot locally in preview.
                  </div>
                )}

                {requiresOnlinePayment && (
                  <div className="flex items-center justify-between text-xs text-[#52555E] pt-1">
                    <span className="inline-flex items-center gap-1.5">
                      <CreditCard className="w-3.5 h-3.5 text-[#9B1C1C]" aria-hidden="true" />
                      {member ? 'Member subsidised rate' : 'General monthly rate'}
                    </span>
                    <span className="font-mono-num font-semibold text-[#16181D]">
                      {formatAudCurrency(modalAmountDue)} AUD
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={checkoutBusy}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-md bg-[#9B1C1C] text-white text-sm font-medium hover:bg-[#7F1D1D] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {requiresOnlinePayment && stripeConfigured && (
                    <CreditCard className="w-4 h-4" aria-hidden="true" />
                  )}
                  {checkoutBusy
                    ? 'Redirecting to Stripe...'
                    : enrollingClass.status === 'waitlist'
                    ? 'Join Waitlist'
                    : requiresOnlinePayment && stripeConfigured
                    ? `Pay ${formatAudCurrency(modalAmountDue)} via Stripe`
                    : 'Confirm Enrolment'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
