import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import SubpageFooter from "@/components/SubpageFooter";
import { getWhatsAppUrl } from "@/lib/contact";
import { GOOGLE_REVIEWS } from "@/lib/reviews";

const pageUrl = "https://speedboatalleppey.com/blog/speed-boat-vs-houseboat-alleppey";
const imageUrl = "https://speedboatalleppey.com/speedboat_vs_houseboat.webp";

export const metadata: Metadata = {
  title: "Speed Boat vs Houseboat in Alleppey: Which Is Better?",
  description:
    "Speed boat vs houseboat in Alleppey: compare cost, duration, canal access, and best fits for families, couples, and day-trippers in Kerala.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Speed Boat vs Houseboat in Alleppey — Which Should You Choose?",
    description:
      "An honest comparison of speed boats and houseboats in Alleppey to help you decide which experience is right for your trip.",
    url: pageUrl,
    images: [{ url: imageUrl, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Speed Boat vs Houseboat in Alleppey: Which Is Better?",
    description:
      "Compare speed boats and houseboats in Alleppey: cost, duration, canal access, and best fit for your trip.",
    images: [imageUrl],
  },
};

const BookingCTA = () => (
  <div className="my-10 bg-emerald-50 border border-emerald-200 rounded-2xl p-6 sm:p-8 text-center">
    <p className="text-sm text-emerald-700 font-semibold uppercase tracking-widest mb-2">Book the Speed Boat Experience</p>
    <h3 className="text-xl font-bold text-gray-900 mb-3">Private Speed Boat Rides in Alleppey</h3>
    <p className="text-gray-600 text-sm mb-5">10 min · 30 min · 1 hour · Rated {GOOGLE_REVIEWS.rating} ★ · {GOOGLE_REVIEWS.countLabel} reviews</p>
    <a
      href={getWhatsAppUrl("Hi! I'd like to book a speed boat in Alleppey.")}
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
    question: "Can a houseboat go into the narrow village canals of Alleppey?",
    answer:
      "No. Traditional kettuvallam houseboats are wide and tall, so they remain restricted to main broad lakes and wide arterial canals. A smaller private speed boat easily enters narrow palm-shaded Kainakary village canals where you see real local life up close.",
  },
  {
    question: "How much does a speed boat cost compared to a houseboat in Alleppey?",
    answer:
      "Private speed boats cost ₹1,300 minimum for a 10-minute ride (₹400/person), ₹3,000 for 30 minutes, or ₹5,000 for 1 hour (up to 3 guests). Overnight 1-bedroom houseboats typically start around ₹7,500–₹12,000+ depending on season and Deluxe, Premium, or Luxury category.",
  },
  {
    question: "Can I do both a speed boat ride and a houseboat stay in one trip?",
    answer:
      "Yes—it is the most popular Alleppey combo. Standard houseboat check-in is 12:00 PM and checkout is 9:00 AM. Book a morning speed boat ride before boarding (or right after checkout) to see the narrow village canals while still enjoying an overnight kettuvallam stay.",
  },
  {
    question: "Which is better for a 1-day trip from Kochi?",
    answer:
      "For day-trippers arriving from Kochi with limited hours, a 1-hour private speed boat ride covers far more scenery (30 km across Punnamada Lake, Kainakary canals, and Vembanad Lake) without sacrificing your whole day to slow cruising.",
  },
];

export default function SpeedBoatVsHouseboat() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: "Speed Boat vs Houseboat in Alleppey — Which is Better for You?",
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
          { "@type": "ListItem", position: 3, name: "Speed Boat vs Houseboat in Alleppey", item: pageUrl },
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
              Speed Boat vs Houseboat in Alleppey — Which Is Better?
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed">
              Both are iconic Kerala experiences—but they feel completely different. Here&apos;s an honest local comparison of cost, canals, duration, and pacing.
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
              <Image src="/speedboat_vs_houseboat.webp" alt="Speed boat racing across Vembanad Lake in Alleppey, Kerala" fill sizes="(max-width: 768px) 100vw, 800px" className="object-cover" priority />
            </div>

            <p className="text-xl text-gray-600 leading-relaxed font-medium border-l-4 border-emerald-500 pl-5 mb-10">
              Travellers often assume they have to pick only one. Before paying ₹10,000+ for an overnight barge, compare what a <strong>nimble private speed boat</strong> and a <strong>slow traditional kettuvallam</strong> actually deliver on the water.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-5">Head-to-Head Comparison</h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 mb-10">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="bg-gray-900 text-white">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Factor</th>
                    <th className="px-4 py-3 font-semibold">Private Speed Boat</th>
                    <th className="px-4 py-3 font-semibold">Houseboat (Kettuvallam)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {[
                    ["Duration", "10 min, 30 min, or 1 hour", "Day cruise (~5 hrs) or Overnight (~21 hrs)"],
                    ["Approximate Cost", "₹1,300 min – ₹5,000 (private boat)", "₹7,500 – ₹18,000+ (check category & AC)"],
                    ["Narrow Village Canals", "Yes — glides into tight Kainakary routes", "No — restricted to broad main channels"],
                    ["Meals Included", "No (easy dockside seafood stops)", "Yes — cooked Kerala lunch, tea & dinner"],
                    ["Distance Covered", "Up to 30 km in 1 hour", "Slow pace; anchors from 5:30 PM – 6 AM"],
                    ["Best For", "Day-trippers, thrill seekers, kids & photo safaris", "Slow stays, anniversaries & overnight comfort"],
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

            {[
              {
                title: "Choose a Speed Boat if…",
                color: "emerald",
                items: [
                  "You have limited time (even 30 minutes covers huge scenic variety)",
                  "You want to explore narrow village canals that big houseboats can't enter",
                  "You're travelling with kids or a group wanting an active, exciting ride",
                  "You're comparing budgets and prefer staying at a boutique lakeside homestay",
                  "You want flexible rain-window timing during monsoon months",
                ],
              },
              {
                title: "Choose a Houseboat if…",
                color: "blue",
                items: [
                  "You want to spend a full day or overnight floating on the backwaters",
                  "You're celebrating a honeymoon or anniversary and want slow relaxation",
                  "You want traditional Kerala meals cooked freshly onboard",
                  "You love waking up at sunrise surrounded by quiet water and mist",
                  "You don't mind sticking to the main broad channels of Punnamada & Vembanad",
                ],
              },
            ].map((section) => (
              <div key={section.title} className={`mb-8 p-6 rounded-2xl border ${section.color === "emerald" ? "bg-emerald-50 border-emerald-200" : "bg-blue-50 border-blue-200"}`}>
                <h2 className="text-xl font-bold text-gray-900 mb-4">{section.title}</h2>
                <ul className="space-y-2">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className={section.color === "emerald" ? "text-emerald-500" : "text-blue-500"}>✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="bg-gray-900 text-white rounded-2xl p-6 sm:p-8 mb-8">
              <h2 className="text-xl font-bold mb-3">💡 Our Honest Local Advice</h2>
              <p className="text-gray-300 leading-relaxed text-sm mb-3">
                If your schedule allows—<strong>do both</strong>. Take a 1-hour private speed boat ride at sunrise or before 12:00 PM houseboat check-in to explore Kainakary&apos;s tight village canals, then check onto your houseboat for slow afternoon tea and an overnight stay.
              </p>
              <p className="text-gray-300 leading-relaxed text-sm">
                Planning a romantic escape? Read our{" "}
                <Link href="/blog/alleppey-honeymoon-couples-guide" className="text-emerald-300 font-semibold underline">
                  Alleppey honeymoon &amp; couples guide
                </Link>{" "}
                or compare live rates in our{" "}
                <Link href="/blog/alleppey-houseboat-price-guide" className="text-emerald-300 font-semibold underline">
                  Alleppey houseboat price guide
                </Link>
                .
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
                <Link href="/blog/alleppey-honeymoon-couples-guide" className="p-4 rounded-xl border border-gray-200 hover:border-emerald-300 transition-colors text-sm font-medium text-gray-700 hover:text-emerald-700">
                  Honeymoon &amp; Couples Guide →
                </Link>
                <Link href="/blog/alleppey-before-houseboat-check-in-after-checkout" className="p-4 rounded-xl border border-gray-200 hover:border-emerald-300 transition-colors text-sm font-medium text-gray-700 hover:text-emerald-700">
                  Before Check-in &amp; After Checkout →
                </Link>
                <Link href="/blog/shikara-boat-vs-speed-boat-alleppey" className="p-4 rounded-xl border border-gray-200 hover:border-emerald-300 transition-colors text-sm font-medium text-gray-700 hover:text-emerald-700">
                  Shikara vs Speed Boat →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      <SubpageFooter />
    </main>
  );
}
