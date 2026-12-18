import { useEffect, useState } from 'react';
import { HeroSection } from '../sections/HeroSection';
import { AboutSection } from '../sections/AboutSection';
import { EventsSection } from '../sections/EventsSection';
import { FaqSection } from '../sections/FaqSection';
import { INITIAL_EVENTS_DATA, INITIAL_METRICS_DATA } from '../data/communityData';
import { fetchPublicEvents, fetchPublicMetrics } from '../services/databaseService';
import type { CommunityEvent, CommunityMetric } from '../types';

export function HomePage() {
  const [events, setEvents] = useState<CommunityEvent[]>(INITIAL_EVENTS_DATA);
  const [metrics, setMetrics] = useState<CommunityMetric[]>(INITIAL_METRICS_DATA);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadContent() {
      try {
        const [ev, met] = await Promise.all([
          fetchPublicEvents(),
          fetchPublicMetrics(),
        ]);
        if (!active) return;
        setEvents(ev);
        setMetrics(met);
      } finally {
        if (active) setLoading(false);
      }
    }
    void loadContent();
    return () => {
      active = false;
    };
  }, []);

  return (
    <main>
      <HeroSection />
      <AboutSection metrics={metrics} />
      <EventsSection events={events} loading={loading} />
      <FaqSection />
    </main>
  );
}
