import { AnalyticsEvent } from '@/types';

class Analytics {
  private storageKey = 'onfy_analytics_events';
  private maxLocalEvents = 100;

  private saveToLocalStorage(event: AnalyticsEvent) {
    try {
      const existing = localStorage.getItem(this.storageKey);
      const events: AnalyticsEvent[] = existing ? JSON.parse(existing) : [];
      events.push(event);
      
      // Keep only last maxLocalEvents
      if (events.length > this.maxLocalEvents) {
        events.splice(0, events.length - this.maxLocalEvents);
      }
      
      localStorage.setItem(this.storageKey, JSON.stringify(events));
    } catch (e) {
      console.error('Failed to save analytics event:', e);
    }
  }

  private async sendToServer(event: AnalyticsEvent) {
    try {
      await fetch('/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(event)
      });
    } catch (e) {
      console.error('Failed to send analytics event:', e);
    }
  }

  track(type: AnalyticsEvent['type'], data?: Record<string, any>) {
    const event: AnalyticsEvent = {
      type,
      timestamp: Date.now(),
      data
    };

    this.saveToLocalStorage(event);
    this.sendToServer(event);

    // If GA4 is available, send there too
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', type, data);
    }
  }

  pageView(page: string) {
    this.track('page_view', { page });
  }

  quizStart() {
    this.track('quiz_start');
  }

  quizComplete(program: string, bundleId: string) {
    this.track('quiz_complete', { program, bundleId });
  }

  leadSubmit(email: string, program: string) {
    this.track('lead_submit', { email, program });
  }

  addToCart(bundleId: string, bundleName: string) {
    this.track('add_to_cart', { bundleId, bundleName });
  }

  checkoutStart(total: number, itemCount: number) {
    this.track('checkout_start', { total, itemCount });
  }

  orderComplete(orderId: string, total: number, itemCount: number) {
    this.track('order_complete', { orderId, total, itemCount });
  }

  getLocalEvents(): AnalyticsEvent[] {
    try {
      const existing = localStorage.getItem(this.storageKey);
      return existing ? JSON.parse(existing) : [];
    } catch (e) {
      console.error('Failed to load analytics events:', e);
      return [];
    }
  }

  clearLocalEvents() {
    localStorage.removeItem(this.storageKey);
  }
}

export const analytics = new Analytics();
