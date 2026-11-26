import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Calendar, ExternalLink, MapPin } from 'lucide-react';
import { RED_BULL_EVENTS } from '../data/racingEventsCulture';
import { MediaImage } from '../components/MediaImage';
import { RedBullEvent, RouteId } from '../types/brand';

interface EventsPageProps {
  onNavigate: (route: RouteId, slug?: string) => void;
}

type EventFilter = 'All' | RedBullEvent['category'];

export const EventsPage: React.FC<EventsPageProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<EventFilter>('All');

  const filtered = useMemo(() => {
    if (filter === 'All') return RED_BULL_EVENTS;
    return RED_BULL_EVENTS.filter((e) => e.category === filter);
  }, [filter]);

  const categories: EventFilter[] = [
    'All',
    'Action & MTB',
    'Water',
    'Culture & Music',
    'Gravity & Fun',
    'Air & Flight',
  ];

  return (
    <div className="min-h-screen bg-[#060911] pt-24 pb-20 text-slate-100">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs text-slate-400">
              Signature Formats & Historical Archive · Verified Properties
            </p>
            <h1 className="mt-1 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Red Bull Events
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">
              Explore iconic global competitions and cultural gatherings. Active series link to
              official event hubs for current season calendars; concluded series are marked as
              historical archives.
            </p>
          </div>

          <div className="flex flex-wrap gap-1 rounded-lg border border-white/10 bg-[#0B1222] p-1">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  filter === cat ? 'bg-[#DB0A40] text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((ev) => (
            <article
              key={ev.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0B1222]"
            >
              <div>
                <div className="relative aspect-video w-full overflow-hidden">
                  <MediaImage
                    src={ev.imageUrl}
                    alt={ev.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1222] via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span>{ev.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{ev.status}</span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-bold text-white">{ev.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{ev.summary}</p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 px-6 py-4">
                <button
                  type="button"
                  onClick={() => onNavigate('event-detail', ev.slug)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#DB0A40]"
                >
                  <span>Explore Highlights</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <a
                  href={ev.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white"
                >
                  <span>Official Hub</span>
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

interface EventDetailPageProps {
  slug?: string;
  onNavigate: (route: RouteId, slug?: string) => void;
}

export const EventDetailPage: React.FC<EventDetailPageProps> = ({ slug, onNavigate }) => {
  const event = RED_BULL_EVENTS.find((e) => e.slug === slug) || RED_BULL_EVENTS[0];

  return (
    <div className="min-h-screen bg-[#060911] pt-24 pb-20 text-slate-100">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
        <button
          type="button"
          onClick={() => onNavigate('events')}
          className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to All Events</span>
        </button>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B1222]">
          <div className="relative h-64 w-full sm:h-80">
            <MediaImage
              src={event.imageUrl}
              alt={event.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1222] via-[#0B1222]/30 to-transparent" />
          </div>

          <div className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span>{event.category}</span>
              <span aria-hidden="true">·</span>
              <span>{event.status}</span>
              <span aria-hidden="true">·</span>
              <span>{event.originNote}</span>
            </div>

            <h1 className="mt-2 font-display text-4xl font-extrabold text-white sm:text-5xl">
              {event.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">
              {event.summary}
            </p>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-[#070C18] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  <Calendar className="h-4 w-4 text-[#FACC15]" />
                  <span>Historical Highlights</span>
                </div>
                <ul className="mt-3 space-y-2 text-sm text-slate-300">
                  {event.historicalHighlights.map((h) => (
                    <li key={h} className="border-b border-white/6 pb-2 last:border-0 last:pb-0">
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#070C18] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  <MapPin className="h-4 w-4 text-[#DB0A40]" />
                  <span>Verified Venues & Host Cities</span>
                </div>
                <ul className="mt-3 space-y-2 text-sm text-slate-300">
                  {event.verifiedLocations.map((loc) => (
                    <li key={loc}>{loc}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={event.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#DB0A40] px-5 text-sm font-semibold text-white hover:bg-[#b80835]"
              >
                <span>Official Event Information & Calendar</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('global')}
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 text-sm font-medium text-white hover:border-white/30"
              >
                <span>Explore on 3D Globe</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
