'use client';

import { useEffect, useState } from 'react';

interface OpenStatusBadgeProps {
  variant?: 'dark' | 'light';
}

function getIstStatus(): { isOpen: boolean; label: string; subLabel?: string } {
  const now = new Date();
  // Convert current time reliably to Asia/Kolkata (IST = UTC+5:30)
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 12);
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
  const mins = hour * 60 + minute;

  // Operating hours: 6:00 AM (360) to 6:30 PM (1110) IST
  const openMins = 6 * 60;
  const closeMins = 18 * 60 + 30;
  const isOpen = mins >= openMins && mins < closeMins;

  if (isOpen) {
    return { isOpen: true, label: 'Open Now', subLabel: 'Closes 6:30 PM' };
  }
  return {
    isOpen: false,
    label: mins < openMins ? 'Opens 6:00 AM' : 'Opens Tomorrow 6 AM',
    subLabel: 'WhatsApp open',
  };
}

export default function OpenStatusBadge({ variant = 'light' }: OpenStatusBadgeProps) {
  // Stable initial SSR value avoids hydration mismatch; updates immediately on mount
  const [status, setStatus] = useState<{ isOpen: boolean; label: string; subLabel?: string } | null>(null);

  useEffect(() => {
    setStatus(getIstStatus());
    const id = setInterval(() => setStatus(getIstStatus()), 60_000);
    return () => clearInterval(id);
  }, []);

  const display = status ?? { isOpen: true, label: 'Daily 6 AM – 6:30 PM', subLabel: undefined };

  if (variant === 'dark') {
    return (
      <span
        className={`flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold ${
          display.isOpen ? 'text-emerald-300' : 'text-amber-200'
        }`}
      >
        <span
          className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
            display.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-amber-300'
          }`}
        />
        {display.label}
        {display.subLabel && <span className="hidden sm:inline"> · {display.subLabel}</span>}
      </span>
    );
  }

  return (
    <div
      className={`flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1.5 rounded-full shrink-0 border ${
        display.isOpen
          ? 'text-emerald-700 bg-emerald-50/90 border-emerald-100'
          : 'text-amber-800 bg-amber-50 border-amber-200'
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
          display.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
        }`}
      />
      {display.label}
    </div>
  );
}
