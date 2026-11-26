import React from 'react';
import { ArrowRight, ExternalLink, Gamepad2, Music } from 'lucide-react';
import { CULTURE_AND_GAMING } from '../data/racingEventsCulture';
import { MediaImage } from '../components/MediaImage';
import { RouteId } from '../types/brand';

interface CulturePageProps {
  onNavigate: (route: RouteId, slug?: string) => void;
}

export const CulturePage: React.FC<CulturePageProps> = ({ onNavigate }) => {
  const items = CULTURE_AND_GAMING.filter(
    (c) => c.domain === 'Music' || c.domain === 'Culture'
  );

  return (
    <div className="min-h-screen bg-[#060911] pt-24 pb-20 text-slate-100">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs text-slate-400">
              Music · Street Dance · Action Photography · Design
            </p>
            <h1 className="mt-1 font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              Music & Creative Culture
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
              Beyond sport, Red Bull champions independent music stages, underground dance cyphers,
              adventure photography, and architectural exhibitions.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('gaming')}
            className="inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/15 bg-white/5 px-5 text-sm font-medium text-white hover:border-white/30"
          >
            <Gamepad2 className="h-4 w-4" />
            <span>Switch to Gaming & Esports</span>
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {items.map((item) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B1222]"
            >
              <div className="relative aspect-[16/10] w-full">
                <MediaImage
                  src={item.imageUrl}
                  alt={item.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1222] via-transparent to-transparent" />
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Music className="h-3.5 w-3.5 text-[#DB0A40]" />
                  <span>{item.kicker}</span>
                </div>
                <h2 className="mt-2 font-display text-3xl font-bold text-white">{item.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.editorialBody}</p>

                <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-sm text-slate-300">
                  {item.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-4">
                  <a
                    href={item.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#DB0A40]"
                  >
                    <span>Explore Official Portal</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigate('event-detail', 'red-bull-bc-one')}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white"
                  >
                    <span>Red Bull BC One</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export const GamingPage: React.FC<CulturePageProps> = ({ onNavigate }) => {
  const items = CULTURE_AND_GAMING.filter((c) => c.domain === 'Gaming');

  return (
    <div className="min-h-screen bg-[#060911] pt-24 pb-20 text-slate-100">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs text-slate-400">
              Esports Tournaments · Collegiate Pathways · Performance Science
            </p>
            <h1 className="mt-1 font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              Red Bull Gaming & Esports
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
              From the iconic octagonal fighting cage of Red Bull Kumite to international Valorant
              invitationals at Red Bull Home Ground.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('culture')}
            className="inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/15 bg-white/5 px-5 text-sm font-medium text-white hover:border-white/30"
          >
            <Music className="h-4 w-4" />
            <span>Explore Music & Culture</span>
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {items.map((item) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B1222]"
            >
              <div className="relative aspect-[16/10] w-full">
                <MediaImage
                  src={item.imageUrl}
                  alt={item.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1222] via-transparent to-transparent" />
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Gamepad2 className="h-3.5 w-3.5 text-[#38BDF8]" />
                  <span>{item.kicker}</span>
                </div>
                <h2 className="mt-2 font-display text-3xl font-bold text-white">{item.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.editorialBody}</p>

                <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-sm text-slate-300">
                  {item.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>

                <div className="mt-6">
                  <a
                    href={item.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#38BDF8]"
                  >
                    <span>Official Red Bull Gaming</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
