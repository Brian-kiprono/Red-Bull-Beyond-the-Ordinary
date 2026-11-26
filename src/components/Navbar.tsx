import React, { useEffect } from 'react';
import { ArrowUpRight, Menu, Search, X } from 'lucide-react';
import { RouteId } from '../types/brand';

interface NavbarProps {
  currentRoute: RouteId;
  menuOpen: boolean;
  onToggleMenu: (open: boolean) => void;
  onNavigate: (route: RouteId, slug?: string) => void;
}

const PRIMARY_LINKS: { label: string; route: RouteId }[] = [
  { label: 'Products', route: 'products' },
  { label: 'Sports', route: 'sports' },
  { label: 'Racing', route: 'racing' },
  { label: 'Events', route: 'events' },
  { label: 'World', route: 'global' },
];

const DIRECTORY_GROUPS: {
  heading: string;
  links: { label: string; subtitle: string; route: RouteId }[];
}[] = [
  {
    heading: 'Brand & Products',
    links: [
      { label: 'Home Experience', subtitle: '3D Hero & Brand Overview', route: 'home' },
      { label: 'Product Universe', subtitle: '3D Can Showroom & Comparison', route: 'products' },
      { label: 'Brand Story', subtitle: 'Documented History 1984–Present', route: 'story' },
      { label: 'Global Presence', subtitle: 'Interactive 3D Earth Globe', route: 'global' },
    ],
  },
  {
    heading: 'Performance & Action',
    links: [
      { label: 'Sports World', subtitle: 'Multi-Realm 3D Environments', route: 'sports' },
      { label: 'Athlete Profiles', subtitle: 'Verified Champions & Milestones', route: 'athletes' },
      { label: 'Red Bull Racing', subtitle: '3D Formula Car & Team History', route: 'racing' },
      { label: 'Red Bull Events', subtitle: 'Flugtag, Rampage, Cliff Diving & More', route: 'events' },
    ],
  },
  {
    heading: 'Culture, Media & Index',
    links: [
      { label: 'Music & Culture', subtitle: 'SoundClash, Illume & Street Dance', route: 'culture' },
      { label: 'Gaming & Esports', subtitle: 'Kumite, Home Ground & Solo Q', route: 'gaming' },
      { label: 'Red Bull TV', subtitle: 'Documentaries & Series Previews', route: 'tv' },
      { label: 'Search & Legal', subtitle: 'Global Index & Concept Disclaimer', route: 'search' },
    ],
  },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  menuOpen,
  onToggleMenu,
  onNavigate,
}) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        onToggleMenu(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [menuOpen, onToggleMenu]);

  const handleSelect = (route: RouteId) => {
    onNavigate(route);
    onToggleMenu(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 border-b border-white/10 bg-[#060911]/95">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DB0A40]"
          >
            <svg
              width="28"
              height="18"
              viewBox="0 0 28 18"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <circle cx="14" cy="9" r="6" fill="#FACC15" />
              <path d="M2 12L11 7.5L13 11L4 13.5L2 12Z" fill="#DB0A40" />
              <path d="M26 12L17 7.5L15 11L24 13.5L26 12Z" fill="#DB0A40" />
            </svg>
            <span className="font-display text-2xl font-extrabold tracking-tight text-white">
              RED BULL
            </span>
          </button>

          {/* Zone 2: 5 concise single-line text links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {PRIMARY_LINKS.map((item) => {
              const isActive =
                currentRoute === item.route ||
                (item.route === 'products' && currentRoute === 'product-detail') ||
                (item.route === 'sports' &&
                  (currentRoute === 'sports-detail' ||
                    currentRoute === 'athletes' ||
                    currentRoute === 'athlete-detail')) ||
                (item.route === 'events' && currentRoute === 'event-detail');
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleSelect(item.route)}
                  className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DB0A40] ${
                    isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-0.5 bg-[#DB0A40]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex shrink-0 items-center">
            <button
              type="button"
              onClick={() => onToggleMenu(!menuOpen)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation directory' : 'Open navigation directory'}
              className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/15 bg-white/5 px-4 text-sm font-medium text-white transition-colors duration-150 hover:border-white/30 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB0A40]"
            >
              {menuOpen ? (
                <>
                  <X className="h-4 w-4" />
                  <span>Close</span>
                </>
              ) : (
                <>
                  <Menu className="h-4 w-4" />
                  <span>Menu</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Brand Directory Overlay */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full website directory"
          className="fixed inset-0 z-30 overflow-y-auto bg-[#060911] pt-24 pb-16"
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
            <div className="mb-10 flex flex-col justify-between gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-medium tracking-wider text-slate-400">
                  Beyond the Ordinary · Complete Directory
                </p>
                <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  Navigate the Red Bull Universe
                </h2>
              </div>
              <button
                type="button"
                onClick={() => handleSelect('search')}
                className="inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#DB0A40] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#b80835]"
              >
                <Search className="h-4 w-4" />
                <span>Search All Content</span>
              </button>
            </div>

            <div className="grid gap-10 md:grid-cols-3">
              {DIRECTORY_GROUPS.map((group) => (
                <div key={group.heading} className="space-y-4">
                  <h3 className="font-mono text-xs font-medium tracking-wider text-slate-400">
                    {group.heading}
                  </h3>
                  <ul className="space-y-2">
                    {group.links.map((link) => {
                      const active = currentRoute === link.route;
                      return (
                        <li key={link.route}>
                          <button
                            type="button"
                            onClick={() => handleSelect(link.route)}
                            className={`group flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-colors ${
                              active
                                ? 'border-[#DB0A40] bg-[#DB0A40]/10 text-white'
                                : 'border-white/8 bg-[#0C1324] text-slate-200 hover:border-white/25 hover:bg-[#111B33]'
                            }`}
                          >
                            <div>
                              <div className="font-display text-xl font-bold tracking-tight">
                                {link.label}
                              </div>
                              <div className="text-xs text-slate-400">{link.subtitle}</div>
                            </div>
                            <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400">
              <div className="flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => handleSelect('legal')}
                  className="hover:text-white"
                >
                  Privacy, Terms & Independent Concept Disclaimer
                </button>
              </div>
              <a
                href="https://www.redbull.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white"
              >
                <span>Visit Official RedBull.com</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
