import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Gauge,
  RotateCw,
  Wind,
} from 'lucide-react';
import {
  RACING_ENGINEERING_SPECS,
  RACING_MILESTONES,
} from '../data/racingEventsCulture';
import {
  CarCameraPreset,
  RacingCarCanvas,
  TireCompound,
} from '../three/RacingCarCanvas';
import { MediaImage } from '../components/MediaImage';
import { RouteId } from '../types/brand';

interface RacingPageProps {
  onNavigate: (route: RouteId, slug?: string) => void;
}

const CAMERA_PRESETS: { id: CarCameraPreset; label: string }[] = [
  { id: 'hero', label: '3/4 Pit View' },
  { id: 'front-wing', label: 'Front Wing' },
  { id: 'sidepod', label: 'Sidepod Undercut' },
  { id: 'halo', label: 'Cockpit Halo' },
  { id: 'rear', label: 'Rear DRS & Diffuser' },
];

export const RacingPage: React.FC<RacingPageProps> = ({ onNavigate }) => {
  const [cameraPreset, setCameraPreset] = useState<CarCameraPreset>('hero');
  const [tireCompound, setTireCompound] = useState<TireCompound>('soft');
  const [spinWheels, setSpinWheels] = useState(false);
  const [showAeroFlow, setShowAeroFlow] = useState(true);
  const [hudCollapsed, setHudCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-[#050811] pt-16 text-slate-100">
      {/* Dedicated 3D Motorsports Garage Presentation */}
      <section className="border-b border-white/10 bg-[#050914] py-10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs text-slate-400">
                Milton Keynes Motorsports Division · Interactive 3D Engineering Model
              </p>
              <h1 className="mt-1 font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
                Red Bull Racing
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('athlete-detail', 'max-verstappen')}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 text-xs font-medium text-white hover:border-white/30"
              >
                <span>Max Verstappen Profile</span>
              </button>
              <a
                href="https://www.redbullracing.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#DB0A40] px-4 text-xs font-semibold text-white hover:bg-[#b80835]"
              >
                <span>Official Team Site</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Unobstructed 3D Racing Car Viewport + Collapsible Bottom Dock */}
          <div className="relative h-[460px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#040710] sm:h-[580px]">
            <RacingCarCanvas
              cameraPreset={cameraPreset}
              tireCompound={tireCompound}
              spinWheels={spinWheels}
              showAeroFlow={showAeroFlow}
            />

            {/* Collapsible Bottom Control Dock */}
            <div className="pointer-events-none absolute right-0 bottom-4 left-0 flex flex-col items-center px-3">
              <button
                type="button"
                onClick={() => setHudCollapsed((c) => !c)}
                className="pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 rounded-t-lg border border-b-0 border-white/15 bg-[#0A1020]/95 px-3 py-1 text-[11px] font-medium text-slate-300 hover:text-white"
              >
                {hudCollapsed ? (
                  <>
                    <ChevronUp className="h-3.5 w-3.5" />
                    <span>Show Garage Controls</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="h-3.5 w-3.5" />
                    <span>Hide Garage Controls</span>
                  </>
                )}
              </button>

              {!hudCollapsed && (
                <div className="pointer-events-auto flex max-w-[940px] flex-wrap items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0A1020]/95 px-3 py-2.5 shadow-2xl">
                  {/* Camera Angle Presets */}
                  <div className="flex flex-wrap items-center gap-1 rounded-lg bg-white/5 p-1">
                    {CAMERA_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setCameraPreset(preset.id)}
                        className={`whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                          cameraPreset === preset.id
                            ? 'bg-[#DB0A40] text-white'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>

                  {/* Tire Compound Switcher */}
                  <div className="flex items-center gap-1 rounded-lg bg-white/5 p-1">
                    {(
                      [
                        { id: 'soft', label: 'Soft', color: '#EF4444' },
                        { id: 'medium', label: 'Medium', color: '#FACC15' },
                        { id: 'hard', label: 'Hard', color: '#F8FAFC' },
                      ] as { id: TireCompound; label: string; color: string }[]
                    ).map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTireCompound(t.id)}
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                          tireCompound === t.id
                            ? 'bg-white text-slate-950'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: t.color }}
                        />
                        <span>{t.label}</span>
                      </button>
                    ))}
                  </div>

                  {/* Aero & Wheel Toggles */}
                  <button
                    type="button"
                    onClick={() => setShowAeroFlow((a) => !a)}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium ${
                      showAeroFlow
                        ? 'border-sky-400/50 bg-sky-500/15 text-sky-200'
                        : 'border-white/10 text-slate-300'
                    }`}
                  >
                    <Wind className="h-3.5 w-3.5" />
                    <span>Aero Flow</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSpinWheels((w) => !w)}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium ${
                      spinWheels
                        ? 'border-[#DB0A40] bg-[#DB0A40]/20 text-white'
                        : 'border-white/10 text-slate-300'
                    }`}
                  >
                    <RotateCw className="h-3.5 w-3.5" />
                    <span>{spinWheels ? 'Rolling' : 'Static'}</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Clarity Note: Historical vs Live */}
          <p className="mt-4 text-xs text-slate-400">
            Data Integrity Note: Championship records and technical figures below reflect
            documented historical seasons (2005–2024). Live race calendars, current standings, and
            active driver lineups are maintained on the official Oracle Red Bull Racing portal.
          </p>
        </div>
      </section>

      {/* Engineering Specifications & Trackside Editorial */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B1222] lg:col-span-5">
            <MediaImage
              src="/src/assets/images/motorsports_racing_track_1795710490485.jpg"
              alt="Open-wheel racing car carving apex under night circuit lights"
              className="h-full min-h-[280px] w-full object-cover"
            />
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0B1222] p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Gauge className="h-4 w-4 text-[#DB0A40]" />
              <span>Technical & Historical Reference</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold text-white">
              Aerodynamics & Team Architecture
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {RACING_ENGINEERING_SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-xl border border-white/8 bg-[#070C18] p-4"
                >
                  <div className="text-xs text-slate-400">{spec.label}</div>
                  <div className="mt-1 font-mono text-sm font-semibold text-white tabular-nums">
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Documented Team History Timeline (2005–2024) */}
      <section className="border-t border-white/10 bg-[#080D1A] py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Documented Championship Milestones (2005–2024)
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {RACING_MILESTONES.map((m) => (
              <article
                key={m.year}
                className="rounded-2xl border border-white/10 bg-[#0B1222] p-6"
              >
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono font-semibold text-[#FACC15] tabular-nums">
                    {m.year}
                  </span>
                  <span>{m.category}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{m.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
