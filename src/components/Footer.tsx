import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { RouteId } from '../types/brand';

interface FooterProps {
  onNavigate: (route: RouteId, slug?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-white/10 bg-[#050810] text-slate-300">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-3 md:col-span-2">
            <div className="font-display text-2xl font-extrabold tracking-tight text-white">
              RED BULL — BEYOND THE ORDINARY
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-slate-400">
              An interactive 3D digital brand showcase exploring Red Bull’s functional energy
              portfolio, motorsports engineering, multi-realm sports universe, cultural programs,
              and documented brand history.
            </p>
            <p className="max-w-xl text-xs leading-relaxed text-slate-500">
              Independent Design & Portfolio Concept: This application is an independent creative
              concept and is not commissioned, owned, sponsored, or officially endorsed by Red Bull
              GmbH. All trademarks and product names remain the property of their respective owners.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Experience
            </h3>
            <ul className="space-y-2 text-sm">
              {(
                [
                  ['Products Showroom', 'products'],
                  ['Sports Universe', 'sports'],
                  ['Athlete Profiles', 'athletes'],
                  ['Red Bull Racing', 'racing'],
                  ['Events Discovery', 'events'],
                ] as [string, RouteId][]
              ).map(([label, route]) => (
                <li key={route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(route)}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Culture & Info
            </h3>
            <ul className="space-y-2 text-sm">
              {(
                [
                  ['Music & Culture', 'culture'],
                  ['Gaming & Esports', 'gaming'],
                  ['Red Bull TV', 'tv'],
                  ['Brand Story', 'story'],
                  ['Global Exploration', 'global'],
                  ['Search Directory', 'search'],
                  ['Privacy & Legal', 'legal'],
                ] as [string, RouteId][]
              ).map(([label, route]) => (
                <li key={route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(route)}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {label}
                  </button>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="https://www.redbull.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-400 hover:text-white"
                >
                  <span>Official Red Bull Site</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <span>Independent Concept Showcase · Built with Three.js, React & GSAP</span>
          <button
            type="button"
            onClick={() => onNavigate('legal')}
            className="text-slate-400 hover:text-white"
          >
            Legal & Attribution Notice
          </button>
        </div>
      </div>
    </footer>
  );
};
