import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SubpageFooter from "@/components/SubpageFooter";
import { getWhatsAppUrl } from "@/lib/contact";

const pageUrl = "https://speedboatalleppey.com/blog/alleppey-trip-cost-budget-guide";
const imageUrl = "https://speedboatalleppey.com/blog/alleppey-trip-cost-budget-guide.webp";
const imageAlt =
  "Morning sunlight over Alleppey backwaters with a Kerala lakeside homestay, a moored traditional houseboat, and a white private speed boat on calm emerald water";

export const metadata: Metadata = {
  title: "Alleppey Trip Cost & Budget Guide (2026–2027): Real Breakdown",
  description:
    "Planning an Alleppey trip budget for 2026–2027? Compare real 1-day, 2-day & 3-day costs for solo, couples & families—stays, boats, food & local transport.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Alleppey Trip Cost & Budget Guide (2026–2027): Real Breakdown",
    description:
      "Line-by-line 2026–2027 Alleppey trip cost breakdown for 1-day, 2-day, and 3-day trips covering stays, private speed boats, houseboats, food, and local transfers.",
    url: pageUrl,
    type: "article",
    publishedTime: "2026-12-24T00:00:00+05:30",
    modifiedTime: "2026-12-24T00:00:00+05:30",
    images: [
      {
        url: imageUrl,
        width: 1344,
        height: 756,
        alt: imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alleppey Trip Cost & Budget Guide (2026–2027): Real Breakdown",
    description:
      "Real 1-day, 2-day & 3-day Alleppey trip budgets for solo travellers, couples & families—excluding guesswork and broker markups.",
    images: [imageUrl],
  },
};

const tripBudgetOverview = [
  [
    "1-Day Trip (no overnight)",
    "₹2,000 – ₹3,500",
    "₹3,500 – ₹5,500",
    "₹6,500 – ₹11,000+",
    "Ideal from Kochi / Munnar / Varkala day transfer",
  ],
  [
    "2 Days / 1 Night (Couple total)",
    "₹5,500 – ₹8,500",
    "₹12,000 – ₹18,000",
    "₹25,000 – ₹40,000+",
    "Homestay + boat vs overnight houseboat",
  ],
  [
    "2 Days / 1 Night (Per person, twin share)",
    "₹2,800 – ₹4,300",
    "₹6,000 – ₹9,000",
    "₹12,500 – ₹20,000+",
    "Excludes intercity flights/trains to Kerala",
  ],
  [
    "3 Days / 2 Nights (Couple total)",
    "₹8,500 – ₹13,000",
    "₹18,000 – ₹27,000",
    "₹38,000 – ₹60,000+",
    "1 night stay + 1 night houseboat or 2 nights resort",
  ],
  [
    "3 Days / 2 Nights (Family of 4 total)",
    "₹14,000 – ₹22,000",
    "₹28,000 – ₹42,000",
    "₹55,000 – ₹90,000+",
    "Private group boats lower per-person cost sharply",
  ],
];

const lineItemBreakdown = [
  [
    "Accommodation",
    "Homestay / budget room",
    "₹1,500 – ₹4,500 / night",
    "Lower off-season; surges Dec–Jan",
  ],
  [
    "Accommodation",
    "Mid-range / backwater resort",
    "₹6,000 – ₹22,000+ / night",
    "Depends on lakefront view & breakfast",
  ],
  [
    "Accommodation",
    "Luxury resort",
    "₹8,500 – ₹25,000+ / night",
    "Marari Beach & Punnamada lakefront",
  ],
  [
    "Boat Ride",
    "Private speed boat (10 min / 30 min / 1 hr)",
    "₹1,300 min / ₹3,000 / ₹5,000",
    "Fixed year-round; 30m & 1h cover up to 3 guests",
  ],
  [
    "Boat Ride",
    "Private shikara (2 hr / 3 hr / 4 hr)",
    "₹2,000 – ₹4,000 / boat",
    "Slower pace; food stops billed separately",
  ],
  [
    "Boat Stay",
    "6-hr houseboat day cruise (Deluxe)",
    "₹8,000 – ₹10,000 / boat",
    "Includes lunch & evening tea; no overnight stay",
  ],
  [
    "Boat Stay",
    "1BR Deluxe overnight houseboat (2 guests)",
    "₹10,000 – ₹12,500 / boat",
    "All meals included; Premium & Luxury run higher",
  ],
  [
    "Food & Dining",
    "Local café meal / fish-curry thali",
    "₹150 – ₹400 / person",
    "Breakfasts & lunches near town or jetty",
  ],
  [
    "Food & Dining",
    "Karimeen seafood spread for two",
    "₹900 – ₹1,600 / meal",
    "Whole Karimeen Pollichathu averages ₹350–₹650",
  ],
  [
    "Transfers",
    "Kochi / COK Airport to Alleppey cab",
    "₹1,400 – ₹2,200 one-way",
    "Pre-paid airport taxi runs ₹1,800–₹2,300",
  ],
  [
    "Local Transit",
    "KSRTC bus (Ernakulam–Alleppey)",
    "₹90 – ₹130 / person",
    "1.5–2 hours; budget solo choice",
  ],
  [
    "Sightseeing",
    "Beaches, lighthouse & town museums",
    "₹0 – ₹200 / person",
    "Beaches free; museums/lighthouse closed Mondays",
  ],
];

const sampleBudgets = [
  {
    label: "Budget Smart Couple · 2 Days / 1 Night",
    total: "₹7,200 – ₹11,800 total (₹3,600 – ₹5,900 / person)",
    note: "Best value without giving up narrow Kuttanad canals",
    items: [
      ["1 night palm-lined homestay", "₹2,000 – ₹3,500"],
      ["1-hr private speed boat (or 30-min lake loop)", "₹5,000 (or ₹3,000)"],
      ["Local Kerala meals + 1 Karimeen dinner for 2", "₹1,800 – ₹2,600"],
      ["Auto-rickshaws, beach & lighthouse entry", "₹400 – ₹700"],
    ],
  },
  {
    label: "Classic Houseboat Couple · 2 Days / 1 Night",
    total: "₹11,100 – ₹15,700 total (₹5,550 – ₹7,850 / person)",
    note: "Iconic overnight kettuvallam stay (non-peak Deluxe rate)",
    items: [
      ["1BR Deluxe overnight houseboat (meals included)", "₹10,000 – ₹12,500"],
      ["Pre-boarding breakfast & post-checkout coffee", "₹600 – ₹1,000"],
      ["Station / Finishing Point autos & beach stop", "₹500 – ₹900"],
      ["Optional 10-min morning speed boat sprint", "₹1,300 min"],
    ],
  },
  {
    label: "Family of 4 · 3 Days / 2 Nights",
    total: "₹26,500 – ₹36,500 total (₹6,625 – ₹9,125 / person)",
    note: "Covers backwaters, beach sunset, local seafood & Cochin pickup",
    items: [
      ["2 nights mid-range homestay / family suite", "₹9,000 – ₹14,000"],
      ["1-hr private speed boat (3 base + 1 extra guest)", "₹5,500"],
      ["Food for 4 across 3 days (mix of thalis & seafood)", "₹6,500 – ₹9,500"],
      ["Kochi cab return + local autos + museum entries", "₹5,500 – ₹7,500"],
    ],
  },
];

const seasonBreakdown = [
  [
    "Monsoon (Jun – Aug)",
    "Lowest (20–40% off stays & houseboats)",
    "₹1,300 / ₹3,000 / ₹5,000 (unchanged)",
    "Lush rain-washed scenery; carry light rain gear",
  ],
  [
    "Shoulder (Sep – Nov & Mar – May)",
    "Standard published rates",
    "₹1,300 / ₹3,000 / ₹5,000 (unchanged)",
    "Best balance of calm weather and fair tariffs",
  ],
  [
    "Peak (Dec – Feb, esp. Christmas & New Year)",
    "Highest (often 1.5x–2x on houseboats)",
    "₹1,300 / ₹3,000 / ₹5,000 (unchanged)",
    "Book stays early; lock fixed-rate boats direct",
  ],
];

const faqs = [
  {
    question: "How much does a 2-day Alleppey trip cost for a couple?",
    answer:
      "A 2-day / 1-night Alleppey trip for a couple typically costs ₹5,500 to ₹8,500 on a tight budget (homestay + local ferry or 30-minute speed boat), ₹12,000 to ₹18,000 mid-range (either a 1-bedroom Deluxe overnight houseboat or a lakeside stay with a 1-hour private speed boat and seafood dinners), and ₹25,000 to ₹40,000+ for luxury resorts or luxury houseboats. These totals cover local expenses inside Alleppey and exclude intercity trains or flights.",
  },
  {
    question: "What is the cheapest way to see the Alleppey backwaters?",
    answer:
      "The cheapest option overall is a government-run KSWTD public commuter ferry from the Alappuzha Boat Jetty, which costs only a few dozen rupees for local village routes. However, commuter ferries follow fixed stops and fill up during office and school hours. If you want privacy, flexible timing, and narrow canal access without spending ₹10,000+ on an overnight houseboat, splitting a private 10-minute (₹1,300 min), 30-minute (₹3,000), or 1-hour (₹5,000) speed boat or 2-hour shikara (₹2,000) among your group keeps per-person cost surprisingly low.",
  },
  {
    question: "Is it cheaper to book a houseboat or stay in a homestay with a speed boat?",
    answer:
      "In non-peak months, a 1BR Deluxe houseboat (₹10,000–₹12,500 for two with meals) is roughly comparable to a mid-range resort plus a boat tour. During peak December–January weeks, however, houseboat tariffs often jump sharply while homestays and fixed-rate speed boats stay predictable—making a lakeside homestay (₹2,000–₹4,500/night) plus a 1-hour private speed boat (₹5,000 flat for up to 3 guests) noticeably cheaper and able to enter narrow canals big houseboats cannot reach.",
  },
  {
    question: "How much should I budget per day for food in Alleppey?",
    answer:
      "Eating at local cafés and Kerala meals (thali) spots costs roughly ₹150 to ₹400 per person per meal (around ₹500 to ₹900 per person per day). If you add whole Karimeen Pollichathu, prawn roast, or Kuttanad duck curry at a backwater eatery or toddy shop, plan ₹900 to ₹1,600 per seafood meal for two. Guests on overnight houseboats already have lunch, evening snacks, dinner, and breakfast included.",
  },
  {
    question: "Do Alleppey boat and hotel prices spike in December and January?",
    answer:
      "Yes—stays and private houseboats routinely surge between mid-December and mid-January, as well as on long holiday weekends and Onam. Private speed boat packages booked directly from Finishing Point stay fixed year-round (₹1,300 min for 10 min, ₹3,000 for 30 min, ₹5,000 for 1 hour), so locking your boat directly helps shield part of your trip budget from seasonal markups.",
  },
];

export default function AlleppeyTripCostBudgetGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: "Alleppey Trip Cost & Budget Guide (2026–2027): Real Breakdown",
        description: metadata.description,
        image: imageUrl,
        datePublished: "2026-12-24",
        dateModified: "2026-12-24",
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
          { "@type": "ListItem", position: 3, name: "Alleppey Trip Cost & Budget Guide", item: pageUrl },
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
            <span className="text-white">Alleppey Trip Cost Guide</span>
          </nav>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
            Pricing & Planning · Updated December 2026
          </p>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            Alleppey Trip Cost & Budget Guide (2026–2027): Real Breakdown
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-200">
            Trying to estimate your total Alleppey trip cost without hidden surprises? Here is the realistic
            line-by-line budget for 1-day, 2-day, and 3-day trips across stays, boats, food, and local transfers.
          </p>
          <p className="mt-5 text-sm text-gray-300">8 min read · Local budgeting guide</p>
        </div>
      </header>

      <article className="py-12 sm:py-16">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6">
          <figure className="mb-12 overflow-hidden rounded-3xl bg-gray-100 shadow-xl">
            <Image
              src="/blog/alleppey-trip-cost-budget-guide.webp"
              alt={imageAlt}
              width={1344}
              height={756}
              priority
              className="h-auto w-full"
            />
            <figcaption className="px-5 py-3 text-sm text-gray-500">
              Your Alleppey trip cost comes down to one big decision: an overnight houseboat, a lakeside homestay paired with a private speed boat, or both.
            </figcaption>
          </figure>

          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-emerald-700">
            <p className="lead text-xl text-gray-700">
              <strong>A realistic 2-day Alleppey trip cost for a couple in 2026–2027 ranges from ₹5,500–₹8,500 on a
              budget to ₹12,000–₹18,000 mid-range, and ₹25,000–₹40,000+ for luxury</strong> (excluding intercity flights
              or trains into Kerala). The single biggest swing factor is whether you sleep on a private houseboat or
              stay onshore in a homestay and book a daytime backwater cruise.
            </p>

            <div className="not-prose my-10 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <h2 className="text-xl font-bold text-emerald-950">Quick budget takeaway</h2>
              <ul className="mt-4 space-y-2 text-emerald-950">
                <li><strong>Day-trippers:</strong> ₹2,000–₹5,500 total covers transport, a private boat ride, and a Kerala seafood lunch.</li>
                <li><strong>Budget couples (2D/1N):</strong> A homestay plus a private speed boat or shikara keeps your total well under peak-season houseboat rates.</li>
                <li><strong>Groups & families of 4:</strong> Private boats are priced per boat (not per head), dropping your per-person cruise cost dramatically.</li>
              </ul>
            </div>

            <h2>Total Alleppey trip cost at a glance (1, 2 & 3 days)</h2>
            <p>
              Use this master planning table to match your duration and comfort level before booking hotels or boats.
              All totals reflect local expenses inside Alleppey (stays, backwater cruise, meals, and local autos/entry
              fees) and exclude trains or flights from cities like Bangalore, Chennai, or Mumbai.
            </p>
          </div>

          <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-600">
                <tr>
                  <th className="px-5 py-4 font-bold">Trip Format</th>
                  <th className="px-5 py-4 font-bold">Budget</th>
                  <th className="px-5 py-4 font-bold">Mid-Range</th>
                  <th className="px-5 py-4 font-bold">Luxury</th>
                  <th className="px-5 py-4 font-bold">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {tripBudgetOverview.map(([format, budget, mid, lux, note]) => (
                  <tr key={format} className="align-top">
                    <td className="px-5 py-4 font-bold text-gray-900">{format}</td>
                    <td className="px-5 py-4 font-semibold text-emerald-700">{budget}</td>
                    <td className="px-5 py-4 text-gray-800">{mid}</td>
                    <td className="px-5 py-4 text-gray-700">{lux}</td>
                    <td className="px-5 py-4 text-gray-600">{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-emerald-700">
            <h2>Line-by-line Alleppey expense breakdown</h2>
            <p>
              To build an accurate budget without guesswork, here is what each component actually costs locally in
              2026–2027. Note that third-party stays, houseboats, and taxis fluctuate by season and operator, so always
              confirm inclusions directly before paying an advance.
            </p>
          </div>

          <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-600">
                <tr>
                  <th className="px-5 py-4 font-bold">Category</th>
                  <th className="px-5 py-4 font-bold">Item</th>
                  <th className="px-5 py-4 font-bold">Typical Cost</th>
                  <th className="px-5 py-4 font-bold">What to Know</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {lineItemBreakdown.map(([cat, item, cost, info]) => (
                  <tr key={`${cat}-${item}`} className="align-top">
                    <td className="px-5 py-4 font-semibold text-emerald-800">{cat}</td>
                    <td className="px-5 py-4 font-bold text-gray-900">{item}</td>
                    <td className="px-5 py-4 font-semibold text-gray-900">{cost}</td>
                    <td className="px-5 py-4 text-gray-600">{info}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-emerald-700">
            <p>
              Want deep-dive numbers for a single line item? Compare neighborhoods in our{" "}
              <Link href="/blog/where-to-stay-in-alleppey-guide">where to stay in Alleppey guide</Link>, check exact AC
              timings and KIV rules in our{" "}
              <Link href="/blog/alleppey-houseboat-price-guide">Alleppey houseboat price guide</Link>, inspect fixed
              private packages in our{" "}
              <Link href="/blog/alleppey-speed-boat-cost-price-guide-2026">speed boat cost & price guide</Link>, and
              browse dish prices in our{" "}
              <Link href="/blog/alleppey-food-and-toddy-shop-guide">Alleppey food & toddy shop guide</Link>.
            </p>

            <h2>3 real sample Alleppey trip budgets (with the math)</h2>
            <p>
              Seeing total numbers side by side makes trade-offs obvious. Below are three real-world plans built around
              how most travellers actually split their money in Alleppey:
            </p>
          </div>

          <div className="my-8 space-y-6">
            {sampleBudgets.map((plan) => (
              <section key={plan.label} className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
                <div className="border-b border-gray-200 bg-gray-50 px-6 py-4">
                  <h3 className="text-lg font-bold text-gray-950">{plan.label}</h3>
                  <p className="mt-1 text-sm font-semibold text-emerald-700">{plan.total}</p>
                  <p className="mt-0.5 text-xs text-gray-500">{plan.note}</p>
                </div>
                <dl className="divide-y divide-gray-100">
                  {plan.items.map(([item, amount]) => (
                    <div key={item} className="flex items-start justify-between gap-4 px-6 py-3.5 text-sm">
                      <dt className="text-gray-700">{item}</dt>
                      <dd className="shrink-0 font-semibold text-gray-900">{amount}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>

          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-emerald-700">
            <p>
              For hour-by-hour routing that matches these budgets, pair this cost sheet with our{" "}
              <Link href="/blog/alleppey-1-day-trip-itinerary">Alleppey 1-day trip itinerary</Link> or{" "}
              <Link href="/blog/alleppey-2-day-itinerary">Alleppey 2-day itinerary</Link>. If you are arriving via Kochi
              or Bangalore, factor in your transfer costs using our{" "}
              <Link href="/blog/how-to-reach-alleppey-from-kochi">Kochi to Alleppey guide</Link> or{" "}
              <Link href="/blog/how-to-reach-alleppey-from-bangalore">Bangalore to Alleppey route guide</Link>.
            </p>

            <h2>How seasons affect your Alleppey budget</h2>
            <p>
              Timing your visit can swing accommodation and houseboat expenses by 40% to 100%—even when food, local
              buses, and direct speed boat rides stay unchanged:
            </p>
          </div>

          <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-600">
                <tr>
                  <th className="px-5 py-4 font-bold">Season</th>
                  <th className="px-5 py-4 font-bold">Stays & Houseboats</th>
                  <th className="px-5 py-4 font-bold">Direct Speed Boat Rates</th>
                  <th className="px-5 py-4 font-bold">Budget Tip</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {seasonBreakdown.map(([season, stays, boat, tip]) => (
                  <tr key={season} className="align-top">
                    <td className="px-5 py-4 font-bold text-gray-900">{season}</td>
                    <td className="px-5 py-4 text-gray-700">{stays}</td>
                    <td className="px-5 py-4 font-semibold text-emerald-700">{boat}</td>
                    <td className="px-5 py-4 text-gray-600">{tip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-emerald-700">
            <h2>5 smart ways to cut your Alleppey trip cost</h2>
            <ol>
              <li>
                <strong>Book boats directly at Finishing Point (skip touts):</strong> Commission brokers at the railway
                station and bus stand routinely add 20–40% markups. Use our{" "}
                <Link href="/blog/how-to-book-speed-boat-alleppey">direct jetty booking checklist</Link> to deal with
                licensed operators face-to-face.
              </li>
              <li>
                <strong>Pair a homestay with a narrow-canal cruise during peak weeks:</strong> Between mid-December and
                mid-January, swapping a surged overnight houseboat for a clean homestay plus a 1-hour private speed boat
                often saves ₹4,000–₹8,000 per couple—and lets you explore palm-shaded Kainakary canals wide houseboats
                physically cannot enter.
              </li>
              <li>
                <strong>Travel by Kerala’s coastal trains &amp; local ferries:</strong> Direct trains connecting
                Ernakulam, Alappuzha (ALLP), Kollam, and Varkala cost a fraction of private highway taxis while dodging
                NH66 congestion—and solo budget travellers can also browse routes in our{" "}
                <Link href="/blog/alleppey-public-ferry-guide">Alleppey public ferry (SWTD) guide</Link> for ₹10–₹40
                local backwater crossings.
              </li>
              <li>
                <strong>Watch for Monday museum & lighthouse closures:</strong> Planning your free beach evening and
                paid Revi Karunakaran Museum / Alappuzha Lighthouse visits on non-Monday days keeps you from wasting
                auto fares on closed gates.
              </li>
              <li>
                <strong>Split group boat rates cleanly:</strong> Both speed boats and shikaras charge per boat, not
                per head. For a family of four on our 1-hour Village Discovery speed boat (₹5,000 base for 3 + ₹500 for
                the 4th guest), the cost works out to just ₹1,375 per person for a private 30 km backwater safari.
              </li>
            </ol>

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
              No seasonal surges · Direct Finishing Point rates
            </p>
            <h2 className="mt-3 text-3xl font-bold">
              Plan your backwater ride around your budget
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-emerald-50">
              Tell us your group size and travel dates on WhatsApp. We will match you to the best-value private speed
              boat package—10 minutes (₹400/person, ₹1,300 min), 30 minutes (₹3,000 for up to 3), or 1 hour (₹5,000
              for up to 3)—with certified life jackets and zero broker fees.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl("Hi! I'm budgeting my Alleppey trip and would like to check fixed private speed boat rates.")}
                className="rounded-full bg-emerald-400 px-6 py-3 font-bold text-emerald-950 transition hover:bg-emerald-300"
              >
                Get exact quote on WhatsApp
              </a>
              <Link
                href="/blog/alleppey-speed-boat-cost-price-guide-2026"
                className="rounded-full border border-emerald-400 px-6 py-3 font-bold text-white transition hover:bg-white/10"
              >
                See full speed boat rates
              </Link>
            </div>
          </aside>

          <div className="mt-12 border-t border-gray-200 pt-8">
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-gray-500">Continue planning</p>
            <div className="grid gap-4 sm:grid-cols-3">
              <Link
                href="/blog/alleppey-houseboat-price-guide"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                Houseboat price guide →
              </Link>
              <Link
                href="/blog/alleppey-2-day-itinerary"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                Alleppey 2-day itinerary →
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
