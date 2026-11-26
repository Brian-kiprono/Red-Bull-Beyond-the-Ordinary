import React from 'react';
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react';
import { SPORTS_CATEGORIES, VERIFIED_ATHLETES } from '../data/sportsAndAthletes';
import { SportsWorldCanvas } from '../three/SportsWorldCanvas';
import { RouteId } from '../types/brand';

interface SportsDetailPageProps {
  slug?: string;
  onNavigate: (route: RouteId, slug?: string) => void;
}

export const SportsDetailPage: React.FC<SportsDetailPageProps> = ({ slug, onNavigate }) => {
  const category =
    SPORTS_CATEGORIES.find((c) => c.slug === slug) || SPORTS_CATEGORIES[0];
  const athletes = VERIFIED_ATHLETES.filter((a) => a.categorySlug === category.slug);

  return (
    <div className="min-h-screen bg-[#060911] pt-24 pb-20 text-slate-100">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <button
          type="button"
          onClick={() => onNavigate('sports')}
          className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Sports World</span>
        </button>

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <p className="font-mono text-xs text-slate-400">Sports Category</p>
            <h1 className="font-display text-5xl font-extrabold tracking-tight text-white">
              {category.name}
            </h1>
            <p className="text-lg font-medium text-slate-200">{category.headline}</p>
            <p className="text-sm leading-relaxed text-slate-300">{category.description}</p>

            <div className="rounded-xl border border-white/10 bg-[#0B1222] p-5">
              <h2 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Disciplines Covered
              </h2>
              <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-200">
                {category.disciplines.map((d) => (
                  <span key={d} className="border-b border-white/15 pb-0.5">
                    {d}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#0B1222] p-5">
              <h2 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Iconic Locations & Venues
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {category.iconicVenues.map((v) => (
                  <li key={v} className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-[#DB0A40]" />
                    <span>{v}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#0B1222] p-5">
              <h2 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Engineering & Performance Focus
              </h2>
              <p className="mt-2 text-sm text-slate-300">{category.technicalFocus}</p>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <div className="h-[420px] overflow-hidden rounded-2xl border border-white/10 bg-[#050812]">
              <SportsWorldCanvas realm={category.realm3D} />
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                Verified Athletes in {category.name}
              </h2>
              {athletes.length === 0 ? (
                <p className="mt-2 text-sm text-slate-400">
                  Explore all featured athletes in the Athlete Directory.
                </p>
              ) : (
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {athletes.map((ath) => (
                    <button
                      key={ath.id}
                      type="button"
                      onClick={() => onNavigate('athlete-detail', ath.slug)}
                      className="rounded-xl border border-white/10 bg-[#0B1222] p-5 text-left transition-colors hover:border-white/25"
                    >
                      <div className="text-xs text-slate-400">
                        {ath.nationality} · {ath.sport}
                      </div>
                      <div className="mt-1 font-display text-2xl font-bold text-white">
                        {ath.name}
                      </div>
                      <p className="mt-2 text-xs text-slate-300">
                        {ath.verifiedAchievements[0]}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-white">
                        <span>View Profile</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
