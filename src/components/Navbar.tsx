import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useCommunity } from '../context/CommunityContext';
import { ASSETS } from '../data/seedData';
import type { AppRoute } from '../types/community';

const NAV_ITEMS: { label: string; route: AppRoute }[] = [
  { label: 'About', route: '/about' },
  { label: 'Events', route: '/events' },
  { label: 'Gallery', route: '/gallery' },
  { label: 'Membership', route: '/membership' },
  { label: 'Contact', route: '/contact' },
];

export function Navbar() {
  const { route, navigate, member } = useCommunity();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (to: AppRoute) => {
    setMobileOpen(false);
    navigate(to);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F7F6F2]/95 backdrop-blur-sm border-b border-[#E4E1D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark + single-line wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B1C1C] rounded-md py-1"
        >
          <img
            src={ASSETS.logoPng}
            alt="Newa Queensland Emblem"
            className="w-10 h-10 object-contain shrink-0"
          />
          <span className="font-display text-xl font-semibold tracking-tight text-[#16181D] whitespace-nowrap shrink-0">
            Newa Queensland
          </span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = route === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.route);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B1C1C] ${
                  isActive
                    ? 'text-[#9B1C1C] border-[#9B1C1C]'
                    : 'text-[#52555E] border-transparent hover:text-[#16181D] hover:border-[#D0CBC0]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile drawer button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav(member ? '/account' : '/sign-in')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-md bg-[#16181D] text-[#F7F6F2] hover:bg-[#9B1C1C] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B1C1C]"
          >
            {member ? 'Member Portal' : 'Sign in'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#E4E1D8] bg-white text-[#16181D] hover:border-[#16181D] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B1C1C]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E4E1D8] bg-[#F7F6F2] px-4 py-4">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = route === item.route;
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.route);
                  }}
                  className={`px-3 py-3 rounded-md text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#9B1C1C]/10 text-[#9B1C1C]'
                      : 'text-[#16181D] hover:bg-[#EBE8DF]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="/classes"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/classes');
              }}
              className={`px-3 py-3 rounded-md text-base font-medium transition-colors ${
                route === '/classes'
                  ? 'bg-[#9B1C1C]/10 text-[#9B1C1C]'
                  : 'text-[#16181D] hover:bg-[#EBE8DF]'
              }`}
            >
              Classes &amp; Workshops
            </a>
            <div className="pt-3 mt-2 border-t border-[#E4E1D8]">
              <button
                type="button"
                onClick={() => handleNav(member ? '/account' : '/sign-in')}
                className="w-full py-3 px-4 rounded-md bg-[#16181D] text-white text-sm font-medium hover:bg-[#9B1C1C] transition-colors cursor-pointer"
              >
                {member ? 'Member Portal' : 'Member Sign In'}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
