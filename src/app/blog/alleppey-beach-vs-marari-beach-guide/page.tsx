import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import SubpageFooter from "@/components/SubpageFooter";

export const metadata: Metadata = {
  title: "Alleppey Beach vs Marari Beach: Lighthouse & Sunset Guide",
  description:
    "Comparing Alleppey Beach vs Marari Beach? Get 1862 Alleppey Lighthouse timings (closed Mondays), entry fees, sea pier highlights & half-day backwater combos.",
  alternates: {
    canonical: "https://speedboatalleppey.com/blog/alleppey-beach-vs-marari-beach-guide",
  },
  openGraph: {
    title: "Alleppey Beach vs Marari Beach: Lighthouse & Sunset Guide",
    description:
      "Honest local guide comparing Alleppey Beach (Alappuzha) and Marari Beach: crowds, swimming safety, 1862 Lighthouse hours and tickets, plus how to pair beach sunsets with a private backwater speed boat.",
    url: "https://speedboatalleppey.com/blog/alleppey-beach-vs-marari-beach-guide",
    type: "article",
    publishedTime: "2026-12-01T10:00:00+05:30",
    images: [
      {
        url: "https://speedboatalleppey.com/blog/alleppey-beach-vs-marari-beach-guide.webp",
        width: 1376,
        height: 768,
        alt: "Golden-hour sunset over coconut-lined Alleppey and Marari coastline with a red-and-white lighthouse beside tranquil Kerala backwaters",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alleppey Beach vs Marari Beach: Lighthouse & Sunset Guide",
    description:
      "Should you visit Alleppey Beach or Marari Beach? Compare vibes, 1862 Lighthouse timings, entry fees, transit from Finishing Point Jetty, and beach + backwater itineraries.",
    images: ["https://speedboatalleppey.com/blog/alleppey-beach-vs-marari-beach-guide.webp"],
  },
};

const BeachBackwaterSpotlight = () => (
  <div className="my-10 bg-gradient-to-br from-emerald-50 via-teal-50 to-amber-50 border-2 border-emerald-200 rounded-3xl p-6 sm:p-8 shadow-sm">
    <div className="text-center mb-6">
      <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-100 px-3.5 py-1 rounded-full mb-3 border border-emerald-300">
        🚤 15 Min from Alleppey Beach · 25–35 Min from Marari
      </span>
      <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
        Pair Your Beach Visit with a Private Backwater Speed Boat
      </h3>
      <p className="text-gray-600 text-sm sm:text-base max-w-xl mx-auto">
        Staying at a Marari Beach resort or visiting Alleppey Beach for sunset? Hop over to Finishing Point Jetty for a 30-minute or 1-hour private speed boat ride before hitting the coast—no full-day houseboat required.
      </p>
    </div>

    <div className="max-w-2xl mx-auto bg-white rounded-2xl p-6 border border-emerald-200 shadow-md">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
        <div>
          <span className="text-xs font-bold uppercase text-emerald-600 tracking-wider">100% Private Boat · Up to 7 Guests</span>
          <h4 className="text-xl font-bold text-gray-900">Beach + Backwater Express Charters</h4>
          <p className="text-xs text-gray-500 mt-0.5">Finishing Point, Alappuzha · Open Daily 6:00 AM – 6:30 PM</p>
        </div>
        <div className="sm:text-right">
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-700">₹1,300 <span className="text-sm font-normal text-gray-500">starts from</span></div>
          <span className="text-[11px] text-gray-500 font-medium">10-min, 30-min (₹3,000) &amp; 1-hr (₹5,000) options</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-4 text-xs text-gray-700">
        <div className="flex items-center gap-2">
          <span className="text-emerald-500 font-bold">✔</span> Sun canopies &amp; cool breeze even during midday break
        </div>
        <div className="flex items-center gap-2">
          <span className="text-emerald-500 font-bold">✔</span> Covers Kainakary canals, race track &amp; Vembanad Lake
        </div>
        <div className="flex items-center gap-2">
          <span className="text-emerald-500 font-bold">✔</span> Licensed local captain &amp; kid/adult life jackets
        </div>
        <div className="flex items-center gap-2">
          <span className="text-emerald-500 font-bold">✔</span> Pay at dock via UPI, GPay, PhonePe or Cash
        </div>
      </div>

      <div className="pt-2 flex flex-col sm:flex-row gap-3">
        <a
          href="https://wa.me/919947753154?text=Hi!%20I%20am%20visiting%20Alleppey%20Beach%20%2F%20Marari%20Beach%20and%20would%20like%20to%20book%20a%20private%20speed%20boat%20ride."
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center py-3 px-5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold transition-all shadow-md hover:scale-[1.02] flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
          </svg>
          Check Slot Availability on WhatsApp
        </a>
        <Link
          href="/#booking-widget"
          className="text-center py-3 px-5 rounded-xl border border-gray-300 hover:border-gray-400 text-gray-800 text-xs sm:text-sm font-bold transition-colors"
        >
          Book Online Now
        </Link>
      </div>
    </div>
  </div>
);

export default function AlleppeyBeachVsMarariBeachPage() {
  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "Alleppey Beach vs Marari Beach: Lighthouse & Sunset Guide",
    image: "https://speedboatalleppey.com/blog/alleppey-beach-vs-marari-beach-guide.webp",
    datePublished: "2026-12-01T10:00:00+05:30",
    dateModified: "2026-12-01T10:00:00+05:30",
    author: {
      "@type": "Organization",
      name: "Speed Boat Cruise Alleppey",
      url: "https://speedboatalleppey.com",
    },
    publisher: {
      "@type": "Organization",
      name: "Speed Boat Cruise Alleppey",
      logo: {
        "@type": "ImageObject",
        url: "https://speedboatalleppey.com/logo.webp",
      },
    },
    description:
      "Local guide comparing Alleppey Beach (Alappuzha) vs Marari Beach: atmosphere, historic sea pier, 1862 Alleppey Lighthouse opening hours and fees, Marari resort transfers, and half-day backwater speed boat combos.",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://speedboatalleppey.com/blog/alleppey-beach-vs-marari-beach-guide",
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://speedboatalleppey.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: "https://speedboatalleppey.com/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Alleppey Beach vs Marari Beach",
        item: "https://speedboatalleppey.com/blog/alleppey-beach-vs-marari-beach-guide",
      },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Which is better: Alleppey Beach or Marari Beach?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Alleppey Beach is better for short day visits, vibrant local street snacks, the 150-year-old sea pier, and climbing the historic 1862 Alleppey Lighthouse. Marari Beach (~11–15 km north) is far better if you want a peaceful, clean, palm-fringed fishing-village beach for quiet walks, boutique resorts, and uncrowded sunsets.",
        },
      },
      {
        "@type": "Question",
        name: "What are Alleppey Lighthouse timings and closed days?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Alleppey Lighthouse (Alappuzha Lighthouse) is open Tuesday through Sunday in two daily sessions: 9:00 AM – 11:45 AM and 2:00 PM – 5:30 PM, with a midday break from 11:45 AM to 2:00 PM. It is closed every Monday as a weekly holiday.",
        },
      },
      {
        "@type": "Question",
        name: "What is the entry fee for Alleppey Beach and Alleppey Lighthouse?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Both Alleppey Beach and Marari Beach are completely free to enter. For climbing the Alleppey Lighthouse tower, standard entry is around ₹20 per Indian adult, ₹5 per child, and ₹50–₹60 for foreign nationals, plus small separate charges (₹10–₹25) for the museum and still/video cameras.",
        },
      },
      {
        "@type": "Question",
        name: "How far is Marari Beach from Alleppey Finishing Point Boat Jetty?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Marari Beach sits roughly 13 to 18 km north of Finishing Point Boat Jetty depending on your resort stretch, taking 25 to 35 minutes by road. An autorickshaw typically costs ₹300–₹450 one-way, while a private cab runs ₹500–₹800.",
        },
      },
      {
        "@type": "Question",
        name: "Is it safe to swim at Alleppey Beach or Marari Beach?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Both beaches border the open Arabian Sea where currents, sudden drop-offs, and surf can be strong—especially during monsoon months (June–September). Alleppey Beach is primarily a promenade and sunset spot rather than a swimming beach; at Marari, stick to shallow knee-deep wading only when sea conditions are calm and lifeguards or resort staff advise it is safe.",
        },
      },
      {
        "@type": "Question",
        name: "Can I visit both the backwaters and a beach in one half-day?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes! Finishing Point Jetty is just 5.5 km (15 minutes) from Alleppey Beach and 25–35 minutes from Marari Beach. Take a 30-minute or 1-hour private speed boat ride in the morning or early afternoon (even during the Lighthouse's 11:45 AM–2:00 PM midday closure), visit the Lighthouse at 2:30 PM, and finish with an Arabian Sea sunset at 5:45 PM.",
        },
      },
    ],
  };

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Header Banner */}
      <header className="bg-gradient-to-br from-gray-900 via-emerald-950 to-gray-900 text-white pt-20 pb-16 sm:pt-28 sm:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-400 rounded-full blur-[120px]" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-emerald-400 hover:text-emerald-300 text-sm font-medium mb-8 transition-colors">
            <Link href="/" className="hover:underline">Home</Link>
            <span className="text-gray-500">/</span>
            <Link href="/blog" className="hover:underline">Blog</Link>
            <span className="text-gray-500">/</span>
            <span className="text-gray-300">Alleppey Beach vs Marari Beach</span>
          </nav>
          <div className="max-w-3xl">
            <span className="inline-block text-xs font-bold uppercase tracking-wider bg-emerald-500 text-white px-3 py-1 rounded-full mb-4">
              Coastal &amp; Beaches
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Alleppey Beach vs Marari Beach: Lighthouse, Sunset &amp; Backwater Guide
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed">
              Alappuzha has two completely different faces along the Arabian Sea: the lively historic town waterfront with its 1862 Lighthouse, and quiet palm-shaded Marari Beach just north. Here is how they compare—and how to pair either beach with a private backwater cruise in one afternoon.
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-6 text-sm text-gray-400">
              <span>December 2026</span>
              <span>·</span>
              <span>8 min read</span>
              <span>·</span>
              <span className="text-emerald-400 font-medium">Local Coastal &amp; Backwater Guide</span>
            </div>
          </div>
        </div>
      </header>

      {/* Article Body */}
      <article className="py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto">
            {/* Hero Image */}
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-8 shadow-lg border border-gray-100">
              <Image
                src="/blog/alleppey-beach-vs-marari-beach-guide.webp"
                alt="Golden-hour sunset over coconut-lined Alleppey and Marari coastline with a red-and-white lighthouse beside tranquil Kerala backwaters"
                fill
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-cover"
                priority
              />
            </div>

            {/* Quick Verdict Box */}
            <div className="bg-emerald-50/80 border-l-4 border-emerald-600 rounded-r-2xl p-5 sm:p-6 mb-10 text-gray-800 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 block mb-1">
                ⚡ Quick Verdict: Alleppey Beach vs Marari Beach
              </span>
              <p className="text-sm sm:text-base leading-relaxed text-gray-700">
                <strong>Pick Alleppey Beach</strong> for a quick 1–2 hour stop with history, oceanfront snacks, the 150-year-old sea pier, and panoramic views from the 1862 Lighthouse (only ~15 minutes from Finishing Point Jetty). <strong>Pick Marari Beach</strong> if you want quiet coconut-shaded sands, uncrowded sunset walks, and boutique coastal resorts—then hop 25–35 minutes south to Finishing Point for a private backwater speed boat ride.
              </p>
            </div>

            {/* Table of Contents */}
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 mb-12">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span>📑</span> Table of Contents
              </h2>
              <ul className="space-y-2.5 text-sm text-gray-700">
                <li>
                  <a href="#beach-comparison" className="hover:text-emerald-700 transition-colors">
                    1. Alleppey Beach vs Marari Beach at a Glance
                  </a>
                </li>
                <li>
                  <a href="#alleppey-beach-pier" className="hover:text-emerald-700 transition-colors">
                    2. Inside Alleppey Beach: Historic Sea Pier, Street Food &amp; Sunset Atmosphere
                  </a>
                </li>
                <li>
                  <a href="#alleppey-lighthouse" className="hover:text-emerald-700 transition-colors">
                    3. Alleppey Lighthouse Guide: Exact Timings, Monday Closure &amp; Entry Fees
                  </a>
                </li>
                <li>
                  <a href="#marari-beach-vibe" className="hover:text-emerald-700 transition-colors">
                    4. Why Travelers Love Marari Beach (And Getting to the Backwaters)
                  </a>
                </li>
                <li>
                  <a href="#beach-backwater-combo" className="hover:text-emerald-700 transition-colors">
                    5. Half-Day Beach + Speed Boat Combo Itinerary
                  </a>
                </li>
                <li>
                  <a href="#swimming-safety-tips" className="hover:text-emerald-700 transition-colors">
                    6. Swimming Safety, Parking &amp; Best Sunset Hours
                  </a>
                </li>
                <li>
                  <a href="#frequently-asked-questions" className="hover:text-emerald-700 transition-colors">
                    7. Frequently Asked Questions (FAQ)
                  </a>
                </li>
              </ul>
            </div>

            {/* Section 1: Comparison Table */}
            <section id="beach-comparison" className="mb-14 scroll-mt-24">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 block mb-2">
                Side-by-Side
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                1. Alleppey Beach vs Marari Beach at a Glance
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                Even though they share the same stretch of Kerala&apos;s Arabian Sea coast, Alappuzha&apos;s town beach and Mararikulam&apos;s village shore feel worlds apart. Use this quick matrix to decide which fits your schedule—or how to visit both.
              </p>

              <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-6">
                <table className="w-full text-left text-sm text-gray-800">
                  <thead className="bg-emerald-950 text-white text-xs uppercase tracking-wider">
                    <tr>
                      <th className="p-4">Feature</th>
                      <th className="p-4 bg-emerald-900">Alleppey (Alappuzha) Beach</th>
                      <th className="p-4">Marari Beach (Mararikulam)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    <tr>
                      <td className="p-4 font-bold text-gray-900">Atmosphere</td>
                      <td className="p-4 bg-emerald-50/40 font-medium text-emerald-950">Lively town waterfront, families, sunset stalls &amp; carnival buzz</td>
                      <td className="p-4 text-gray-700">Quiet, rustic fishing village shore, uncrowded golden sands</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-bold text-gray-900">Key Landmarks</td>
                      <td className="p-4 bg-emerald-50/40 font-medium text-emerald-950">150-year-old Sea Pier, 1862 Lighthouse, Vijaya Beach Park</td>
                      <td className="p-4 text-gray-700">Coconut palm groves, traditional fishing boats, eco-resorts</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-bold text-gray-900">Distance to Finishing Point</td>
                      <td className="p-4 bg-emerald-50/40 font-medium text-emerald-950">~5.5 km (15–18 min by auto/cab)</td>
                      <td className="p-4 text-gray-700">~13–18 km (25–35 min via coastal road / NH66)</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-bold text-gray-900">Entry Fee</td>
                      <td className="p-4 bg-emerald-50/40 font-medium text-emerald-950">Free (₹20/Indian adult for Lighthouse)</td>
                      <td className="p-4 text-gray-700">Free public beach access</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-bold text-gray-900">Rail Connectivity</td>
                      <td className="p-4 bg-emerald-50/40 font-medium text-emerald-950">~2 km from Alappuzha (ALLP) Railway Station</td>
                      <td className="p-4 text-gray-700">~3 km from Mararikulam (MAKM) Station</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-bold text-gray-900">Best For</td>
                      <td className="p-4 bg-emerald-50/40 font-bold text-emerald-800">1-day trippers, history fans, families &amp; street-food lovers</td>
                      <td className="p-4 text-gray-700">Couples, slow travelers, wellness resorts &amp; quiet mornings</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 2: Alleppey Beach */}
            <section id="alleppey-beach-pier" className="mb-14 scroll-mt-24">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 block mb-2">
                Town Coastline
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                2. Inside Alleppey Beach: Historic Pier, Snacks &amp; Town Energy
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Just ~2 km west of Alappuzha Railway Station sits <strong>Alleppey Beach</strong>—a broad, lively stretch where locals and travelers gather every evening between <strong>5:00 PM and 7:00 PM</strong>.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                <div className="p-5 rounded-2xl border border-gray-200 bg-white shadow-sm">
                  <h3 className="font-bold text-gray-900 text-base mb-2">⚓ The 150-Year-Old Sea Pier</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Once a bustling spice and coir shipping pier built in the 1860s under Captain Hugh Crawford, the weathered concrete pillars jutting into the surf make Alleppey Beach instantly recognizable in sunset silhouettes and coastal photos.
                  </p>
                </div>
                <div className="p-5 rounded-2xl border border-gray-200 bg-white shadow-sm">
                  <h3 className="font-bold text-gray-900 text-base mb-2">🍢 Evening Stalls &amp; Vijaya Park</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Alongside the sand promenade you will find <strong>Vijaya Beach Park</strong> for children, crispy hot pazham pori, pickled mango slices, spicy roasted peanuts, and ice-cream carts buzzing well after sunset.
                  </p>
                </div>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                <strong>Worth knowing:</strong> Because Alleppey Beach is the main public hangout for town residents, Saturday and Sunday evenings are energetic and crowded. For silent sand without hawkers, head 25 minutes north to Marari.
              </p>
            </section>

            {/* Section 3: Alleppey Lighthouse */}
            <section id="alleppey-lighthouse" className="mb-14 scroll-mt-24">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 block mb-2">
                Heritage Landmark
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                3. Alleppey Lighthouse Guide: Timings, Monday Closure &amp; Entry Fees
              </h2>
              <p className="text-gray-700 leading-relaxed mb-5">
                Standing 30 meters tall just a short walk behind Alleppey Beach, the <strong>1862 Alappuzha Lighthouse</strong> is one of Kerala&apos;s oldest coastal beacons. Its laterite-and-teak tower and 100-step spiral wooden staircase open onto a windswept viewing gallery looking over both the Arabian Sea and palm canopy stretching toward the backwaters.
              </p>

              <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-6 mb-6">
                <h3 className="font-bold text-amber-950 text-lg mb-3">
                  ⏰ Official Visiting Hours &amp; Entry Fees (Avoid Arriving at Lunch Break!)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-800">
                  <div>
                    <p className="font-bold text-gray-900 mb-1">Opening Schedule</p>
                    <ul className="space-y-1 text-gray-700 list-disc pl-5">
                      <li><strong>Open Days:</strong> Tuesday to Sunday</li>
                      <li><strong>Closed:</strong> <strong>Every Monday</strong> (weekly holiday)</li>
                      <li><strong>Morning Session:</strong> 9:00 AM – 11:45 AM</li>
                      <li><strong>Midday Break:</strong> Closed 11:45 AM – 2:00 PM</li>
                      <li><strong>Afternoon Session:</strong> 2:00 PM – 5:30 PM</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 mb-1">Ticket &amp; Camera Fees</p>
                    <ul className="space-y-1 text-gray-700 list-disc pl-5">
                      <li><strong>Indian Adults:</strong> ~₹20 per person</li>
                      <li><strong>Children:</strong> ~₹5 per child</li>
                      <li><strong>Foreign Nationals:</strong> ~₹50–₹60 per person</li>
                      <li><strong>Museum &amp; Cameras:</strong> Small nominal extra fee (₹10–₹25)</li>
                      <li><strong>Footwear rule:</strong> Shoes removed before climbing the spiral stairs</li>
                    </ul>
                  </div>
                </div>
              </div>

              <p className="text-sm text-gray-600 leading-relaxed">
                <strong>Pro timing tip:</strong> Many travelers arrive at the lighthouse between <strong>12:00 PM and 1:45 PM</strong> only to find the gate closed for lunch break. Use that exact midday window to cruise shaded Kainakary canals on a covered canopy speed boat, then return at 2:15 PM when the tower reopens!
              </p>
            </section>

            {/* Section 4: Marari Beach */}
            <section id="marari-beach-vibe" className="mb-14 scroll-mt-24">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 block mb-2">
                Quiet Coastal Escape
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                4. Why Travelers Love Marari Beach (And Getting to the Backwaters)
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Located roughly <strong>11–15 km north of Alleppey town</strong> in the fishing hamlet of Mararikulam, <strong>Marari Beach</strong> offers what many travelers hope to find in Goa or Kovalam without noisy beach shacks: soft golden sand, tall leaning palms, traditional wooden fishing catamarans hauled ashore at dawn, and serene eco-resorts tucked behind coastal groves.
              </p>
              <div className="p-5 rounded-2xl border border-gray-200 bg-gray-50 mb-5">
                <h3 className="font-bold text-gray-900 text-base mb-2">
                  🛺 Getting from Marari Beach to Finishing Point Boat Jetty
                </h3>
                <ul className="text-sm text-gray-700 space-y-1.5 list-disc pl-5">
                  <li><strong>Distance &amp; Time:</strong> ~13–18 km depending on your resort lane (~<strong>25–35 minutes</strong> via NH66 or the coastal Arthunkal–Alappuzha road).</li>
                  <li><strong>Autorickshaw Fare:</strong> Roughly <strong>₹300–₹450</strong> one-way (agree on wait-and-return pricing upfront if coming right back after a 1-hour boat ride).</li>
                  <li><strong>Private Taxi / Cab:</strong> Roughly <strong>₹500–₹800</strong> one-way, easy to arrange through your Marari homestay or resort desk.</li>
                </ul>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                Because Marari sits right along the coast with no inland backwater jetties of its own, most Marari resort guests head down to <strong>Finishing Point Jetty</strong> for a 1-hour private speed boat tour—covering Punnamada Lake, narrow Kainakary canals, and open Vembanad Lake without giving up a relaxing night at their beach resort.
              </p>
            </section>

            {/* Inline CTA Spotlight */}
            <BeachBackwaterSpotlight />

            {/* Section 5: Half-Day Combo */}
            <section id="beach-backwater-combo" className="mb-14 scroll-mt-24">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 block mb-2">
                Best Schedule
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                5. How to Combine Beach &amp; Backwaters in One Seamless Half-Day
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                You do not have to choose between Kerala&apos;s beaches and backwaters—even on a tight schedule. Here is the local route order that avoids midday sun glare and lighthouse closure hours:
              </p>

              <div className="space-y-4">
                <div className="p-5 rounded-2xl border border-emerald-200 bg-emerald-50/40">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block mb-1">9:00 AM – 10:30 AM (or 6:30 AM Sunrise)</span>
                  <h3 className="font-bold text-gray-900 text-lg mb-1">1. Private Speed Boat from Finishing Point Jetty</h3>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    Start on calm morning water with our <strong>1-hour Village Discovery (₹5,000 for up to 3 guests, +₹500/extra)</strong> or <strong>30-minute Lake Explorer (₹3,000)</strong>. Covered boat canopies and cool speed breezes keep everyone comfortable while exploring Kainakary&apos;s shaded canals and Vembanad Lake. Compare timings in our{" "}
                    <Link href="/blog/best-time-of-day-speed-boat-alleppey" className="text-emerald-700 font-semibold underline">
                      Morning vs Sunset Speed Boat Guide
                    </Link>
                    .
                  </p>
                </div>

                <div className="p-5 rounded-2xl border border-gray-200 bg-white shadow-sm">
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-1">12:30 PM – 2:00 PM</span>
                  <h3 className="font-bold text-gray-900 text-lg mb-1">2. Traditional Kerala Lunch in Alappuzha Town</h3>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    Enjoy fresh karimeen (pearl spot) fry or banana-leaf sadya near Mullakkal or along the drive toward the coast—letting the Alleppey Lighthouse finish its 11:45 AM–2:00 PM midday break while you eat.
                  </p>
                </div>

                <div className="p-5 rounded-2xl border border-gray-200 bg-white shadow-sm">
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-1">2:30 PM – 4:15 PM</span>
                  <h3 className="font-bold text-gray-900 text-lg mb-1">3. Climb the 1862 Alleppey Lighthouse &amp; Maritime Museum</h3>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    Head 15 minutes west to climb the red-and-white tower (Tuesday–Sunday) for sweeping coastal views before the late-afternoon crowds arrive.
                  </p>
                </div>

                <div className="p-5 rounded-2xl border border-amber-200 bg-amber-50/50">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-800 block mb-1">5:15 PM – 6:30 PM</span>
                  <h3 className="font-bold text-gray-900 text-lg mb-1">4. Arabian Sea Sunset at Alleppey Pier or Marari Beach</h3>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    Walk straight onto Alleppey Beach for snacks beside the 150-year-old pier—or drive 20 minutes north to watch the sun drop into quiet waves at Marari Beach. Need a full 24-hour schedule? Check our{" "}
                    <Link href="/blog/alleppey-1-day-trip-itinerary" className="text-emerald-700 font-semibold underline">
                      Alleppey 1-Day Trip Itinerary
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </section>

            {/* Section 6: Safety & Practical Tips */}
            <section id="swimming-safety-tips" className="mb-14 scroll-mt-24">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 block mb-2">
                Before You Go
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                6. Swimming Safety, Footwear &amp; Parking Tips
              </h2>
              <ul className="space-y-3 text-sm sm:text-base text-gray-700">
                <li className="p-4 rounded-xl border border-gray-200 bg-white">
                  <strong className="text-gray-900 block mb-1">🌊 Respect Arabian Sea Currents (Minimal Swimming)</strong>
                  Unlike tranquil backwater lagoons, open Arabian Sea waves at both Alleppey Beach and Marari carry strong rip currents and steep shore drop-offs—especially between May and September. Treat Alleppey Beach as a sunset promenade rather than a swim beach, and keep kids closely supervised near the surf.
                </li>
                <li className="p-4 rounded-xl border border-gray-200 bg-white">
                  <strong className="text-gray-900 block mb-1">🩴 Wear Easy Slip-On Sandals</strong>
                  You will remove footwear when entering the Alleppey Lighthouse tower and keep sand off your feet on the beach. Slip-on sandals work equally well for stepping aboard a speed boat at Finishing Point Jetty.
                </li>
                <li className="p-4 rounded-xl border border-gray-200 bg-white">
                  <strong className="text-gray-900 block mb-1">🚗 Straight to Official Jetty Parking</strong>
                  When leaving Marari or Alleppey Beach for your speed boat ride, instruct your driver to continue past roadside agents directly into the official{" "}
                  <Link href="/blog/how-to-book-speed-boat-alleppey" className="text-emerald-700 font-semibold underline">
                    Finishing Point Jetty parking lot
                  </Link>{" "}
                  (₹30–₹50 car parking) so you pay standard local operator rates.
                </li>
              </ul>
            </section>

            {/* Section 7: FAQ */}
            <section id="frequently-asked-questions" className="mb-14 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                7. Frequently Asked Questions (FAQ)
              </h2>
              <div className="space-y-4">
                <div className="border border-gray-200 rounded-2xl p-6 bg-white shadow-sm">
                  <h3 className="font-bold text-gray-900 text-base sm:text-lg mb-2">
                    Which is better: Alleppey Beach or Marari Beach?
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Alleppey Beach is better for short day visits, vibrant local street snacks, the 150-year-old sea pier, and climbing the historic 1862 Alleppey Lighthouse. Marari Beach (~11–15 km north) is far better if you want a peaceful, clean, palm-fringed fishing-village beach for quiet walks, boutique resorts, and uncrowded sunsets.
                  </p>
                </div>

                <div className="border border-gray-200 rounded-2xl p-6 bg-white shadow-sm">
                  <h3 className="font-bold text-gray-900 text-base sm:text-lg mb-2">
                    What are Alleppey Lighthouse timings and closed days?
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Alleppey Lighthouse (Alappuzha Lighthouse) is open Tuesday through Sunday in two daily sessions: 9:00 AM – 11:45 AM and 2:00 PM – 5:30 PM, with a midday break from 11:45 AM to 2:00 PM. It is closed every Monday as a weekly holiday.
                  </p>
                </div>

                <div className="border border-gray-200 rounded-2xl p-6 bg-white shadow-sm">
                  <h3 className="font-bold text-gray-900 text-base sm:text-lg mb-2">
                    What is the entry fee for Alleppey Beach and Alleppey Lighthouse?
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Both Alleppey Beach and Marari Beach are completely free to enter. For climbing the Alleppey Lighthouse tower, standard entry is around ₹20 per Indian adult, ₹5 per child, and ₹50–₹60 for foreign nationals, plus small separate charges (₹10–₹25) for the museum and still/video cameras.
                  </p>
                </div>

                <div className="border border-gray-200 rounded-2xl p-6 bg-white shadow-sm">
                  <h3 className="font-bold text-gray-900 text-base sm:text-lg mb-2">
                    How far is Marari Beach from Alleppey Finishing Point Boat Jetty?
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Marari Beach sits roughly 13 to 18 km north of Finishing Point Boat Jetty depending on your resort stretch, taking 25 to 35 minutes by road. An autorickshaw typically costs ₹300–₹450 one-way, while a private cab runs ₹500–₹800.
                  </p>
                </div>

                <div className="border border-gray-200 rounded-2xl p-6 bg-white shadow-sm">
                  <h3 className="font-bold text-gray-900 text-base sm:text-lg mb-2">
                    Is it safe to swim at Alleppey Beach or Marari Beach?
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Both beaches border the open Arabian Sea where currents, sudden drop-offs, and surf can be strong—especially during monsoon months (June–September). Alleppey Beach is primarily a promenade and sunset spot rather than a swimming beach; at Marari, stick to shallow knee-deep wading only when sea conditions are calm and lifeguards or resort staff advise it is safe.
                  </p>
                </div>

                <div className="border border-gray-200 rounded-2xl p-6 bg-white shadow-sm">
                  <h3 className="font-bold text-gray-900 text-base sm:text-lg mb-2">
                    Can I visit both the backwaters and a beach in one half-day?
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Yes! Finishing Point Jetty is just 5.5 km (15 minutes) from Alleppey Beach and 25–35 minutes from Marari Beach. Take a 30-minute or 1-hour private speed boat ride in the morning or early afternoon (even during the Lighthouse&apos;s 11:45 AM–2:00 PM midday closure), visit the Lighthouse at 2:30 PM, and finish with an Arabian Sea sunset at 5:45 PM.
                  </p>
                </div>
              </div>
            </section>

            {/* Related Articles Grid */}
            <div className="border-t border-gray-200 pt-12 mb-14">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Continue Planning Your Alleppey Trip</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Link
                  href="/blog/alleppey-speed-boat-routes-guide"
                  className="p-4 rounded-xl border border-gray-200 hover:border-emerald-300 hover:shadow-md transition-all group"
                >
                  <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider block mb-1">Routes</span>
                  <h4 className="font-bold text-sm text-gray-900 group-hover:text-emerald-700 transition-colors">
                    Speed Boat Routes: Punnamada, Kainakary &amp; Vembanad →
                  </h4>
                </Link>
                <Link
                  href="/blog/family-activities-alleppey"
                  className="p-4 rounded-xl border border-gray-200 hover:border-emerald-300 hover:shadow-md transition-all group"
                >
                  <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider block mb-1">Family</span>
                  <h4 className="font-bold text-sm text-gray-900 group-hover:text-emerald-700 transition-colors">
                    Family-Friendly Activities in Alleppey →
                  </h4>
                </Link>
                <Link
                  href="/blog/munnar-to-alleppey-distance-route-guide"
                  className="p-4 rounded-xl border border-gray-200 hover:border-emerald-300 hover:shadow-md transition-all group"
                >
                  <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider block mb-1">Transit</span>
                  <h4 className="font-bold text-sm text-gray-900 group-hover:text-emerald-700 transition-colors">
                    Munnar to Alleppey: Distance &amp; Routes →
                  </h4>
                </Link>
              </div>
            </div>

            {/* Final Booking CTA */}
            <div className="bg-gray-900 text-white rounded-3xl p-8 sm:p-10 text-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-15 pointer-events-none">
                <div className="absolute -top-24 -right-24 w-72 h-72 bg-emerald-400 rounded-full blur-[100px]" />
              </div>
              <div className="relative z-10 max-w-xl mx-auto">
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950 px-3 py-1 rounded-full mb-3 border border-emerald-800">
                  Finishing Point Jetty, Alleppey
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold mb-3">
                  Ready to Pair Alleppey&apos;s Coast with the Backwaters?
                </h3>
                <p className="text-gray-300 text-sm mb-6 leading-relaxed">
                  Just 15 minutes from Alleppey Beach or a quick hop from Marari Beach—book a private 7-seater speed boat directly with local captains at Finishing Point Jetty.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href="https://wa.me/919947753154?text=Hi!%20I'd%20like%20to%20book%20a%20private%20speed%20boat%20ride%20in%20Alleppey."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm transition-all hover:scale-105 shadow-md shadow-emerald-500/20"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                    </svg>
                    WhatsApp Direct Booking
                  </a>
                  <Link
                    href="/#booking-widget"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm transition-all shadow"
                  >
                    Select Boat &amp; Book Online →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      <SubpageFooter />
    </main>
  );
}
