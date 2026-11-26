import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_TIMELINE } from '../data/racingEventsCulture';
import { MediaImage } from '../components/MediaImage';
import { RouteId } from '../types/brand';

interface BrandStoryPageProps {
  onNavigate: (route: RouteId, slug?: string) => void;
}

export const BrandStoryPage: React.FC<BrandStoryPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#060911] pt-24 pb-20 text-slate-100">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        {/* Editorial Documentary Header */}
        <div className="grid items-stretch gap-8 border-b border-white/10 pb-12 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="font-mono text-xs text-slate-400">
                Brand Heritage · Fuschl am See, Austria
              </p>
              <h1 className="mt-2 font-display text-5xl font-extrabold tracking-tight text-white sm:text-6xl">
                The Red Bull Story
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                From the 1984 partnership between Dietrich Mateschitz and Chaleo Yoovidhya to an
                international beverage and independent media universe spanning over 175 countries.
              </p>
            </div>
            <p className="mt-6 text-xs text-slate-400">
              Historiography Note: Each milestone below is labeled to distinguish documented
              corporate history from editorial interpretation of Red Bull’s marketing philosophy.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10 lg:col-span-6">
            <MediaImage
              src="/src/assets/images/brand_heritage_alpine_1795710490876.jpg"
              alt="Minimalist architectural pavilion beside Lake Fuschl in Austria at dawn"
              className="h-full min-h-[260px] w-full object-cover"
            />
          </div>
        </div>

        {/* Chronological Timeline */}
        <div className="mt-14 space-y-6">
          {BRAND_TIMELINE.map((entry) => (
            <article
              key={entry.year}
              className="grid gap-6 rounded-2xl border border-white/10 bg-[#0B1222] p-6 sm:p-8 md:grid-cols-12"
            >
              <div className="md:col-span-3">
                <div className="font-mono text-3xl font-bold text-[#FACC15] tabular-nums">
                  {entry.year}
                </div>
                <div className="mt-1 text-xs text-slate-400">
                  {entry.era} · {entry.type}
                </div>
              </div>
              <div className="space-y-2 md:col-span-9">
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {entry.title}
                </h2>
                <p className="text-sm leading-relaxed text-slate-200">{entry.summary}</p>
                <p className="text-sm leading-relaxed text-slate-400">{entry.detail}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => onNavigate('global')}
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#DB0A40] px-5 text-sm font-semibold text-white hover:bg-[#b80835]"
          >
            <span>Explore Global Locations in 3D</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 text-sm font-medium text-white hover:border-white/30"
          >
            <span>Inspect Product Portfolio</span>
          </button>
        </div>
      </div>
    </div>
  );
};
