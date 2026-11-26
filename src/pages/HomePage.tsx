import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Compass, Globe2, Play, RotateCw, Sparkles, Trophy } from 'lucide-react';
import { RED_BULL_PRODUCTS } from '../data/products';
import { RED_BULL_EVENTS, RED_BULL_TV_STORIES } from '../data/racingEventsCulture';
import { SPORTS_CATEGORIES } from '../data/sportsAndAthletes';
import { CanLightingPreset, CanShowroomCanvas } from '../three/CanShowroomCanvas';
import { MediaImage } from '../components/MediaImage';
import { RouteId } from '../types/brand';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  onNavigate: (route: RouteId, slug?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const heroWrapRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);
  const [heroProductIndex, setHeroProductIndex] = useState(0);
  const [lightingPreset, setLightingPreset] = useState<CanLightingPreset>('studio');
  const [revealTick, setRevealTick] = useState(0);

  const heroProduct = RED_BULL_PRODUCTS[heroProductIndex];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !heroWrapRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: heroWrapRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });

      if (headlineRef.current) {
        gsap.from(headlineRef.current.children, {
          y: 14,
          duration: 0.55,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform',
        });
      }
    }, heroWrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-[#060911] text-slate-100">
      {/* HERO: Cinematic 3D Experience */}
      <section
        ref={heroWrapRef}
        className="relative min-h-[92vh] overflow-hidden border-b border-white/10 pt-16"
        style={{
          background: `radial-gradient(circle at 68% 46%, ${heroProduct.palette.backdropHex} 0%, #060911 70%)`,
        }}
      >
        <div className="mx-auto grid min-h-[calc(92vh-4rem)] max-w-[1440px] items-center gap-8 px-4 py-10 sm:px-8 lg:grid-cols-12">
          {/* Left Editorial Typography Column */}
          <div ref={headlineRef} className="relative z-10 space-y-6 lg:col-span-6">
            <p className="font-mono text-xs font-medium tracking-wider text-slate-400">
              Red Bull · Interactive 3D Brand Universe
            </p>

            <h1 className="font-display text-5xl leading-[0.95] font-extrabold tracking-tight text-white sm:text-7xl xl:text-[5.25rem]">
              Beyond the Ordinary.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Fuel your curiosity. Push your limits. Experience more. Inspect the iconic 250 ml
              functional can in real-time 3D, explore Oracle Red Bull Racing aerodynamics, and
              enter a global universe of alpine, ocean, and street performance.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="inline-flex h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#DB0A40] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#b80835]"
              >
                <span>Enter 3D Product Showroom</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setRevealTick((t) => t + 1)}
                className="inline-flex h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/15 bg-white/5 px-5 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-white/10"
              >
                <RotateCw className="h-4 w-4" />
                <span>Spin Reveal</span>
              </button>
            </div>

            {/* Interactive Can & Lighting Quick Switchers */}
            <div className="space-y-3 border-t border-white/10 pt-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs text-slate-400">
                  Active Model · {heroProduct.name}
                </span>
                <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#0B1222] p-1">
                  {(['studio', 'trackside', 'ice'] as CanLightingPreset[]).map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setLightingPreset(preset)}
                      className={`whitespace-nowrap rounded-md px-3 py-1 text-xs font-medium capitalize transition-colors ${
                        lightingPreset === preset
                          ? 'bg-white text-slate-950'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {preset === 'ice' ? 'Ice Cold' : preset}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {RED_BULL_PRODUCTS.slice(0, 5).map((prod, idx) => (
                  <button
                    key={prod.id}
                    type="button"
                    onClick={() => setHeroProductIndex(idx)}
                    className={`inline-flex items-center gap-2 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                      idx === heroProductIndex
                        ? 'border-white/40 bg-white/12 text-white'
                        : 'border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: prod.palette.primaryHex }}
                    />
                    <span>{prod.name.replace('Red Bull ', '')}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right 3D Interactive Viewport */}
          <div className="relative h-[440px] w-full sm:h-[540px] lg:col-span-6 lg:h-[640px]">
            <CanShowroomCanvas
              product={heroProduct}
              mode="hero"
              scrollProgressRef={scrollProgressRef}
              lightingPreset={lightingPreset}
              revealSpinTick={revealTick}
              showCondensation={true}
            />
            <div className="pointer-events-none absolute right-4 bottom-3 left-4 flex items-center justify-between text-xs text-slate-400">
              <span>Drag to rotate 3D can</span>
              <span className="font-mono tabular-nums">250 ml · 80 mg Caffeine</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 01: Destinations Architecture (Asymmetric Bento Grid) */}
      <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs text-slate-400">01. Spatial Dimensions</p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Four Pillars of Performance & Culture
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Navigate dedicated 3D environments, verified athlete archives, championship racing
            engineering, and live global storytelling.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Marquee Racing Card */}
          <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B1222] lg:col-span-7">
            <div className="relative h-72 w-full overflow-hidden sm:h-80">
              <MediaImage
                src="/src/assets/images/motorsports_racing_track_1795710490485.jpg"
                alt="Formula racing car apexing under night circuit floodlights"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1222] via-[#0B1222]/35 to-transparent" />
            </div>
            <div className="relative p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span>Motorsports</span>
                <span aria-hidden="true">·</span>
                <span>Interactive 3D Chassis</span>
                <span aria-hidden="true">·</span>
                <span>Milton Keynes</span>
              </div>
              <h3 className="mt-2 font-display text-3xl font-bold text-white">
                Red Bull Racing Experience
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
                Inspect a procedural open-wheel Grand Prix car with carbon-fiber composites,
                switchable Pirelli tire compounds, aerodynamic streamlines, and documented
                championship history from 2005 through 2024.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('racing')}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#DB0A40]"
              >
                <span>Open 3D Racing Garage</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </article>

          {/* Sports World Card */}
          <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0B1222] lg:col-span-5">
            <div className="relative h-56 w-full overflow-hidden sm:h-64">
              <MediaImage
                src="/src/assets/images/sports_action_showcase_1795710488884.jpg"
                alt="Wingsuit flyer and alpine freeride athlete above snow-capped peaks"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1222] via-[#0B1222]/35 to-transparent" />
            </div>
            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span>6 Sporting Realms</span>
                <span aria-hidden="true">·</span>
                <span>8 Verified Athletes</span>
              </div>
              <h3 className="mt-2 font-display text-3xl font-bold text-white">
                Red Bull Sports World
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Switch between interactive 3D Air, Water, Winter, Action, and Motorsport dioramas
                and explore verified athlete career records.
              </p>
              <div className="mt-5 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('sports')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#DB0A40]"
                >
                  <span>Explore Sports 3D</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('athletes')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white"
                >
                  <span>Athlete Directory</span>
                </button>
              </div>
            </div>
          </article>

          {/* Global Globe Card */}
          <article className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B1222] p-6 sm:p-8 lg:col-span-4">
            <div>
              <Globe2 className="h-7 w-7 text-[#38BDF8]" strokeWidth={1.6} />
              <h3 className="mt-4 font-display text-2xl font-bold text-white">
                Global 3D Exploration
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Spin the Three.js Earth globe from Fuschl am See headquarters to Milton Keynes,
                Virgin Utah, Mostar, Tokyo, and São Paulo.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('global')}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#38BDF8]"
            >
              <span>Launch 3D Globe</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </article>

          {/* Events Card */}
          <article className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B1222] p-6 sm:p-8 lg:col-span-4">
            <div>
              <Trophy className="h-7 w-7 text-[#FACC15]" strokeWidth={1.6} />
              <h3 className="mt-4 font-display text-2xl font-bold text-white">
                Signature Events
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Explore {RED_BULL_EVENTS.length} iconic series including Rampage, Cliff Diving, BC
                One, Flugtag, Soapbox Race, Batalla, and the Air Race archive.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('events')}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#FACC15]"
            >
              <span>Discover Events</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </article>

          {/* Culture & Gaming Card */}
          <article className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B1222] p-6 sm:p-8 lg:col-span-4">
            <div>
              <Sparkles className="h-7 w-7 text-[#DB0A40]" strokeWidth={1.6} />
              <h3 className="mt-4 font-display text-2xl font-bold text-white">
                Music, Gaming & Brand Story
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Dive into SoundClash, Red Bull Illume, Kumite esports, Red Bull TV films, and our
                documented 1984–present heritage timeline.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onNavigate('culture')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#DB0A40]"
              >
                <span>Culture</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('story')}
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white"
              >
                <span>Brand Story</span>
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* SECTION 02: Sports Realms Strip */}
      <section className="border-y border-white/10 bg-[#080D1A] py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-slate-400">02. Active Disciplines</p>
              <h2 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
                Every Terrain. Every Element.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('sports')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#DB0A40]"
            >
              <span>All {SPORTS_CATEGORIES.length} Sports Categories</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SPORTS_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onNavigate('sports-detail', cat.slug)}
                className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#0D1528] p-5 text-left transition-colors hover:border-white/25 hover:bg-[#111C35]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span>{cat.disciplines.slice(0, 2).join(' · ')}</span>
                    <Compass className="h-4 w-4 text-slate-500 group-hover:text-white" />
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">{cat.name}</h3>
                  <p className="mt-1.5 text-sm text-slate-300">{cat.headline}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 group-hover:text-white">
                  <span>Inspect Realm</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 03: Red Bull TV & Documentary Preview */}
      <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-slate-400">03. Storytelling & Film</p>
            <h2 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
              Red Bull TV & Documentary Archive
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('tv')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#DB0A40]"
          >
            <span>Explore Red Bull TV</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {RED_BULL_TV_STORIES.slice(0, 3).map((story) => (
            <button
              key={story.id}
              type="button"
              onClick={() => onNavigate('tv-detail', story.slug)}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0B1222] text-left transition-colors hover:border-white/25"
            >
              <div className="relative aspect-video w-full overflow-hidden">
                <MediaImage
                  src={story.imageUrl}
                  alt={story.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1222] via-transparent to-transparent" />
                <span className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/75 text-white">
                  <Play className="h-4 w-4 fill-current" />
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span>{story.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{story.duration}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">{story.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-slate-400">{story.synopsis}</p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
