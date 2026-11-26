export type RouteId =
  | 'home'
  | 'products'
  | 'product-detail'
  | 'sports'
  | 'sports-detail'
  | 'athletes'
  | 'athlete-detail'
  | 'racing'
  | 'events'
  | 'event-detail'
  | 'culture'
  | 'gaming'
  | 'tv'
  | 'tv-detail'
  | 'story'
  | 'global'
  | 'search'
  | 'legal';

export interface RouteState {
  route: RouteId;
  slug?: string;
}

export interface ProductCanPalette {
  primaryHex: string;
  secondaryHex: string;
  accentHex: string;
  rimHex: string;
  backdropHex: string;
  metalness: number;
  roughness: number;
  labelTitle: string;
  labelSubtitle: string;
  editionBadge?: string;
}

export interface ProductNutrition250ml {
  energyKj: number;
  energyKcal: number;
  carbohydratesG: number;
  sugarsG: number;
  saltG: number;
  caffeineMg: number;
  niacinMg: number;
  pantothenicAcidMg: number;
  vitaminB6Mg: number;
  vitaminB12Ug: number;
}

export interface RedBullProduct {
  id: string;
  slug: string;
  name: string;
  family: 'Core' | 'Zero & Sugarfree' | 'Editions';
  tagline: string;
  flavorDescription: string;
  sweetenerNote: string;
  availableSizes: string[];
  regionalNote: string;
  keyIngredients: string[];
  nutritionPer250ml: ProductNutrition250ml;
  palette: ProductCanPalette;
  officialUrl: string;
}

export type SportsRealm3D = 'motorsports' | 'air' | 'water' | 'winter' | 'action';

export interface SportsCategory {
  id: string;
  slug: string;
  name: string;
  realm3D: SportsRealm3D;
  headline: string;
  description: string;
  disciplines: string[];
  iconicVenues: string[];
  imageUrl: string;
  accentColor: string;
  technicalFocus: string;
}

export interface AthleteProfile {
  id: string;
  slug: string;
  name: string;
  sport: string;
  categorySlug: string;
  nationality: string;
  eraNote: string;
  bio: string;
  verifiedAchievements: string[];
  relatedEvents: string[];
  imageUrl: string;
  officialUrl: string;
}

export interface RacingMilestone {
  year: string;
  title: string;
  detail: string;
  category: 'Founding' | 'Championship' | 'Engineering';
}

export interface RedBullEvent {
  id: string;
  slug: string;
  title: string;
  category: 'Air & Flight' | 'Action & MTB' | 'Water' | 'Culture & Music' | 'Gravity & Fun';
  status: 'Recurring Global Series' | 'Annual Signature Event' | 'Historical Archive (2003–2019)';
  summary: string;
  originNote: string;
  verifiedLocations: string[];
  historicalHighlights: string[];
  relatedAthletes: string[];
  imageUrl: string;
  officialUrl: string;
}

export interface CultureItem {
  id: string;
  slug: string;
  domain: 'Music' | 'Gaming' | 'Culture';
  title: string;
  kicker: string;
  summary: string;
  editorialBody: string;
  highlights: string[];
  imageUrl: string;
  officialUrl: string;
}

export interface TVStory {
  id: string;
  slug: string;
  category: 'Documentary' | 'Motorsports' | 'Adventure' | 'Culture' | 'Behind the Scenes';
  title: string;
  duration: string;
  releaseYear: string;
  synopsis: string;
  editorialNotes: string;
  featuredSubjects: string[];
  imageUrl: string;
  officialUrl: string;
}

export interface BrandTimelineEntry {
  year: string;
  era: string;
  title: string;
  type: 'Documented History' | 'Brand Philosophy';
  summary: string;
  detail: string;
}

export interface GlobalLocation {
  id: string;
  name: string;
  country: string;
  lat: number;
  lon: number;
  category: 'Headquarters' | 'Motorsports' | 'Sports Venue' | 'Culture & Gaming';
  summary: string;
  highlights: string[];
  regionalAvailabilityNote: string;
}
