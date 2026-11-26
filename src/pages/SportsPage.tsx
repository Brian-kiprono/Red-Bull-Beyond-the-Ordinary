import React, { useState } from 'react';
import { ArrowRight, Compass, Users } from 'lucide-react';
import { SPORTS_CATEGORIES, VERIFIED_ATHLETES } from '../data/sportsAndAthletes';
import { SportsWorldCanvas } from '../three/SportsWorldCanvas';
import { MediaImage } from '../components/MediaImage';
import { RouteId, SportsRealm3D } from '../types/brand';

interface SportsPageProps {
  onNavigate: (route: RouteId, slug?: string) => void;
}

const REALM_TABS: { realm: SportsRealm3D; label: string }[] = [
  { realm: 'motorsports', label: 'Motorsports' },
  { realm: 'air', label: 'Air Sports' },
  { realm: 'water', label: 'Water Sports' },
  { realm: 'winter', label: 'Winter Sports' },
  { realm: 'action', label: 'Action Sports' },
];

export const SportsPage: React.FC<SportsPageProps> = ({ onNavigate }) => {
  const [activeRealm, setActiveRealm] = useState<SportsRealm3D>('air');
  const activeCategory =
    SPORTS_CATEGORIES.find((c) => c.realm3D === activeRealm) || SPORTS_CATEGORIES[0];

  return (
    <div className="min-h-screen bg-[#060911] pt-16 text-slate-100">
      {/* Interactive 3D Sports Realm Stage */}
      <section className="border-b border-white/10 bg-[#070B16] py-10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs text-slate-400">
                Red Bull World · Interactive 3D Terrain Dioramas
              </p>
              <h1 className="mt-1 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Sports & Adventure Universe
              </h1>
            </div>

            <div className="flex flex-wrap gap-1 rounded-lg border border-white/10 bg-[#0B1222] p-1">
              {REALM_TABS.map((tab) => (
                <button
                  key={tab.realm}
                  type="button"
                  onClick={() => setActiveRealm(tab.realm)}
                  className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    activeRealm === tab.realm
                      ? 'bg-[#DB0A40] text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid items-stretch gap-6 lg:grid-cols-12">
            <div className="relative h-[380px] overflow-hidden rounded-2xl border border-white/10 bg-[#050812] sm:h-[460px] lg:col-span-8">
              <SportsWorldCanvas realm={activeRealm} />
              <div className="pointer-events-none absolute right-4 bottom-3 left-4 flex items-center justify-between text-xs text-slate-400">
                <span>Drag to orbit {activeCategory.name} environment</span>
                <span className="font-mono">Interactive WebGL Diorama</span>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B1222] p-6 lg:col-span-4">
              <div className="space-y-4">
                <div className="text-xs text-slate-400">
                  {activeCategory.disciplines.slice(0, 3).join(' · ')}
                </div>
                <h2 className="font-display text-3xl font-bold text-white">
                  {activeCategory.name}
                </h2>
                <p className="text-sm font-medium text-slate-200">{activeCategory.headline}</p>
                <p className="text-sm leading-relaxed text-slate-300">
                  {activeCategory.description}
                </p>
                <div className="border-t border-white/10 pt-4">
                  <div className="text-xs text-slate-400">Technical Focus</div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    {activeCategory.technicalFocus}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('sports-detail', activeCategory.slug)}
                className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-white/10 text-sm font-semibold text-white transition-colors hover:bg-[#DB0A40]"
              >
                <span>Explore {activeCategory.name} Details</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* All 6 Sports Categories */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold text-white">All Sporting Categories</h2>
            <p className="mt-1 text-sm text-slate-400">
              Dedicated environments, venues, and engineering disciplines across land, air, water,
              and snow.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('athletes')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#DB0A40]"
          >
            <Users className="h-4 w-4" />
            <span>Browse All Athlete Profiles</span>
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SPORTS_CATEGORIES.map((cat) => (
            <article
              key={cat.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0B1222]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <MediaImage
                  src={cat.imageUrl}
                  alt={cat.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1222] via-transparent to-transparent" />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>{cat.disciplines.slice(0, 2).join(' · ')}</span>
                    <Compass className="h-4 w-4 text-slate-500" />
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">{cat.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{cat.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('sports-detail', cat.slug)}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#DB0A40]"
                >
                  <span>Open Category</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Featured Verified Athletes Strip */}
      <section className="border-t border-white/10 bg-[#080D1A] py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-bold text-white">Verified Athletes</h2>
            <button
              type="button"
              onClick={() => onNavigate('athletes')}
              className="text-sm font-semibold text-slate-300 hover:text-white"
            >
              View Directory ({VERIFIED_ATHLETES.length})
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VERIFIED_ATHLETES.slice(0, 4).map((athlete) => (
              <button
                key={athlete.id}
                type="button"
                onClick={() => onNavigate('athlete-detail', athlete.slug)}
                className="rounded-xl border border-white/10 bg-[#0B1222] p-5 text-left transition-colors hover:border-white/25"
              >
                <div className="text-xs text-slate-400">
                  {athlete.sport} · {athlete.nationality}
                </div>
                <div className="mt-1.5 font-display text-2xl font-bold text-white">
                  {athlete.name}
                </div>
                <div className="mt-2 text-xs text-slate-300">{athlete.verifiedAchievements[0]}</div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
