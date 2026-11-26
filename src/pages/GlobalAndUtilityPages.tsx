import React, { useMemo, useState } from 'react';
import { ArrowRight, Globe2, MapPin, Search as SearchIcon, ShieldCheck } from 'lucide-react';
import { RED_BULL_PRODUCTS } from '../data/products';
import {
  CULTURE_AND_GAMING,
  GLOBAL_LOCATIONS,
  RED_BULL_EVENTS,
  RED_BULL_TV_STORIES,
} from '../data/racingEventsCulture';
import { SPORTS_CATEGORIES, VERIFIED_ATHLETES } from '../data/sportsAndAthletes';
import { GlobalGlobeCanvas } from '../three/GlobalGlobeCanvas';
import { GlobalLocation, RouteId } from '../types/brand';

interface PageProps {
  onNavigate: (route: RouteId, slug?: string) => void;
}

export const GlobalPage: React.FC<PageProps> = ({ onNavigate }) => {
  const [selectedLoc, setSelectedLoc] = useState<GlobalLocation>(GLOBAL_LOCATIONS[0]);

  return (
    <div className="min-h-screen bg-[#060911] pt-24 pb-20 text-slate-100">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs text-slate-400">
              Interactive Three.js Globe · Verified Destinations
            </p>
            <h1 className="mt-1 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Global Red Bull Presence
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">
              Rotate the globe and click any glowing marker or destination below to inspect
              motorsport campuses, sports venues, cultural hubs, and regional beverage notes.
            </p>
          </div>
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Interactive 3D Globe */}
          <div className="relative h-[440px] overflow-hidden rounded-2xl border border-white/10 bg-[#050914] sm:h-[540px] lg:col-span-7">
            <GlobalGlobeCanvas
              locations={GLOBAL_LOCATIONS}
              selectedId={selectedLoc.id}
              onSelectLocation={setSelectedLoc}
            />
            <div className="pointer-events-none absolute right-4 bottom-3 left-4 flex items-center justify-between text-xs text-slate-400">
              <span>Click pins or drag to orbit globe</span>
              <span className="font-mono tabular-nums">
                {selectedLoc.lat.toFixed(2)}°, {selectedLoc.lon.toFixed(2)}°
              </span>
            </div>
          </div>

          {/* Selected Location Details & City Selector */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-[#0B1222] p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Globe2 className="h-4 w-4 text-[#38BDF8]" />
                <span>{selectedLoc.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedLoc.country}</span>
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold text-white">
                {selectedLoc.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{selectedLoc.summary}</p>

              <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-sm text-slate-300">
                {selectedLoc.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#DB0A40]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded-xl border border-white/8 bg-[#070C18] p-4">
                <div className="text-xs font-medium text-slate-400">
                  Regional Product Availability Note
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {selectedLoc.regionalAvailabilityNote}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2">
              {GLOBAL_LOCATIONS.map((loc) => (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setSelectedLoc(loc)}
                  className={`rounded-xl border px-3.5 py-2.5 text-left text-xs transition-colors ${
                    loc.id === selectedLoc.id
                      ? 'border-[#DB0A40] bg-[#DB0A40]/15 text-white'
                      : 'border-white/10 bg-[#0B1222] text-slate-300 hover:border-white/25'
                  }`}
                >
                  <div className="font-semibold">{loc.name}</div>
                  <div className="text-[11px] text-slate-400">{loc.country}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex justify-end">
          <button
            type="button"
            onClick={() => onNavigate('story')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#DB0A40]"
          >
            <span>Read Brand History Timeline</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export const SearchPage: React.FC<PageProps> = ({ onNavigate }) => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const items: {
      title: string;
      type: string;
      subtitle: string;
      route: RouteId;
      slug?: string;
    }[] = [
      ...RED_BULL_PRODUCTS.map((p) => ({
        title: p.name,
        type: 'Product',
        subtitle: p.tagline,
        route: 'product-detail' as RouteId,
        slug: p.slug,
      })),
      ...SPORTS_CATEGORIES.map((s) => ({
        title: s.name,
        type: 'Sports Category',
        subtitle: s.headline,
        route: 'sports-detail' as RouteId,
        slug: s.slug,
      })),
      ...VERIFIED_ATHLETES.map((a) => ({
        title: a.name,
        type: 'Athlete',
        subtitle: `${a.sport} · ${a.nationality}`,
        route: 'athlete-detail' as RouteId,
        slug: a.slug,
      })),
      ...RED_BULL_EVENTS.map((e) => ({
        title: e.title,
        type: 'Event',
        subtitle: `${e.category} · ${e.status}`,
        route: 'event-detail' as RouteId,
        slug: e.slug,
      })),
      ...CULTURE_AND_GAMING.map((c) => ({
        title: c.title,
        type: c.domain,
        subtitle: c.kicker,
        route: (c.domain === 'Gaming' ? 'gaming' : 'culture') as RouteId,
      })),
      ...RED_BULL_TV_STORIES.map((t) => ({
        title: t.title,
        type: 'Red Bull TV',
        subtitle: `${t.category} · ${t.duration}`,
        route: 'tv-detail' as RouteId,
        slug: t.slug,
      })),
      ...GLOBAL_LOCATIONS.map((g) => ({
        title: `${g.name}, ${g.country}`,
        type: 'Global Location',
        subtitle: g.category,
        route: 'global' as RouteId,
      })),
    ];

    if (!q) return items.slice(0, 12);
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="min-h-screen bg-[#060911] pt-24 pb-20 text-slate-100">
      <div className="mx-auto max-w-[1040px] px-4 sm:px-8">
        <p className="font-mono text-xs text-slate-400">Global Search Directory</p>
        <h1 className="mt-1 font-display text-4xl font-extrabold text-white sm:text-5xl">
          Search Red Bull Universe
        </h1>

        <div className="relative mt-6">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, athletes, events, racing, cities, or films..."
            aria-label="Search all content"
            className="h-13 w-full rounded-xl border border-white/15 bg-[#0B1222] pr-4 pl-12 text-base text-white placeholder:text-slate-500 focus:border-[#DB0A40] focus:outline-none"
          />
        </div>

        <div className="mt-8 space-y-3">
          {results.length === 0 ? (
            <div className="rounded-xl border border-white/10 bg-[#0B1222] p-8 text-center text-sm text-slate-400">
              No matching entries found for “{query}”. Try searching “Verstappen”, “Sugarfree”,
              “Rampage”, or “Tokyo”.
            </div>
          ) : (
            results.map((item, idx) => (
              <button
                key={`${item.type}-${item.title}-${idx}`}
                type="button"
                onClick={() => onNavigate(item.route, item.slug)}
                className="flex w-full items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#0B1222] px-5 py-4 text-left transition-colors hover:border-white/25 hover:bg-[#111B33]"
              >
                <div>
                  <div className="text-xs text-slate-400">
                    {item.type} · {item.subtitle}
                  </div>
                  <div className="mt-0.5 font-display text-2xl font-bold text-white">
                    {item.title}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export const LegalPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#060911] pt-24 pb-20 text-slate-100">
      <div className="mx-auto max-w-[920px] px-4 sm:px-8">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <ShieldCheck className="h-4 w-4 text-[#38BDF8]" />
          <span>Brand Integrity, Attribution & Privacy</span>
        </div>
        <h1 className="mt-2 font-display text-4xl font-extrabold text-white sm:text-5xl">
          Privacy, Legal & Independent Concept Notice
        </h1>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-300">
          <section className="rounded-2xl border border-white/10 bg-[#0B1222] p-6">
            <h2 className="font-display text-2xl font-bold text-white">
              Independent Concept Project Disclaimer
            </h2>
            <p className="mt-2">
              This website (“Red Bull — Beyond the Ordinary”) is an independent creative design,
              3D WebGL engineering, and digital storytelling portfolio concept. It is not
              affiliated with, commissioned by, sponsored by, owned by, or officially endorsed by
              Red Bull GmbH or any of its subsidiaries.
            </p>
          </section>

          <section className="rounded-2xl border border-white/10 bg-[#0B1222] p-6">
            <h2 className="font-display text-2xl font-bold text-white">
              Trademarks & Product Accuracy
            </h2>
            <p className="mt-2">
              All product names, logos, racing team names, and event titles belong to their
              respective trademark owners. Nutritional figures shown in the Product Universe reflect
              general 250 ml reference values; formulations, sweeteners, caffeine regulations, and
              regional Editions vary by country. Always consult physical packaging and{' '}
              <a
                href="https://www.redbull.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline"
              >
                RedBull.com
              </a>{' '}
              for official regional specifications.
            </p>
          </section>

          <section className="rounded-2xl border border-white/10 bg-[#0B1222] p-6">
            <h2 className="font-display text-2xl font-bold text-white">
              Client-Side Privacy Notice
            </h2>
            <p className="mt-2">
              This web experience executes entirely in your browser with zero user tracking,
              no behavioral advertising cookies, and no external analytics beacons. Interactive
              3D assets and textures are generated procedurally on the client device.
            </p>
          </section>
        </div>

        <div className="mt-8">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#DB0A40] px-5 text-sm font-semibold text-white hover:bg-[#b80835]"
          >
            <span>Return to Home</span>
          </button>
        </div>
      </div>
    </div>
  );
};
