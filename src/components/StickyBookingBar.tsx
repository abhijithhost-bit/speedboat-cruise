'use client';

import { useEffect, useState } from 'react';

export default function StickyBookingBar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isWidgetVisible, setIsWidgetVisible] = useState(false);

  // Track scroll depth
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track if booking widget is on screen (re-binds if Suspense swaps the element)
  useEffect(() => {
    let observedEl: Element | null = null;

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        setIsWidgetVisible(entry.isIntersecting);
      },
      { root: null, rootMargin: '0px 0px -100px 0px', threshold: 0 }
    );

    const syncObservedWidget = () => {
      const widget = document.getElementById('booking-widget');
      if (widget === observedEl) return;

      if (observedEl) intersectionObserver.unobserve(observedEl);
      observedEl = widget;

      if (widget) {
        intersectionObserver.observe(widget);
      } else {
        setIsWidgetVisible(false);
      }
    };

    syncObservedWidget();

    const mutationObserver = new MutationObserver(syncObservedWidget);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, []);

  const visible = isScrolled && !isWidgetVisible;

  return (
    <div
      aria-hidden={!visible}
      className={`fixed z-50 md:hidden transition-transform duration-500 ease-out left-4 right-4 ${
        visible ? 'translate-y-0 pointer-events-auto' : 'translate-y-[150%] pointer-events-none'
      }`}
      style={{ bottom: 'calc(16px + env(safe-area-inset-bottom))' }}
    >
      <div className="bg-white/80 backdrop-blur-xl transform-gpu border border-white shadow-[0_8px_32px_rgba(0,0,0,0.12)] rounded-2xl p-2.5 flex items-center justify-between gap-3">
        {/* Text */}
        <div className="pl-2 flex-1 min-w-0">
          <p className="text-[13px] font-bold text-gray-900 leading-tight">Speed Boat Cruise</p>
          <p className="text-[11px] text-emerald-600 font-medium mt-0.5">Available Today</p>
        </div>

        {/* Book Now CTA */}
        <a
          href="#booking-widget"
          className="flex items-center justify-center bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-bold text-[13px] px-5 py-2.5 rounded-xl transition-all duration-300 shrink-0 shadow-[0_4px_12px_rgba(16,185,129,0.25)] active:scale-95"
          aria-label="Book a speed boat in Alleppey"
        >
          Book Now
        </a>
      </div>
    </div>
  );
}
