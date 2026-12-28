import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SubpageFooter from "@/components/SubpageFooter";
import { getWhatsAppUrl } from "@/lib/contact";

const pageUrl = "https://speedboatalleppey.com/blog/thekkady-to-alleppey-distance-route-guide";
const imageUrl = "https://speedboatalleppey.com/blog/thekkady-to-alleppey-distance-route-guide.jpg";

export const metadata: Metadata = {
  title: "Thekkady to Alleppey: Distance, Route, Cab & Bus Guide (2026–2027)",
  description:
    "Travelling from Thekkady (Kumily) to Alleppey? Compare distance (140–150 km), NH 183 KK Road & AC Road routes, cab fares, KSRTC buses, and afternoon speed boat slots.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Thekkady to Alleppey: Distance, Best Route, Cab & Bus Guide (2026–2027)",
    description:
      "Complete hills-to-backwaters guide from Thekkady to Alleppey: NH 183 KK Road driving times, Vagamon detour, taxi & KSRTC bus fares, Kottayam rail/ferry tips, and afternoon boat slots.",
    url: pageUrl,
    type: "article",
    publishedTime: "2026-12-14T00:00:00+05:30",
    modifiedTime: "2026-12-14T00:00:00+05:30",
    images: [
      {
        url: imageUrl,
        width: 1344,
        height: 756,
        alt: "Private white speed boat gliding across calm emerald-green Alleppey backwater canals lined with coconut palms in warm afternoon light with misty Western Ghats hills on the horizon",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Thekkady to Alleppey: Distance, Route, Cab & Bus Guide (2026–2027)",
    description:
      "Compare Thekkady to Alleppey routes, taxi & KSRTC bus fares, why there is no direct train from Kumily, and how to catch a sunset speed boat on arrival.",
    images: [imageUrl],
  },
};

const routeComparison = [
  [
    "NH 183 (KK Road) + AC Road (Recommended)",
    "~140 km",
    "4 – 4.5 hours",
    "Kumily → Vandiperiyar → Peermade → Mundakayam → Kanjirappally → Changanassery → Alleppey",
    "Fastest all-weather corridor with newly elevated AC Road flyovers across Kuttanad paddy fields.",
  ],
  [
    "Via Vagamon & Pala (Scenic Meadow Detour)",
    "~155 km",
    "4.5 – 5.5 hours",
    "Kumily → Elappara → Vagamon → Erattupetta → Pala → Kottayam → Alleppey",
    "Ideal if you want rolling tea meadows and pine-valley viewpoints before descending to the plains.",
  ],
  [
    "Via Pathanamthitta & Thiruvalla (Southern Route)",
    "~150 km",
    "4.5 – 5 hours",
    "Kumily → Vandiperiyar → Ranni → Thiruvalla → Ambalapuzha → Alleppey",
    "Useful if you are stopping at temples in Thiruvalla or staying near southern Alappuzha / Marari.",
  ],
];

const transportModes = [
  [
    "Private Cab / Taxi (One-Way)",
    "₹2,500 – ₹4,500",
    "4 – 4.5 hours",
    "Door-to-door pickup from your Thekkady resort straight to Finishing Point jetty or your Alleppey stay.",
    "Families, couples, and groups with luggage.",
  ],
  [
    "KSRTC Bus (via Kottayam / Thiruvalla)",
    "₹270 – ₹400",
    "5 – 6 hours",
    "Frequent Fast Passenger / Super Fast buses from Kumily to Kottayam, then a short connecting bus or train to Alleppey.",
    "Solo travelers and budget backpackers.",
  ],
  [
    "Bus + SWTD Ferry Combo (via Kottayam)",
    "₹200 – ₹320",
    "6 – 7 hours",
    "Take a morning KSRTC bus from Kumily to Kottayam, then board the public SWTD boat through Vembanad canals to Alleppey.",
    "Slow-travel enthusiasts with light daypacks.",
  ],
  [
    "Train (Only from Kottayam / Changanassery)",
    "₹50 – ₹250 (rail leg)",
    "1 hr rail + 3 hr road",
    "Thekkady has no railway station; you must road-transfer ~105 km to Kottayam (KTYM) or Changanassery (CGY) first.",
    "Travelers connecting onward toward Ernakulam or Varkala.",
  ],
];

const faqs = [
  {
    question: "What is the distance from Thekkady to Alleppey by road?",
    answer:
      "Thekkady (Kumily) to Alleppey (Alappuzha) is roughly 140 to 150 km by road depending on whether you take the direct NH 183 KK Road via Mundakayam and Changanassery (~140 km) or detour through Vagamon (~155 km). Expect 4 to 5 hours of driving time.",
  },
  {
    question: "Is there a direct train from Thekkady to Alleppey?",
    answer:
      "No. Thekkady and Kumily lie high in the Cardamom Hills and have no railway station. The nearest major railheads are Kottayam (about 105 km from Thekkady) and Changanassery. Since Alleppey is only 35–45 km past Kottayam and Changanassery, continuing straight by cab or bus is usually faster than switching to a train.",
  },
  {
    question: "Are there direct KSRTC buses from Thekkady (Kumily) to Alleppey?",
    answer:
      "Direct Kumily–Alleppey KSRTC buses are limited and infrequent. Most budget travelers take one of the frequent KSRTC buses from Kumily bus stand to Kottayam or Thiruvalla (around 3 to 3.5 hours), then hop onto a connecting bus to Alappuzha (another 1 to 1.5 hours).",
  },
  {
    question: "What is the best time to leave Thekkady for Alleppey?",
    answer:
      "Departing Thekkady between 8:00 AM and 9:00 AM is ideal. You clear the winding Peermade–Mundakayam ghat bends in bright morning light, cross Kuttanad's scenic AC Road around midday, and reach Alleppey between 12:30 PM and 1:30 PM—leaving plenty of time for lunch and an afternoon or sunset speed boat cruise.",
  },
  {
    question: "Can I do a backwater boat ride on the same afternoon I arrive from Thekkady?",
    answer:
      "Yes! While overnight houseboats lock into 12:00 PM check-ins, private speed boats at Finishing Point jetty run continuously until 6:30 PM. You can easily arrive at 1:30 PM, check into your homestay or resort, and enjoy a 30-minute or 1-hour golden-hour canal cruise between 4:00 PM and 6:00 PM.",
  },
];

export default function ThekkadyToAlleppeyRouteGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: "Thekkady to Alleppey: Distance, Best Route, Cab & Bus Guide (2026–2027)",
        description: metadata.description,
        image: imageUrl,
        datePublished: "2026-12-14",
        dateModified: "2026-12-14",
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
          { "@type": "ListItem", position: 3, name: "Thekkady to Alleppey Guide", item: pageUrl },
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
            <span className="text-white">Thekkady to Alleppey</span>
          </nav>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
            Route Guide · Updated December 2026
          </p>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            Thekkady to Alleppey: Distance, Best Route, Cab &amp; Bus Guide (2026–2027)
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-200">
            Descending from Periyar&apos;s spice-scented Cardamom Hills to the palm-lined canals of Alleppey is one of
            Kerala&apos;s smoothest transitions—covering 140–150 km in 4 to 5 hours along the historic KK Road and
            Kuttanad&apos;s elevated AC Road.
          </p>
          <p className="mt-5 text-sm text-gray-300">8 min read · Local route, fare &amp; arrival guide</p>
        </div>
      </header>

      <article className="py-12 sm:py-16">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6">
          <figure className="mb-12 overflow-hidden rounded-3xl bg-gray-100 shadow-xl">
            <Image
              src="/blog/thekkady-to-alleppey-distance-route-guide.jpg"
              alt="Private white speed boat gliding across calm emerald-green Alleppey backwater canals lined with coconut palms in warm afternoon light with misty Western Ghats hills on the horizon"
              width={1344}
              height={756}
              priority
              className="h-auto w-full"
            />
            <figcaption className="px-5 py-3 text-sm text-gray-500">
              From Periyar&apos;s Western Ghats hills to Finishing Point&apos;s calm afternoon backwaters in half a day&apos;s drive.
            </figcaption>
          </figure>

          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-emerald-700">
            <p className="lead text-xl text-gray-700">
              <strong>Thekkady (Kumily) to Alleppey is the centerpiece leg of the classic Kerala circuit.</strong>{" "}
              Unlike the steeper, hair-pin-heavy descent from{" "}
              <Link href="/blog/munnar-to-alleppey-distance-route-guide">Munnar to Alleppey</Link>, the drive down from
              Thekkady along NH 183 (the Kottayam–Kumily Road) is wider, gentler, and noticeably faster—bringing you from
              misty spice estates to sea-level rice paddies before lunch.
            </p>

            <div className="not-prose my-10 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <h2 className="text-xl font-bold text-emerald-950">Quick answer: Thekkady to Alleppey at a glance</h2>
              <ul className="mt-4 space-y-2 text-emerald-950">
                <li><strong>Road Distance:</strong> ~140 km via NH 183 &amp; AC Road (150–155 km via Vagamon or Pathanamthitta).</li>
                <li><strong>Travel Time:</strong> 4 to 4.5 hours by private cab; 5 to 6 hours by KSRTC bus (with a Kottayam/Thiruvalla change).</li>
                <li><strong>One-Way Cab Fare:</strong> ₹2,500–₹3,500 (sedan) | ₹3,300–₹4,500 (SUV/Innova).</li>
                <li><strong>Direct Train:</strong> None—nearest railway stations are Kottayam (~105 km from Thekkady) and Changanassery.</li>
              </ul>
            </div>

            <h2>The 3 Best Road Routes from Thekkady to Alleppey</h2>
            <p>
              Whether you are hiring a private car from Kumily or self-driving toward the backwaters, these three routes
              connect Periyar Tiger Reserve to Alappuzha:
            </p>
          </div>

          <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-gray-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Route</th>
                  <th className="px-4 py-3 font-semibold">Distance</th>
                  <th className="px-4 py-3 font-semibold">Drive Time</th>
                  <th className="px-4 py-3 font-semibold">Key Towns</th>
                  <th className="px-4 py-3 font-semibold">Why Choose It</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {routeComparison.map((row) => (
                  <tr key={row[0]} className="odd:bg-white even:bg-gray-50">
                    {row.map((cell, index) => (
                      <td
                        key={`${row[0]}-${index}`}
                        className={`px-4 py-3 ${index === 0 ? "font-semibold text-gray-900" : "text-gray-700"}`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-emerald-700">
            <h3>1. NH 183 (KK Road) + AC Road — Best Overall Route (~140 km)</h3>
            <p>
              For 90% of travelers, the standard Kottayam–Kumily Road (NH 183) is unbeatable. Leaving Kumily, you wind
              past tea gardens in Vandiperiyar, Peermade, and Kuttikkanam before dropping through the rubber estates of
              Mundakayam and Kanjirappally. At Changanassery, you turn west onto the iconic{" "}
              <strong>Alappuzha–Changanassery (AC) Road</strong>, which cuts straight across Kuttanad&apos;s below-sea-level
              paddy fields. Thanks to newly elevated flyovers along the AC Road, monsoon waterlogging delays are far
              rarer than in the past, and you land directly near Kidangamparambu and{" "}
              <Link href="/blog/how-to-book-speed-boat-alleppey">Finishing Point jetty</Link>.
            </p>

            <h3>2. The Vagamon Tea-Meadow Detour (~155 km)</h3>
            <p>
              If you aren&apos;t rushing for a noon check-in, turn north at Elappara toward <strong>Vagamon</strong>.
              You&apos;ll trade about 45–60 extra minutes for sweeping green meadows, pine forests, and hairpin views
              before descending via Erattupetta and Pala into Kottayam and onto Alleppey.
            </p>

            <h3>3. Via Pathanamthitta &amp; Thiruvalla (~150 km)</h3>
            <p>
              During peak Sabarimala pilgrimage months (November–January), NH 183 around Mundakayam and Erumely can see
              heavy pilgrim traffic. Taking the Ranni–Thiruvalla–Ambalapuzha corridor—or checking live traffic at
              Kanjirappally—helps if you are heading straight to coastal stays listed in our{" "}
              <Link href="/blog/where-to-stay-in-alleppey-guide">where to stay in Alleppey</Link> guide.
            </p>

            <h2>Cab, KSRTC Bus &amp; Train Options Compared</h2>
            <p>
              Since Kumily sits at ~900 meters elevation with no rail link, choosing between a private cab and public
              transport comes down to luggage, group size, and whether you want to catch a boat the same afternoon:
            </p>
          </div>

          <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-gray-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Transport Mode</th>
                  <th className="px-4 py-3 font-semibold">2026–2027 Fare</th>
                  <th className="px-4 py-3 font-semibold">Total Time</th>
                  <th className="px-4 py-3 font-semibold">How It Works</th>
                  <th className="px-4 py-3 font-semibold">Best For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {transportModes.map((row) => (
                  <tr key={row[0]} className="odd:bg-white even:bg-gray-50">
                    {row.map((cell, index) => (
                      <td
                        key={`${row[0]}-${index}`}
                        className={`px-4 py-3 ${index === 0 ? "font-semibold text-gray-900" : "text-gray-700"}`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-emerald-700">
            <h2>Best Scenic Stops Between Thekkady and Alleppey</h2>
            <ul>
              <li>
                <strong>Spice Gardens near Kumily &amp; Vandiperiyar:</strong> Stretch your legs in the first 30 minutes
                for cardamom, black pepper, and vanilla tastings before the ghat descent begins.
              </li>
              <li>
                <strong>Parunthumpara (Eagle Rock), Peermade:</strong> Just a short 3 km detour off NH 183 near
                Peermade, offering dramatic cliffside views over the Western Ghats valleys.
              </li>
              <li>
                <strong>Kuttanad AC Road Stretch:</strong> The final 25 km between Changanassery and Alleppey showcases
                emerald rice paddies, duck farms, and narrow canals running right beside the highway.
              </li>
            </ul>

            <div className="not-prose my-10 rounded-3xl border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 via-teal-50 to-blue-50 p-6 sm:p-8 shadow-sm">
              <div className="text-center">
                <span className="inline-block rounded-full border border-emerald-300 bg-emerald-100 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-emerald-800 mb-3">
                  Arriving from Thekkady This Afternoon?
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                  Step Straight onto a Private Speed Boat at Finishing Point
                </h3>
                <p className="text-gray-600 text-sm sm:text-base max-w-xl mx-auto mb-6">
                  Overnight houseboats check in at 12:00 PM—often before your cab finishes the 4.5-hour drive from
                  Thekkady. Private 7-seater speed boats run until 6:30 PM, so you can drop your bags and still catch{" "}
                  <Link href="/blog/evening-boat-ride-alleppey-backwaters" className="text-emerald-700 font-semibold underline">
                    golden hour on Vembanad Lake
                  </Link>
                  .
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <a
                    href={getWhatsAppUrl(
                      "Hi! We are travelling from Thekkady to Alleppey today and would like to book an afternoon/sunset speed boat cruise."
                    )}
                    className="rounded-full bg-emerald-600 px-6 py-3 font-bold text-white transition hover:bg-emerald-700"
                  >
                    Reserve Afternoon Slot on WhatsApp
                  </a>
                  <Link
                    href="/blog/alleppey-speed-boat-cost-price-guide-2026"
                    className="rounded-full border border-emerald-600 px-6 py-3 font-bold text-emerald-800 transition hover:bg-emerald-100"
                  >
                    View 2026 Boat Packages
                  </Link>
                </div>
              </div>
            </div>

            <h2>Smart Arrival Plan: What to Do Once You Reach Alleppey</h2>
            <p>
              If you leave Thekkady by <strong>8:30 AM</strong>, you&apos;ll roll into Alleppey around{" "}
              <strong>1:00 PM</strong>—just in time for a traditional Karimeen Pollichathu lunch (see our{" "}
              <Link href="/blog/alleppey-food-and-toddy-shop-guide">Alleppey food &amp; toddy shop guide</Link>). After
              checking into your homestay or resort, head to Finishing Point jetty around 4:00 PM for a breezy 1-hour
              speed boat loop across Punnamada Lake and Kainakary&apos;s narrow village canals.
            </p>
            <p>
              Continuing south after your backwater stay? Follow our{" "}
              <Link href="/blog/alleppey-to-varkala-distance-route-guide">Alleppey to Varkala route guide</Link> to plan
              your next coastal leg by train or NH 66 cab.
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
              Skip middleman jetty markups
            </p>
            <h2 className="mt-3 text-3xl font-bold">Book your Alleppey speed boat directly</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-emerald-50">
              Arriving from Thekkady for a 1-day or 2-day stay? Reserve a private 7-seater speed boat directly with our
              Finishing Point captains—transparent rates, certified life jackets, and flexible afternoon slots up to
              6:30 PM.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl("Hi! I'm travelling from Thekkady to Alleppey and would like to book a private speed boat ride.")}
                className="rounded-full bg-emerald-400 px-6 py-3 font-bold text-emerald-950 transition hover:bg-emerald-300"
              >
                Book on WhatsApp
              </a>
              <Link
                href="/blog/how-to-book-speed-boat-alleppey"
                className="rounded-full border border-emerald-400 px-6 py-3 font-bold text-white transition hover:bg-white/10"
              >
                Jetty arrival &amp; parking guide
              </Link>
            </div>
          </aside>

          <div className="mt-12 border-t border-gray-200 pt-8">
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-gray-500">Continue planning</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <Link
                href="/blog/kerala-itinerary-5-6-7-days"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                Full 5–7 day Kerala itinerary →
              </Link>
              <Link
                href="/blog/munnar-to-alleppey-distance-route-guide"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                Munnar to Alleppey guide →
              </Link>
              <Link
                href="/blog/alleppey-to-varkala-distance-route-guide"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                Alleppey to Varkala guide →
              </Link>
              <Link
                href="/blog/where-to-stay-in-alleppey-guide"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                Where to stay in Alleppey →
              </Link>
            </div>
          </div>
        </div>
      </article>

      <SubpageFooter />
    </main>
  );
}
