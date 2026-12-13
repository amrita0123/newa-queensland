export function LegalPage({ type }: { type: 'privacy' | 'terms' }) {
  const isPrivacy = type === 'privacy';

  return (
    <div className="bg-[#F7F6F2] min-h-[70vh] py-14">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 bg-white border border-[#E4E1D8] rounded-lg p-8 sm:p-12 space-y-6">
        <p className="text-xs font-medium uppercase tracking-widest text-[#9B1C1C]">
          Newa Queensland Inc. · Legal
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#16181D]">
          {isPrivacy ? 'Privacy Policy' : 'Terms of Membership'}
        </h1>

        {isPrivacy ? (
          <div className="space-y-4 text-sm text-[#52555E] leading-relaxed">
            <p>
              Newa Queensland Inc. respects your privacy and handles personal information in
              accordance with Australian Privacy Principles.
            </p>
            <h2 className="font-display text-lg font-semibold text-[#16181D] pt-2">
              1. Information we collect
            </h2>
            <p>
              We collect only the details you provide when applying for membership, RSVPing to
              cultural events, enrolling in classes, or contacting our committee (such as your name,
              email address, phone number, suburb, and optional dietary preferences).
            </p>
            <h2 className="font-display text-lg font-semibold text-[#16181D] pt-2">
              2. How we use your information
            </h2>
            <p>
              Information is used solely to administer memberships, coordinate community festivals,
              share association announcements, and maintain statutory member registers. We never
              sell or rent personal information to third parties.
            </p>
            <h2 className="font-display text-lg font-semibold text-[#16181D] pt-2">
              3. Access &amp; deletion requests
            </h2>
            <p>
              You may request an update or permanent deletion of your member records at any time by
              emailing info@newaqueensland.org.au.
            </p>
          </div>
        ) : (
          <div className="space-y-4 text-sm text-[#52555E] leading-relaxed">
            <p>
              Membership of Newa Queensland Inc. supports our constitution and shared mission to
              foster Newari heritage, language, music, and community wellbeing across Queensland.
            </p>
            <h2 className="font-display text-lg font-semibold text-[#16181D] pt-2">
              1. Eligibility &amp; tiers
            </h2>
            <p>
              Individual, Family, Student, and Lifetime memberships are open to anyone who supports
              the objectives of Newa Queensland Inc. Student pricing requires a valid .edu.au email
              or visual verification of a current student card.
            </p>
            <h2 className="font-display text-lg font-semibold text-[#16181D] pt-2">
              2. Community code of conduct
            </h2>
            <p>
              All members and guests agree to uphold respectful, inclusive, and safe conduct at
              festivals, workshops, and online spaces.
            </p>
            <h2 className="font-display text-lg font-semibold text-[#16181D] pt-2">
              3. Cancellations &amp; governance
            </h2>
            <p>
              Yearly memberships may be cancelled prior to renewal without penalty. Membership fees
              are dedicated directly to non-profit community operations.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
