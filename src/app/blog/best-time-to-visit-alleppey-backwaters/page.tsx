import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import SubpageFooter from "@/components/SubpageFooter";
import { getWhatsAppUrl } from "@/lib/contact";

const pageUrl = "https://speedboatalleppey.com/blog/best-time-to-visit-alleppey-backwaters";
const imageUrl = "https://speedboatalleppey.com/alleppey_best_time.webp";

export const metadata: Metadata = {
  title: "Best Time to Visit Alleppey Backwaters: Monthly Guide",
  description:
    "Month-by-month local guide to Alleppey backwaters: winter peak, summer sun, monsoon rains, crowds, festivals, and the best season to visit.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Best Time to Visit Alleppey Backwaters (Month-by-Month Guide)",
    description:
      "Local guide to when you should visit the Alleppey backwaters — weather, festivals, crowds and hidden season tips.",
    url: pageUrl,
    images: [{ url: imageUrl, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Time to Visit Alleppey Backwaters: Monthly Guide",
    description:
      "Month-by-month local guide to Alleppey backwaters: weather, crowds, monsoon, festivals, and best season.",
    images: [imageUrl],
  },
};

const BookingCTA = () => (
  <div className="my-10 bg-emerald-50 border border-emerald-200 rounded-2xl p-6 sm:p-8 text-center">
    <h3 className="text-xl font-bold text-gray-900 mb-3">Book Whenever You Visit — We Operate Year-Round</h3>
    <p className="text-gray-600 text-sm mb-5">6:00 AM – 6:30 PM · Every day · Rain or shine (weather permitting)</p>
    <a
      href={getWhatsAppUrl("Hi! I'd like to book a speed boat in Alleppey.")}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-bold text-sm transition-all hover:scale-105"
    >
      Check Availability on WhatsApp →
    </a>
  </div>
);

const months = [
  {
    month: "October – February",
    season: "Peak Season",
    emoji: "☀️",
    rating: 5,
    desc: "The best months to visit Alleppey. Cool, dry weather (24–30°C), calm backwaters, and clear skies make this ideal for private speed boat rides, overnight houseboats, and beach sunsets. Expect higher hotel and houseboat rates, especially from mid-December through mid-January—book 2–4 weeks ahead.",
  },
  {
    month: "March – April",
    season: "Pre-Monsoon",
    emoji: "🌤️",
    rating: 4,
    desc: "Warm and slightly humid (30–35°C) but still rewarding. Fewer tourists, softer stay rates, and glassy early-morning water. Aim for 6:30–8:30 AM sunrise speed boat rides or 4:30–6:15 PM golden-hour cruises to skip the midday heat.",
  },
  {
    month: "May",
    season: "Summer Transition",
    emoji: "⛅",
    rating: 3,
    desc: "Kerala's warmest stretch (up to 36–37°C) with occasional late-afternoon pre-monsoon showers. The canals are quiet and uncrowded, making May good for budget travellers who prefer early-morning water outings and air-conditioned afternoons.",
  },
  {
    month: "June – August",
    season: "Southwest Monsoon",
    emoji: "🌧️",
    rating: 4,
    desc: "Counterintuitively, the monsoon is one of the most atmospheric times on the backwaters. Rain turns Kuttanad intensely green, crowds thin out, and stays drop 25–40% below peak rates. Speed boats run in safe weather windows, and the iconic Nehru Trophy Boat Race lights up Punnamada Lake in August.",
  },
  {
    month: "September",
    season: "Late Monsoon / Shoulder",
    emoji: "🌦️",
    rating: 4,
    desc: "Showers taper off mid-month while the lakes stay full and lush. Onam festivities bring vibrant energy early in the month, followed by calm, high-value shoulder-season travel right before October's winter peak returns.",
  },
];

const seasonTable = [
  ["Oct – Feb (Peak)", "24–30°C · Dry & breezy", "High (Dec–Jan busiest)", "Full peak rates", "First-timers, honeymooners & families"],
  ["Mar – May (Summer)", "30–37°C · Warm & sunny", "Low–moderate", "15–25% lower", "Early-risers, budget trips & quiet canals"],
  ["Jun – Aug (Monsoon)", "25–29°C · Showers & mist", "Very low (except race week)", "25–40% off peak", "Ayurveda, photography & solitude seekers"],
  ["September (Shoulder)", "26–30°C · Clearing skies", "Low–moderate", "15–25% off peak", "Lush scenery with fewer rain breaks"],
];

const faqs = [
  {
    question: "What is the single best month to visit Alleppey backwaters?",
    answer:
      "November and early December offer the best combination of comfortable weather (24–29°C), crystal-clear mornings, lush post-monsoon greenery, and slightly calmer crowds than Christmas–New Year week. January and February are equally pleasant for boat cruises and Alappuzha Beach sunsets.",
  },
  {
    question: "Is Alleppey worth visiting during the June–August monsoon?",
    answer:
      "Yes, provided you do not expect non-stop beach sunshine. Rains usually arrive in bursts with calm, misty breaks in between. Houseboat and stay rates drop 25–40%, and boats run whenever weather is safe. Read our dedicated monsoon guide for boat rules, packing tips, and the Nehru Trophy Boat Race exception.",
  },
  {
    question: "When does the Nehru Trophy Boat Race happen in Alleppey?",
    answer:
      "The Nehru Trophy Boat Race is traditionally held on the second Saturday of August on Punnamada Lake. More than 100-foot Chundan Vallam snake boats race down the 1.4 km track. Note that tourist boats cannot enter the active race course on race day—book official pavilion seats in advance.",
  },
  {
    question: "What is the best time of day for a speed boat ride in any season?",
    answer:
      "Across every season, early morning (6:30–8:30 AM) gives you mirror-calm water, gentle light, and cool air, while late afternoon (4:30–6:15 PM) delivers dramatic golden-hour reflections on Vembanad Lake. All tourist boats return by the 6:30 PM evening curfew.",
  },
];

export default function BestTimeToVisit() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: "Best Time to Visit Alleppey Backwaters — Month-by-Month Guide",
        description: metadata.description,
        image: imageUrl,
        datePublished: "2026-09-01",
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
          { "@type": "ListItem", position: 3, name: "Best Time to Visit Alleppey Backwaters", item: pageUrl },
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
            <span className="inline-block text-xs font-bold uppercase tracking-wider bg-orange-500 text-white px-3 py-1 rounded-full mb-4">Planning</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Best Time to Visit Alleppey Backwaters — Month-by-Month Guide
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed">
              A local&apos;s honest guide to every season in Alleppey — weather, crowds, festival windows, budget shifts, and the surprisingly magical monsoon.
            </p>
            <div className="flex items-center gap-4 mt-6 text-sm text-gray-400">
              <span>September 2026</span><span>·</span><span>7 min read</span>
            </div>
          </div>
        </div>
      </header>

      <article className="py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto">
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-10 shadow-md">
              <Image src="/alleppey_best_time.webp" alt="Alleppey backwaters — best time to visit Kerala" fill sizes="(max-width: 768px) 100vw, 800px" className="object-cover" priority />
            </div>

            <p className="text-xl text-gray-600 leading-relaxed font-medium border-l-4 border-emerald-500 pl-5 mb-10">
              We operate speed boat rides in Alleppey every single day of the year. We&apos;ve seen crisp winter sunrises, warm April mornings, and electric monsoon afternoons. Here&apos;s how each season actually feels on the water.
            </p>

            <div className="bg-emerald-900 text-white rounded-2xl p-6 mb-10">
              <h2 className="text-lg font-bold mb-2">🏆 Best Overall: October to February</h2>
              <p className="text-emerald-200 text-sm leading-relaxed">
                Dry, cool, and comfortable — ideal for first-time visitors, families, and honeymooners. Aim for November or early February if you want peak-season weather without the heaviest December–January crowds.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-5">At-a-Glance Seasonal Comparison</h2>
            <div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 mb-10">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-gray-900 text-white">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Season</th>
                    <th className="px-4 py-3 font-semibold">Weather</th>
                    <th className="px-4 py-3 font-semibold">Crowds</th>
                    <th className="px-4 py-3 font-semibold">Rates</th>
                    <th className="px-4 py-3 font-semibold">Best For</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {seasonTable.map((row) => (
                    <tr key={row[0]} className="odd:bg-white even:bg-gray-50">
                      {row.map((cell, i) => (
                        <td key={i} className={`px-4 py-3 ${i === 0 ? "font-semibold text-gray-900" : "text-gray-700"}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">Season-by-Season Breakdown</h2>
            <div className="space-y-5 mb-10">
              {months.map((m) => (
                <div key={m.month} className="p-6 rounded-2xl border border-gray-200 bg-gray-50">
                  <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{m.emoji}</span>
                      <div>
                        <p className="font-bold text-gray-900">{m.month}</p>
                        <p className="text-xs text-gray-500 font-medium">{m.season}</p>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <svg key={s} className={`w-4 h-4 ${s <= m.rating ? "text-yellow-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{m.desc}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-teal-200 bg-teal-50 p-6 mb-10">
              <h2 className="text-lg font-bold text-gray-900 mb-2">🌧️ Planning a June–September Trip?</h2>
              <p className="text-sm text-gray-700 leading-relaxed">
                Don&apos;t cancel because of the rain forecast. Read our full{" "}
                <Link href="/blog/alleppey-in-monsoon-travel-guide" className="text-emerald-700 font-semibold underline">
                  Alleppey in Monsoon guide
                </Link>{" "}
                covering month-by-month rainfall, boat safety protocols, 25–40% off-season houseboat discounts,{" "}
                <em>Karkidakam</em> Ayurveda packages, and what to pack.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-5">Key Festivals That Affect Prices &amp; Crowds</h2>
            <ul className="space-y-3 text-sm text-gray-700 list-disc pl-5 mb-10">
              <li>
                <strong>Nehru Trophy Boat Race (August):</strong> Punnamada Lake draws massive crowds on race weekend—check our{" "}
                <Link href="/blog/nehru-trophy-boat-race-alleppey-guide" className="text-emerald-700 font-semibold underline">
                  Nehru Trophy Boat Race guide
                </Link>{" "}
                for dates and ticket pavilions.
              </li>
              <li>
                <strong>Onam (August–September):</strong> Kerala&apos;s harvest festival brings vibrant feasts (<em>Sadya</em>), floral carpets, and busy long weekends.
              </li>
              <li>
                <strong>Christmas &amp; New Year (Dec 20 – Jan 5):</strong> Highest demand of the entire year—book both stays and speed boat slots well ahead.
              </li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-5">Best Time of Day for a Speed Boat Ride</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {[
                { time: "🌅 Sunrise (6:30–8:30 AM)", desc: "Calm mirror-like water, misty palms, active birds, and cool air. Our favourite slot year-round—especially in summer." },
                { time: "🌇 Sunset (4:30–6:15 PM)", desc: "Copper and gold skies over wide Vembanad Lake. Romantic, breezy, and ideal for couples and photographers." },
                { time: "☀️ Morning (8:30–11:30 AM)", desc: "Great visibility and lively village canal activity along Kainakary. The busiest slot in winter peak season." },
                { time: "🌞 Midday (12–3 PM)", desc: "Warmest hours, but fewer boats on the water and crisp bright sunlight for clear photography." },
              ].map((slot) => (
                <div key={slot.time} className="p-5 bg-gray-50 rounded-xl border border-gray-100">
                  <p className="font-bold text-gray-900 mb-1">{slot.time}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{slot.desc}</p>
                </div>
              ))}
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
                <Link href="/blog/alleppey-in-monsoon-travel-guide" className="p-4 rounded-xl border border-gray-200 hover:border-emerald-300 transition-colors text-sm font-medium text-gray-700 hover:text-emerald-700">🌧️ Alleppey in Monsoon Guide →</Link>
                <Link href="/blog/best-time-of-day-speed-boat-alleppey" className="p-4 rounded-xl border border-gray-200 hover:border-emerald-300 transition-colors text-sm font-medium text-gray-700 hover:text-emerald-700">🌅 Morning vs Sunset Slot →</Link>
                <Link href="/blog/alleppey-honeymoon-couples-guide" className="p-4 rounded-xl border border-gray-200 hover:border-emerald-300 transition-colors text-sm font-medium text-gray-700 hover:text-emerald-700">❤️ Honeymoon &amp; Couples Guide →</Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      <SubpageFooter />
    </main>
  );
}
