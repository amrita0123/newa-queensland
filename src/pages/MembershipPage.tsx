import { useEffect, useState } from 'react';
import { Check, CheckCircle2, ChevronDown, CreditCard, GraduationCap } from 'lucide-react';
import { useCommunity } from '../context/CommunityContext';
import { MEMBERSHIP_FAQS, MEMBERSHIP_PLANS } from '../data/seedData';
import type { MembershipPlan, MembershipPlanId } from '../types/community';
import {
  fetchPaymentStatus,
  startStripeCheckout,
  verifyStripeSession,
} from '../utils/checkoutClient';
import {
  formatAudCurrency,
  generateMemberId,
  isQueenslandEduEmail,
  validateMembershipApplication,
} from '../utils/communityLogic';

export function MembershipPage() {
  const {
    selectedPlanForJoin,
    setSelectedPlanForJoin,
    registerMember,
    member,
    navigate,
  } = useCommunity();

  const [fullName, setFullName] = useState(member?.fullName ?? '');
  const [email, setEmail] = useState(member?.email ?? '');
  const [phone, setPhone] = useState(member?.phone ?? '');
  const [suburb, setSuburb] = useState(member?.suburb ?? '');
  const [householdMembers, setHouseholdMembers] = useState(member?.householdMembers ?? '');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [justJoined, setJustJoined] = useState(false);
  const [stripeConfigured, setStripeConfigured] = useState<boolean | null>(null);
  const [checkoutBusy, setCheckoutBusy] = useState(false);
  const [checkoutNotice, setCheckoutNotice] = useState<string | null>(null);

  const yearlyPlans = MEMBERSHIP_PLANS.filter((p) => p.billingCycle === 'yearly');
  const lifetimePlans = MEMBERSHIP_PLANS.filter((p) => p.billingCycle === 'lifetime');
  const activePlan = MEMBERSHIP_PLANS.find((p) => p.id === selectedPlanForJoin) ?? MEMBERSHIP_PLANS[0];
  const eduDetected = isQueenslandEduEmail(email);

  useEffect(() => {
    fetchPaymentStatus().then((status) => setStripeConfigured(status.configured));

    const params = new URLSearchParams(window.location.search);
    const checkoutState = params.get('checkout');
    const sessionId = params.get('session_id');
    if (checkoutState === 'cancelled') {
      setCheckoutNotice('Stripe checkout was cancelled. No payment was taken.');
      window.history.replaceState({}, '', '/membership');
    } else if (checkoutState === 'success' && sessionId) {
      verifyStripeSession(sessionId).then((verified) => {
        if (verified && verified.paymentStatus === 'paid') {
          const planFromMeta = (verified.metadata?.planId as MembershipPlanId) || selectedPlanForJoin;
          const nameFromMeta = verified.metadata?.customerName || 'Newa Queensland Member';
          const emailFromMeta = verified.customerEmail || email || 'member@newaqueensland.org.au';
          setSelectedPlanForJoin(planFromMeta);
          registerMember({
            memberId: generateMemberId(nameFromMeta),
            fullName: nameFromMeta,
            email: emailFromMeta,
            phone: phone || 'Verified via Stripe',
            suburb: suburb || 'Queensland',
            planId: planFromMeta,
            joinedAt: new Date().toISOString().slice(0, 10),
            isStudentVerified: isQueenslandEduEmail(emailFromMeta) || planFromMeta === 'student',
          });
          setJustJoined(true);
        } else {
          setCheckoutNotice('We could not verify a completed payment for this session.');
        }
        window.history.replaceState({}, '', '/membership');
      });
    }
  }, []);

  const selectPlanAndScroll = (planId: MembershipPlanId) => {
    setSelectedPlanForJoin(planId);
    const el = document.getElementById('join-application-form');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const completeLocalMembership = () => {
    registerMember({
      memberId: generateMemberId(fullName),
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      suburb: suburb.trim(),
      planId: selectedPlanForJoin,
      joinedAt: new Date().toISOString().slice(0, 10),
      isStudentVerified: eduDetected || selectedPlanForJoin === 'student',
      householdMembers:
        selectedPlanForJoin === 'family' || selectedPlanForJoin === 'lifetime-family'
          ? householdMembers.trim() || undefined
          : undefined,
    });
    setJustJoined(true);
  };

  const handleJoinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutNotice(null);
    const validation = validateMembershipApplication({
      fullName,
      email,
      phone,
      suburb,
      planId: selectedPlanForJoin,
    });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});

    if (stripeConfigured) {
      setCheckoutBusy(true);
      const res = await startStripeCheckout({
        kind: 'membership',
        planId: selectedPlanForJoin,
        customerEmail: email.trim(),
        customerName: fullName.trim(),
        returnPath: '/membership',
      });
      setCheckoutBusy(false);
      if (res.url) {
        window.location.assign(res.url);
        return;
      }
      setCheckoutNotice(res.error || 'Could not start Stripe Checkout.');
      return;
    }

    completeLocalMembership();
  };

  const renderPlanCard = (plan: MembershipPlan) => {
    const isSelected = selectedPlanForJoin === plan.id;
    return (
      <article
        key={plan.id}
        className={`flex flex-col justify-between rounded-lg p-6 sm:p-7 border transition-colors ${
          isSelected
            ? 'bg-white border-[#9B1C1C]'
            : 'bg-white border-[#E4E1D8] hover:border-[#B4B0A4]'
        }`}
      >
        <div className="space-y-4">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-display text-2xl font-semibold text-[#16181D]">{plan.name}</h3>
            {plan.highlighted && (
              <span className="text-xs font-medium text-[#9B1C1C]">Most popular</span>
            )}
          </div>

          <div className="pb-4 border-b border-[#E4E1D8]">
            <span className="font-mono-num text-3xl font-semibold text-[#16181D]">
              {formatAudCurrency(plan.price)}
            </span>
            <span className="text-xs text-[#52555E] ml-2">{plan.unitLabel}</span>
          </div>

          <p className="text-sm text-[#52555E] leading-relaxed">{plan.audienceNote}</p>

          <ul className="space-y-2.5 text-sm text-[#16181D] pt-1">
            {plan.benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#9B1C1C] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onClick={() => selectPlanAndScroll(plan.id)}
          className={`mt-6 w-full py-2.5 px-4 rounded-md text-sm font-medium transition-colors cursor-pointer ${
            isSelected
              ? 'bg-[#9B1C1C] text-white hover:bg-[#7F1D1D]'
              : 'bg-[#16181D] text-white hover:bg-[#9B1C1C]'
          }`}
        >
          {isSelected ? `Selected: ${plan.name}` : `Choose ${plan.name}`}
        </button>
      </article>
    );
  };

  return (
    <div className="bg-[#F7F6F2] min-h-[70vh]">
      <section className="bg-white border-b border-[#E4E1D8] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-widest text-[#9B1C1C]">Membership</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#16181D]">
            Become part of the community
          </h1>
          <p className="text-base text-[#52555E] leading-relaxed">
            Every membership fee goes directly into running Newa Queensland Inc. — keeping our
            festivals, language programs, Dhime percussion classes, and community support active
            across Queensland.
          </p>
        </div>
      </section>

      {/* Yearly Tiers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-6">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#16181D]">
            Yearly membership
          </h2>
          <p className="text-sm text-[#52555E] mt-1">
            Renews annually. Manage or cancel anytime from your Member Portal.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {yearlyPlans.map(renderPlanCard)}
        </div>
      </section>

      {/* Lifetime Tiers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 space-y-6">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#16181D]">
            Lifetime membership
          </h2>
          <p className="text-sm text-[#52555E] mt-1">
            A single contribution for enduring membership without yearly renewals.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {lifetimePlans.map(renderPlanCard)}
        </div>
      </section>

      {/* Interactive Registration Form */}
      <section id="join-application-form" className="scroll-mt-24 bg-white border-y border-[#E4E1D8] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 mb-8">
            <p className="text-xs font-medium uppercase tracking-widest text-[#9B1C1C]">
              Registration
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#16181D]">
              Complete your membership application
            </h2>
            <p className="text-sm text-[#52555E]">
              Selected plan:{' '}
              <strong className="text-[#16181D]">
                {activePlan.name} ({formatAudCurrency(activePlan.price)} {activePlan.unitLabel})
              </strong>
            </p>
          </div>

          {justJoined && member ? (
            <div className="p-8 rounded-lg bg-[#F7F6F2] border border-[#E4E1D8] space-y-4">
              <div className="flex items-center gap-2.5 text-lg font-display font-semibold text-[#16181D]">
                <CheckCircle2 className="w-6 h-6 text-[#166534]" aria-hidden="true" />
                Welcome to Newa Queensland, {member.fullName}!
              </div>
              <p className="text-sm text-[#52555E]">
                Your digital membership card (<span className="font-mono-num">{member.memberId}</span>
                ) for the <strong>{activePlan.name}</strong> tier is now active.
              </p>
              <button
                type="button"
                onClick={() => navigate('/account')}
                className="px-5 py-2.5 rounded-md bg-[#16181D] text-white text-sm font-medium hover:bg-[#9B1C1C] transition-colors cursor-pointer"
              >
                Open Member Portal &amp; Digital Card
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleJoinSubmit}
              noValidate
              className="bg-[#F7F6F2] border border-[#E4E1D8] rounded-lg p-6 sm:p-8 space-y-5"
            >
              <div>
                <label htmlFor="join-plan" className="block text-xs font-medium text-[#16181D] mb-1.5">
                  Membership tier
                </label>
                <select
                  id="join-plan"
                  value={selectedPlanForJoin}
                  onChange={(e) => setSelectedPlanForJoin(e.target.value as MembershipPlanId)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4D0C5] bg-white focus:outline-none focus:border-[#9B1C1C]"
                >
                  {MEMBERSHIP_PLANS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} — {formatAudCurrency(p.price)} ({p.billingCycle === 'yearly' ? 'Yearly' : 'One-time'})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="join-name" className="block text-xs font-medium text-[#16181D] mb-1.5">
                    Full name
                  </label>
                  <input
                    id="join-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Prakash Maharjan"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4D0C5] bg-white focus:outline-none focus:border-[#9B1C1C]"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-[#9B1C1C] mt-1">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="join-email" className="block text-xs font-medium text-[#16181D] mb-1.5">
                    Email address
                  </label>
                  <input
                    id="join-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com or @uq.edu.au"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4D0C5] bg-white focus:outline-none focus:border-[#9B1C1C]"
                  />
                  {errors.email && <p className="text-xs text-[#9B1C1C] mt-1">{errors.email}</p>}
                  {eduDetected && (
                    <p className="text-xs text-[#166534] mt-1 flex items-center gap-1">
                      <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                      Australian student email verified automatically
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="join-phone" className="block text-xs font-medium text-[#16181D] mb-1.5">
                    Mobile phone
                  </label>
                  <input
                    id="join-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0412 345 678"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4D0C5] bg-white focus:outline-none focus:border-[#9B1C1C]"
                  />
                  {errors.phone && <p className="text-xs text-[#9B1C1C] mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="join-suburb" className="block text-xs font-medium text-[#16181D] mb-1.5">
                    Queensland suburb / city
                  </label>
                  <input
                    id="join-suburb"
                    type="text"
                    value={suburb}
                    onChange={(e) => setSuburb(e.target.value)}
                    placeholder="e.g. West End, Brisbane"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4D0C5] bg-white focus:outline-none focus:border-[#9B1C1C]"
                  />
                  {errors.suburb && <p className="text-xs text-[#9B1C1C] mt-1">{errors.suburb}</p>}
                </div>
              </div>

              {(selectedPlanForJoin === 'family' || selectedPlanForJoin === 'lifetime-family') && (
                <div>
                  <label htmlFor="join-household" className="block text-xs font-medium text-[#16181D] mb-1.5">
                    Household members covered (optional)
                  </label>
                  <input
                    id="join-household"
                    type="text"
                    value={householdMembers}
                    onChange={(e) => setHouseholdMembers(e.target.value)}
                    placeholder="Partner & children names"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4D0C5] bg-white focus:outline-none focus:border-[#9B1C1C]"
                  />
                </div>
              )}

              {checkoutNotice && (
                <div
                  role="alert"
                  className="p-3.5 rounded-md border border-[#9B1C1C]/30 bg-[#9B1C1C]/5 text-xs text-[#9B1C1C]"
                >
                  {checkoutNotice}
                </div>
              )}

              {stripeConfigured === false && (
                <div className="p-3.5 rounded-md border border-[#D4D0C5] bg-white text-xs text-[#52555E] leading-relaxed">
                  Online Card, Apple Pay, and Google Pay via Stripe activates once{' '}
                  <code className="font-mono-num text-[#16181D]">STRIPE_SECRET_KEY</code> is added in
                  Settings &rarr; Secrets. Submitting now saves your registration locally in preview.
                </div>
              )}

              <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E4E1D8]">
                <div className="space-y-0.5">
                  <div className="text-sm text-[#52555E]">
                    Total due:{' '}
                    <span className="font-mono-num font-semibold text-[#16181D]">
                      {formatAudCurrency(activePlan.price)} AUD
                    </span>
                  </div>
                  <div className="text-[11px] text-[#52555E] flex items-center gap-1.5">
                    <CreditCard className="w-3.5 h-3.5 text-[#9B1C1C]" aria-hidden="true" />
                    <span>Card · Apple Pay · Google Pay via Stripe</span>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={checkoutBusy}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#9B1C1C] text-white text-sm font-medium hover:bg-[#7F1D1D] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <CreditCard className="w-4 h-4" aria-hidden="true" />
                  {checkoutBusy
                    ? 'Redirecting to Stripe...'
                    : stripeConfigured
                    ? 'Continue to Stripe Checkout'
                    : 'Complete Membership Registration'}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Membership FAQs */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-[#9B1C1C]">Good to know</p>
          <h2 className="font-display text-3xl font-semibold text-[#16181D] mt-1">
            Membership questions
          </h2>
        </div>

        <div className="border border-[#E4E1D8] rounded-lg divide-y divide-[#E4E1D8] bg-white">
          {MEMBERSHIP_FAQS.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#FAF9F6] transition-colors cursor-pointer"
                >
                  <span className="font-medium text-[#16181D] text-sm sm:text-base">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#52555E] shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-[#52555E] leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
