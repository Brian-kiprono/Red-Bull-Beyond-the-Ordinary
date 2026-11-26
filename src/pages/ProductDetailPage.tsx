import React, { useState } from 'react';
import { ArrowLeft, Droplets, ExternalLink, Layers } from 'lucide-react';
import { RED_BULL_PRODUCTS } from '../data/products';
import { CanLightingPreset, CanShowroomCanvas } from '../three/CanShowroomCanvas';
import { RouteId } from '../types/brand';

interface ProductDetailPageProps {
  slug?: string;
  onNavigate: (route: RouteId, slug?: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ slug, onNavigate }) => {
  const product =
    RED_BULL_PRODUCTS.find((p) => p.slug === slug) || RED_BULL_PRODUCTS[0];
  const [lighting, setLighting] = useState<CanLightingPreset>('studio');
  const [condensation, setCondensation] = useState(true);
  const [exploded, setExploded] = useState(false);

  const n = product.nutritionPer250ml;

  return (
    <div className="min-h-screen bg-[#060911] pt-24 pb-20 text-slate-100">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <button
          type="button"
          onClick={() => onNavigate('products')}
          className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to 3D Product Showroom</span>
        </button>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Interactive 3D Inspection Frame */}
          <div className="lg:col-span-6">
            <div
              className="relative h-[460px] w-full overflow-hidden rounded-2xl border border-white/10 sm:h-[540px]"
              style={{
                background: `radial-gradient(circle at 50% 45%, ${product.palette.backdropHex} 0%, #060911 78%)`,
              }}
            >
              <CanShowroomCanvas
                product={product}
                mode="showroom"
                lightingPreset={lighting}
                showCondensation={condensation}
                explodedLid={exploded}
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-1 rounded-lg border border-white/10 bg-[#0B1222] p-1">
                {(['studio', 'trackside', 'ice'] as CanLightingPreset[]).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setLighting(p)}
                    className={`rounded-md px-3 py-1 text-xs font-medium capitalize ${
                      lighting === p ? 'bg-white text-slate-950' : 'text-slate-300'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setCondensation((c) => !c)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs ${
                    condensation
                      ? 'border-sky-400/50 bg-sky-500/15 text-sky-200'
                      : 'border-white/10 text-slate-300'
                  }`}
                >
                  <Droplets className="h-3.5 w-3.5" />
                  <span>Droplets</span>
                </button>
                <button
                  type="button"
                  onClick={() => setExploded((e) => !e)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs ${
                    exploded
                      ? 'border-[#DB0A40] bg-[#DB0A40]/20 text-white'
                      : 'border-white/10 text-slate-300'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>Lid View</span>
                </button>
              </div>
            </div>
          </div>

          {/* Product Details & Verified Nutrition */}
          <div className="space-y-6 lg:col-span-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span>{product.family}</span>
                <span aria-hidden="true">·</span>
                <span>{product.availableSizes.join(', ')}</span>
              </div>
              <h1 className="mt-2 font-display text-4xl font-extrabold text-white sm:text-5xl">
                {product.name}
              </h1>
              <p className="mt-2 text-base font-medium text-slate-200">{product.tagline}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {product.flavorDescription}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0B1222] p-5">
              <h2 className="text-sm font-semibold text-white">Key Functional Ingredients</h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {product.keyIngredients.map((ing) => (
                  <li key={ing} className="flex items-center justify-between border-b border-white/6 pb-1.5 last:border-0 last:pb-0">
                    <span>{ing}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-slate-400">{product.sweetenerNote}</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0B1222] p-5">
              <h2 className="text-sm font-semibold text-white">
                Nutritional Information (Per 250 ml Reference)
              </h2>
              <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                <div className="border-b border-white/8 pb-2">
                  <div className="text-xs text-slate-400">Energy</div>
                  <div className="font-mono font-semibold text-white tabular-nums">
                    {n.energyKcal} kcal / {n.energyKj} kJ
                  </div>
                </div>
                <div className="border-b border-white/8 pb-2">
                  <div className="text-xs text-slate-400">Carbohydrates / Sugars</div>
                  <div className="font-mono font-semibold text-white tabular-nums">
                    {n.carbohydratesG} g / {n.sugarsG} g
                  </div>
                </div>
                <div className="border-b border-white/8 pb-2">
                  <div className="text-xs text-slate-400">Caffeine</div>
                  <div className="font-mono font-semibold text-white tabular-nums">
                    {n.caffeineMg} mg
                  </div>
                </div>
                <div className="border-b border-white/8 pb-2">
                  <div className="text-xs text-slate-400">Salt</div>
                  <div className="font-mono font-semibold text-white tabular-nums">{n.saltG} g</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Niacin (B3) / Pantothenic Acid (B5)</div>
                  <div className="font-mono text-white tabular-nums">
                    {n.niacinMg} mg / {n.pantothenicAcidMg} mg
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Vitamin B6 / B12</div>
                  <div className="font-mono text-white tabular-nums">
                    {n.vitaminB6Mg} mg / {n.vitaminB12Ug} µg
                  </div>
                </div>
              </div>
              <p className="mt-4 text-xs text-slate-400">{product.regionalNote}</p>
            </div>

            <a
              href={product.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#DB0A40] px-5 text-sm font-semibold text-white hover:bg-[#b80835]"
            >
              <span>View Official Product Information</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
