import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SubpageFooter from "@/components/SubpageFooter";
import { getWhatsAppUrl } from "@/lib/contact";

const pageUrl = "https://speedboatalleppey.com/blog/alleppey-to-varkala-distance-route-guide";
const imageUrl = "https://speedboatalleppey.com/blog/alleppey-to-varkala-distance-route-guide.webp";

export const metadata: Metadata = {
  title: "Alleppey to Varkala: Distance, Train, Cab & Best Route (2026–2027)",
  description:
    "Travelling from Alleppey to Varkala? Compare distance (115–125 km), Alappuzha (ALLP) to Varkala Sivagiri (VAK) trains, NH66 cab fares, KSRTC buses, and morning speed boat plans.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Alleppey to Varkala: Distance, Train, Cab & Best Route (2026–2027)",
    description:
      "Complete Alleppey to Varkala travel guide: train timings, NH66 cab rates, KSRTC buses, coastal stops, and how to fit a morning backwater speed boat ride before departure.",
    url: pageUrl,
    type: "article",
    publishedTime: "2026-12-06T00:00:00+05:30",
    modifiedTime: "2026-12-06T00:00:00+05:30",
    images: [
      {
        url: imageUrl,
        width: 1376,
        height: 768,
        alt: "Private white speed boat cruising out of palm-lined Alleppey backwaters in morning light toward coastal Kerala cliffs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alleppey to Varkala: Distance, Train, Cab & Best Route (2026–2027)",
    description:
      "Compare Alleppey to Varkala trains, NH66 cabs, KSRTC buses, and morning backwater speed boat options before heading south.",
    images: [imageUrl],
  },
};

const transportComparison = [
  [
    "Train (ALLP → VAK)",
    "~110 km (rail)",
    "1 hr 45 min – 2 hr 30 min",
    "₹65 – ₹750+",
    "Fastest & best value; avoids NH66 roadworks and traffic.",
  ],
  [
    "Private Cab (NH66)",
    "~115 – 125 km",
    "2 hr 45 min – 3 hr 30 min",
    "₹3,200 – ₹4,500",
    "Best for families, luggage, or cliff-top hotel door-to-door drop.",
  ],
  [
    "KSRTC Bus",
    "~120 km",
    "3 hr 15 min – 4 hr",
    "₹130 – ₹240",
    "Frequent buses along NH66; requires auto from Kallambalam or Parippally for some routes.",
  ],
  [
    "Self-Drive / Bike",
    "~115 – 130 km",
    "3 hr – 4 hr",
    "Fuel + rental",
    "Flexible for coastal detours like Kollam, Ashtamudi, and Kappil Beach.",
  ],
];

const morningDeparturePlan = [
  [
    "7:30 AM",
    "Morning speed boat at Finishing Point",
    "Beat the midday heat and highway rush with a 30-minute or 1-hour private speed boat ride across Punnamada Lake and Kainakary canals.",
  ],
  [
    "9:00 AM",
    "Breakfast & hotel checkout",
    "Return to your stay near Punnamada, Finishing Point, or Alleppey town for breakfast and packing without rushing.",
  ],
  [
    "10:30 AM",
    "Head to Alappuzha Railway Station or board cab",
    "Finishing Point is roughly 10–15 minutes from Alappuzha (ALLP) railway station by auto or cab.",
  ],
  [
    "1:30 PM",
    "Arrive in Varkala before cliff sunset",
    "Check into your North Cliff or South Cliff stay with plenty of time to walk the cliff path before evening.",
  ],
];

const faqs = [
  {
    question: "What is the distance from Alleppey to Varkala and how long does it take?",
    answer:
      "By road via NH66, Alleppey to Varkala is roughly 115 to 125 km depending on your starting point and whether you take the coastal Kappil stretch. A private cab takes about 2 hours 45 minutes to 3 hours 30 minutes, while direct express trains from Alappuzha (ALLP) to Varkala Sivagiri (VAK) take around 1 hour 45 minutes to 2 hours 30 minutes.",
  },
  {
    question: "Which is better for Alleppey to Varkala: train or cab?",
    answer:
      "The train is faster, cheaper, and unaffected by NH66 highway traffic or road-widening bottlenecks around Kayamkulam and Kollam. A private cab is better if you are travelling with heavy luggage, kids, or elders and want door-to-door pickup from a backwater resort straight to Varkala Cliff.",
  },
  {
    question: "Is there a direct train from Alleppey to Varkala?",
    answer:
      "Yes. Several daily passenger, express, and superfast trains run directly between Alappuzha (ALLP) and Varkala Sivagiri (VAK). Varkala Sivagiri station is about 3 to 4 km (a 10-minute auto ride) from North Cliff and Papanasam Beach.",
  },
  {
    question: "Can I do an Alleppey speed boat ride on the same morning I leave for Varkala?",
    answer:
      "Yes. Because a private speed boat ride takes 10 minutes to 1 hour—unlike a multi-hour shikara or overnight houseboat—you can finish your backwater cruise between 7:30 AM and 9:30 AM at Finishing Point and still catch a late-morning train or cab to Varkala.",
  },
  {
    question: "Are there direct KSRTC buses from Alleppey to Varkala?",
    answer:
      "Direct buses into Varkala town are less frequent than highway buses along NH66. Most travellers take a frequent Thiruvananthapuram-bound KSRTC Super Fast or Fast Passenger bus from Alleppey to Kallambalam or Attingal, then hop on a short local bus or auto-rickshaw (around 10–12 km) to Varkala Cliff.",
  },
];

export default function AlleppeyToVarkalaGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: "Alleppey to Varkala: Distance, Train, Cab & Best Route (2026–2027)",
        description: metadata.description,
        image: imageUrl,
        datePublished: "2026-12-06",
        dateModified: "2026-12-06",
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
          { "@type": "ListItem", position: 3, name: "Alleppey to Varkala Guide", item: pageUrl },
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
            <span className="text-white">Alleppey to Varkala</span>
          </nav>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
            Route & Transit Guide · Updated December 2026
          </p>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            Alleppey to Varkala: Distance, Train, Cab & Best Route (2026–2027)
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-200">
            Moving south from the backwaters to Kerala’s famous red laterite cliffs? Here is the practical breakdown of
            Alleppey to Varkala trains, NH66 cab fares, KSRTC buses, and how to fit a morning speed boat ride before you leave.
          </p>
          <p className="mt-5 text-sm text-gray-300">8 min read · Local route & transit guide</p>
        </div>
      </header>

      <article className="py-12 sm:py-16">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6">
          <figure className="mb-12 overflow-hidden rounded-3xl bg-gray-100 shadow-xl">
            <Image
              src="/blog/alleppey-to-varkala-distance-route-guide.webp"
              alt="Private white speed boat cruising out of palm-lined Alleppey backwaters in morning light toward coastal Kerala cliffs"
              width={1376}
              height={768}
              priority
              className="h-auto w-full"
            />
            <figcaption className="px-5 py-3 text-sm text-gray-500">
              Start your morning on the Alleppey backwaters before heading south to Varkala’s coastal cliffs.
            </figcaption>
          </figure>

          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-emerald-700">
            <p className="lead text-xl text-gray-700">
              <strong>Alleppey to Varkala is roughly 115–125 km south along Kerala’s coast</strong>, making it one of
              the easiest onward transfers in South India. The fastest way to travel is by direct train from{" "}
              <strong>Alappuzha (ALLP)</strong> to <strong>Varkala Sivagiri (VAK)</strong> in about 2 hours, while a
              private cab via NH66 takes around 3 hours door-to-door.
            </p>

            <div className="not-prose my-10 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <h2 className="text-xl font-bold text-emerald-950">Quick decision summary</h2>
              <ul className="mt-4 space-y-2 text-emerald-950">
                <li><strong>Fastest & cheapest:</strong> Direct express train from Alappuzha (ALLP) to Varkala Sivagiri (VAK).</li>
                <li><strong>Most convenient with bags:</strong> Private sedan or SUV cab straight from your Alleppey resort to Varkala Cliff.</li>
                <li><strong>Best scenic detour:</strong> NH66 cab or self-drive via Kollam and the Kappil Beach–Edava coastal road.</li>
              </ul>
            </div>

            <h2>Alleppey to Varkala at a glance: Train vs Cab vs Bus</h2>
            <p>
              Because both towns sit along the coastal rail corridor and National Highway 66 (NH66), you have multiple
              reliable options throughout the day. Compare time, cost, and comfort before locking in your checkout plan:
            </p>
          </div>

          <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-600">
                <tr>
                  <th className="px-5 py-4 font-bold">Mode</th>
                  <th className="px-5 py-4 font-bold">Distance</th>
                  <th className="px-5 py-4 font-bold">Travel Time</th>
                  <th className="px-5 py-4 font-bold">Approx. Cost</th>
                  <th className="px-5 py-4 font-bold">Best For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {transportComparison.map(([mode, dist, time, cost, note]) => (
                  <tr key={mode} className="align-top">
                    <td className="px-5 py-4 font-bold text-gray-900">{mode}</td>
                    <td className="px-5 py-4 text-gray-700">{dist}</td>
                    <td className="px-5 py-4 text-gray-700">{time}</td>
                    <td className="px-5 py-4 font-semibold text-emerald-700">{cost}</td>
                    <td className="px-5 py-4 text-gray-600">{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-emerald-700">
            <h2>Option 1: Alleppey to Varkala by Train (Recommended)</h2>
            <p>
              If you want predictable timing, the coastal railway line between <strong>Alappuzha (ALLP)</strong> and{" "}
              <strong>Varkala Sivagiri (VAK)</strong> is hard to beat. Trains bypass town congestion in Haripad,
              Kayamkulam, and Kollam, and you get views of palm groves and lagoons along the way.
            </p>
            <ul>
              <li><strong>Station codes:</strong> Board at <strong>Alappuzha (ALLP)</strong> and alight at <strong>Varkala Sivagiri (VAK)</strong>.</li>
              <li><strong>Train frequency:</strong> Multiple daily services run from early morning through late evening (including Vande Bharat / Jan Shatabdi / Intercity / Express and MEMU trains—always check live IRCTC schedules for your date).</li>
              <li><strong>Last-mile transfer in Varkala:</strong> Varkala Sivagiri station is roughly 3.5 km from North Cliff (Helipad) and South Cliff. Auto-rickshaws wait outside the main exit and typically charge ₹120–₹180 to the cliff.</li>
              <li><strong>Note for Kuttanad / Changanassery stays:</strong> If you are staying east of Alleppey town in deep Kuttanad, check whether <strong>Chengannur (CNGR)</strong> or <strong>Kayamkulam (KYJ)</strong> is closer by road, though ALLP is the easiest hub from Finishing Point and Alleppey Beach.</li>
            </ul>

            <h2>Option 2: Alleppey to Varkala by Cab or Road (NH66)</h2>
            <p>
              Booking a private cab makes sense when you are travelling as a group of 3–6, carrying multiple suitcases, or
              heading directly from a lakeside resort to a cliff-top homestay without station transfers.
            </p>
            <ul>
              <li><strong>Primary highway route:</strong> Alleppey → Ambalapuzha → Haripad → Kayamkulam → Karunagappally → Kollam Bypass → Parippally / Kallambalam → Varkala (~118 km).</li>
              <li><strong>Typical private cab rates:</strong> Expect ₹3,200–₹3,800 for a hatchback/sedan (Dzire/Etios) and ₹4,200–₹4,800+ for an Innova/Ertiga, depending on season and whether you include a stopover.</li>
              <li><strong>Traffic tip:</strong> NH66 widening work and market junctions around Kayamkulam and Chavara can add 25–40 minutes during peak daytime hours (10 AM–1 PM and 4 PM–7 PM). Leaving mid-morning after breakfast or right after lunch keeps the drive smoother.</li>
            </ul>

            <h3>Worthwhile stops if you take a cab</h3>
            <p>
              If you are not in a rush, turn the transfer into a relaxed half-day coastal drive:
            </p>
            <ul>
              <li><strong>Krishnapuram Palace (Kayamkulam):</strong> An 18th-century Travancore palace and museum right off NH66, famous for its large Gajendra Moksham mural.</li>
              <li><strong>Ashtamudi Lake / Kollam:</strong> A quick waterfront lunch stop overlooking Kerala’s second-largest lake system.</li>
              <li><strong>Kappil Beach & Edava Coastal Road:</strong> Just 7 km north of Varkala Cliff, this narrow strip sits between the Arabian Sea on one side and Edava–Nadayara backwaters on the other—an unforgettable arrival approach into Varkala.</li>
            </ul>

            <h2>Option 3: Alleppey to Varkala by KSRTC Bus</h2>
            <p>
              Budget solo travellers can take a Kerala RTC (KSRTC) bus from Alleppey KSRTC Bus Stand (near the iron
              bridge and Finishing Point).
            </p>
            <ul>
              <li><strong>Direct vs 1-change:</strong> Direct buses to Varkala town are limited, whereas Thiruvananthapuram-bound Super Fast and Fast Passenger buses run every 15–20 minutes along NH66.</li>
              <li><strong>Easy 1-change method:</strong> Take any Thiruvananthapuram bus to <strong>Kallambalam</strong> (roughly 3 hours), then catch a frequent local bus or auto-rickshaw (~11 km, 20 minutes) west to Varkala Cliff.</li>
            </ul>

            <h2>How to fit an Alleppey speed boat ride before leaving for Varkala</h2>
            <p>
              Many travellers arrive in Alleppey from <Link href="/blog/munnar-to-alleppey-distance-route-guide">Munnar</Link>{" "}
              or Kochi, sleep over, and think they don’t have time for the backwaters on departure morning. Because a
              private speed boat covers Punnamada Lake and Kainakary village canals in <strong>30 to 60 minutes</strong>,
              you can easily cruise in the morning and still reach Varkala by early afternoon:
            </p>
          </div>

          <div className="my-10 overflow-hidden rounded-2xl border border-gray-200">
            {morningDeparturePlan.map(([time, title, detail], index) => (
              <div
                key={time}
                className={`grid gap-2 p-5 sm:grid-cols-[110px_1fr] ${
                  index !== morningDeparturePlan.length - 1 ? "border-b border-gray-200" : ""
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
              If you are planning your departure-day cruise, check our{" "}
              <Link href="/blog/how-to-book-speed-boat-alleppey">direct speed boat booking & jetty guide</Link> and{" "}
              <Link href="/blog/alleppey-speed-boat-cost-price-guide-2026">transparent 2026 price guide</Link> so you can
              lock in a morning slot without waiting at the dock.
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
              Morning cruise before Varkala
            </p>
            <h2 className="mt-3 text-3xl font-bold">Book a 7:30 AM – 9:30 AM private speed boat slot</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-emerald-50">
              Share your checkout time and train or cab schedule. We will recommend a 10-minute, 30-minute, or 1-hour
              private backwater route from Finishing Point so you make your Varkala transfer with time to spare.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl("Hi! I'm travelling from Alleppey to Varkala and want to book a morning speed boat ride.")}
                className="rounded-full bg-emerald-400 px-6 py-3 font-bold text-emerald-950 transition hover:bg-emerald-300"
              >
                Check morning slots on WhatsApp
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
                href="/blog/munnar-to-alleppey-distance-route-guide"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                Arriving from Munnar? →
              </Link>
              <Link
                href="/blog/alleppey-1-day-trip-itinerary"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                Alleppey 1-day itinerary →
              </Link>
              <Link
                href="/blog/how-to-book-speed-boat-alleppey"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                Jetty arrival & booking tips →
              </Link>
            </div>
          </div>
        </div>
      </article>

      <SubpageFooter />
    </main>
  );
}
