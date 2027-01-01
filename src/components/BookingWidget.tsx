'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { useSearchParams } from 'next/navigation';
import './BookingWidget.css';
import { getWhatsAppUrl } from '@/lib/contact';
import { GOOGLE_REVIEWS } from '@/lib/reviews';
import OpenStatusBadge from '@/components/OpenStatusBadge';

// ─── Packages ────────────────────────────────────────────────────────────────
const PACKAGES = [
  { id: 'village-discovery', title: 'Village Discovery', duration: '1 Hour', basePrice: 5000, baseGuests: 3, extraPerPerson: 500, badge: 'Most Popular', emoji: '🛥️', activeBg: 'bg-gradient-to-br from-emerald-700 to-teal-700', activeShadow: 'shadow-emerald-700/25' },
  { id: 'lake-explorer', title: 'Lake Explorer', duration: '30 Min', basePrice: 3000, baseGuests: 3, extraPerPerson: 400, badge: 'Popular', emoji: '🌊', activeBg: 'bg-gradient-to-br from-blue-600 to-indigo-700', activeShadow: 'shadow-blue-600/25' },
  { id: 'quick-thrill', title: 'Quick Thrill', duration: '10 Min', basePrice: 1300, baseGuests: 3, extraPerPerson: 400, badge: 'Express', emoji: '⚡', activeBg: 'bg-gradient-to-br from-orange-600 to-amber-700', activeShadow: 'shadow-orange-600/25' },
];

function calcTotal(pkg: typeof PACKAGES[number], guests: number): number {
  if (pkg.id === 'quick-thrill') return Math.max(pkg.basePrice, pkg.extraPerPerson * guests);
  return pkg.basePrice + Math.max(0, guests - pkg.baseGuests) * pkg.extraPerPerson;
}

const MAX_GUESTS = 7;
const MIN_GUESTS = 1;

function generateTimeSlots(): string[] {
  const slots: string[] = [];
  for (let h = 6; h <= 17; h++) {
    for (const m of [0, 30]) {
      const period = h < 12 ? 'AM' : 'PM';
      const dH = h === 0 ? 12 : h > 12 ? h - 12 : h;
      slots.push(`${dH}:${m === 0 ? '00' : '30'} ${period}`);
    }
  }
  slots.push('6:00 PM');
  return slots;
}
const TIME_SLOTS = generateTimeSlots();

function formatINR(n: number) { return `₹${n.toLocaleString('en-IN')}`; }
function getDaysInMonth(y: number, m: number) { return new Date(y, m + 1, 0).getDate(); }
function getFirstDayOfMonth(y: number, m: number) { return new Date(y, m, 1).getDay(); }

const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAY_NAMES = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

// ─── Mobile Bottom Sheet ─────────────────────────────────────────────────────
// iOS Safari breaks position:fixed popups inside scroll containers.
// A bottom-sheet anchored to viewport bottom sidesteps all those issues.
function MobileSheet({ open, onClose, title, children }: {
  open: boolean; onClose: () => void; title: string; children: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  if (typeof document === 'undefined') return null;
  return createPortal(
    <div style={{ position: 'fixed', inset: 0, zIndex: 9990, pointerEvents: open ? 'auto' : 'none' }}>
      {/* Backdrop */}
      <div
        className="mobile-sheet-overlay"
        style={{ opacity: open ? 1 : 0 }}
        onClick={onClose}
      />
      {/* Sheet */}
      <div
        className={`mobile-sheet-content ${open ? 'open' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'center', padding: '12px 0 0' }}>
          <div style={{ width: 40, height: 4, borderRadius: 2, background: '#e5e7eb' }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 20px 12px', borderBottom: '1px solid #f3f4f6' }}>
          <span style={{ fontWeight: 700, fontSize: 16, color: '#111827' }}>{title}</span>
          <button onClick={onClose}
            style={{ width: 32, height: 32, borderRadius: '50%', background: '#f3f4f6', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, color: '#6b7280', cursor: 'pointer' }}
            aria-label="Close">✕</button>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', WebkitOverflowScrolling: 'touch' as 'auto', padding: '16px 20px' }}>
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}

// ─── Calendar Grid ────────────────────────────────────────────────────────────
function CalendarGrid({ selectedDate, onSelect, viewYear, viewMonth, onPrevMonth, onNextMonth, atEarliestMonth, onClose }: {
  selectedDate: Date | null; onSelect: (d: Date) => void;
  viewYear: number; viewMonth: number; onPrevMonth: () => void; onNextMonth: () => void;
  atEarliestMonth: boolean; onClose: () => void;
}) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDayOfMonth(viewYear, viewMonth);
  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <button onClick={onPrevMonth} disabled={atEarliestMonth}
          className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-gray-100 active:bg-gray-200 transition-colors text-gray-600 text-3xl leading-none disabled:opacity-25 disabled:cursor-not-allowed"
          aria-label="Previous month">&#8249;</button>
        <span className="text-sm font-bold text-gray-800">{MONTH_NAMES[viewMonth]} {viewYear}</span>
        <button onClick={onNextMonth}
          className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-gray-100 active:bg-gray-200 transition-colors text-gray-600 text-3xl leading-none"
          aria-label="Next month">&#8250;</button>
      </div>
      <div className="grid grid-cols-7 mb-1">
        {DAY_NAMES.map(d => <div key={d} className="text-center text-[11px] font-bold text-gray-400 py-1">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-y-1">
        {cells.map((day, idx) => {
          if (!day) return <div key={`e-${idx}`} />;
          const cellDate = new Date(viewYear, viewMonth, day);
          cellDate.setHours(0, 0, 0, 0);
          const isPast = cellDate < today;
          const isSelected = selectedDate?.getFullYear() === viewYear && selectedDate?.getMonth() === viewMonth && selectedDate?.getDate() === day;
          const isToday = today.getFullYear() === viewYear && today.getMonth() === viewMonth && today.getDate() === day;
          return (
            <button key={day} disabled={isPast}
              onClick={() => { onSelect(cellDate); onClose(); }}
              className={[
                'w-full aspect-square flex items-center justify-center rounded-full text-sm font-medium transition-all duration-150 min-h-[44px]',
                isPast ? 'text-gray-200 cursor-not-allowed' : 'hover:bg-emerald-50 active:bg-emerald-100 cursor-pointer text-gray-700',
                isSelected ? '!bg-emerald-500 !text-white font-bold shadow-md shadow-emerald-500/30' : '',
                isToday && !isSelected ? 'border-2 border-emerald-400 text-emerald-600 font-bold' : '',
              ].join(' ')}
            >{day}</button>
          );
        })}
      </div>
      <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center">
        <button onClick={() => { onSelect(today); onClose(); }}
          className="text-sm text-emerald-600 font-semibold py-2.5 px-4 rounded-xl hover:bg-emerald-50 transition-colors">Today</button>
        <button onClick={onClose}
          className="text-sm text-gray-400 py-2.5 px-4 rounded-xl hover:bg-gray-50 transition-colors">Close</button>
      </div>
    </div>
  );
}

// ─── Desktop Calendar Dropdown ────────────────────────────────────────────────
function DesktopCalendarDropdown({ open, onClose, anchorRef, popupRef, children }: {
  open: boolean; onClose: () => void;
  anchorRef: React.RefObject<HTMLDivElement | null>;
  popupRef: React.RefObject<HTMLDivElement | null>;
  children: React.ReactNode;
}) {
  const [style, setStyle] = useState<React.CSSProperties>({ visibility: 'hidden' });
  useEffect(() => {
    if (!open) return;
    function pos() {
      if (!anchorRef.current) return;
      const r = anchorRef.current.getBoundingClientRect();
      const W = 320, H = popupRef.current?.offsetHeight || 380, vw = window.innerWidth, vh = window.innerHeight;
      const dropAbove = vh - r.bottom - 12 < H && r.top > H;
      let left = r.left;
      if (left + W > vw - 8) left = vw - W - 8;
      if (left < 8) left = 8;
      setStyle({ position: 'fixed', top: dropAbove ? r.top - H - 8 : r.bottom + 8, left, visibility: 'visible' });
    }
    pos();
    window.addEventListener('resize', pos);
    window.addEventListener('scroll', pos, true);
    return () => { window.removeEventListener('resize', pos); window.removeEventListener('scroll', pos, true); };
  }, [open, anchorRef, popupRef]);

  if (!open || typeof document === 'undefined') return null;
  return createPortal(
    <>
      <div style={{ position: 'fixed', inset: 0, zIndex: 9990 }} onClick={onClose} />
      <div ref={popupRef as React.RefObject<HTMLDivElement>}
        style={{ ...style, zIndex: 9991, width: 320 }}
        className="desktop-calendar-dropdown">
        {children}
      </div>
    </>,
    document.body
  );
}

// ─── Time Chip Grid ───────────────────────────────────────────────────────────
function TimeChipGrid({ selectedTime, onSelect }: {
  selectedTime: string | null; onSelect: (s: string | null) => void;
}) {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
      {TIME_SLOTS.map(slot => {
        const active = selectedTime === slot;
        const sunrise = slot === '6:00 AM' || slot === '6:30 AM';
        const sunset = slot === '4:30 PM' || slot === '5:00 PM' || slot === '5:30 PM';
        const label = sunrise ? '🌅 Sunrise' : sunset ? '🌇 Sunset' : '';
        return (
          <button key={slot} onClick={() => onSelect(active ? null : slot)} aria-pressed={active}
            className={[
              'rounded-xl px-1 py-2 flex flex-col items-center justify-center gap-0.5 transition-all duration-150 text-center leading-tight min-h-[48px]',
              active ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/30 scale-[1.04]'
                : label ? 'bg-amber-50 border border-amber-200 text-gray-800 hover:border-emerald-300 hover:bg-emerald-50 active:bg-emerald-100'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-emerald-300 hover:bg-emerald-50 active:bg-emerald-100',
            ].join(' ')}>
            <span className="text-[12px] font-semibold">{slot}</span>
            {label && <span className={`text-[9px] uppercase tracking-wider font-bold ${active ? 'text-emerald-100' : 'text-amber-600'}`}>{label}</span>}
          </button>
        );
      })}
    </div>
  );
}

// ─── Main Widget ──────────────────────────────────────────────────────────────
export default function BookingWidget() {
  const searchParams = useSearchParams();
  const today = new Date(); today.setHours(0, 0, 0, 0);

  const [selectedPkgId, setSelectedPkgId] = useState(PACKAGES[0].id);
  const [guests, setGuests] = useState(2);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [calOpen, setCalOpen] = useState(false);
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [timeOpen, setTimeOpen] = useState(false);

  // Reactive mobile detection (avoids SSR mismatch)
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width:767px)');
    setIsMobile(mq.matches);
    const h = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener('change', h);
    return () => mq.removeEventListener('change', h);
  }, []);

  const dateRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);

  function prevMonth() {
    if (viewYear === today.getFullYear() && viewMonth === today.getMonth()) return;
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); } else setViewMonth(m => m - 1);
  }
  function nextMonth() {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); } else setViewMonth(m => m + 1);
  }
  const atEarliestMonth = viewYear === today.getFullYear() && viewMonth === today.getMonth();

  // Desktop outside-click (mobile uses backdrop overlay)
  const handleOutsideClick = useCallback((e: MouseEvent) => {
    if (!calOpen || isMobile) return;
    const t = e.target as Node;
    if (!dateRef.current?.contains(t) && !popupRef.current?.contains(t)) setCalOpen(false);
  }, [calOpen, isMobile]);
  useEffect(() => {
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [handleOutsideClick]);

  // Package pre-selection from URL ?ride=<id>
  useEffect(() => {
    const ride = searchParams.get('ride');
    if (ride && PACKAGES.some(p => p.id === ride)) {
      setSelectedPkgId(ride);
      requestAnimationFrame(() => {
        document.getElementById('booking-widget')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }, [searchParams]);

  // Package pre-selection from PackageCards section
  useEffect(() => {
    const h = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (PACKAGES.some(p => p.id === id)) setSelectedPkgId(id);
    };
    window.addEventListener('select-package', h);
    return () => window.removeEventListener('select-package', h);
  }, []);

  const pkg = PACKAGES.find(p => p.id === selectedPkgId)!;
  const total = calcTotal(pkg, guests);

  function formatDate(d: Date | null) {
    if (!d) return null;
    return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
  }

  const whatsappUrl = getWhatsAppUrl(
    `Hi! I'd like to book the *${pkg.title} (${pkg.duration})* speed boat cruise in Alleppey.\n\n` +
    `Date: ${selectedDate ? (formatDate(selectedDate) ?? 'flexible') : 'flexible'}\n` +
    `Preferred Time: ${selectedTime ?? 'flexible'}\n` +
    `Guests: ${guests}\n` +
    `Total: ${formatINR(total)}\n\n` +
    `Could you please confirm availability and proceed with the booking?`
  );

  const triggerCls = (active: boolean) => [
    'booking-trigger-btn',
    active ? 'active' : '',
  ].join(' ');

  const calGrid = (
    <CalendarGrid
      selectedDate={selectedDate} onSelect={setSelectedDate}
      viewYear={viewYear} viewMonth={viewMonth}
      onPrevMonth={prevMonth} onNextMonth={nextMonth}
      atEarliestMonth={atEarliestMonth} onClose={() => setCalOpen(false)}
    />
  );

  return (
    <div id="booking-widget" className="scroll-mt-24 mt-10 sm:mt-16 mx-auto max-w-2xl w-full px-0">
      <div className="booking-widget-container">
        <div className="absolute -top-[1px] -left-[1px] -right-[1px] h-1.5 bg-gradient-to-r from-emerald-400 via-teal-500 to-emerald-400 rounded-t-3xl" />
        <div className="p-4 sm:p-7 pt-6 sm:pt-8 flex flex-col gap-5 sm:gap-6">

          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] text-emerald-700 uppercase tracking-widest font-bold mb-0.5">Instant Booking</p>
              <h3 className="text-base sm:text-lg font-bold text-gray-900">Reserve Your Speed Boat</h3>
            </div>
            <OpenStatusBadge variant="light" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">

            {/* Cruise Selector */}
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider pl-1">Select Cruise</label>
              <div className="flex flex-col gap-2">
                {PACKAGES.map(p => {
                  const isActive = p.id === selectedPkgId;
                  return (
                    <button key={p.id} onClick={() => setSelectedPkgId(p.id)} aria-pressed={isActive}
                      className={[
                        'flex items-center gap-3 w-full rounded-2xl border px-4 py-3.5 transition-all duration-300 text-left min-h-[60px] sm:min-h-[unset]',
                        isActive ? `${p.activeBg} border-transparent text-white shadow-xl ${p.activeShadow} scale-[1.01]` : 'border-gray-200 bg-white text-gray-800 hover:bg-emerald-50/60 hover:border-emerald-300 hover:shadow-sm',
                      ].join(' ')}>
                      <span className="text-2xl leading-none flex-shrink-0">{p.emoji}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-sm font-bold">{p.title}</span>
                          {isActive && <span className="text-[9px] font-bold bg-white/25 px-1.5 py-0.5 rounded-full">{p.badge}</span>}
                        </div>
                        <span className={`text-xs mt-0.5 block ${isActive ? 'text-white/75' : 'text-gray-400'}`}>{p.duration}</span>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <span className={`text-sm font-bold tabular-nums block ${isActive ? 'text-white' : 'text-gray-800'}`}>{formatINR(p.basePrice)}</span>
                        <span className={`text-[10px] ${isActive ? 'text-white/70' : 'text-gray-400'}`}>{p.id === 'quick-thrill' ? 'from' : 'base ≤3'}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Date + Time + Guests + Price + CTA */}
            <div className="flex flex-col gap-4">

              {/* ── Date Picker ─────────────────────────────── */}
              <div className="flex flex-col gap-2" ref={dateRef}>
                <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider pl-1">Select Date</label>
                <button onClick={() => setCalOpen(o => !o)} className={triggerCls(calOpen)} aria-label="Open date picker" aria-expanded={calOpen}>
                  <div className="flex items-center gap-3">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${selectedDate || calOpen ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    </div>
                    <span className={`text-sm font-semibold ${selectedDate ? 'text-gray-900' : 'text-gray-500'}`}>{selectedDate ? formatDate(selectedDate) : 'Any date'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {selectedDate && (
                      <span role="button" tabIndex={0}
                        onClick={(e) => { e.stopPropagation(); setSelectedDate(null); }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
                            if (e.key === ' ' || e.key === 'Spacebar') e.preventDefault();
                            e.stopPropagation();
                            setSelectedDate(null);
                          }
                        }}
                        className="w-5 h-5 rounded-full bg-gray-200 hover:bg-red-100 hover:text-red-500 flex items-center justify-center transition-colors text-gray-400 cursor-pointer" aria-label="Clear date">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
                      </span>
                    )}
                    <svg className={`w-4 h-4 flex-shrink-0 transition-transform ${calOpen ? 'rotate-180 text-emerald-500' : 'text-gray-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </button>
                {isMobile && <MobileSheet open={calOpen} onClose={() => setCalOpen(false)} title="Select Date">{calGrid}</MobileSheet>}
                {!isMobile && <DesktopCalendarDropdown open={calOpen} onClose={() => setCalOpen(false)} anchorRef={dateRef} popupRef={popupRef}>{calGrid}</DesktopCalendarDropdown>}
              </div>

              {/* ── Time Picker ─────────────────────────────── */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider pl-1">Preferred Time</label>
                <button onClick={() => setTimeOpen(o => !o)} className={triggerCls(timeOpen)} aria-label="Open time picker" aria-expanded={timeOpen}>
                  <div className="flex items-center gap-3">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${selectedTime || timeOpen ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <span className={`text-sm font-semibold ${selectedTime ? 'text-gray-900' : 'text-gray-500'}`}>{selectedTime ?? 'Any time'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {selectedTime && (
                      <span role="button" tabIndex={0}
                        onClick={(e) => { e.stopPropagation(); setSelectedTime(null); }}
                        onKeyDown={(e) => { if (e.key === 'Enter') { e.stopPropagation(); setSelectedTime(null); } }}
                        className="w-5 h-5 rounded-full bg-gray-200 hover:bg-red-100 hover:text-red-500 flex items-center justify-center transition-colors text-gray-400 cursor-pointer" aria-label="Clear time">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
                      </span>
                    )}
                    <svg className={`w-4 h-4 flex-shrink-0 transition-transform ${timeOpen ? 'rotate-180 text-emerald-500' : 'text-gray-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </button>
                {isMobile && (
                  <MobileSheet open={timeOpen} onClose={() => setTimeOpen(false)} title="Preferred Time">
                    <TimeChipGrid selectedTime={selectedTime} onSelect={(s) => { setSelectedTime(s); setTimeOpen(false); }} />
                    <p className="text-[11px] text-gray-400 mt-3">Preferred start time · subject to availability</p>
                  </MobileSheet>
                )}
                {!isMobile && (
                  <div className={['overflow-hidden transition-all duration-300 ease-in-out', timeOpen ? 'max-h-[280px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'].join(' ')}>
                    <div className="bg-white/80 backdrop-blur-sm transform-gpu border border-white/80 rounded-2xl p-3 mt-1">
                      <div style={{ maxHeight: 210, overflowY: 'auto', WebkitOverflowScrolling: 'touch' as 'auto' }}>
                        <TimeChipGrid selectedTime={selectedTime} onSelect={(s) => { setSelectedTime(s); setTimeOpen(false); }} />
                      </div>
                      <p className="text-[10px] text-gray-400 mt-2 pl-0.5">Preferred start time · subject to availability</p>
                    </div>
                  </div>
                )}
              </div>

              {/* ── Guests ──────────────────────────────────── */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider pl-1">Guests</label>
                <div className="flex items-center justify-between border border-gray-300 rounded-2xl px-4 py-3 min-h-[54px] bg-white">
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    </div>
                    <span className="text-sm font-semibold text-gray-900">{guests} {guests === 1 ? 'Guest' : 'Guests'}</span>
                  </div>
                  <div className="flex items-center gap-1 bg-gray-100/70 rounded-xl p-1">
                    <button onClick={() => setGuests(g => Math.max(MIN_GUESTS, g - 1))} disabled={guests <= MIN_GUESTS}
                      className="w-9 h-9 flex items-center justify-center rounded-lg bg-white text-gray-700 font-bold text-lg shadow-sm hover:bg-gray-50 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed transition-all" aria-label="Decrease guests">−</button>
                    <span className="w-7 text-center text-sm font-bold text-gray-900 tabular-nums select-none">{guests}</span>
                    <button onClick={() => setGuests(g => Math.min(MAX_GUESTS, g + 1))} disabled={guests >= MAX_GUESTS}
                      className="w-9 h-9 flex items-center justify-center rounded-lg bg-white text-gray-700 font-bold text-lg shadow-sm hover:bg-gray-50 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed transition-all" aria-label="Increase guests">+</button>
                  </div>
                </div>
                <p className="text-[10px] text-gray-500 pl-1">Max {MAX_GUESTS} guests per boat</p>
              </div>

              {/* ── Price ───────────────────────────────────── */}
              <div className="flex items-center justify-between bg-gradient-to-r from-emerald-50/80 to-teal-50/50 border border-emerald-100/60 rounded-2xl px-4 py-3">
                <div>
                  <span className="text-[10px] text-emerald-700 font-semibold uppercase tracking-wider block mb-0.5">Total</span>
                  <span className="text-[11px] text-gray-500">
                    {pkg.id === 'quick-thrill'
                      ? guests <= pkg.baseGuests ? `Min. charge for ≤${pkg.baseGuests}` : `${formatINR(pkg.extraPerPerson)} × ${guests} people`
                      : guests <= pkg.baseGuests ? `Base — up to ${pkg.baseGuests} guests` : `${formatINR(pkg.basePrice)} + ${guests - pkg.baseGuests} × ${formatINR(pkg.extraPerPerson)}`}
                  </span>
                </div>
                <span className="text-2xl font-black text-gray-900 tabular-nums tracking-tight">{formatINR(total)}</span>
              </div>

              {/* ── WhatsApp CTA ─────────────────────────────── */}
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full bg-gradient-to-r from-[#15803D] to-[#047857] hover:from-[#166534] hover:to-[#065f46] text-white rounded-2xl py-4 font-bold text-sm transition-all duration-300 hover:shadow-[0_10px_30px_-10px_rgba(4,120,87,0.5)] hover:scale-[1.02] active:scale-[0.98] min-h-[56px]"
                aria-label="Book via WhatsApp">
                <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                Book via WhatsApp
              </a>
              <p className="text-[11px] text-center text-gray-600 -mt-2 leading-relaxed">
                <strong>25% advance</strong> locks your slot (balance at dock via UPI / Cash) · Free 24h cancellation.
                <br />
                Walk-ins welcome without advance (subject to availability).
              </p>
            </div>
          </div>

          {/* Trust bar */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 pt-2 border-t border-gray-100/60">
            <span className="flex items-center gap-1.5 text-[10px] text-gray-500 font-medium whitespace-nowrap">
              <svg className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              Direct Operator · Zero Markup
            </span>
            <span className="flex items-center gap-1.5 text-[10px] text-gray-500 font-medium whitespace-nowrap">
              <svg className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
              Life Jackets
            </span>
            <span className="flex items-center gap-1.5 text-[10px] text-gray-500 font-medium whitespace-nowrap">
              <svg className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>
              {GOOGLE_REVIEWS.rating} · {GOOGLE_REVIEWS.countLabel} Reviews
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}
