import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SubpageFooter from "@/components/SubpageFooter";
import { getWhatsAppUrl } from "@/lib/contact";

const pageUrl = "https://speedboatalleppey.com/blog/alleppey-to-kollam-backwater-boat-guide";
const imageUrl = "https://speedboatalleppey.com/blog/alleppey-to-kollam-backwater-boat-guide.jpg";

export const metadata: Metadata = {
  title: "Alleppey to Kollam Boat & Ferry Guide: Timings & Price (2026–2027)",
  description:
    "Planning the Alleppey to Kollam backwater boat? Check 2026–2027 KSWTD & DTPC ferry timings (10:30 AM), ticket prices, 8-hour route stops, and faster speed boat + train options.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Alleppey to Kollam Backwater Boat & Ferry Guide: Timings, Price & Route (2026–2027)",
    description:
      "Complete local guide to the 8-hour Alleppey to Kollam public backwater ferry: departure jetty, ticket fares, scenic route through Kayamkulam & Ashtamudi, and time-saving alternatives.",
    url: pageUrl,
    type: "article",
    publishedTime: "2026-12-16T00:00:00+05:30",
    modifiedTime: "2026-12-16T00:00:00+05:30",
    images: [
      {
        url: imageUrl,
        width: 1344,
        height: 756,
        alt: "Private white speed boat gliding across calm emerald-green Alleppey backwater canals with a traditional passenger ferry cruising ahead in golden morning light",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alleppey to Kollam Boat & Ferry Guide: Timings & Price (2026–2027)",
    description:
      "Compare the 8-hour Alleppey–Kollam DTPC/KSWTD tourist ferry with a 1-hour private Alleppey speed boat + train combo for 2026–2027.",
    images: [imageUrl],
  },
};

const travelComparison = [
  [
    "DTPC / KSWTD Tourist Ferry",
    "~8 hours (10:30 AM – 6:30 PM)",
    "₹600 – ₹800 / person",
    "Alappuzha Boat Jetty (near KSRTC)",
    "Slow, full-day scenic transit across Kayamkulam & Ashtamudi; limited to main wide channels.",
  ],
  [
    "Private Alleppey Speed Boat + Train",
    "1 hr cruise + 1.5 hr train",
    "₹1,800–₹2,500 (boat) + ₹50–₹300 (train)",
    "Finishing Point Jetty → ALLP Station",
    "Explores narrow Kuttanad village canals first, then reaches Kollam 5+ hours faster.",
  ],
  [
    "Private Alleppey Speed Boat + Cab",
    "1 hr cruise + 2–2.5 hr drive",
    "₹1,800–₹2,500 (boat) + ₹2,500–₹3,500 (cab)",
    "Finishing Point Jetty → NH66",
    "Door-to-door flexibility for families with luggage heading onward to Kollam or Varkala.",
  ],
];

const routeHighlights = [
  [
    "10:30 AM – 12:00 PM",
    "Alappuzha Jetty → Kainakary & Pallathuruthy",
    "Leaves Alleppey town canals onto wider Kuttanad waterways lined with coconut palms and paddy bunds.",
  ],
  [
    "12:00 PM – 2:00 PM",
    "Thottappally & Karthikappally",
    "Cruises south along National Waterway 3 with a scheduled midday shore halt for a simple Kerala lunch.",
  ],
  [
    "2:00 PM – 4:30 PM",
    "Kayamkulam Lake & Alumkadavu",
    "Passes traditional wooden boat-building yards at Alumkadavu and the Amritapuri (Vallickavu) ashram stretch.",
  ],
  [
    "4:30 PM – 6:30 PM",
    "Chavara & Ashtamudi Lake → Kollam",
    "Opens into broad Ashtamudi Lake at golden hour before docking at Kollam KSWTD Boat Jetty near the railway station.",
  ],
];

const faqs = [
  {
    question: "What time does the Alleppey to Kollam government boat leave?",
    answer:
      "The popular DTPC / KSWTD tourist passenger boat from Alleppey to Kollam typically departs at 10:30 AM from the Alappuzha Municipal Boat Jetty (adjacent to the KSRTC bus stand) and arrives at Kollam Boat Jetty around 6:30 PM, taking roughly 8 hours.",
  },
  {
    question: "How much is the Alleppey to Kollam backwater ferry ticket?",
    answer:
      "The dedicated tourist ferry service generally costs around ₹600 to ₹800 per person for the full 8-hour one-way journey (meals are not included, though the boat stops at a waterside restaurant for lunch). Always confirm the current counter fare at the Alappuzha Boat Jetty before boarding.",
  },
  {
    question: "Does the Alleppey to Kollam boat run every day?",
    answer:
      "No—outside the peak tourist season (roughly November to March), the direct tourist ferry often operates on alternate days or only when minimum passenger counts are met, and it can be suspended during heavy monsoon weather. Check locally a day in advance if you are counting on it for transit.",
  },
  {
    question: "Can I take a speed boat all the way from Alleppey to Kollam?",
    answer:
      "Private speed boats in Alleppey are designed for 10-minute to 2-hour sightseeing loops around Punnamada Lake, Kainakary village canals, and Vembanad Lake rather than an 85 km intercity transfer. If you are short on time, the smartest combo is a 1-hour private speed boat ride at Finishing Point followed by a 1.5-hour train or cab to Kollam.",
  },
  {
    question: "Which jetty in Alleppey does the Kollam boat depart from?",
    answer:
      "The Alleppey–Kollam public tourist ferry departs from the Alappuzha KSWTD Boat Jetty near the KSRTC Bus Stand in town—not Finishing Point jetty, which is roughly 1.5 km away and serves most private speed boats, shikaras, and houseboats.",
  },
];

export default function AlleppeyToKollamBackwaterBoatGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: "Alleppey to Kollam Backwater Boat & Ferry Guide: Timings, Price & Route (2026–2027)",
        description: metadata.description,
        image: imageUrl,
        datePublished: "2026-12-16",
        dateModified: "2026-12-16",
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
          { "@type": "ListItem", position: 3, name: "Alleppey to Kollam Boat Guide", item: pageUrl },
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
            <span className="text-white">Alleppey to Kollam Boat Guide</span>
          </nav>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
            Backwater Ferry &amp; Route Guide · Updated December 2026
          </p>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            Alleppey to Kollam Backwater Boat &amp; Ferry Guide: Timings, Price &amp; Route (2026–2027)
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-200">
            Gliding 85 km south from Alleppey to Kollam along National Waterway 3 is one of Kerala&apos;s most famous
            public boat journeys. Here is everything you need to know—from 10:30 AM departure timings and ticket fares
            to when a shorter private speed boat plus train saves your day.
          </p>
          <p className="mt-5 text-sm text-gray-300">8 min read · Local ferry &amp; backwater transit guide</p>
        </div>
      </header>

      <article className="py-12 sm:py-16">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6">
          <figure className="mb-12 overflow-hidden rounded-3xl bg-gray-100 shadow-xl">
            <Image
              src="/blog/alleppey-to-kollam-backwater-boat-guide.jpg"
              alt="Private white speed boat gliding across calm emerald-green Alleppey backwater canals with a traditional passenger ferry cruising ahead in golden morning light"
              width={1344}
              height={756}
              priority
              className="h-auto w-full"
            />
            <figcaption className="px-5 py-3 text-sm text-gray-500">
              Whether you board the 8-hour Alleppey–Kollam passenger ferry or explore Alleppey&apos;s canals on a 1-hour
              private speed boat, morning light offers the calmest water.
            </figcaption>
          </figure>

          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-emerald-700">
            <p className="lead text-xl text-gray-700">
              <strong>The Alleppey to Kollam backwater boat is Kerala&apos;s longest scenic public ferry route.</strong>{" "}
              Operated jointly through KSWTD (Kerala State Water Transport Department) and DTPC (District Tourism
              Promotion Council), the boat links two major backwater hubs—Alappuzha and Ashtamudi Lake in Kollam—in a
              single continuous 8-hour cruise.
            </p>

            <div className="not-prose my-10 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <h2 className="text-xl font-bold text-emerald-950">Quick facts: Alleppey to Kollam ferry (2026–2027)</h2>
              <ul className="mt-4 space-y-2 text-emerald-950">
                <li><strong>Departure time:</strong> 10:30 AM (arrive by 9:45–10:00 AM for upper-deck seats).</li>
                <li><strong>Boarding point:</strong> Alappuzha KSWTD Boat Jetty (near KSRTC Bus Stand, not Finishing Point).</li>
                <li><strong>Journey duration:</strong> ~8 hours (arrives Kollam Jetty around 6:30 PM).</li>
                <li><strong>Ticket price:</strong> ~₹600–₹800 per person (booked at the jetty counter; lunch extra).</li>
                <li><strong>Faster alternative:</strong> 1-hour private{" "}
                  <Link href="/blog/how-to-book-speed-boat-alleppey" className="font-semibold underline">
                    Alleppey speed boat ride
                  </Link>{" "}
                  + 1.5-hour train to Kollam.
                </li>
              </ul>
            </div>

            <h2>Public Ferry vs. Private Speed Boat + Train: Which Should You Pick?</h2>
            <p>
              Many travelers book the Alleppey–Kollam ferry expecting a fast boat transfer, only to realize that 8 hours
              on a slow wooden or steel passenger vessel takes up an entire daylight day. Compare the three ways to cover
              the Alleppey–Kollam corridor:
            </p>
          </div>

          <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-gray-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Option</th>
                  <th className="px-4 py-3 font-semibold">Total Time</th>
                  <th className="px-4 py-3 font-semibold">Typical Cost</th>
                  <th className="px-4 py-3 font-semibold">Departure Point</th>
                  <th className="px-4 py-3 font-semibold">Best For / Trade-Off</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {travelComparison.map((row) => (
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
            <h2>Alleppey to Kollam Boat Route &amp; Timeline</h2>
            <p>
              Unlike short sightseeing loops inside{" "}
              <Link href="/blog/kainakary-village-canal-speed-boat-tour">Kainakary&apos;s narrow village canals</Link>,
              the Kollam tourist boat sticks to the wide National Waterway 3 channel so it can carry 50–70 passengers
              safely across open lakes:
            </p>
          </div>

          <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-gray-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Approx. Window</th>
                  <th className="px-4 py-3 font-semibold">Waterway Stretch</th>
                  <th className="px-4 py-3 font-semibold">What You&apos;ll See</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {routeHighlights.map((row) => (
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
            <h2>6 Local Tips Before You Board the Alleppey–Kollam Boat</h2>
            <ul>
              <li>
                <strong>Confirm seasonal schedule the day before:</strong> During peak winter (November–March), the
                10:30 AM boat runs regularly. In shoulder months or monsoon, it may run on alternate days or require a
                minimum passenger count.
              </li>
              <li>
                <strong>Arrive by 9:45 AM for upper-deck shade:</strong> Seats are unreserved. Upper-deck spots fill
                fast; bring a hat, sunscreen, and a light windbreaker for the afternoon stretch across Kayamkulam and
                Ashtamudi lakes.
              </li>
              <li>
                <strong>Pack snacks and water:</strong> There is a brief lunch stop around 1:00 PM at a simple waterside
                eatery, plus a short tea break later, so carrying drinking water and light snacks keeps the 8-hour ride
                comfortable.
              </li>
              <li>
                <strong>Don&apos;t confuse the two jetties:</strong> The Kollam ferry leaves from{" "}
                <strong>Alappuzha Municipal Boat Jetty</strong> (near KSRTC Bus Stand), whereas private speed boats and
                houseboats operate out of <strong>Finishing Point</strong> about 1.5 km east. For shorter everyday
                Kottayam, Nedumudy, or Kainakary commuter boats from the same jetty, check our{" "}
                <Link href="/blog/alleppey-public-ferry-guide">Alleppey public ferry (SWTD) guide</Link>.
              </li>
              <li>
                <strong>Keep luggage manageable:</strong> Space near seats is limited; large hard-shell suitcases can be
                awkward to stow on a crowded tourist ferry.
              </li>
              <li>
                <strong>Heading onward to Varkala or Kovalam?</strong> If your final stop is Varkala Cliff, compare rail
                and road options in our{" "}
                <Link href="/blog/alleppey-to-varkala-distance-route-guide">Alleppey to Varkala route guide</Link>{" "}
                before committing 8 hours to the ferry.
              </li>
            </ul>

            <h2>When a Private Speed Boat + Train Beats the 8-Hour Ferry</h2>
            <p>
              The 8-hour Kollam ferry is a memorable slow-travel experience if you have an entire day to spare. However,
              if you are on a tight{" "}
              <Link href="/blog/alleppey-1-day-trip-itinerary">1-day Alleppey itinerary</Link> or traveling with young
              kids or elderly parents, 8 hours on hard ferry benches can feel exhausting—and the large boat cannot enter
              Alleppey&apos;s tightest palm-shaded village canals.
            </p>
            <p>
              By booking a{" "}
              <Link href="/blog/alleppey-speed-boat-cost-price-guide-2026">
                1-hour private speed boat cruise
              </Link>{" "}
              from Finishing Point at 8:00 AM or 9:00 AM, you experience both Punnamada Lake and narrow Kainakary
              canals up close, then catch a comfortable midday train from Alappuzha (ALLP) to Kollam (QLN) in ~90
              minutes—arriving fresh with the whole afternoon free.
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
              Short on time for an 8-hour ferry?
            </p>
            <h2 className="mt-3 text-3xl font-bold">Cruise Alleppey&apos;s best canals in 1 hour, then head south</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-emerald-50">
              Skip the 8-hour bench ride and explore Punnamada Lake plus narrow Kainakary village canals on a direct
              private speed boat from Finishing Point—with certified life jackets, zero broker markups, and flexible
              morning or afternoon slots.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl("Hi! I'm travelling between Alleppey and Kollam and would like to book a private speed boat cruise.")}
                className="rounded-full bg-emerald-400 px-6 py-3 font-bold text-emerald-950 transition hover:bg-emerald-300"
              >
                Book on WhatsApp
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
                href="/blog/alleppey-to-varkala-distance-route-guide"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                Alleppey to Varkala guide →
              </Link>
              <Link
                href="/blog/how-to-book-speed-boat-alleppey"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                How to book a speed boat →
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
