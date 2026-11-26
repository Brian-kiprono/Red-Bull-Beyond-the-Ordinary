import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Film } from 'lucide-react';
import { RED_BULL_TV_STORIES } from '../data/racingEventsCulture';
import { MediaImage } from '../components/MediaImage';
import { RouteId, TVStory } from '../types/brand';

interface TVPageProps {
  onNavigate: (route: RouteId, slug?: string) => void;
}

type TVFilter = 'All' | TVStory['category'];

export const TVPage: React.FC<TVPageProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<TVFilter>('All');

  const stories = useMemo(() => {
    if (filter === 'All') return RED_BULL_TV_STORIES;
    return RED_BULL_TV_STORIES.filter((s) => s.category === filter);
  }, [filter]);

  const featured = stories[0] || RED_BULL_TV_STORIES[0];

  return (
    <div className="min-h-screen bg-[#060911] pt-24 pb-20 text-slate-100">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs text-slate-400">
              Red Bull Media House · Curated Documentary Previews
            </p>
            <h1 className="mt-1 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Red Bull TV & Storytelling
            </h1>
          </div>

          <div className="flex flex-wrap gap-1 rounded-lg border border-white/10 bg-[#0B1222] p-1">
            {(
              ['All', 'Documentary', 'Motorsports', 'Adventure', 'Culture', 'Behind the Scenes'] as TVFilter[]
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ${
                  filter === cat ? 'bg-[#DB0A40] text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Editorial Preview */}
        <article className="mb-12 grid items-stretch overflow-hidden rounded-2xl border border-white/10 bg-[#0B1222] lg:grid-cols-12">
          <div className="relative min-h-[280px] lg:col-span-7">
            <MediaImage
              src={featured.imageUrl}
              alt={featured.title}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span>Featured</span>
                <span aria-hidden="true">·</span>
                <span>{featured.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{featured.duration}</span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
                {featured.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{featured.synopsis}</p>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                {featured.editorialNotes}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('tv-detail', featured.slug)}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#DB0A40] px-5 text-sm font-semibold text-white hover:bg-[#b80835]"
              >
                <span>Open Editorial Brief</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={featured.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 text-sm font-medium text-white hover:border-white/30"
              >
                <span>Watch on RedBull.com</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </article>

        {/* Story Catalog Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {stories.map((story) => (
            <article
              key={story.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0B1222]"
            >
              <div>
                <div className="relative aspect-video w-full overflow-hidden">
                  <MediaImage
                    src={story.imageUrl}
                    alt={story.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1222] via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span>{story.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{story.duration}</span>
                    <span aria-hidden="true">·</span>
                    <span>{story.releaseYear}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">{story.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{story.synopsis}</p>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 px-6 py-4">
                <button
                  type="button"
                  onClick={() => onNavigate('tv-detail', story.slug)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#DB0A40]"
                >
                  <Film className="h-3.5 w-3.5" />
                  <span>Read Story Dossier</span>
                </button>
                <a
                  href={story.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white"
                >
                  <span>Official Stream</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

interface TVDetailPageProps {
  slug?: string;
  onNavigate: (route: RouteId, slug?: string) => void;
}

export const TVDetailPage: React.FC<TVDetailPageProps> = ({ slug, onNavigate }) => {
  const story =
    RED_BULL_TV_STORIES.find((s) => s.slug === slug) || RED_BULL_TV_STORIES[0];

  return (
    <div className="min-h-screen bg-[#060911] pt-24 pb-20 text-slate-100">
      <div className="mx-auto max-w-[1040px] px-4 sm:px-8">
        <button
          type="button"
          onClick={() => onNavigate('tv')}
          className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Red Bull TV</span>
        </button>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B1222]">
          <MediaImage
            src={story.imageUrl}
            alt={story.title}
            className="aspect-video w-full object-cover"
          />
          <div className="p-6 sm:p-10">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span>{story.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{story.duration}</span>
              <span aria-hidden="true">·</span>
              <span>{story.releaseYear}</span>
            </div>
            <h1 className="mt-2 font-display text-4xl font-extrabold text-white sm:text-5xl">
              {story.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300">{story.synopsis}</p>
            <div className="mt-6 rounded-xl border border-white/10 bg-[#070C18] p-5">
              <div className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Production & Editorial Notes
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {story.editorialNotes}
              </p>
              <div className="mt-4 text-xs text-slate-400">
                Featured Subjects: {story.featuredSubjects.join(' · ')}
              </div>
            </div>
            <div className="mt-8">
              <a
                href={story.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#DB0A40] px-5 text-sm font-semibold text-white hover:bg-[#b80835]"
              >
                <span>Watch Official Film on RedBull.com</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
