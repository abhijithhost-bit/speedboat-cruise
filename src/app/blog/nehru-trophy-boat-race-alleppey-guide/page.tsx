import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SubpageFooter from "@/components/SubpageFooter";
import { getWhatsAppUrl } from "@/lib/contact";

const pageUrl = "https://speedboatalleppey.com/blog/nehru-trophy-boat-race-alleppey-guide";
const imageUrl = "https://speedboatalleppey.com/blog/nehru-trophy-boat-race-alleppey-guide.webp";

export const metadata: Metadata = {
  title: "Nehru Trophy Boat Race Alleppey: Dates, Tickets & Guide (2026–2027)",
  description:
    "Planning for the Nehru Trophy Boat Race in Alleppey? Get Punnamada Lake race dates, ticket pavilion prices, snake boat (Chundan Vallam) categories, and race-day tips.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Nehru Trophy Boat Race Alleppey: Dates, Tickets & Guide (2026–2027)",
    description:
      "Complete local guide to Alleppey's iconic Vallam Kali snake boat race: August schedule, ticket tiers, best viewing stands, and how to cruise the race track year-round.",
    url: pageUrl,
    type: "article",
    publishedTime: "2026-12-10T00:00:00+05:30",
    modifiedTime: "2026-12-10T00:00:00+05:30",
    images: [
      {
        url: imageUrl,
        width: 1376,
        height: 768,
        alt: "Two traditional wooden Chundan Vallam snake boats racing side by side with synchronized rowers on Punnamada Lake during the Nehru Trophy Boat Race in Alleppey",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nehru Trophy Boat Race Alleppey: Dates, Tickets & Guide (2026–2027)",
    description:
      "Everything you need to know about the Alleppey Snake Boat Race: Punnamada Lake venue, ticket categories, timings, and off-season speed boat rides on the track.",
    images: [imageUrl],
  },
};

const boatCategories = [
  [
    "Chundan Vallam (Snake Boats)",
    "100 – 140 ft",
    "90 – 120 rowers + helmsmen",
    "The marquee championship race—massive wooden war-canoes whose curved sterns resemble a cobra hood.",
  ],
  [
    "Churulan Vallam",
    "50 – 65 ft",
    "30 – 40 rowers",
    "Sleek, curled-prow boats known for fast acceleration and tight sprint heats.",
  ],
  [
    "Iruttukuthi Vallam",
    "60 – 75 ft",
    "45 – 55 rowers",
    "Historic dark-wood racing canoes featuring both men's and women's competitive divisions.",
  ],
  [
    "Odi Vallam & Veppu Vallam",
    "55 – 80 ft",
    "35 – 60 rowers",
    "Traditional Kuttanad supply boats adapted for high-cadence rhythmic sprint heats.",
  ],
  [
    "Thekkanody (Women's Exhibition)",
    "45 – 55 ft",
    "25 – 35 rowers",
    "Dedicated women's boat club heats showcasing synchronized Vanchipattu (boat song) rowing.",
  ],
];

const ticketTiers = [
  [
    "Tourist Gold / Rose Pavilion",
    "₹2,500 – ₹3,500",
    "Covered seating near the finishing line on the Punnamada Finishing Point pavilion; best photo angle.",
  ],
  [
    "Tourist Silver Pavilion",
    "₹1,500 – ₹2,000",
    "Shaded gallery seating with clear sightlines of the final 300-metre sprint.",
  ],
  [
    "Victory Lane / Wooden Gallery",
    "₹500 – ₹1,000",
    "Open-air tiered stands along the track; lively local atmosphere—bring a cap and rain poncho.",
  ],
  [
    "Lawn / Standing Enclosure",
    "₹100 – ₹300",
    "Budget entry along the embankment; arrive by 10:30 AM to secure a front-row rail spot.",
  ],
];

const raceDayTimeline = [
  [
    "10:00 AM",
    "Reach Finishing Point & Clear Security",
    "Road closures around Alleppey town start early. Walk or take an auto-rickshaw to the Punnamada gate before crowds peak.",
  ],
  [
    "11:00 AM",
    "Morning Heats & Practice Sprints",
    "Smaller boat categories (Iruttukuthi, Churulan, Veppu) kick off the qualifying heats along the 1.4 km track.",
  ],
  [
    "2:00 PM",
    "Inaugural Ceremonial March-Past (Jalasancharam)",
    "All participating snake boats parade together in formation accompanied by traditional chenda melam percussion and Vanchipattu songs.",
  ],
  [
    "3:00 PM – 5:15 PM",
    "Chundan Vallam Heats & Grand Finale",
    "The main snake boat races run in four-lane heats, culminating in the championship final as the sun dips over Vembanad Lake.",
  ],
];

const faqs = [
  {
    question: "When is the Nehru Trophy Boat Race held in Alleppey?",
    answer:
      "The Nehru Trophy Boat Race (NTBR) is traditionally held on the second Saturday of August every year at Punnamada Lake in Alleppey, coinciding with Kerala's monsoon harvest season ahead of Onam. Exact annual dates are announced by the Nehru Trophy Boat Race Society and Kerala Tourism each summer.",
  },
  {
    question: "Where is the Nehru Trophy Boat Race venue and how do I reach it?",
    answer:
      "The race takes place on the 1.4 km straight track at Punnamada Lake, right beside Finishing Point in Alappuzha (about 3.5 km from Alappuzha Railway Station and 85 km from Cochin International Airport). On race day, private vehicles are parked outside the town cordon, so plan to walk the last 1 km or hire a local auto.",
  },
  {
    question: "How much do Nehru Trophy Boat Race tickets cost and where should I buy them?",
    answer:
      "Official tickets range from ₹100–₹300 for standing lawn enclosures up to ₹1,500–₹3,500 for shaded Tourist Silver and Gold pavilions near the finishing line. Always purchase through the official NTBR website, Kerala Tourism counters, or authorised district collectorate desks—avoid street resellers.",
  },
  {
    question: "Can I see snake boats or experience the Punnamada race track outside August?",
    answer:
      "Yes. While the main race happens once a year in August, the 1.4 km Punnamada Lake race track is open year-round—and local boat clubs often practise in nearby Kainakary and Pallathuruthy canals during July–September. Outside race day, you can cruise the exact finishing straight anytime on a private speed boat from Finishing Point.",
  },
  {
    question: "Is watching from a houseboat or tourist boat allowed on race day?",
    answer:
      "Houseboats and private tourist boats are strictly barred from entering the cordoned 1.4 km race lanes during active heats, and Kerala Maritime Board enforces anchoring zones well outside the track. For unobstructed views of the photo-finish, a pavilion seat on shore is much better than a distant anchored boat.",
  },
];

export default function NehruTrophyBoatRaceGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: "Nehru Trophy Boat Race Alleppey: Dates, Tickets & Guide (2026–2027)",
        description: metadata.description,
        image: imageUrl,
        datePublished: "2026-12-10",
        dateModified: "2026-12-10",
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
          { "@type": "ListItem", position: 3, name: "Nehru Trophy Boat Race Alleppey", item: pageUrl },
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
            <span className="text-white">Nehru Trophy Boat Race</span>
          </nav>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
            Festivals &amp; Heritage · Updated December 2026
          </p>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            Nehru Trophy Boat Race Alleppey: Dates, Tickets &amp; Local Guide (2026–2027)
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-200">
            Every August, more than a hundred thousand spectators gather along Punnamada Lake for Kerala&apos;s
            fiercest backwater spectacle—the Nehru Trophy Snake Boat Race (<em>Vallam Kali</em>). Here is everything
            you need to plan race day, pick the right pavilion, and experience the track even outside race week.
          </p>
          <p className="mt-5 text-sm text-gray-300">9 min read · Alleppey festival &amp; travel guide</p>
        </div>
      </header>

      <article className="py-12 sm:py-16">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6">
          <figure className="mb-12 overflow-hidden rounded-3xl bg-gray-100 shadow-xl">
            <Image
              src="/blog/nehru-trophy-boat-race-alleppey-guide.webp"
              alt="Two traditional wooden Chundan Vallam snake boats racing side by side with synchronized rowers on Punnamada Lake during the Nehru Trophy Boat Race in Alleppey"
              width={1376}
              height={768}
              priority
              className="h-auto w-full"
            />
            <figcaption className="px-5 py-3 text-sm text-gray-500">
              Synchronized Chundan Vallam crews powering down the 1.4 km Punnamada Lake course in Alleppey, Kerala.
            </figcaption>
          </figure>

          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-emerald-700">
            <p className="lead text-xl text-gray-700">
              <strong>The Nehru Trophy Boat Race (NTBR) is the undisputed Olympics of Kerala&apos;s backwaters.</strong>{" "}
              Named after India&apos;s first Prime Minister, Jawaharlal Nehru—who famously leaped aboard a winning snake
              boat in 1952 and later donated the silver trophy—the race pits 120-foot wooden{" "}
              <em>Chundan Vallams</em> against each other in thunderous four-lane sprints across{" "}
              <strong>Punnamada Lake</strong>.
            </p>

            <div className="not-prose my-10 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <h2 className="text-xl font-bold text-emerald-950">Nehru Trophy Boat Race at a glance</h2>
              <ul className="mt-4 space-y-2 text-emerald-950">
                <li><strong>When:</strong> Second Saturday of August every year (monsoon/pre-Onam season).</li>
                <li><strong>Where:</strong> Punnamada Lake Finishing Point, Alleppey (1.4 km straight race track).</li>
                <li><strong>Main attraction:</strong> 100+ rower <em>Chundan Vallam</em> (snake boat) championship finals from 3:00 PM.</li>
                <li><strong>Visiting another month?</strong> You can still sprint the exact{" "}
                  <Link href="/blog/punnamada-lake-speed-boat-ride-alleppey" className="font-semibold underline">
                    Punnamada Lake race track on a private speed boat
                  </Link>{" "}
                  any day of the year.
                </li>
              </ul>
            </div>

            <h2>The 5 Boat Categories You Will See Race</h2>
            <p>
              While the giant <em>Chundan Vallams</em> steal the headlines, the Nehru Trophy regatta actually features
              multiple traditional Kuttanad boat classes competing from late morning through sunset:
            </p>
          </div>

          <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-gray-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Boat Category</th>
                  <th className="px-4 py-3 font-semibold">Length</th>
                  <th className="px-4 py-3 font-semibold">Crew Size</th>
                  <th className="px-4 py-3 font-semibold">What Makes It Special</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {boatCategories.map((row) => (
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
            <h2>Ticket Categories &amp; Best Viewing Stands</h2>
            <p>
              Choosing the right stand makes a huge difference—August in Alleppey brings brief tropical rain showers and
              intense midday humidity, and the best action happens in the final 300 metres before the finishing pavilion:
            </p>
          </div>

          <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-emerald-950 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Stand / Pavilion</th>
                  <th className="px-4 py-3 font-semibold">Typical Price</th>
                  <th className="px-4 py-3 font-semibold">View &amp; Comfort</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {ticketTiers.map((row) => (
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
            <h2>Race-Day Schedule &amp; Local Survival Tips</h2>
            <p>
              More than 100,000 fans converge on Alleppey town on race Saturday. Following this local timeline keeps you
              ahead of traffic bottlenecks and ensures a comfortable view:
            </p>
          </div>

          <div className="my-10 overflow-hidden rounded-2xl border border-gray-200">
            {raceDayTimeline.map(([time, title, detail], index) => (
              <div
                key={time}
                className={`grid gap-2 p-5 sm:grid-cols-[130px_1fr] ${
                  index !== raceDayTimeline.length - 1 ? "border-b border-gray-200" : ""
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
            <ul>
              <li>
                <strong>Pack light &amp; waterproof:</strong> Bring a compact rain poncho (umbrellas block views in
                stands), a waterproof phone pouch, cash/UPI for snacks, and sunscreen.
              </li>
              <li>
                <strong>Book Alleppey stays 6–8 weeks early:</strong> Resorts around Punnamada and Finishing Point sell
                out by June; alternatively, stay near{" "}
                <Link href="/blog/alleppey-beach-vs-marari-beach-guide">Marari Beach</Link> and take an early cab into
                town.
              </li>
              <li>
                <strong>Arriving from Kochi?</strong> Check our{" "}
                <Link href="/blog/how-to-reach-alleppey-from-kochi">Kochi to Alleppey route guide</Link>—on race morning,
                taking the train to Alappuzha (ALLP) avoids NH66 festival traffic.
              </li>
            </ul>

            <h2>Visiting Outside August? Cruise the Race Track Year-Round</h2>
            <p>
              If your Kerala trip falls between September and May, you don&apos;t have to miss Punnamada&apos;s boat-race
              legacy. The permanent starting gates, finishing pavilion, and 1.4 km race channel sit right beside
              Finishing Point. Booking a{" "}
              <Link href="/blog/alleppey-speed-boat-cost-price-guide-2026">private speed boat ride</Link> lets you glide
              or sprint down the exact same water lane—and continue straight into{" "}
              <Link href="/blog/kainakary-village-canal-speed-boat-tour">Kainakary&apos;s village canals</Link>, where
              several champion boat clubs store and maintain their <em>Chundan Vallams</em> in thatched waterside sheds.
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
              Experience Punnamada Lake anytime
            </p>
            <h2 className="mt-3 text-3xl font-bold">Ride the Nehru Trophy track by private speed boat</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-emerald-50">
              Depart directly from Finishing Point—the official heart of Punnamada Lake—for a 10-minute race-track
              sprint, a 30-minute lake cruise, or a 1-hour Kainakary canal tour with local captains.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl("Hi! I'm visiting Alleppey and want to book a private speed boat ride on Punnamada Lake.")}
                className="rounded-full bg-emerald-400 px-6 py-3 font-bold text-emerald-950 transition hover:bg-emerald-300"
              >
                Book on WhatsApp
              </a>
              <Link
                href="/blog/how-to-book-speed-boat-alleppey"
                className="rounded-full border border-emerald-400 px-6 py-3 font-bold text-white transition hover:bg-white/10"
              >
                Jetty arrival &amp; booking tips
              </Link>
            </div>
          </aside>

          <div className="mt-12 border-t border-gray-200 pt-8">
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-gray-500">Continue planning</p>
            <div className="grid gap-4 sm:grid-cols-3">
              <Link
                href="/blog/punnamada-lake-speed-boat-ride-alleppey"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                Punnamada speed boat sprint →
              </Link>
              <Link
                href="/blog/best-time-to-visit-alleppey-backwaters"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                Best time to visit Alleppey →
              </Link>
              <Link
                href="/blog/alleppey-1-day-trip-itinerary"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                Alleppey 1-day itinerary →
              </Link>
            </div>
          </div>
        </div>
      </article>

      <SubpageFooter />
    </main>
  );
}
