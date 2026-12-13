import { ArrowRight } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { useCommunity } from '../context/CommunityContext';
import { ASSETS, COMMITTEE_MEMBERS } from '../data/seedData';

export function AboutPage() {
  const { navigate } = useCommunity();

  return (
    <div>
      {/* Header */}
      <section className="bg-[#F7F6F2] border-b border-[#E4E1D8] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-medium uppercase tracking-widest text-[#9B1C1C]">
              About Newa Queensland
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#16181D] leading-tight text-balance">
              Rooted in Kathmandu Valley heritage, growing together in Queensland
            </h1>
            <p className="text-base sm:text-lg text-[#52555E] leading-relaxed max-w-2xl">
              Newa Queensland Inc. is a community-led, non-profit cultural association connecting
              Newar families, international students, and friends of Nepalese culture across Brisbane,
              Logan, Ipswich, the Gold Coast, and the Sunshine Coast.
            </p>
          </div>
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="bg-white border border-[#E4E1D8] rounded-lg p-8 flex flex-col items-center text-center max-w-sm">
              <img
                src={ASSETS.logoPng}
                alt="Newa Queensland Emblem"
                className="w-40 h-40 object-contain"
              />
              <p className="text-xs text-[#52555E] mt-4 leading-relaxed">
                Designed for Newa Queensland: uniting the sacred Kumari Rath, Sukunda oil lamps,
                Lakhey, and Dhime with Brisbane&apos;s Story Bridge.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story & Heritage Pillars */}
      <section className="bg-white border-b border-[#E4E1D8] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-3xl font-semibold text-[#16181D]">
              Why our community gathered
            </h2>
            <p className="text-base text-[#52555E] leading-relaxed">
              The Newa people are the historical custodians of the Kathmandu Valley&apos;s art,
              architecture, Nepal Bhasa literature, woodcarving, and living seasonal festivals. As
              our diaspora grew across South East Queensland, families wanted a welcoming space
              where elders could teach rhythms and recipes, students could find a home away from
              home, and children could grow up proud of their roots.
            </p>
            <p className="text-base text-[#52555E] leading-relaxed">
              From small living-room Mha Puja gatherings to performing Dhime and Lakhey at Brisbane&apos;s
              civic squares, Newa Queensland operates 100% through volunteer energy, member dues,
              and community generosity.
            </p>
          </div>

          <div className="lg:col-span-6 bg-[#F7F6F2] border border-[#E4E1D8] rounded-lg overflow-hidden">
            <SafeImage
              src={ASSETS.communityPavilion}
              alt="Multi-generational Newa Queensland families gathered in a park pavilion"
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Executive Committee */}
      <section className="bg-[#F7F6F2] border-b border-[#E4E1D8] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-widest text-[#9B1C1C]">
              Stewardship
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#16181D] mt-1">
              Executive committee
            </h2>
            <p className="text-sm text-[#52555E] mt-2">
              Elected annually by our members to coordinate festivals, classes, transparent
              finances, and cross-community collaboration.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COMMITTEE_MEMBERS.map((person) => (
              <article
                key={person.name}
                className="bg-white border border-[#E4E1D8] rounded-lg p-6 space-y-3"
              >
                <div>
                  <div className="text-xs font-medium text-[#9B1C1C]">{person.role}</div>
                  <h3 className="font-display text-xl font-semibold text-[#16181D] mt-1">
                    {person.name}
                  </h3>
                  <div className="text-xs text-[#52555E] mt-0.5">{person.region}</div>
                </div>
                <p className="text-sm text-[#52555E] leading-relaxed">{person.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="bg-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#16181D]">
              Ready to get involved in Queensland?
            </h2>
            <p className="text-sm text-[#52555E] mt-1">
              Join as a member, volunteer for our next festival, or enrol in a weekend workshop.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate('/membership')}
              className="px-5 py-2.5 rounded-md bg-[#9B1C1C] text-white text-sm font-medium hover:bg-[#7F1D1D] transition-colors cursor-pointer"
            >
              Become a member
            </button>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-md border border-[#D4D0C5] text-sm font-medium text-[#16181D] hover:border-[#16181D] transition-colors cursor-pointer"
            >
              Contact committee
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
