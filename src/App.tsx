import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { InquiryModal } from './components/InquiryModal';
import { VideoPlayerModal } from './components/VideoPlayerModal';
import type { OfficialVideoRecord } from './data/btaData';
import { CoMarketingPage } from './pages/CoMarketingPage';
import { EventsPage } from './pages/EventsPage';
import { HomePage } from './pages/HomePage';
import { MissionPage } from './pages/MissionPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { TrainingPage } from './pages/TrainingPage';
import {
  getNavItem,
  resolveRouteFromPath,
  toggleBookmarkId,
  type InquiryType,
  type RouteId,
} from './utils/btaLogic';

gsap.registerPlugin(ScrollTrigger);

const BOOKMARKS_STORAGE_KEY = 'bta-globalx-saved-slots';

function loadInitialBookmarks(): string[] {
  try {
    const raw = window.localStorage.getItem(BOOKMARKS_STORAGE_KEY);
    if (!raw) return ['slot-07'];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : ['slot-07'];
  } catch {
    return ['slot-07'];
  }
}

export default function App() {
  const [route, setRoute] = useState<RouteId>(() =>
    typeof window !== 'undefined' ? resolveRouteFromPath(window.location.pathname) : 'home',
  );
  const [scrollProgress, setScrollProgress] = useState(0);

  const [bookmarkedSlots, setBookmarkedSlots] = useState<string[]>(() =>
    typeof window !== 'undefined' ? loadInitialBookmarks() : ['slot-07'],
  );

  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryType, setInquiryType] = useState<InquiryType>('membership');
  const [inquiryAwardCategory, setInquiryAwardCategory] = useState<string>('');
  const [activeVideo, setActiveVideo] = useState<OfficialVideoRecord | null>(null);

  // Synchronize document title & meta description per route
  useEffect(() => {
    const navItem = getNavItem(route);
    document.title = navItem.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', navItem.description);
    }
  }, [route]);

  // Lenis smooth scroll + GSAP ScrollTrigger sync + reading progress
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis: Lenis | null = null;
    let tickHandler: ((time: number) => void) | null = null;

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      lenis.on('scroll', () => {
        ScrollTrigger.update();
      });

      tickHandler = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickHandler);
      gsap.ticker.lagSmoothing(0);
    }

    const onScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const raw = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      setScrollProgress(raw);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 160);

    return () => {
      window.clearTimeout(refreshId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (tickHandler) {
        gsap.ticker.remove(tickHandler);
      }
      lenis?.destroy();
    };
  }, [route]);

  // Browser back / forward synchronization
  useEffect(() => {
    const onPopState = () => {
      const next = resolveRouteFromPath(window.location.pathname);
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
      setScrollProgress(0);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = useCallback(
    (nextRoute: RouteId) => {
      if (nextRoute === route) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const item = getNavItem(nextRoute);
      if (window.location.pathname !== item.path) {
        window.history.pushState({ route: nextRoute }, '', item.path);
      }
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'auto' });
      setScrollProgress(0);
      window.setTimeout(() => ScrollTrigger.refresh(), 120);
    },
    [route],
  );

  const handleToggleBookmark = useCallback((slotId: string) => {
    setBookmarkedSlots((prev) => {
      const next = toggleBookmarkId(prev, slotId);
      try {
        window.localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors in restricted iframes
      }
      return next;
    });
  }, []);

  const handleOpenInquiry = useCallback((type: InquiryType, awardCategory?: string) => {
    setInquiryType(type);
    setInquiryAwardCategory(awardCategory ?? '');
    setInquiryOpen(true);
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col bg-[#09090D] text-white">
      <Header
        currentRoute={route}
        onNavigate={handleNavigate}
        onOpenInquiry={handleOpenInquiry}
        onPlayVideo={setActiveVideo}
        scrollProgress={scrollProgress}
      />

      <main className="flex-1">
        {route === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenInquiry={handleOpenInquiry}
            onPlayVideo={setActiveVideo}
            bookmarkedSlots={bookmarkedSlots}
            onToggleBookmark={handleToggleBookmark}
          />
        )}
        {route === 'events' && (
          <EventsPage
            bookmarkedSlots={bookmarkedSlots}
            onToggleBookmark={handleToggleBookmark}
            onOpenInquiry={handleOpenInquiry}
            onPlayVideo={setActiveVideo}
          />
        )}
        {route === 'training' && (
          <TrainingPage
            onNavigate={handleNavigate}
            onOpenInquiry={handleOpenInquiry}
            onPlayVideo={setActiveVideo}
          />
        )}
        {route === 'co-marketing' && (
          <CoMarketingPage onOpenInquiry={handleOpenInquiry} onPlayVideo={setActiveVideo} />
        )}
        {route === 'testimonials' && (
          <TestimonialsPage onOpenInquiry={handleOpenInquiry} onPlayVideo={setActiveVideo} />
        )}
        {route === 'mission' && (
          <MissionPage
            onNavigate={handleNavigate}
            onOpenInquiry={handleOpenInquiry}
            onPlayVideo={setActiveVideo}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} onOpenInquiry={handleOpenInquiry} />

      <InquiryModal
        open={inquiryOpen}
        initialType={inquiryType}
        initialAwardCategory={inquiryAwardCategory}
        onClose={() => setInquiryOpen(false)}
      />

      <VideoPlayerModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </div>
  );
}
