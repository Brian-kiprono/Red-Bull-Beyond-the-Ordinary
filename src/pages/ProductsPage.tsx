import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Droplets,
  ExternalLink,
  Layers,
  RotateCw,
} from 'lucide-react';
import { RED_BULL_PRODUCTS } from '../data/products';
import { CanLightingPreset, CanShowroomCanvas } from '../three/CanShowroomCanvas';
import { RedBullProduct, RouteId } from '../types/brand';

interface ProductsPageProps {
  onNavigate: (route: RouteId, slug?: string) => void;
}

type FamilyFilter = 'All' | RedBullProduct['family'];

export const ProductsPage: React.FC<ProductsPageProps> = ({ onNavigate }) => {
  const [selectedProduct, setSelectedProduct] = useState<RedBullProduct>(RED_BULL_PRODUCTS[0]);
  const [familyFilter, setFamilyFilter] = useState<FamilyFilter>('All');
  const [lightingPreset, setLightingPreset] = useState<CanLightingPreset>('studio');
  const [showCondensation, setShowCondensation] = useState(true);
  const [explodedLid, setExplodedLid] = useState(false);
  const [revealTick, setRevealTick] = useState(0);
  const [hudCollapsed, setHudCollapsed] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>(['rb-original', 'rb-sugarfree', 'rb-zero']);

  const filteredProducts = useMemo(() => {
    if (familyFilter === 'All') return RED_BULL_PRODUCTS;
    return RED_BULL_PRODUCTS.filter((p) => p.family === familyFilter);
  }, [familyFilter]);

  const comparedProducts = useMemo(
    () => RED_BULL_PRODUCTS.filter((p) => compareIds.includes(p.id)),
    [compareIds]
  );

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 2 ? prev.filter((item) => item !== id) : prev;
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  return (
    <div className="min-h-screen bg-[#060911] pt-16 text-slate-100">
      {/* Immersive 3D Showroom Viewport */}
      <section
        className="relative border-b border-white/10"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${selectedProduct.palette.backdropHex} 0%, #060911 75%)`,
        }}
      >
        <div className="mx-auto max-w-[1440px] px-4 pt-8 pb-6 sm:px-8">
          {/* Top Minimal Header Strip */}
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs text-slate-400">
                Red Bull Product Universe · 3D Configurator
              </p>
              <h1 className="mt-1 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                {selectedProduct.name}
              </h1>
              <p className="mt-1 text-sm text-slate-300">{selectedProduct.tagline}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('product-detail', selectedProduct.slug)}
                className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#DB0A40] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#b80835]"
              >
                <span>Full Product Spec Sheet</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <a
                href={selectedProduct.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-white/5 px-4 text-xs font-medium text-slate-200 hover:border-white/30 hover:text-white"
              >
                <span>Official Info</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Unobstructed Central 3D Viewport + Collapsible Bottom Dock */}
          <div className="relative mt-4 h-[460px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#050811]/60 sm:h-[540px]">
            <CanShowroomCanvas
              product={selectedProduct}
              mode="showroom"
              lightingPreset={lightingPreset}
              showCondensation={showCondensation}
              explodedLid={explodedLid}
              revealSpinTick={revealTick}
            />

            {/* Collapsible Bottom Control Dock (Zero Center Occlusion) */}
            <div className="pointer-events-none absolute right-0 bottom-4 left-0 flex flex-col items-center px-3">
              <button
                type="button"
                onClick={() => setHudCollapsed((c) => !c)}
                className="pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 rounded-t-lg border border-b-0 border-white/15 bg-[#0B1222]/95 px-3 py-1 text-[11px] font-medium text-slate-300 hover:text-white"
              >
                {hudCollapsed ? (
                  <>
                    <ChevronUp className="h-3.5 w-3.5" />
                    <span>Show Controls</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="h-3.5 w-3.5" />
                    <span>Hide Controls</span>
                  </>
                )}
              </button>

              {!hudCollapsed && (
                <div className="pointer-events-auto flex max-w-[920px] flex-wrap items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0B1222]/95 px-3 py-2.5 shadow-2xl">
                  {/* Lighting presets */}
                  <div className="flex items-center gap-1 rounded-lg bg-white/5 p-1">
                    {(['studio', 'trackside', 'ice'] as CanLightingPreset[]).map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setLightingPreset(preset)}
                        className={`whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium capitalize transition-colors ${
                          lightingPreset === preset
                            ? 'bg-white text-slate-950'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {preset === 'ice' ? 'Ice' : preset}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowCondensation((s) => !s)}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                      showCondensation
                        ? 'border-sky-400/50 bg-sky-500/15 text-sky-200'
                        : 'border-white/10 bg-white/5 text-slate-300 hover:text-white'
                    }`}
                  >
                    <Droplets className="h-3.5 w-3.5" />
                    <span>Condensation</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setExplodedLid((e) => !e)}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                      explodedLid
                        ? 'border-[#DB0A40] bg-[#DB0A40]/20 text-white'
                        : 'border-white/10 bg-white/5 text-slate-300 hover:text-white'
                    }`}
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>{explodedLid ? 'Close Lid' : 'Inspect Lid'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setRevealTick((t) => t + 1)}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-white/25 hover:text-white"
                  >
                    <RotateCw className="h-3.5 w-3.5" />
                    <span>Spin</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Quick Spec Summary Strip */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-white/10 bg-[#0B1222] p-4">
              <div className="text-xs text-slate-400">Caffeine (250 ml)</div>
              <div className="mt-1 font-mono text-2xl font-semibold text-white tabular-nums">
                {selectedProduct.nutritionPer250ml.caffeineMg} mg
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#0B1222] p-4">
              <div className="text-xs text-slate-400">Energy (250 ml)</div>
              <div className="mt-1 font-mono text-2xl font-semibold text-white tabular-nums">
                {selectedProduct.nutritionPer250ml.energyKcal} kcal /{' '}
                {selectedProduct.nutritionPer250ml.energyKj} kJ
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#0B1222] p-4">
              <div className="text-xs text-slate-400">Sugars (250 ml)</div>
              <div className="mt-1 font-mono text-2xl font-semibold text-white tabular-nums">
                {selectedProduct.nutritionPer250ml.sugarsG} g
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#0B1222] p-4">
              <div className="text-xs text-slate-400">Available Formats</div>
              <div className="mt-1 text-sm font-medium text-white">
                {selectedProduct.availableSizes.join(' · ')}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Family Discovery Grid */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold text-white">
              Select Portfolio Variation
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Click any can to focus the 3D showroom camera and update nutrition specifications.
            </p>
          </div>

          <div className="flex flex-wrap gap-1 rounded-lg border border-white/10 bg-[#0B1222] p-1">
            {(['All', 'Core', 'Zero & Sugarfree', 'Editions'] as FamilyFilter[]).map((fam) => (
              <button
                key={fam}
                type="button"
                onClick={() => setFamilyFilter(fam)}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  familyFilter === fam
                    ? 'bg-[#DB0A40] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {fam}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((prod) => {
            const active = prod.id === selectedProduct.id;
            const inCompare = compareIds.includes(prod.id);
            return (
              <div
                key={prod.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
                  active
                    ? 'border-[#DB0A40] bg-[#10192F]'
                    : 'border-white/10 bg-[#0B1222] hover:border-white/25'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-slate-400">{prod.family}</span>
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-white/20"
                      style={{ backgroundColor: prod.palette.primaryHex }}
                    />
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">{prod.name}</h3>
                  <p className="mt-1 text-xs font-medium text-slate-300">{prod.tagline}</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {prod.flavorDescription}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(prod)}
                    className="whitespace-nowrap rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
                  >
                    {active ? 'Inspecting in 3D' : 'Load in 3D'}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleCompare(prod.id)}
                    className={`whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      inCompare
                        ? 'border-sky-400/50 bg-sky-500/15 text-sky-200'
                        : 'border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    {inCompare ? 'In Compare' : '+ Compare'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Side-by-Side Comparison Matrix */}
      <section className="border-t border-white/10 bg-[#080D1A] py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="mb-6">
            <h2 className="font-display text-3xl font-bold text-white">
              Nutritional & Formula Comparison (Per 250 ml)
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Select up to 3 products above to compare energy, sugar content, sweetener systems, and
              vitamin profiles. Values reflect standard 250 ml regional European/global reference
              labeling; check local can packaging for market-specific regulations.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0B1222]">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-xs text-slate-400">
                  <th className="px-5 py-4 font-medium">Specification</th>
                  {comparedProducts.map((p) => (
                    <th key={p.id} className="px-5 py-4 font-semibold text-white">
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8 text-slate-300">
                <tr>
                  <td className="px-5 py-3.5 text-slate-400">Energy</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="px-5 py-3.5 font-mono tabular-nums">
                      {p.nutritionPer250ml.energyKcal} kcal ({p.nutritionPer250ml.energyKj} kJ)
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-5 py-3.5 text-slate-400">Sugars</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="px-5 py-3.5 font-mono tabular-nums">
                      {p.nutritionPer250ml.sugarsG} g
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-5 py-3.5 text-slate-400">Caffeine</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="px-5 py-3.5 font-mono tabular-nums">
                      {p.nutritionPer250ml.caffeineMg} mg
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-5 py-3.5 text-slate-400">Niacin (B3) / B6 / B12</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="px-5 py-3.5 font-mono tabular-nums">
                      {p.nutritionPer250ml.niacinMg} mg / {p.nutritionPer250ml.vitaminB6Mg} mg /{' '}
                      {p.nutritionPer250ml.vitaminB12Ug} µg
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-5 py-3.5 text-slate-400">Sweetener System</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="px-5 py-3.5 text-xs leading-relaxed">
                      {p.sweetenerNote}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-5 py-3.5 text-slate-400">Regional Note</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="px-5 py-3.5 text-xs leading-relaxed text-slate-400">
                      {p.regionalNote}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};
