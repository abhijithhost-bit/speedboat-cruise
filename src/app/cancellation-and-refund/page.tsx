import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import SubpageFooter from "@/components/SubpageFooter";
import { PRIMARY_PHONE, SECONDARY_PHONE, getWhatsAppUrl } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy | Speed Boat Cruise Alleppey",
  description:
    "Cancellation and Refund Policy for Speed Boat Cruise Alleppey. Learn about free 24-hour cancellations, weather rescheduling, no-show rules, and refund timelines.",
  alternates: {
    canonical: "https://speedboatalleppey.com/cancellation-and-refund",
  },
  openGraph: {
    title: "Cancellation & Refund Policy | Speed Boat Cruise Alleppey",
    description:
      "Free 24-hour cancellations, weather rescheduling, no-show rules, and refund timelines for Alleppey speed boat rides.",
    url: "https://speedboatalleppey.com/cancellation-and-refund",
    images: [{ url: "https://speedboatalleppey.com/hero-poster.webp", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cancellation & Refund Policy | Speed Boat Cruise Alleppey",
    description: "Free 24h cancellation, weather rescheduling, and refund policy for Alleppey speed boat bookings.",
    images: ["https://speedboatalleppey.com/hero-poster.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const lastUpdated = "30 November 2026";
const businessName = "Speed Boat Cruise Alleppey";
const email = "abhijithabcd74@gmail.com";

export default function CancellationAndRefundPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <header className="bg-gradient-to-br from-gray-900 via-emerald-950 to-gray-900 text-white pt-20 pb-16 sm:pt-28 sm:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-400 rounded-full blur-[120px]" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 text-sm font-medium mb-8 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </Link>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-emerald-400/50">
              <Image src="/logo.webp" alt="Speed Boat Cruise Alleppey" fill unoptimized={true} className="object-cover" sizes="40px" />
            </div>
            <span className="text-emerald-400 text-xs font-bold uppercase tracking-widest">{businessName}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 leading-tight">
            Cancellation &amp;{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
              Refund Policy
            </span>
          </h1>
          <p className="text-gray-400 text-sm">Last updated: {lastUpdated}</p>
        </div>
      </header>

      {/* Content */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto">
            <p className="text-gray-600 text-lg leading-relaxed border-l-4 border-emerald-500 pl-5 mb-10">
              At <strong>{businessName}</strong>, we keep cancellations and refunds fair and transparent. Plans can change when you travel, and backwater weather can shift quickly — here is exactly how cancellations, rescheduling, and refunds are handled.
            </p>

            <div className="space-y-8">
              {/* 1. Quick Summary */}
              <div className="bg-emerald-50 rounded-2xl p-6 sm:p-8 border border-emerald-200">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-emerald-500 text-white text-xs flex items-center justify-center font-bold flex-shrink-0">
                    1
                  </span>
                  Cancellation Overview
                </h2>
                <div className="space-y-4 text-sm text-gray-700">
                  <div className="flex gap-3 p-4 bg-white rounded-xl border border-emerald-200">
                    <span className="text-2xl">✅</span>
                    <div>
                      <p className="font-bold text-gray-900">Cancelled by you — 24+ hours before departure</p>
                      <p className="text-gray-600 mt-1">
                        <strong>100% full refund</strong> of any advance paid, or a free reschedule to another date/slot. No questions asked.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3 p-4 bg-white rounded-xl border border-gray-200">
                    <span className="text-2xl">⚠️</span>
                    <div>
                      <p className="font-bold text-gray-900">Cancelled by you — less than 24 hours before departure</p>
                      <p className="text-gray-600 mt-1">
                        We will do our best to reschedule your ride to another convenient slot on the same day or next available day. Refunds for last-minute cancellations are at our discretion.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3 p-4 bg-white rounded-xl border border-emerald-200">
                    <span className="text-2xl">🌧️</span>
                    <div>
                      <p className="font-bold text-gray-900">Cancelled by us — weather or safety reasons</p>
                      <p className="text-gray-600 mt-1">
                        <strong>100% immediate full refund</strong> of any advance paid, or a complimentary reschedule — your choice.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. Weather & Operational Cancellations */}
              <div className="bg-gray-50 rounded-2xl p-6 sm:p-8 border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-emerald-500 text-white text-xs flex items-center justify-center font-bold flex-shrink-0">
                    2
                  </span>
                  Weather, Safety &amp; Rescheduling
                </h2>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-0.5 flex-shrink-0">✓</span>
                    <span>
                      Light or passing showers normally do not stop speed boat trips; our boats have protective gear and licensed captains monitor water conditions continuously.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-0.5 flex-shrink-0">✓</span>
                    <span>
                      If severe weather, heavy squalls, Kerala Maritime Board / Port Department advisories, or an unexpected technical check make departure unsafe, we will notify you as early as possible and offer either a <strong>free reschedule</strong> or a <strong>100% full refund</strong>.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-0.5 flex-shrink-0">✓</span>
                    <span>
                      You may request a one-time slot reschedule (within operating hours of 6:00 AM to 6:30 PM) free of charge at least 12 hours before your trip, subject to boat availability.
                    </span>
                  </li>
                </ul>
              </div>

              {/* 3. Late Arrivals & No-Shows */}
              <div className="bg-gray-50 rounded-2xl p-6 sm:p-8 border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-emerald-500 text-white text-xs flex items-center justify-center font-bold flex-shrink-0">
                    3
                  </span>
                  Late Arrivals, No-Shows &amp; Boarding Refusal
                </h2>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-gray-400 mt-0.5 flex-shrink-0">→</span>
                    <span>
                      Please arrive at <strong>Finishing Point, Alappuzha</strong> at least 10–15 minutes before your confirmed departure time. If you are running late, inform us on WhatsApp or by phone so we can try to adjust your slot.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gray-400 mt-0.5 flex-shrink-0">→</span>
                    <span>
                      A <strong>no-show</strong> (failing to arrive at the meeting point without prior notice) is not eligible for a refund of any advance deposit.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gray-400 mt-0.5 flex-shrink-0">→</span>
                    <span>
                      In accordance with our{" "}
                      <Link href="/terms-and-conditions" className="text-emerald-600 hover:underline font-medium">
                        Terms &amp; Conditions
                      </Link>
                      , passengers who appear intoxicated or refuse mandatory life jackets and pilot safety instructions will be refused boarding without a refund.
                    </span>
                  </li>
                </ul>
              </div>

              {/* 4. Refund Process & Timeline */}
              <div className="bg-gray-50 rounded-2xl p-6 sm:p-8 border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-emerald-500 text-white text-xs flex items-center justify-center font-bold flex-shrink-0">
                    4
                  </span>
                  Refund Process &amp; Timelines
                </h2>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-0.5 flex-shrink-0">✓</span>
                    <span>
                      <strong>Pay-at-departure bookings:</strong> If your reservation was confirmed without an advance payment, cancelling incurs no charge or cancellation fee.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-0.5 flex-shrink-0">✓</span>
                    <span>
                      <strong>Advance / online payments:</strong> Approved refunds are initiated within 24–48 hours of cancellation confirmation and credited to your <strong>original payment method (UPI, bank account, or card) within 5–7 business days</strong>, depending on your bank or payment provider.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-0.5 flex-shrink-0">✓</span>
                    <span>
                      No deductions or hidden processing fees are charged by {businessName} on eligible full refunds.
                    </span>
                  </li>
                </ul>
              </div>

              {/* 5. How to Request Cancellation or Refund */}
              <div className="bg-gray-50 rounded-2xl p-6 sm:p-8 border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-emerald-500 text-white text-xs flex items-center justify-center font-bold flex-shrink-0">
                    5
                  </span>
                  How to Cancel or Request a Refund
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  To cancel, reschedule, or check the status of a refund, please reach out with your <strong>name, booking date, and scheduled time slot</strong>:
                </p>
                <div className="space-y-1.5 text-sm text-gray-700">
                  <p>
                    <strong>WhatsApp / Call:</strong>{" "}
                    <a href={PRIMARY_PHONE.telHref} className="text-emerald-600 hover:underline font-medium">
                      {PRIMARY_PHONE.display}
                    </a>{" "}
                    /{" "}
                    <a href={SECONDARY_PHONE.telHref} className="text-emerald-600 hover:underline font-medium">
                      {SECONDARY_PHONE.display}
                    </a>
                  </p>
                  <p>
                    <strong>Email:</strong>{" "}
                    <a href={`mailto:${email}`} className="text-emerald-600 hover:underline font-medium">
                      {email}
                    </a>
                  </p>
                  <p>
                    <strong>Operating Hours:</strong> Daily, 6:00 AM – 6:30 PM IST
                  </p>
                </div>
              </div>

              {/* Contact CTA */}
              <div className="bg-emerald-50 rounded-2xl p-6 sm:p-8 border border-emerald-200 text-center">
                <p className="text-gray-700 font-medium mb-2">Need to modify or cancel a booking?</p>
                <p className="text-sm text-gray-600 mb-5">Message us on WhatsApp for the fastest response.</p>
                <a
                  href={getWhatsAppUrl("Hi! I have a question about cancellation or rescheduling my booking.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm transition-all hover:scale-105"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  Message Us on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SubpageFooter />
    </main>
  );
}
