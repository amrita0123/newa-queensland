import { useEffect, useState } from 'react';
import { CheckCircle2, CreditCard, HeartHandshake } from 'lucide-react';
import { useCommunity } from '../context/CommunityContext';
import {
  fetchPaymentStatus,
  startStripeCheckout,
  verifyStripeSession,
} from '../utils/checkoutClient';
import { formatAudCurrency, validateDonationAmount, validateEmail } from '../utils/communityLogic';

const PRESET_AMOUNTS = [10, 25, 50, 100];
const FUNDS = [
  'Festivals & Jatra Celebrations',
  'Youth Dhime & Bansuri Instruments',
  'Nepal Bhasa Language Program',
  'General Community Fund',
];

export function SupportPage() {
  const { prefilledGiftAmount, setPrefilledGiftAmount, addDonationPledge, member, donations } =
    useCommunity();

  const [selectedPreset, setSelectedPreset] = useState<number | 'custom'>(
    prefilledGiftAmount && PRESET_AMOUNTS.includes(prefilledGiftAmount)
      ? prefilledGiftAmount
      : prefilledGiftAmount
      ? 'custom'
      : 25
  );
  const [customAmount, setCustomAmount] = useState<string>(
    prefilledGiftAmount && !PRESET_AMOUNTS.includes(prefilledGiftAmount)
      ? String(prefilledGiftAmount)
      : '75'
  );
  const [fund, setFund] = useState(FUNDS[0]);
  const [donorName, setDonorName] = useState(member?.fullName ?? '');
  const [donorEmail, setDonorEmail] = useState(member?.email ?? '');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [receiptSummary, setReceiptSummary] = useState<{
    id: string;
    amount: number;
    fund: string;
    viaStripe: boolean;
  } | null>(null);
  const [stripeConfigured, setStripeConfigured] = useState<boolean | null>(null);
  const [checkoutBusy, setCheckoutBusy] = useState(false);
  const [checkoutNotice, setCheckoutNotice] = useState<string | null>(null);

  const effectiveAmount =
    selectedPreset === 'custom' ? Number(customAmount) : selectedPreset;

  useEffect(() => {
    fetchPaymentStatus().then((status) => setStripeConfigured(status.configured));

    const params = new URLSearchParams(window.location.search);
    const checkoutState = params.get('checkout');
    const sessionId = params.get('session_id');
    if (checkoutState === 'cancelled') {
      setCheckoutNotice('Stripe checkout was cancelled. No payment was taken.');
      window.history.replaceState({}, '', '/support');
    } else if (checkoutState === 'success' && sessionId) {
      verifyStripeSession(sessionId).then((verified) => {
        if (verified && verified.paymentStatus === 'paid') {
          const paidAud = (verified.amountTotalCents ?? 2500) / 100;
          const paidFund = verified.metadata?.fund || FUNDS[0];
          const created = addDonationPledge({
            amount: paidAud,
            fund: paidFund,
            donorName: verified.metadata?.customerName || 'Community Supporter',
            donorEmail: verified.customerEmail || 'supporter@newaqueensland.org.au',
          });
          setReceiptSummary({
            id: created.id,
            amount: paidAud,
            fund: paidFund,
            viaStripe: true,
          });
        } else {
          setCheckoutNotice('We could not verify a completed payment for this session.');
        }
        window.history.replaceState({}, '', '/support');
      });
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutNotice(null);
    const nextErrors: Record<string, string> = {};
    const amountCheck = validateDonationAmount(effectiveAmount);
    if (!amountCheck.valid) {
      nextErrors.amount = amountCheck.errors.amount;
    }
    if (donorName.trim().length < 2) {
      nextErrors.donorName = 'Please enter your name.';
    }
    if (!validateEmail(donorEmail)) {
      nextErrors.donorEmail = 'Please enter a valid email address.';
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});

    if (stripeConfigured) {
      setCheckoutBusy(true);
      const res = await startStripeCheckout({
        kind: 'donation',
        amountAud: effectiveAmount,
        fund,
        customerEmail: donorEmail.trim(),
        customerName: donorName.trim(),
        returnPath: '/support',
      });
      setCheckoutBusy(false);
      if (res.url) {
        window.location.assign(res.url);
        return;
      }
      setCheckoutNotice(res.error || 'Could not start Stripe Checkout.');
      return;
    }

    const created = addDonationPledge({
      amount: effectiveAmount,
      fund,
      donorName: donorName.trim(),
      donorEmail: donorEmail.trim(),
      note: note.trim() || undefined,
    });
    setPrefilledGiftAmount(null);
    setReceiptSummary({
      id: created.id,
      amount: effectiveAmount,
      fund,
      viaStripe: false,
    });
  };

  return (
    <div className="bg-[#F7F6F2] min-h-[70vh]">
      <section className="bg-white border-b border-[#E4E1D8] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-widest text-[#9B1C1C]">Support us</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#16181D]">
            Help keep our culture alive in Queensland
          </h1>
          <p className="text-base text-[#52555E] leading-relaxed">
            Newa Queensland Inc. is run entirely by volunteers. Your contribution helps fund
            festival stages, Samay Baji community feasts, traditional instruments, and free language
            classes for children.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7">
          {receiptSummary ? (
            <div className="bg-white border border-[#E4E1D8] rounded-lg p-8 space-y-4">
              <div className="flex items-center gap-2.5 text-xl font-display font-semibold text-[#16181D]">
                <CheckCircle2 className="w-6 h-6 text-[#166534]" aria-hidden="true" />
                Thank you for supporting Newa Queensland
              </div>
              <p className="text-sm text-[#52555E]">
                Your {receiptSummary.viaStripe ? 'Stripe payment' : 'one-off gift pledge'} of{' '}
                <strong className="font-mono-num text-[#16181D]">
                  {formatAudCurrency(receiptSummary.amount)} AUD
                </strong>{' '}
                towards <strong>{receiptSummary.fund}</strong> has been recorded (Reference:{' '}
                <span className="font-mono-num">{receiptSummary.id}</span>).
              </p>
              <button
                type="button"
                onClick={() => {
                  setReceiptSummary(null);
                  setNote('');
                }}
                className="px-5 py-2.5 rounded-md bg-[#16181D] text-white text-sm font-medium hover:bg-[#9B1C1C] transition-colors cursor-pointer"
              >
                Make another gift
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white border border-[#E4E1D8] rounded-lg p-6 sm:p-8 space-y-6"
            >
              <div className="space-y-3">
                <h2 className="font-display text-2xl font-semibold text-[#16181D]">
                  Choose an amount (AUD)
                </h2>
                <div
                  role="group"
                  aria-label="Select gift amount"
                  className="grid grid-cols-2 sm:grid-cols-5 gap-2.5"
                >
                  {PRESET_AMOUNTS.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setSelectedPreset(amt)}
                      className={`py-3 rounded-md border text-sm font-mono-num font-medium transition-colors cursor-pointer ${
                        selectedPreset === amt
                          ? 'bg-[#16181D] text-white border-[#16181D]'
                          : 'bg-[#F7F6F2] text-[#16181D] border-[#D4D0C5] hover:border-[#16181D]'
                      }`}
                    >
                      ${amt}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setSelectedPreset('custom')}
                    className={`py-3 rounded-md border text-sm font-medium transition-colors cursor-pointer ${
                      selectedPreset === 'custom'
                        ? 'bg-[#16181D] text-white border-[#16181D]'
                        : 'bg-[#F7F6F2] text-[#16181D] border-[#D4D0C5] hover:border-[#16181D]'
                    }`}
                  >
                    Custom
                  </button>
                </div>

                {selectedPreset === 'custom' && (
                  <div>
                    <label
                      htmlFor="gift-custom-amount"
                      className="block text-xs font-medium text-[#16181D] mb-1"
                    >
                      Custom amount (AUD)
                    </label>
                    <input
                      id="gift-custom-amount"
                      type="number"
                      min={5}
                      max={10000}
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      className="w-full sm:w-48 px-3.5 py-2.5 text-sm font-mono-num rounded-md border border-[#D4D0C5] focus:outline-none focus:border-[#9B1C1C]"
                    />
                  </div>
                )}
                {errors.amount && <p className="text-xs text-[#9B1C1C]">{errors.amount}</p>}
              </div>

              <div>
                <label htmlFor="gift-fund" className="block text-xs font-medium text-[#16181D] mb-1.5">
                  Direct your gift to
                </label>
                <select
                  id="gift-fund"
                  value={fund}
                  onChange={(e) => setFund(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4D0C5] bg-white focus:outline-none focus:border-[#9B1C1C]"
                >
                  {FUNDS.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="gift-name" className="block text-xs font-medium text-[#16181D] mb-1.5">
                    Your name
                  </label>
                  <input
                    id="gift-name"
                    type="text"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4D0C5] focus:outline-none focus:border-[#9B1C1C]"
                  />
                  {errors.donorName && (
                    <p className="text-xs text-[#9B1C1C] mt-1">{errors.donorName}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="gift-email" className="block text-xs font-medium text-[#16181D] mb-1.5">
                    Email for receipt
                  </label>
                  <input
                    id="gift-email"
                    type="email"
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4D0C5] focus:outline-none focus:border-[#9B1C1C]"
                  />
                  {errors.donorEmail && (
                    <p className="text-xs text-[#9B1C1C] mt-1">{errors.donorEmail}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="gift-note" className="block text-xs font-medium text-[#16181D] mb-1.5">
                  Dedication or message (optional)
                </label>
                <textarea
                  id="gift-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Share a note with our volunteers..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4D0C5] focus:outline-none focus:border-[#9B1C1C]"
                />
              </div>

              {checkoutNotice && (
                <div
                  role="alert"
                  className="p-3.5 rounded-md border border-[#9B1C1C]/30 bg-[#9B1C1C]/5 text-xs text-[#9B1C1C]"
                >
                  {checkoutNotice}
                </div>
              )}

              {stripeConfigured === false && (
                <div className="p-3.5 rounded-md border border-[#D4D0C5] bg-[#F7F6F2] text-xs text-[#52555E] leading-relaxed">
                  Online Card, Apple Pay, and Google Pay via Stripe activates once{' '}
                  <code className="font-mono-num text-[#16181D]">STRIPE_SECRET_KEY</code> is added in
                  Settings &rarr; Secrets. Submitting now records a local pledge receipt in preview.
                </div>
              )}

              <div className="pt-3 border-t border-[#E4E1D8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-[11px] text-[#52555E] flex items-center gap-1.5">
                  <CreditCard className="w-3.5 h-3.5 text-[#9B1C1C]" aria-hidden="true" />
                  <span>Card · Apple Pay · Google Pay via Stripe</span>
                </div>
                <button
                  type="submit"
                  disabled={checkoutBusy}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-md bg-[#9B1C1C] text-white text-sm font-medium hover:bg-[#7F1D1D] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <CreditCard className="w-4 h-4" aria-hidden="true" />
                  {checkoutBusy
                    ? 'Redirecting to Stripe...'
                    : stripeConfigured
                    ? `Pay ${Number.isFinite(effectiveAmount) ? formatAudCurrency(effectiveAmount) : ''} via Stripe`
                    : `Confirm ${Number.isFinite(effectiveAmount) ? formatAudCurrency(effectiveAmount) : ''} Gift Pledge`}
                </button>
              </div>
            </form>
          )}
        </div>

        <aside className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-[#E4E1D8] rounded-lg p-6 sm:p-7 space-y-4">
            <div className="flex items-center gap-2.5 text-[#9B1C1C]">
              <HeartHandshake className="w-5 h-5" aria-hidden="true" />
              <h2 className="font-display text-xl font-semibold text-[#16181D]">
                How community gifts help
              </h2>
            </div>
            <ul className="space-y-3 text-sm text-[#52555E] divide-y divide-[#E4E1D8]">
              <li className="pt-2">
                <strong className="font-mono-num text-[#16181D]">$25</strong> — Supplies Nepal Bhasa
                workbooks and Ranjana calligraphy materials for two youth learners.
              </li>
              <li className="pt-3">
                <strong className="font-mono-num text-[#16181D]">$50</strong> — Covers bamboo
                Bansuri loaner flutes or Dhime drum skin maintenance.
              </li>
              <li className="pt-3">
                <strong className="font-mono-num text-[#16181D]">$100</strong> — Supports community
                venue hire and ceremonial Sukunda &amp; Mandala kits for Mha Puja.
              </li>
            </ul>
          </div>

          {donations.length > 0 && (
            <div className="bg-white border border-[#E4E1D8] rounded-lg p-6 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#52555E]">
                Your Recent Pledges
              </h3>
              <ul className="divide-y divide-[#E4E1D8] text-sm">
                {donations.slice(0, 3).map((d) => (
                  <li key={d.id} className="py-2 flex items-center justify-between gap-2">
                    <span className="text-[#16181D] truncate">{d.fund}</span>
                    <span className="font-mono-num font-semibold text-[#9B1C1C]">
                      {formatAudCurrency(d.amount)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </section>
    </div>
  );
}
