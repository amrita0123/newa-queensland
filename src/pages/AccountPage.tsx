import { useState } from 'react';
import { Calendar, GraduationCap, LogOut, ShieldCheck } from 'lucide-react';
import { useCommunity } from '../context/CommunityContext';
import { ASSETS, MEMBERSHIP_PLANS } from '../data/seedData';
import type { MembershipPlanId } from '../types/community';
import { formatAudCurrency, validateEmail } from '../utils/communityLogic';

export function AccountPage() {
  const {
    member,
    signInDemoMember,
    signOutMember,
    updateMemberPlan,
    rsvps,
    enrollments,
    donations,
    navigate,
  } = useCommunity();

  const [emailInput, setEmailInput] = useState('');
  const [loginError, setLoginError] = useState('');

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(emailInput)) {
      setLoginError('Please enter a valid email address.');
      return;
    }
    setLoginError('');
    signInDemoMember(emailInput.trim());
    navigate('/account');
  };

  if (!member) {
    return (
      <div className="bg-[#F7F6F2] min-h-[70vh] py-16">
        <div className="max-w-md mx-auto px-4">
          <div className="bg-white border border-[#E4E1D8] rounded-lg p-7 sm:p-8 space-y-6">
            <div className="flex items-center gap-3">
              <img
                src={ASSETS.logoPng}
                alt="Newa Queensland Crest"
                className="w-12 h-12 object-contain"
              />
              <div>
                <h1 className="font-display text-2xl font-semibold text-[#16181D]">
                  Member Sign In
                </h1>
                <p className="text-xs text-[#52555E]">Access your digital pass &amp; RSVPs</p>
              </div>
            </div>

            <form onSubmit={handleSignIn} noValidate className="space-y-4">
              <div>
                <label htmlFor="signin-email" className="block text-xs font-medium text-[#16181D] mb-1">
                  Member email address
                </label>
                <input
                  id="signin-email"
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="you@example.com or @uq.edu.au"
                  className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4D0C5] focus:outline-none focus:border-[#9B1C1C]"
                />
                {loginError && <p className="text-xs text-[#9B1C1C] mt-1">{loginError}</p>}
              </div>
              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-md bg-[#9B1C1C] text-white text-sm font-medium hover:bg-[#7F1D1D] transition-colors cursor-pointer"
              >
                Sign in to Portal
              </button>
            </form>

            <div className="pt-4 border-t border-[#E4E1D8] space-y-3">
              <button
                type="button"
                onClick={() => {
                  signInDemoMember('asha.shrestha@uq.edu.au');
                  navigate('/account');
                }}
                className="w-full py-2.5 px-4 rounded-md border border-[#D4D0C5] bg-[#F7F6F2] text-[#16181D] text-sm font-medium hover:border-[#16181D] transition-colors cursor-pointer"
              >
                Quick Sign In as Demo Member
              </button>
              <p className="text-xs text-center text-[#52555E]">
                Not a member yet?{' '}
                <button
                  type="button"
                  onClick={() => navigate('/membership')}
                  className="text-[#9B1C1C] font-medium hover:underline cursor-pointer"
                >
                  Join Newa Queensland
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const activePlan = MEMBERSHIP_PLANS.find((p) => p.id === member.planId) ?? MEMBERSHIP_PLANS[0];

  return (
    <div className="bg-[#F7F6F2] min-h-[70vh] py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-[#9B1C1C]">
              Member Portal
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#16181D] mt-1">
              Welcome, {member.fullName}
            </h1>
          </div>
          <button
            type="button"
            onClick={signOutMember}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[#D4D0C5] bg-white text-sm font-medium text-[#16181D] hover:border-[#9B1C1C] hover:text-[#9B1C1C] self-start cursor-pointer"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            Sign out
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Digital Membership Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#16181D] text-white rounded-lg p-7 space-y-6 border border-[#2A2D36]">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={ASSETS.logoPng}
                    alt="Newa Queensland Crest"
                    className="w-12 h-12 object-contain bg-white rounded-full p-0.5"
                  />
                  <div>
                    <div className="font-display text-lg font-semibold">Newa Queensland</div>
                    <div className="text-xs text-[#E8B86D]">Official Member Pass</div>
                  </div>
                </div>
                <ShieldCheck className="w-5 h-5 text-[#E8B86D]" aria-hidden="true" />
              </div>

              <div className="space-y-1">
                <div className="text-xs text-[#A3A6B0]">Member Name</div>
                <div className="text-xl font-semibold">{member.fullName}</div>
                <div className="text-xs text-[#A3A6B0]">{member.suburb}</div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 text-xs">
                <div>
                  <div className="text-[#A3A6B0]">Membership Tier</div>
                  <div className="font-medium text-white mt-0.5">{activePlan.name}</div>
                </div>
                <div>
                  <div className="text-[#A3A6B0]">Member ID</div>
                  <div className="font-mono-num font-medium text-[#E8B86D] mt-0.5">
                    {member.memberId}
                  </div>
                </div>
              </div>

              {member.isStudentVerified && (
                <div className="flex items-center gap-2 text-xs text-[#E8B86D] pt-2 border-t border-white/10">
                  <GraduationCap className="w-4 h-4" aria-hidden="true" />
                  Queensland Student Rate Verified
                </div>
              )}
            </div>

            <div className="bg-white border border-[#E4E1D8] rounded-lg p-6 space-y-3">
              <label htmlFor="portal-plan" className="block text-xs font-semibold uppercase tracking-wider text-[#52555E]">
                Switch membership tier
              </label>
              <select
                id="portal-plan"
                value={member.planId}
                onChange={(e) => updateMemberPlan(e.target.value as MembershipPlanId)}
                className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4D0C5] bg-white focus:outline-none focus:border-[#9B1C1C]"
              >
                {MEMBERSHIP_PLANS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — {formatAudCurrency(p.price)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Activity: RSVPs, Classes, Gifts */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white border border-[#E4E1D8] rounded-lg p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold text-[#16181D]">
                  Your Event RSVPs
                </h2>
                <button
                  type="button"
                  onClick={() => navigate('/events')}
                  className="text-xs font-medium text-[#9B1C1C] hover:underline cursor-pointer"
                >
                  Browse events
                </button>
              </div>
              {rsvps.length === 0 ? (
                <p className="text-sm text-[#52555E]">
                  No event RSVPs recorded yet. Reserve a spot for Taste &amp; Tunes or Indra Jatra!
                </p>
              ) : (
                <ul className="divide-y divide-[#E4E1D8] text-sm">
                  {rsvps.map((r) => (
                    <li key={r.id} className="py-3 flex items-center justify-between gap-4">
                      <div>
                        <div className="font-medium text-[#16181D]">{r.eventTitle}</div>
                        <div className="text-xs text-[#52555E]">
                          Registered {r.createdAt} · {r.guests} guest{r.guests > 1 ? 's' : ''}
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#166534]">
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                        Confirmed
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="bg-white border border-[#E4E1D8] rounded-lg p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold text-[#16181D]">
                  Class Enrolments
                </h2>
                <button
                  type="button"
                  onClick={() => navigate('/classes')}
                  className="text-xs font-medium text-[#9B1C1C] hover:underline cursor-pointer"
                >
                  Explore classes
                </button>
              </div>
              {enrollments.length === 0 ? (
                <p className="text-sm text-[#52555E]">
                  You have not enrolled in any classes yet.
                </p>
              ) : (
                <ul className="divide-y divide-[#E4E1D8] text-sm">
                  {enrollments.map((enr) => (
                    <li key={enr.id} className="py-3 flex items-center justify-between gap-4">
                      <div>
                        <div className="font-medium text-[#16181D]">{enr.classTitle}</div>
                        <div className="text-xs text-[#52555E]">
                          {enr.experienceLevel} · Enrolled {enr.createdAt}
                        </div>
                      </div>
                      <span className="text-xs font-medium text-[#9B1C1C]">Active</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="bg-white border border-[#E4E1D8] rounded-lg p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold text-[#16181D]">
                  Gift &amp; Festival Support History
                </h2>
                <button
                  type="button"
                  onClick={() => navigate('/support')}
                  className="text-xs font-medium text-[#9B1C1C] hover:underline cursor-pointer"
                >
                  Support a program
                </button>
              </div>
              {donations.length === 0 ? (
                <p className="text-sm text-[#52555E]">No one-off gifts recorded in this session.</p>
              ) : (
                <ul className="divide-y divide-[#E4E1D8] text-sm">
                  {donations.map((d) => (
                    <li key={d.id} className="py-3 flex items-center justify-between gap-4">
                      <div>
                        <div className="font-medium text-[#16181D]">{d.fund}</div>
                        <div className="text-xs text-[#52555E]">{d.createdAt}</div>
                      </div>
                      <span className="font-mono-num font-semibold text-[#16181D]">
                        {formatAudCurrency(d.amount)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
