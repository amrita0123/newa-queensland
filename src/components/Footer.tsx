import { ArrowUpRight, Mail } from 'lucide-react';
import { useCommunity } from '../context/CommunityContext';
import { ASSETS } from '../data/seedData';
import type { AppRoute } from '../types/community';

export function Footer() {
  const { navigate } = useCommunity();

  const linkClick = (e: React.MouseEvent, to: AppRoute) => {
    e.preventDefault();
    navigate(to);
  };

  return (
    <footer className="bg-[#16181D] text-[#E4E1D8] border-t border-[#2A2D36]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/10">
          {/* Identity column */}
          <div className="md:col-span-5 space-y-5">
            <a
              href="/"
              onClick={(e) => linkClick(e, '/')}
              className="inline-flex items-center gap-3.5 group"
            >
              <img
                src={ASSETS.logoPng}
                alt="Newa Queensland Crest"
                className="w-12 h-12 object-contain bg-white rounded-full p-0.5"
              />
              <div>
                <span className="block font-display text-xl font-semibold text-white tracking-tight">
                  Newa Queensland
                </span>
                <span className="block text-xs text-[#C9A66B] tracking-wide">
                  Preserving Heritage · Building Community
                </span>
              </div>
            </a>

            <p className="text-sm text-[#A3A6B0] leading-relaxed max-w-md">
              A volunteer-led cultural association fostering Newari heritage, Nepal Bhasa language,
              Dhime music, and traditional celebrations across Brisbane, Gold Coast, Sunshine Coast,
              and regional Queensland.
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-1">
              <a
                href="mailto:info@newaqueensland.org.au"
                className="inline-flex items-center gap-2 text-sm text-white hover:text-[#E8B86D] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#C9A66B]" aria-hidden="true" />
                info@newaqueensland.org.au
              </a>
              <a
                href={ASSETS.logoPdf}
                download="Newa-Queensland-Emblem.pdf"
                className="inline-flex items-center gap-1 text-xs text-[#A3A6B0] hover:text-white underline underline-offset-4 transition-colors"
              >
                Download Official Crest (PDF)
              </a>
            </div>
          </div>

          {/* Explore column */}
          <nav aria-label="Explore" className="md:col-span-3 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#C9A66B]">
              Explore
            </h2>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {[
                { label: 'About', to: '/about' as AppRoute },
                { label: 'Events', to: '/events' as AppRoute },
                { label: 'Classes', to: '/classes' as AppRoute },
                { label: 'Gallery', to: '/gallery' as AppRoute },
                { label: 'Membership', to: '/membership' as AppRoute },
                { label: 'Support us', to: '/support' as AppRoute },
                { label: 'Feedback', to: '/feedback' as AppRoute },
                { label: 'Contact', to: '/contact' as AppRoute },
              ].map((link) => (
                <li key={link.to}>
                  <a
                    href={link.to}
                    onClick={(e) => linkClick(e, link.to)}
                    className="text-[#C7C9D1] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Community & Legal column */}
          <div className="md:col-span-4 grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-[#C9A66B]">
                Connect
              </h2>
              <ul className="space-y-2.5 text-sm">
                {[
                  { name: 'Facebook', href: 'https://www.facebook.com' },
                  { name: 'Instagram', href: 'https://www.instagram.com' },
                  { name: 'YouTube', href: 'https://www.youtube.com' },
                  { name: 'Brisbane Hubs', href: '/contact' },
                ].map((social) => (
                  <li key={social.name}>
                    {social.href.startsWith('/') ? (
                      <a
                        href={social.href}
                        onClick={(e) => linkClick(e, '/contact')}
                        className="text-[#C7C9D1] hover:text-white transition-colors"
                      >
                        {social.name}
                      </a>
                    ) : (
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#C7C9D1] hover:text-white transition-colors"
                      >
                        {social.name}
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-[#C9A66B]">
                Legal
              </h2>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href="/privacy"
                    onClick={(e) => linkClick(e, '/privacy')}
                    className="text-[#C7C9D1] hover:text-white transition-colors"
                  >
                    Privacy policy
                  </a>
                </li>
                <li>
                  <a
                    href="/terms"
                    onClick={(e) => linkClick(e, '/terms')}
                    className="text-[#C7C9D1] hover:text-white transition-colors"
                  >
                    Terms of membership
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Acknowledgement of Country & Copyright */}
        <div className="pt-8 space-y-4 text-xs text-[#9CA0AC] leading-relaxed">
          <p className="max-w-4xl">
            <strong className="text-[#E4E1D8] font-medium">Acknowledgement of Country:</strong> Newa
            Queensland acknowledges the Turrbal and Jagera (Yuggera) peoples as the Traditional
            Custodians of Meanjin (Brisbane) and all Traditional Custodians across Queensland on
            whose lands and waters we gather, drum, and celebrate. We pay our deepest respects to
            Elders past and present.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pt-2 border-t border-white/5">
            <p>© 2026 Newa Queensland Inc. · Not-for-profit incorporated cultural association, Queensland.</p>
            <p className="text-[#888C98]">Brisbane · Gold Coast · Sunshine Coast · Ipswich · Toowoomba</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
