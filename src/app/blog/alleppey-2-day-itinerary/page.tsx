import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SubpageFooter from "@/components/SubpageFooter";
import { getWhatsAppUrl } from "@/lib/contact";

const pageUrl = "https://speedboatalleppey.com/blog/alleppey-2-day-itinerary";
const imageUrl = "https://speedboatalleppey.com/blog/alleppey-2-day-itinerary.webp";

export const metadata: Metadata = {
  title: "Alleppey 2-Day Itinerary: Backwaters, Beaches & Local Stops",
  description:
    "Plan 2 days in Alleppey with this practical itinerary covering a backwater cruise, Kuttanad canals, Alappuzha Lighthouse, beach sunset and travel tips.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Alleppey 2-Day Itinerary: A Relaxed Weekend Plan",
    description:
      "A day-by-day Alleppey itinerary with backwaters, village canals, local food, lighthouse and beach time.",
    url: pageUrl,
    type: "article",
    publishedTime: "2026-12-03T00:00:00+05:30",
    modifiedTime: "2026-12-03T00:00:00+05:30",
    images: [{ url: imageUrl, width: 1536, height: 1024, alt: "Couple taking a private speed boat ride on the Alleppey backwaters at sunset" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alleppey 2-Day Itinerary: Backwaters, Beaches & Local Stops",
    description: "A practical two-day plan for exploring Alleppey without rushing.",
    images: [imageUrl],
  },
};

const itinerary = [
  ["8:00 AM", "Breakfast and an easy start", "Eat near your hotel or Finishing Point and carry water, sunscreen and a hat."],
  ["9:00 AM", "Village-canal backwater cruise", "Take a private boat route through Punnamada, Kainakary or nearby canals while the light is soft and the waterways are active."],
  ["11:00 AM", "Paddy-field and village views", "Ask your operator which route suits the current water and weather conditions; do not treat a residential canal as a staged attraction."],
  ["1:00 PM", "Kerala lunch", "Try rice with fish curry, karimeen or a vegetarian meals platter at a well-reviewed local restaurant."],
  ["3:00 PM", "Rest or check in", "Keep the hottest part of the afternoon unhurried, especially when travelling with children or older family members."],
  ["4:30 PM", "Alappuzha Lighthouse and beach", "Visit the lighthouse area first, then walk to the beach for sunset. Confirm same-day entry hours locally before leaving."],
];

const faqs = [
  {
    question: "Are 2 days enough for Alleppey?",
    answer: "Yes. Two days are enough for one substantial backwater experience plus Alleppey town, the lighthouse and beach. Add another day if you also want Marari Beach, Pathiramanal Island or a slow resort stay.",
  },
  {
    question: "Should I stay on a houseboat for this itinerary?",
    answer: "It is optional. An overnight houseboat combines accommodation and a slow cruise, while a hotel or homestay plus a private day cruise gives you more flexibility for canals, food and evening plans.",
  },
  {
    question: "What is the best area to stay for 2 days in Alleppey?",
    answer: "Stay near Punnamada or Finishing Point for convenient boat departures, near the beach for coastal evenings, or in Kuttanad for a quieter village setting. Choose based on your earliest planned activity.",
  },
  {
    question: "Can I combine Alleppey and Marari Beach in 2 days?",
    answer: "Yes, if you keep day one focused on Alleppey and use day two for Marari. If your departure is early, choose Alappuzha Beach instead to reduce transfer time.",
  },
];

export default function AlleppeyTwoDayItineraryPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: "Alleppey 2-Day Itinerary: Backwaters, Beaches & Local Stops",
        description: metadata.description,
        image: imageUrl,
        datePublished: "2026-12-03",
        dateModified: "2026-12-03",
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
          { "@type": "ListItem", position: 3, name: "Alleppey 2-Day Itinerary", item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="bg-gradient-to-br from-gray-950 via-emerald-950 to-gray-900 text-white pt-20 pb-16 sm:pt-28 sm:pb-24">
        <div className="container mx-auto max-w-5xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-emerald-200">
            <Link href="/" className="hover:text-white">Home</Link><span aria-hidden="true">/</span>
            <Link href="/blog" className="hover:text-white">Blog</Link><span aria-hidden="true">/</span>
            <span className="text-white">2-Day Itinerary</span>
          </nav>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">Weekend Itinerary · Updated December 2026</p>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">Alleppey 2-Day Itinerary: Backwaters, Beaches & Local Stops</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-200">Two days let you experience the waterways without turning the rest of Alleppey into a race. This plan keeps one day flexible and one day focused on the backwaters.</p>
          <p className="mt-5 text-sm text-gray-300">9 min read · Local planning guide</p>
        </div>
      </header>

      <article className="py-12 sm:py-16">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6">
          <figure className="mb-12 overflow-hidden rounded-3xl bg-gray-100 shadow-xl">
            <Image src="/blog/alleppey-2-day-itinerary.webp" alt="Couple wearing life jackets on a private speed boat in Alleppey backwaters at sunset" width={1536} height={1024} priority className="h-auto w-full" />
            <figcaption className="px-5 py-3 text-sm text-gray-500">A private backwater ride is easy to fit into a relaxed two-day Alleppey plan.</figcaption>
          </figure>

          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-emerald-700">
            <p className="lead text-xl text-gray-700"><strong>The best way to spend 2 days in Alleppey</strong> is to give the backwaters their own morning or afternoon, then use the remaining time for local food, Alappuzha Lighthouse and the beach. That avoids the common mistake of booking several similar boat trips while missing the town and coast.</p>

            <div className="not-prose my-10 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <h2 className="text-xl font-bold text-emerald-950">The itinerary at a glance</h2>
              <ul className="mt-4 space-y-2 text-emerald-950">
                <li><strong>Day 1:</strong> arrive, settle in, explore the lighthouse and Alappuzha Beach.</li>
                <li><strong>Day 2:</strong> cruise Punnamada Lake and village canals, have a Kerala lunch, then depart or add Marari Beach.</li>
              </ul>
            </div>

            <h2>Day 1: Alleppey town, lighthouse and beach sunset</h2>
            <p>If you are arriving from Kochi, Munnar or Thekkady, keep your first day adaptable. Check in before committing to a fixed activity. Travellers arriving before lunch can reverse this plan and take their cruise on day one.</p>

            <h3>Suggested Day 1 schedule</h3>
            <ul>
              <li><strong>12:00–1:30 PM:</strong> arrive, check in and have lunch.</li>
              <li><strong>2:00–4:00 PM:</strong> rest, walk through town or visit a coir shop without packing in another long transfer.</li>
              <li><strong>4:00 PM onward:</strong> head to the lighthouse area and continue to Alappuzha Beach for sunset.</li>
              <li><strong>Evening:</strong> eat in town and confirm the next morning’s boat pickup point directly with your operator.</li>
            </ul>
            <p>Opening hours and access conditions can change, so check the lighthouse locally on the day. If it is closed, spend the extra time at the beach or move your backwater ride to golden hour.</p>

            <h2>Day 2: Punnamada Lake and the village canals</h2>
            <p>Start early for cooler weather, gentler light and more time before checkout. A private speed boat works well on a two-day trip because it can cover open lake views and smaller waterways in a compact time window. For a slower experience, choose a shikara or canoe; for an overnight stay, choose a houseboat.</p>
          </div>

          <div className="my-10 overflow-hidden rounded-2xl border border-gray-200">
            {itinerary.map(([time, title, detail], index) => (
              <div key={time} className={`grid gap-2 p-5 sm:grid-cols-[110px_1fr] ${index !== itinerary.length - 1 ? "border-b border-gray-200" : ""}`}>
                <p className="font-bold text-emerald-700">{time}</p>
                <div><h3 className="font-bold text-gray-950">{title}</h3><p className="mt-1 leading-relaxed text-gray-600">{detail}</p></div>
              </div>
            ))}
          </div>

          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-emerald-700">
            <h2>Choose one backwater experience, not three</h2>
            <p>Boat products overlap, but they are not interchangeable. Pick according to your main goal:</p>
            <ul>
              <li><strong>Private speed boat:</strong> best when time is limited and you want lake plus canal variety.</li>
              <li><strong>Shikara:</strong> best for a quiet, shaded ride at a slower pace.</li>
              <li><strong>Canoe or kayak:</strong> best for very narrow canals and an active experience.</li>
              <li><strong>Houseboat:</strong> best when the accommodation and slow cruise are the purpose of the trip.</li>
            </ul>
            <p>For more detail, compare <Link href="/blog/speed-boat-vs-houseboat-alleppey">speed boat vs houseboat</Link> and <Link href="/blog/shikara-boat-vs-speed-boat-alleppey">shikara vs speed boat</Link> before booking.</p>

            <h2>Where to stay for a two-day Alleppey trip</h2>
            <p><strong>Punnamada and Finishing Point</strong> are convenient for boat departures. <strong>Alappuzha Beach</strong> suits travellers who want cafés and the coast nearby. A <strong>Kuttanad homestay</strong> offers a quieter rural setting but adds road time. If you are departing early, stay close to the railway station or your onward route rather than choosing on scenery alone.</p>

            <h2>Two useful itinerary variations</h2>
            <h3>For couples</h3>
            <p>Book a late-afternoon private cruise on day one, keep day two slow, and choose either Marari Beach or a long lunch rather than another boat. Read our <Link href="/blog/best-time-of-day-speed-boat-alleppey">morning vs sunset guide</Link> before choosing the slot.</p>
            <h3>For families</h3>
            <p>Use the cooler morning for the boat, keep the route length comfortable for the youngest traveller, and verify correctly sized life jackets before departure. Our <Link href="/blog/alleppey-speed-boat-safety-guide">speed boat safety guide</Link> covers the questions to ask an operator.</p>

            <h2>Planning checklist</h2>
            <ul>
              <li>Confirm pickup point, duration, total group price and inclusions in writing.</li>
              <li>Choose your primary cruise type before arrival to avoid paying for duplicate experiences.</li>
              <li>Leave buffer time for road traffic and monsoon showers.</li>
              <li>Carry sun protection, drinking water and a light rain layer.</li>
              <li>Keep footwear simple and secure around jetties.</li>
              <li>Use a licensed operator and wear the provided life jacket.</li>
            </ul>

            <h2>Frequently asked questions</h2>
            {faqs.map((faq) => <section key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></section>)}
          </div>

          <aside className="mt-12 rounded-3xl bg-gradient-to-br from-emerald-900 to-gray-950 p-7 text-white sm:p-10">
            <p className="text-sm font-bold uppercase tracking-widest text-emerald-300">Plan the water part of your weekend</p>
            <h2 className="mt-3 text-3xl font-bold">Ask about a private Alleppey speed boat route</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-emerald-50">Share your arrival time and group size. We’ll help you choose a practical duration without duplicating the rest of your two-day itinerary.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={getWhatsAppUrl("Hi! I'm planning a 2-day Alleppey trip. Please share private speed boat options.")} className="rounded-full bg-amber-400 px-6 py-3 font-extrabold text-emerald-950 transition hover:bg-amber-300">Check availability on WhatsApp</a>
              <Link href="/blog/alleppey-speed-boat-cost-price-guide-2026" className="rounded-full border border-emerald-400 px-6 py-3 font-bold text-white transition hover:bg-white/10">View the price guide</Link>
            </div>
          </aside>

          <div className="mt-12 border-t border-gray-200 pt-8">
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-gray-500">Continue planning</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <Link href="/blog/alleppey-trip-cost-budget-guide" className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700">Alleppey trip cost & budget →</Link>
              <Link href="/blog/how-to-reach-alleppey-from-kochi" className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700">Kochi to Alleppey guide →</Link>
              <Link href="/blog/alleppey-beach-vs-marari-beach-guide" className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700">Alleppey vs Marari Beach →</Link>
              <Link href="/blog/alleppey-1-day-trip-itinerary" className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700">Only have one day? →</Link>
              <Link href="/blog/kerala-itinerary-5-6-7-days" className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700 sm:col-span-2">Extending beyond Alleppey? 5, 6 &amp; 7-day Kerala itinerary →</Link>
            </div>
          </div>
        </div>
      </article>

      <SubpageFooter />
    </main>
  );
}
