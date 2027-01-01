import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import SubpageFooter from "@/components/SubpageFooter";
import { getWhatsAppUrl } from "@/lib/contact";

const pageUrl = "https://speedboatalleppey.com/blog/shikara-boat-vs-speed-boat-alleppey";
const imageUrl = "https://speedboatalleppey.com/shikara_vs_speedboat.webp";

export const metadata: Metadata = {
  title: "Shikara Boat vs Speed Boat in Alleppey | Which is Better?",
  description:
    "Comparing Shikara boats and Speed boats in Alleppey backwaters. Learn about routes, pricing, speed, and why a speed boat might be your best choice.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Shikara Boat vs Speed Boat in Alleppey",
    description: "The definitive comparison between Shikara and Speed Boat in Alleppey.",
    url: pageUrl,
    images: [{ url: imageUrl, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shikara Boat vs Speed Boat in Alleppey | Which is Better?",
    description: "Compare Shikara boats and speed boats in Alleppey backwaters: routes, pricing, speed, and best choice.",
    images: [imageUrl],
  },
};

const BookingCTA = () => (
  <div className="my-10 bg-emerald-50 border border-emerald-200 rounded-2xl p-6 sm:p-8 text-center">
    <p className="text-sm text-emerald-700 font-semibold uppercase tracking-widest mb-2">Ready for an Adventure?</p>
    <h3 className="text-xl font-bold text-gray-900 mb-2">Book a Private Speed Boat Cruise Now</h3>
    <p className="text-gray-600 text-sm mb-5">Cover more distance · Private &amp; Exclusive · Safe &amp; Thrilling</p>
    <a
      href={getWhatsAppUrl("Hi! I read your comparison guide and would like to book a speed boat tour in Alleppey.")}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm transition-all hover:scale-105"
    >
      Book on WhatsApp →
    </a>
  </div>
);

const faqs = [
  {
    question: "Which is faster in Alleppey: a shikara or a speed boat?",
    answer:
      "A private speed boat is roughly 5–6 times faster than a shikara. A 1-hour speed boat safari covers around 30 km across Punnamada Lake, narrow Kainakary village canals, and open Vembanad Lake—distance that takes a shikara 3 to 4 hours.",
  },
  {
    question: "Can both shikara boats and speed boats enter narrow village canals?",
    answer:
      "Yes! Unlike large kettuvallam houseboats that stay restricted to wide main channels, both low-profile shikaras and nimble 7-seater speed boats glide smoothly into scenic palm-lined village canals around Kainakary.",
  },
  {
    question: "Which is cheaper for a couple or small family: shikara or speed boat?",
    answer:
      "A 2-hour shikara typically costs around ₹2,000, while a 30-minute private speed boat costs ₹3,000 (up to 3 guests) and covers far more lake distance in less time. If you want slow lounging on a low hourly budget, pick a shikara; if you are short on time and want open-lake thrill, pick a speed boat.",
  },
  {
    question: "Are shikara boats safer than speed boats for kids or non-swimmers?",
    answer:
      "Both are safe when licensed and operated with fitted life jackets. Speed boats travel fast on open Vembanad Lake (and slow down inside canals), while shikaras maintain a gentle walking pace throughout the ride.",
  },
];

export default function ShikaraVsSpeedBoatAlleppey() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: "Shikara Boat vs Speed Boat in Alleppey | Which is Better?",
        description: metadata.description,
        image: imageUrl,
        datePublished: "2026-10-01",
        dateModified: "2027-01-01",
        author: { "@type": "Organization", name: "Speed Boat Cruise Alleppey", url: "https://speedboatalleppey.com" },
        publisher: {
          "@type": "Organization",
          name: "Speed Boat Cruise Alleppey",
          logo: { "@type": "ImageObject", url: "https://speedboatalleppey.com/logo.webp" },
        },
        mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://speedboatalleppey.com" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://speedboatalleppey.com/blog" },
          { "@type": "ListItem", position: 3, name: "Shikara vs Speed Boat in Alleppey", item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="bg-gradient-to-br from-gray-900 via-emerald-950 to-gray-900 text-white pt-20 pb-16 sm:pt-28 sm:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-400 rounded-full blur-[120px]" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <Link href="/blog" className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 text-sm font-medium mb-8 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            All Articles
          </Link>
          <div className="max-w-3xl">
            <span className="inline-block text-xs font-bold uppercase tracking-wider bg-blue-500 text-white px-3 py-1 rounded-full mb-4">Comparison</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Shikara Boat vs Speed Boat in Alleppey — Which Is Better?
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed">
              An honest side-by-side breakdown of speed, routes, prices, canal access, and comfort—so you book the right boat for your Alleppey itinerary.
            </p>
            <div className="flex items-center gap-4 mt-6 text-sm text-gray-400">
              <span>October 2026</span><span>·</span><span>7 min read</span>
            </div>
          </div>
        </div>
      </header>

      <article className="py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto">
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-10 shadow-md">
              <Image src="/shikara_vs_speedboat.webp" alt="Shikara boat vs speed boat on Alleppey backwaters" fill sizes="(max-width: 768px) 100vw, 800px" className="object-cover" priority />
            </div>

            <p className="text-xl text-gray-600 leading-relaxed font-medium border-l-4 border-emerald-500 pl-5 mb-10">
              Unlike towering houseboats, both shikaras and speed boats slip beneath low footbridges into quiet Kuttanad canals. The real difference comes down to <strong>pace, time on the water, and how much of the lake you want to see</strong>.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-5">1. Quick Side-by-Side Comparison</h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 mb-10">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="bg-gray-900 text-white">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Feature</th>
                    <th className="px-4 py-3 font-semibold">Private Speed Boat</th>
                    <th className="px-4 py-3 font-semibold">Shikara Boat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {[
                    ["Cruising Speed", "High speed on lakes, slow in canals", "Gentle, slow cruising throughout"],
                    ["Typical Duration", "10 min, 30 min, or 1 hour", "2, 3, or 4+ hours"],
                    ["Distance Covered (1 hr)", "Up to ~30 km", "Roughly ~5–7 km"],
                    ["Narrow Village Canals", "Yes (full access)", "Yes (full access)"],
                    ["Starting Price", "₹1,300 min (10 min) / ₹3,000 (30 min)", "₹2,000 (2 hrs) – ₹4,000 (4 hrs)"],
                    ["Privacy", "100% private boat", "100% private boat"],
                    ["Best Vibe", "Thrill + max sightseeing in short time", "Slow, meditative reclining & tea"],
                  ].map((row) => (
                    <tr key={row[0]} className="odd:bg-white even:bg-gray-50">
                      <td className="px-4 py-3 font-semibold text-gray-900">{row[0]}</td>
                      <td className="px-4 py-3 text-gray-700">{row[1]}</td>
                      <td className="px-4 py-3 text-gray-700">{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-5">2. Speed Boat Routes &amp; Coverage</h2>
              <ul className="space-y-4 text-sm text-gray-700 list-none">
                <li className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <strong className="text-gray-900 text-base block mb-2">🚤 1-Hour Full Village Safari — ₹5,000 (up to 3 guests)</strong>
                  <p className="mb-1"><strong>Route:</strong> Finishing Point → Boat Race Track → Narrow Village Canals → Kainakary Terminal → Coconut Groves → Vembanad Lake</p>
                  <p><strong>Total distance covered:</strong> 30 km</p>
                </li>
                <li className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <strong className="text-gray-900 text-base block mb-2">🚤 30-Minute Lake Loop — ₹3,000 (up to 3 guests)</strong>
                  <p className="mb-1"><strong>Route:</strong> Finishing Point → Boat Race Track → Vembanad Lake → Punnamada Lake</p>
                  <p><strong>Total distance covered:</strong> 15 km</p>
                </li>
                <li className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <strong className="text-gray-900 text-base block mb-2">🚤 10-Minute Quick Thrill — ₹400/person (₹1,300 min)</strong>
                  <p><strong>Route:</strong> High-speed run on Punnamada Lake (7 km fun ride)</p>
                </li>
              </ul>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-5">3. Shikara Ride Routes &amp; Pricing</h2>
              <div className="space-y-4 text-gray-600">
                <p>If you prefer a slower pace, shikaras are widely available at Finishing Point, though they require a longer time block to cover similar landmarks:</p>
                <ul className="space-y-4 text-sm list-none">
                  <li className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <strong className="text-gray-900 text-base block mb-2">🕑 2 Hours – ₹2,000</strong>
                    <p><strong>Route:</strong> Alleppey → Punnamada Lake → Vilakumaram Canal → SNDP Village Canals → Alleppey Boat Race Track → Back</p>
                  </li>
                  <li className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <strong className="text-gray-900 text-base block mb-2">🕒 3 Hours – ₹3,000 ⭐</strong>
                    <p><strong>Route:</strong> Alleppey → Punnamada Lake → Kuppappuram Village → Vembanad Lake → SAI Boat House → Boat Race Track → Back</p>
                  </li>
                  <li className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <strong className="text-gray-900 text-base block mb-2">🕓 4 Hours – ₹4,000</strong>
                    <p><strong>Route:</strong> Alleppey → Punnamada Lake → Kanjitta → Narrow Village Canals → Kainakary Boat Terminal → Meenappally Villages → Vembanad Lake → Boat Race Track → Back</p>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. What About Kayaking or a Canoe?</h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                If absolute silence matters most—just paddle strokes, overhanging palms, and bird calls—consider adding a sunrise paddle alongside your faster boat trip. Compare routes and prices in our{" "}
                <Link href="/blog/kayaking-in-alleppey-backwaters-guide" className="text-emerald-700 font-semibold underline">
                  kayaking in Alleppey backwaters guide
                </Link>
                .
              </p>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Best Time of Day &amp; Comfort Tips</h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                For both boats, early morning (6:30–8:30 AM) and golden hour (4:30–6:15 PM) deliver softer light, cooler breezes, and calm water. Midday sun reflects sharply off Vembanad Lake, so bring sunglasses, a hat, and light breathable clothes regardless of which boat you pick.
              </p>
            </div>

            <div className="mb-10 p-6 rounded-2xl bg-gray-900 text-white">
              <h2 className="text-xl font-bold mb-3">The Verdict</h2>
              <p className="text-gray-300 text-sm leading-relaxed">
                Choose a <strong>shikara</strong> if you have 3–4 relaxed hours to recline slowly through village channels with snacks. Choose a <strong>private speed boat</strong> if you want privacy, adrenaline, and up to 30 km of Punnamada Lake, Kainakary canals, and open Vembanad Lake in just one hour.
              </p>
            </div>

            <BookingCTA />

            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-5">Frequently Asked Questions</h2>
            <div className="space-y-4 mb-10">
              {faqs.map((faq) => (
                <div key={faq.question} className="p-5 rounded-xl border border-gray-200 bg-gray-50">
                  <h3 className="font-bold text-gray-900 mb-2">{faq.question}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Related Articles</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Link href="/blog/speed-boat-vs-houseboat-alleppey" className="p-4 rounded-xl border border-gray-200 hover:border-emerald-300 transition-colors text-sm font-medium text-gray-700 hover:text-emerald-700">Speed Boat vs Houseboat →</Link>
                <Link href="/blog/kayaking-in-alleppey-backwaters-guide" className="p-4 rounded-xl border border-gray-200 hover:border-emerald-300 transition-colors text-sm font-medium text-gray-700 hover:text-emerald-700">Kayaking in Alleppey →</Link>
                <Link href="/blog/alleppey-speed-boat-cost-price-guide-2026" className="p-4 rounded-xl border border-gray-200 hover:border-emerald-300 transition-colors text-sm font-medium text-gray-700 hover:text-emerald-700">Cost &amp; Price Guide 2026 →</Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      <SubpageFooter />
    </main>
  );
}
