import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SubpageFooter from "@/components/SubpageFooter";
import { getWhatsAppUrl } from "@/lib/contact";

const pageUrl = "https://speedboatalleppey.com/blog/kayaking-in-alleppey-backwaters-guide";
const imageUrl = "https://speedboatalleppey.com/blog/kayaking-in-alleppey-backwaters-guide.webp";

export const metadata: Metadata = {
  title: "Kayaking in Alleppey Backwaters: Routes, Prices & Combo (2026–2027)",
  description:
    "Planning kayaking in Alleppey? Compare sunrise vs sunset routes, 2026–2027 prices (₹600–₹1,500), Kainakary micro-canals, safety tips, and how to pair kayaking with a speed boat.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Kayaking in Alleppey Backwaters: Routes, Prices & Combo (2026–2027)",
    description:
      "Complete guide to kayaking in Alleppey: best sunrise canals, transparent per-person rates, kayaking vs shikara vs speed boat comparison, and combo itineraries.",
    url: pageUrl,
    type: "article",
    publishedTime: "2026-12-08T00:00:00+05:30",
    modifiedTime: "2026-12-08T00:00:00+05:30",
    images: [
      {
        url: imageUrl,
        width: 1376,
        height: 768,
        alt: "Sunrise kayaking along a palm-lined Alleppey backwater canal with a white speed boat cruising in the wider lake channel ahead",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kayaking in Alleppey Backwaters: Routes, Prices & Combo (2026–2027)",
    description:
      "Sunrise kayaking routes, 2026–2027 prices, canal safety tips, and how to combine morning paddling with a private speed boat ride in Alleppey.",
    images: [imageUrl],
  },
};

const boatComparison = [
  [
    "Kayaking (2–3 hrs)",
    "₹600 – ₹1,500 / person",
    "4 – 8 km (narrow canals)",
    "Active paddling; zero engine noise",
    "Solo travellers, couples & fitness/nature lovers wanting quiet sunrise micro-canals.",
  ],
  [
    "Private Speed Boat (10 min – 1 hr)",
    "From ₹1,500 / boat (up to 6 pax)",
    "5 – 25+ km (lakes + canals)",
    "High-speed & breezy; zero physical effort",
    "Families, groups & time-conscious travellers wanting Punnamada Lake, Pathiramanal & Kainakary.",
  ],
  [
    "Shikara Boat (2–4 hrs)",
    "₹1,500 – ₹3,500 / boat",
    "6 – 12 km (mid-size canals)",
    "Slow shaded cruising; motorized",
    "Elderly travellers or groups wanting a shaded, relaxed sit-back ride.",
  ],
];

const sunriseVsSunset = [
  [
    "6:00 AM – 8:30 AM (Sunrise)",
    "Mirror-flat water, cool 23–26°C air, golden mist over paddy fields, and active village life (fisherfolk, toddy tappers, school ferries).",
    "Best overall choice for first-timers and photography.",
  ],
  [
    "4:00 PM – 6:00 PM (Sunset)",
    "Warm amber reflections on wider channels, cooler evening breeze, and dramatic sky colours before the 6:30 PM dusk curfew.",
    "Great if you arrive in Alleppey after midday.",
  ],
  [
    "11:00 AM – 3:00 PM (Midday)",
    "Direct overhead sun, 31–34°C humidity, and higher boat traffic on main junctions.",
    "Avoid for kayaking; book a shaded speed boat or indoor lunch instead.",
  ],
];

const comboPlan = [
  [
    "6:15 AM",
    "Sunrise Kayak in Narrow Village Canals",
    "Launch into quiet Kainakary or Pallathuruthy side canals where motorboats rarely enter. Enjoy 2 hours of birdwatching and calm paddling before the sun gets strong.",
  ],
  [
    "8:30 AM",
    "Riverside Kerala Breakfast",
    "Dry off and enjoy puttu-kadala, appam, or hot chai at a local canal-side café near Pallathuruthy or Finishing Point.",
  ],
  [
    "9:30 AM",
    "Private Speed Boat Sprint on Open Lakes",
    "Instead of exhausting your arms paddling 10+ km across open water, hop onto a private speed boat from Finishing Point to cover Punnamada Lake, the Nehru Trophy track, and Pathiramanal Island in 30–60 minutes.",
  ],
  [
    "11:00 AM",
    "Free for Lunch, Beach, or Onward Travel",
    "You experience both the quietest micro-canals and the widest lake views in a single morning without heatstroke or soreness.",
  ],
];

const faqs = [
  {
    question: "How much does kayaking in Alleppey cost in 2026–2027?",
    answer:
      "Guided sunrise or sunset kayaking in Alleppey typically costs ₹600 to ₹1,200 per person for a 2-hour group session, and ₹1,200 to ₹1,800 per person for a private guided tour. Prices generally include a sit-on-top single or tandem kayak, paddle, certified life jacket, dry bag, and a local guide.",
  },
  {
    question: "Do I need to know how to swim for kayaking in Alleppey?",
    answer:
      "No. Most operators provide stable, wide sit-on-top kayaks along with mandatory buoyancy-aid life jackets, and routes stick to calm, shallow backwater canals with minimal current. Always inform your guide if you are a non-swimmer so you are paired in a tandem kayak or kept close to the lead boat.",
  },
  {
    question: "What is the best time of day for kayaking in Alleppey?",
    answer:
      "Early morning between 6:00 AM and 8:30 AM is the best time for kayaking in Alleppey. The water is glassy, temperatures stay comfortable, motorboat wakes are minimal, and you see morning village routines along the banks. Sunset slots (4:00 PM – 6:00 PM) are the next best option.",
  },
  {
    question: "Should I book kayaking or a speed boat in Alleppey?",
    answer:
      "They deliver completely different experiences: kayaking is a slow, silent 2-hour workout ideal for narrow 3-metre village canals, while a private speed boat covers 10 to 25 km across open Punnamada Lake, Vembanad Lake, and Kainakary in 30 to 60 minutes with zero effort. Many active travellers do sunrise kayaking first and a short speed boat ride later the same morning.",
  },
  {
    question: "Is kayaking in Alleppey available during the monsoon (June to September)?",
    answer:
      "Yes, light-rain monsoon kayaking runs on sheltered inner village canals on most days, though operators pause or reschedule trips during heavy squalls or Kerala Maritime Board weather advisories. Carry quick-dry clothing and a waterproof phone pouch.",
  },
];

export default function KayakingInAlleppeyGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: "Kayaking in Alleppey Backwaters: Routes, Prices & Combo (2026–2027)",
        description: metadata.description,
        image: imageUrl,
        datePublished: "2026-12-08",
        dateModified: "2026-12-08",
        author: {
          "@type": "Organization",
          name: "Speed Boat Cruise Alleppey",
          url: "https://speedboatalleppey.com",
        },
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
          { "@type": "ListItem", position: 3, name: "Kayaking in Alleppey", item: pageUrl },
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
            <Link href="/" className="hover:text-white">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog" className="hover:text-white">Blog</Link>
            <span aria-hidden="true">/</span>
            <span className="text-white">Kayaking in Alleppey</span>
          </nav>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
            Activity & Canal Guide · Updated December 2026
          </p>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            Kayaking in Alleppey Backwaters: Sunrise Routes, Prices & Speed Boat Combo (2026–2027)
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-200">
            Want to paddle silently through narrow coconut-lined village canals at dawn? Here is everything you need to
            know about kayaking in Alleppey—real 2026–2027 prices, sunrise vs sunset slots, what to pack, and how to pair
            paddling with a private speed boat for open Vembanad Lake.
          </p>
          <p className="mt-5 text-sm text-gray-300">8 min read · Local backwater activity guide</p>
        </div>
      </header>

      <article className="py-12 sm:py-16">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6">
          <figure className="mb-12 overflow-hidden rounded-3xl bg-gray-100 shadow-xl">
            <Image
              src="/blog/kayaking-in-alleppey-backwaters-guide.webp"
              alt="Sunrise kayaking along a palm-lined Alleppey backwater canal with a white speed boat cruising in the wider lake channel ahead"
              width={1376}
              height={768}
              priority
              className="h-auto w-full"
            />
            <figcaption className="px-5 py-3 text-sm text-gray-500">
              Early morning is the sweet spot for kayaking narrow Alleppey canals before transitioning to open-lake speed boat routes.
            </figcaption>
          </figure>

          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-emerald-700">
            <p className="lead text-xl text-gray-700">
              <strong>Kayaking in Alleppey</strong> lets you slip into tiny Kuttanad micro-canals—often barely three
              metres wide—that large houseboats can never enter. Most guided sunrise trips run{" "}
              <strong>2 to 3 hours</strong> between 6:00 AM and 8:30 AM and cost <strong>₹600–₹1,500 per person</strong>.
            </p>

            <div className="not-prose my-10 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <h2 className="text-xl font-bold text-emerald-950">Quick decision summary</h2>
              <ul className="mt-4 space-y-2 text-emerald-950">
                <li><strong>Best time slot:</strong> 6:00 AM – 8:30 AM sunrise (cool air, mirror-flat water, zero wake).</li>
                <li><strong>Typical cost:</strong> ₹600–₹1,200/person (group) or ₹1,200–₹1,800/person (private guide).</li>
                <li><strong>Best canal zones:</strong> Kainakary, Pallathuruthy, and Nedumudy inner village waterways.</li>
                <li><strong>Smartest half-day upgrade:</strong> Paddle narrow canals at dawn, then take a 30–60 min{" "}
                  <Link href="/blog/alleppey-speed-boat-routes-guide" className="font-semibold underline">
                    private speed boat
                  </Link>{" "}
                  across Punnamada &amp; Vembanad Lake without wearing out your arms.
                </li>
              </ul>
            </div>

            <h2>Kayaking vs Speed Boat vs Shikara in Alleppey</h2>
            <p>
              Travellers often ask whether they should book a kayak, a{" "}
              <Link href="/blog/shikara-boat-vs-speed-boat-alleppey">shikara</Link>, or a speed boat. Because each boat
              type accesses different parts of the backwaters, comparing distance, effort, and cost makes the choice
              clear:
            </p>
          </div>

          <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-gray-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Boat Type</th>
                  <th className="px-4 py-3 font-semibold">2026–2027 Cost</th>
                  <th className="px-4 py-3 font-semibold">Range</th>
                  <th className="px-4 py-3 font-semibold">Experience</th>
                  <th className="px-4 py-3 font-semibold">Best For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {boatComparison.map((row) => (
                  <tr key={row[0]} className="odd:bg-white even:bg-gray-50">
                    {row.map((cell, index) => (
                      <td key={`${row[0]}-${index}`} className={`px-4 py-3 ${index === 0 ? "font-semibold text-gray-900" : "text-gray-700"}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-emerald-700">
            <h2>Best Kayaking Routes in Alleppey</h2>
            <p>
              While houseboats stick to wide shipping channels like Punnamada Lake and the Alappuzha–Changanassery canal,
              kayaks thrive in shaded side-canals lined with coconut palms, kingfishers, and sub-sea-level paddy bunds:
            </p>
            <ul>
              <li>
                <strong>Pallathuruthy &amp; Nedumudy Canals:</strong> Located 15–20 minutes south of Alleppey town, this
                is the most popular starting zone for sunrise kayaking. Calm, narrow waterways wind past local homes,
                small chapels, and toddy-tapping groves.
              </li>
              <li>
                <strong>Kainakary Village Micro-Canals:</strong> Deep inside Kuttanad&apos;s agricultural belt, kayaks
                glide beside emerald rice fields sitting below sea level. (Want to explore Kainakary without paddling?
                See our{" "}
                <Link href="/blog/kainakary-village-canal-speed-boat-tour">Kainakary village speed boat guide</Link>.)
              </li>
              <li>
                <strong>Muhamma &amp; Kumarakom Fringe:</strong> Better suited for birdwatchers staying near{" "}
                <Link href="/blog/pathiramanal-island-alleppey-boat-guide">Pathiramanal Island</Link>, though open
                Vembanad Lake crossings can get choppy after 9:30 AM.
              </li>
            </ul>

            <h2>Sunrise vs Sunset Kayaking: Which Slot Should You Pick?</h2>
            <p>
              Timing makes or breaks a kayaking trip in Kerala&apos;s humid tropical climate. Here is how the three
              daily windows compare:
            </p>
          </div>

          <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-emerald-950 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Time Slot</th>
                  <th className="px-4 py-3 font-semibold">Water &amp; Weather Conditions</th>
                  <th className="px-4 py-3 font-semibold">Verdict</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {sunriseVsSunset.map((row) => (
                  <tr key={row[0]} className="odd:bg-white even:bg-gray-50">
                    {row.map((cell, index) => (
                      <td key={`${row[0]}-${index}`} className={`px-4 py-3 ${index === 0 ? "font-semibold text-gray-900" : "text-gray-700"}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-emerald-700">
            <h2>2026–2027 Alleppey Kayaking Prices &amp; What to Pack</h2>
            <p>
              Standard 2-hour guided group sessions cost <strong>₹600–₹1,200 per person</strong>, while private
              2–3 hour guided tours run <strong>₹1,200–₹1,800 per person</strong>. Tandem (2-seater) kayaks are the most
              common and forgiving for beginners, while single-seater kayaks are available for experienced paddlers.
            </p>
            <ul>
              <li><strong>Included by reputable operators:</strong> Buoyancy life jacket, single/tandem kayak, paddle, dry bag for phones, and a local canal guide.</li>
              <li><strong>What to wear:</strong> Quick-dry shorts or athletic wear, water shoes or strapped sandals, sunglasses with a strap, and a cap.</li>
              <li><strong>What to bring:</strong> Reef-safe sunscreen, 1 litre of drinking water, and a waterproof phone pouch.</li>
            </ul>

            <h2>How to Combine Sunrise Kayaking with a Private Speed Boat</h2>
            <p>
              Kayaking is unbeatable for silent narrow canals, but paddling across wide open stretches like Punnamada
              Lake or Vembanad Lake under the mid-morning sun is tiring and slow. The smartest way to see{" "}
              <em>both</em> sides of Alleppey in one morning is a two-part combo:
            </p>
          </div>

          <div className="my-10 overflow-hidden rounded-2xl border border-gray-200">
            {comboPlan.map(([time, title, detail], index) => (
              <div
                key={time}
                className={`grid gap-2 p-5 sm:grid-cols-[110px_1fr] ${
                  index !== comboPlan.length - 1 ? "border-b border-gray-200" : ""
                }`}
              >
                <p className="font-bold text-emerald-700">{time}</p>
                <div>
                  <h3 className="font-bold text-gray-950">{title}</h3>
                  <p className="mt-1 leading-relaxed text-gray-600">{detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-emerald-700">
            <p>
              If you are travelling with kids, seniors, or anyone who prefers not to paddle for two hours, you can skip
              kayaking altogether and book a{" "}
              <Link href="/blog/alleppey-speed-boat-safety-guide">safe, life-jacket-equipped private speed boat</Link>{" "}
              directly from Finishing Point—check our{" "}
              <Link href="/blog/alleppey-speed-boat-cost-price-guide-2026">2026 speed boat price guide</Link> for
              transparent per-boat rates.
            </p>

            <h2>Frequently asked questions</h2>
            {faqs.map((faq) => (
              <section key={faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </section>
            ))}
          </div>

          <aside className="mt-12 rounded-3xl bg-gradient-to-br from-emerald-900 to-gray-950 p-7 text-white sm:p-10">
            <p className="text-sm font-bold uppercase tracking-widest text-emerald-300">
              Complete your backwater morning
            </p>
            <h2 className="mt-3 text-3xl font-bold">Pair your morning with a private speed boat ride</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-emerald-50">
              Finished your sunrise kayak or skipping the paddle? Hop on a 10-minute, 30-minute, or 1-hour private speed
              boat from Finishing Point to explore Punnamada Lake, Kainakary canals, and Pathiramanal Island.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl("Hi! I'm planning a morning in Alleppey and want to book a private speed boat ride.")}
                className="rounded-full bg-emerald-400 px-6 py-3 font-bold text-emerald-950 transition hover:bg-emerald-300"
              >
                Book speed boat on WhatsApp
              </a>
              <Link
                href="/blog/alleppey-speed-boat-cost-price-guide-2026"
                className="rounded-full border border-emerald-400 px-6 py-3 font-bold text-white transition hover:bg-white/10"
              >
                View speed boat rates
              </Link>
            </div>
          </aside>

          <div className="mt-12 border-t border-gray-200 pt-8">
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-gray-500">Continue planning</p>
            <div className="grid gap-4 sm:grid-cols-3">
              <Link
                href="/blog/kainakary-village-canal-speed-boat-tour"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                Kainakary village canals →
              </Link>
              <Link
                href="/blog/best-time-of-day-speed-boat-alleppey"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                Morning vs sunset boat times →
              </Link>
              <Link
                href="/blog/how-to-book-speed-boat-alleppey"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                Jetty arrival &amp; booking tips →
              </Link>
            </div>
          </div>
        </div>
      </article>

      <SubpageFooter />
    </main>
  );
}
