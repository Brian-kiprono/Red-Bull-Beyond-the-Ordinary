/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Component, ErrorInfo, ReactNode, Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { RouteId, RouteState } from './types/brand';

const ProductsPage = lazy(() =>
  import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage }))
);
const ProductDetailPage = lazy(() =>
  import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage }))
);
const SportsPage = lazy(() =>
  import('./pages/SportsPage').then((m) => ({ default: m.SportsPage }))
);
const SportsDetailPage = lazy(() =>
  import('./pages/SportsDetailPage').then((m) => ({ default: m.SportsDetailPage }))
);
const AthletesPage = lazy(() =>
  import('./pages/AthletesPage').then((m) => ({ default: m.AthletesPage }))
);
const AthleteDetailPage = lazy(() =>
  import('./pages/AthletesPage').then((m) => ({ default: m.AthleteDetailPage }))
);
const RacingPage = lazy(() =>
  import('./pages/RacingPage').then((m) => ({ default: m.RacingPage }))
);
const EventsPage = lazy(() =>
  import('./pages/EventsPage').then((m) => ({ default: m.EventsPage }))
);
const EventDetailPage = lazy(() =>
  import('./pages/EventsPage').then((m) => ({ default: m.EventDetailPage }))
);
const CulturePage = lazy(() =>
  import('./pages/CultureAndGamingPage').then((m) => ({ default: m.CulturePage }))
);
const GamingPage = lazy(() =>
  import('./pages/CultureAndGamingPage').then((m) => ({ default: m.GamingPage }))
);
const TVPage = lazy(() =>
  import('./pages/TVPage').then((m) => ({ default: m.TVPage }))
);
const TVDetailPage = lazy(() =>
  import('./pages/TVPage').then((m) => ({ default: m.TVDetailPage }))
);
const BrandStoryPage = lazy(() =>
  import('./pages/BrandStoryPage').then((m) => ({ default: m.BrandStoryPage }))
);
const GlobalPage = lazy(() =>
  import('./pages/GlobalAndUtilityPages').then((m) => ({ default: m.GlobalPage }))
);
const SearchPage = lazy(() =>
  import('./pages/GlobalAndUtilityPages').then((m) => ({ default: m.SearchPage }))
);
const LegalPage = lazy(() =>
  import('./pages/GlobalAndUtilityPages').then((m) => ({ default: m.LegalPage }))
);

const VALID_ROUTES = new Set<RouteId>([
  'home',
  'products',
  'product-detail',
  'sports',
  'sports-detail',
  'athletes',
  'athlete-detail',
  'racing',
  'events',
  'event-detail',
  'culture',
  'gaming',
  'tv',
  'tv-detail',
  'story',
  'global',
  'search',
  'legal',
]);

function parseHashRoute(): RouteState {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw) return { route: 'home' };
  const [routePart, slugPart] = raw.split('/');
  if (VALID_ROUTES.has(routePart as RouteId)) {
    return { route: routePart as RouteId, slug: slugPart };
  }
  return { route: 'home' };
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#060911] px-6 text-center text-slate-100">
          <h1 className="font-display text-4xl font-bold text-white">
            Display Recovery Mode
          </h1>
          <p className="mt-2 max-w-md text-sm text-slate-400">
            An unexpected rendering issue occurred. Reload or return to the homepage.
          </p>
          <button
            type="button"
            onClick={() => {
              this.setState({ hasError: false });
              window.location.hash = 'home';
            }}
            className="mt-6 rounded-lg bg-[#DB0A40] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Return to Home
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [routeState, setRouteState] = useState<RouteState>(() => parseHashRoute());
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useCallback((route: RouteId, slug?: string) => {
    const nextHash = slug ? `#${route}/${slug}` : `#${route}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRouteState({ route, slug });
    }
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setRouteState(parseHashRoute());
      setMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const renderPage = () => {
    const { route, slug } = routeState;
    switch (route) {
      case 'home':
        return <HomePage onNavigate={navigate} />;
      case 'products':
        return <ProductsPage onNavigate={navigate} />;
      case 'product-detail':
        return <ProductDetailPage slug={slug} onNavigate={navigate} />;
      case 'sports':
        return <SportsPage onNavigate={navigate} />;
      case 'sports-detail':
        return <SportsDetailPage slug={slug} onNavigate={navigate} />;
      case 'athletes':
        return <AthletesPage onNavigate={navigate} />;
      case 'athlete-detail':
        return <AthleteDetailPage slug={slug} onNavigate={navigate} />;
      case 'racing':
        return <RacingPage onNavigate={navigate} />;
      case 'events':
        return <EventsPage onNavigate={navigate} />;
      case 'event-detail':
        return <EventDetailPage slug={slug} onNavigate={navigate} />;
      case 'culture':
        return <CulturePage onNavigate={navigate} />;
      case 'gaming':
        return <GamingPage onNavigate={navigate} />;
      case 'tv':
        return <TVPage onNavigate={navigate} />;
      case 'tv-detail':
        return <TVDetailPage slug={slug} onNavigate={navigate} />;
      case 'story':
        return <BrandStoryPage onNavigate={navigate} />;
      case 'global':
        return <GlobalPage onNavigate={navigate} />;
      case 'search':
        return <SearchPage onNavigate={navigate} />;
      case 'legal':
        return <LegalPage onNavigate={navigate} />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <AppErrorBoundary>
      <div className="flex min-h-screen flex-col bg-[#060911] text-slate-100">
        <Navbar
          currentRoute={routeState.route}
          menuOpen={menuOpen}
          onToggleMenu={setMenuOpen}
          onNavigate={navigate}
        />

        <main className="flex-1">
          <Suspense
            fallback={
              <div className="flex min-h-[70vh] items-center justify-center pt-16 text-sm text-slate-400">
                Loading experience...
              </div>
            }
          >
            {renderPage()}
          </Suspense>
        </main>

        <Footer onNavigate={navigate} />
      </div>
    </AppErrorBoundary>
  );
}
