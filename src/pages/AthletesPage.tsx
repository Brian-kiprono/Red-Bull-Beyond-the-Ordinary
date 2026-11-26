import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Award, ExternalLink } from 'lucide-react';
import { SPORTS_CATEGORIES, VERIFIED_ATHLETES } from '../data/sportsAndAthletes';
import { MediaImage } from '../components/MediaImage';
import { RouteId } from '../types/brand';

interface AthletesPageProps {
  onNavigate: (route: RouteId, slug?: string) => void;
}

export const AthletesPage: React.FC<AthletesPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filtered = useMemo(() => {
    if (selectedCategory === 'all') return VERIFIED_ATHLETES;
    return VERIFIED_ATHLETES.filter((a) => a.categorySlug === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="min-h-screen bg-[#060911] pt-24 pb-20 text-slate-100">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs text-slate-400">
              Verified Profiles · Documented Career Records
            </p>
            <h1 className="mt-1 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Red Bull Athlete Profiles
            </h1>
          </div>

          <div className="flex flex-wrap gap-1 rounded-lg border border-white/10 bg-[#0B1222] p-1">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                selectedCategory === 'all' ? 'bg-[#DB0A40] text-white' : 'text-slate-300'
              }`}
            >
              All Disciplines
            </button>
            {SPORTS_CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ${
                  selectedCategory === cat.slug
                    ? 'bg-[#DB0A40] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {filtered.map((athlete) => (
            <article
              key={athlete.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0B1222]"
            >
              <div>
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <MediaImage
                    src={athlete.imageUrl}
                    alt={`${athlete.name} — ${athlete.sport}`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1222] via-transparent to-transparent" />
                </div>
                <div className="p-5">
                  <div className="text-xs text-slate-400">
                    {athlete.sport} · {athlete.nationality}
                  </div>
                  <h2 className="mt-1.5 font-display text-2xl font-bold text-white">
                    {athlete.name}
                  </h2>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-300">
                    {athlete.bio}
                  </p>
                </div>
              </div>
              <div className="border-t border-white/10 px-5 py-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('athlete-detail', athlete.slug)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#DB0A40]"
                >
                  <span>Full Athlete Profile</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

interface AthleteDetailPageProps {
  slug?: string;
  onNavigate: (route: RouteId, slug?: string) => void;
}

export const AthleteDetailPage: React.FC<AthleteDetailPageProps> = ({ slug, onNavigate }) => {
  const athlete =
    VERIFIED_ATHLETES.find((a) => a.slug === slug) || VERIFIED_ATHLETES[0];

  return (
    <div className="min-h-screen bg-[#060911] pt-24 pb-20 text-slate-100">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
        <button
          type="button"
          onClick={() => onNavigate('athletes')}
          className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Athlete Directory</span>
        </button>

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B1222]">
              <MediaImage
                src={athlete.imageUrl}
                alt={athlete.name}
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="space-y-3 p-5 text-sm">
                <div className="flex justify-between border-b border-white/8 pb-2">
                  <span className="text-slate-400">Discipline</span>
                  <span className="font-medium text-white">{athlete.sport}</span>
                </div>
                <div className="flex justify-between border-b border-white/8 pb-2">
                  <span className="text-slate-400">Nationality</span>
                  <span className="font-medium text-white">{athlete.nationality}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Verification Context</span>
                  <span className="text-xs text-slate-300">{athlete.eraNote}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <div>
              <h1 className="font-display text-5xl font-extrabold tracking-tight text-white">
                {athlete.name}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-300">{athlete.bio}</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0B1222] p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Award className="h-4 w-4 text-[#FACC15]" />
                <h2>Verified Career Achievements</h2>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                {athlete.verifiedAchievements.map((ach) => (
                  <li key={ach} className="border-b border-white/6 pb-2 last:border-0 last:pb-0">
                    {ach}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('sports-detail', athlete.categorySlug)}
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 text-sm font-medium text-white hover:border-white/30"
              >
                <span>Explore {athlete.sport} Realm</span>
              </button>
              <a
                href={athlete.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#DB0A40] px-5 text-sm font-semibold text-white hover:bg-[#b80835]"
              >
                <span>Official Athlete Page</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
