import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SubpageFooter from "@/components/SubpageFooter";
import { getWhatsAppUrl } from "@/lib/contact";

const pageUrl = "https://speedboatalleppey.com/blog/alleppey-houseboat-price-guide";
const imageUrl = "https://speedboatalleppey.com/blog/alleppey-houseboat-price-guide.webp";

export const metadata: Metadata = {
  title: "Alleppey Houseboat Price Guide (2026–2027): Rates & AC Rules",
  description:
    "Check 2026–2027 Alleppey houseboat prices for 1BR, 2BR & day cruises (Deluxe, Premium & Luxury), AC timings, peak surcharges, hidden fees & KIV licensing.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Alleppey Houseboat Price Guide (2026–2027): Rates & AC Rules",
    description:
      "Honest 2026–2027 Alleppey houseboat tariffs for overnight stays and day cruises, Deluxe vs Premium vs Luxury AC timings, peak-season surges, and licensing checks.",
    url: pageUrl,
    type: "article",
    publishedTime: "2026-12-19T00:00:00+05:30",
    modifiedTime: "2026-12-19T00:00:00+05:30",
    images: [
      {
        url: imageUrl,
        width: 1344,
        height: 756,
        alt: "Traditional Kerala thatched kettuvallam houseboat gliding across calm emerald Alleppey backwaters lined with coconut palms in golden morning light",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alleppey Houseboat Price Guide (2026–2027): Rates & AC Rules",
    description:
      "1BR, 2BR & day-cruise Alleppey houseboat tariffs, AC hours, peak surcharges, hidden fees, and KIV license tips for 2026–2027.",
    images: [imageUrl],
  },
};

const houseboatTariffs = [
  [
    "1-Bedroom Overnight (2 guests)",
    "₹10,000 – ₹12,500",
    "₹15,000 – ₹16,500",
    "₹21,000 – ₹25,000+",
  ],
  [
    "2-Bedroom Overnight (4 guests)",
    "₹15,000 – ₹18,000",
    "₹21,000 – ₹23,000",
    "₹30,000 – ₹35,000+",
  ],
  [
    "3-Bedroom Overnight (6 guests)",
    "₹20,000 – ₹24,000",
    "₹27,000 – ₹32,000",
    "₹38,000 – ₹45,000+",
  ],
  [
    "6-Hour Day Cruise (11 AM – 5 PM)",
    "₹8,000 – ₹10,000",
    "₹11,000 – ₹14,000",
    "₹16,000 – ₹20,000+",
  ],
];

const tierComparison = [
  [
    "Deluxe",
    "Silver Star / Silver Vessel",
    "Bedroom only, 9:00 PM – 6:00 AM",
    "Traditional coir-finished interiors, standard Kerala meals (chicken/fish fry), private crew of 3.",
  ],
  [
    "Premium",
    "Gold Star / Gold Vessel",
    "Extended evening-to-morning AC (often on request in lounge)",
    "Upgraded bedding, wider glass-fronted deck, enhanced seafood menu (Karimeen / prawns), smoother layout.",
  ],
  [
    "Luxury",
    "Diamond Vessel (incl. Green Palm eco-standards)",
    "Full 24-hour AC across bedrooms & living area",
    "Glass-walled suites, upper sundeck lounge, custom chef-prepared menu, modern bath fittings.",
  ],
];

const scheduleTimeline = [
  ["12:00 PM", "Boarding & Welcome Drink", "Board near Finishing Point / Punnamada jetty with tender coconut or fresh lime juice."],
  ["1:00 PM – 2:30 PM", "Lunch Stop", "Traditional Kerala Sadya-style lunch with fish fry or Karimeen served on board while moored in shade."],
  ["2:30 PM – 5:30 PM", "Backwater Cruise", "Slow scenic glide across Punnamada Lake, open Vembanad stretches, and R-Block / H-Block paddy fields."],
  ["5:30 PM", "Mandatory Night Anchoring", "Per Kerala Port & Maritime rules, houseboats halt before dusk to protect local fishermen's nets and ensure safety."],
  ["7:30 PM – 9:00 AM", "Dinner, Overnight & Checkout", "Freshly cooked dinner, overnight moored sleep, breakfast at 8:00 AM, and disembarkation at 9:00 AM."],
];

const faqs = [
  {
    question: "What is the average price of a houseboat in Alleppey for 2 people?",
    answer:
      "During standard and off-peak months in 2026–2027, a private 1-bedroom overnight houseboat for 2 guests costs ₹10,000–₹12,500 (Deluxe), ₹15,000–₹16,500 (Premium), or ₹21,000–₹25,000+ (Luxury). All overnight rates include lunch, evening tea/snacks, dinner, and breakfast.",
  },
  {
    question: "How much does an Alleppey houseboat day cruise cost?",
    answer:
      "A private 6-hour day cruise (typically 11:00 AM to 5:00 PM) starts around ₹8,000–₹10,000 for a Deluxe boat with lunch and evening snacks included, scaling up to ₹16,000–₹20,000+ for Luxury vessels. It does not include an overnight stay or breakfast.",
  },
  {
    question: "Is AC on for 24 hours in an Alleppey houseboat?",
    answer:
      "Only on Luxury (Diamond Vessel) and select full-time AC Premium bookings. On standard Deluxe houseboats, air conditioning is restricted to the bedrooms from roughly 9:00 PM to 6:00 AM because daytime lake breezes cool the open deck and generators overheat under continuous daytime load.",
  },
  {
    question: "Why do Alleppey houseboat prices jump in December and Onam?",
    answer:
      "Peak demand blocks—especially December 20 to January 5 (Christmas & New Year), Onam week, and major long weekends—push tariffs up by 1.5x to 2x. Booking 4–8 weeks in advance avoids last-minute broker markups at the jetty.",
  },
  {
    question: "Are extra charges common when booking an Alleppey houseboat?",
    answer:
      "Yes—always confirm before paying whether quoted rates include GST, extra-adult mattresses (typically ₹1,500–₹2,500/person), daytime AC upgrades (₹1,000–₹2,500 extra), premium seafood like tiger prawns or crab, and pickup transfers from Kochi.",
  },
];

export default function AlleppeyHouseboatPriceGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: "Alleppey Houseboat Price Guide (2026–2027): Rates & AC Rules",
        description: metadata.description,
        image: imageUrl,
        datePublished: "2026-12-19",
        dateModified: "2026-12-19",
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
          { "@type": "ListItem", position: 3, name: "Alleppey Houseboat Price Guide", item: pageUrl },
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
            <span className="text-white">Alleppey Houseboat Price Guide</span>
          </nav>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
            Pricing &amp; Planning · Updated December 2026
          </p>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            Alleppey Houseboat Price Guide (2026–2027): Rates, Tiers &amp; AC Rules
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-200">
            Quotes for Alleppey houseboats swing wildly from ₹8,000 to over ₹35,000 a night. Here is a transparent,
            local breakdown of real 2026–2027 tariffs, Kerala Tourism classifications, AC hour limits, peak-season
            surges, and how to avoid uncertified boats or hidden charges.
          </p>
          <p className="mt-5 text-sm text-gray-300">8 min read · Local backwater tariff &amp; rules guide</p>
        </div>
      </header>

      <article className="py-12 sm:py-16">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6">
          <figure className="mb-12 overflow-hidden rounded-3xl bg-gray-100 shadow-xl">
            <Image
              src="/blog/alleppey-houseboat-price-guide.webp"
              alt="Traditional Kerala thatched kettuvallam houseboat gliding across calm emerald Alleppey backwaters lined with coconut palms in golden morning light"
              width={1344}
              height={756}
              priority
              className="h-auto w-full"
            />
            <figcaption className="px-5 py-3 text-sm text-gray-500">
              A traditional Kerala kettuvallam houseboat cruising calm palm-fringed stretches of Alleppey&apos;s
              backwaters—rates vary sharply by bedroom count, AC hours, and travel dates.
            </figcaption>
          </figure>

          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-emerald-700">
            <p className="lead text-xl text-gray-700">
              <strong>Understanding Alleppey houseboat pricing before you arrive saves thousands of rupees.</strong>{" "}
              Unlike metered rides, private <em>kettuvallam</em> (traditional rice barge) tariffs change with season,
              air-conditioning hours, boat classification, and whether you book directly or through a middleman near
              Finishing Point.
            </p>

            <div className="not-prose my-10 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <h2 className="text-xl font-bold text-emerald-950">Quick tariff snapshot (2026–2027)</h2>
              <ul className="mt-4 space-y-2 text-emerald-950">
                <li><strong>1-Bedroom overnight (2 guests):</strong> ₹10,000 – ₹25,000+ depending on Deluxe, Premium, or Luxury tier.</li>
                <li><strong>6-Hour day cruise (11:00 AM – 5:00 PM):</strong> ₹8,000 – ₹20,000+ (includes lunch &amp; snacks, no overnight stay).</li>
                <li><strong>Overnight check-in / check-out:</strong> Strictly 12:00 PM check-in to 9:00 AM next day (21 hours total).</li>
                <li><strong>Night navigation rule:</strong> Boats must anchor by 5:30 PM dusk under Kerala Port regulations.</li>
                <li><strong>Peak surcharge window:</strong> Expect 1.5x–2x base rates during Dec 20 – Jan 5, Onam, and major long weekends.</li>
              </ul>
            </div>

            <h2>1. Alleppey Houseboat Price Table (2026–2027)</h2>
            <p>
              The ranges below reflect <strong>standard and off-peak private boat rates</strong> (never shared with
              strangers) across licensed operators in Alappuzha. Overnight packages include a welcome drink, lunch,
              evening tea/snacks, dinner, and breakfast.
            </p>
          </div>

          <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-gray-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Package &amp; Capacity</th>
                  <th className="px-4 py-3 font-semibold">Deluxe</th>
                  <th className="px-4 py-3 font-semibold">Premium</th>
                  <th className="px-4 py-3 font-semibold">Luxury</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {houseboatTariffs.map((row) => (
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
            <p className="text-sm text-gray-600">
              <em>Note on season swings:</em> October through February is peak backwater weather (see our{" "}
              <Link href="/blog/best-time-to-visit-alleppey-backwaters">month-by-month Alleppey weather guide</Link>).
              Between December 20 and January 5, even a Deluxe 1-bedroom boat regularly jumps above ₹18,000–₹24,000 per
              night. Monsoon months (June–August) offer the lowest negotiable rates.
            </p>

            <h2>2. Deluxe vs. Premium vs. Luxury: AC Rules &amp; Classifications</h2>
            <p>
              The biggest source of guest disappointment in Alleppey is assuming &ldquo;AC houseboat&rdquo; means
              round-the-clock air conditioning. Kerala&apos;s Department of Tourism classifies registered vessels under
              its revised <strong>Silver Vessel, Gold Vessel, and Diamond Vessel</strong> standards (updating the legacy
              Silver Star, Gold Star, and eco-focused Green Palm ratings):
            </p>
          </div>

          <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-gray-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Category</th>
                  <th className="px-4 py-3 font-semibold">Tourism Classification</th>
                  <th className="px-4 py-3 font-semibold">AC Timings</th>
                  <th className="px-4 py-3 font-semibold">Key Differences</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {tierComparison.map((row) => (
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
            <h2>3. Standard Overnight Check-In, Cruising &amp; Night Ban Rules</h2>
            <p>
              Every registered Alleppey houseboat runs on a tight, government-regulated daily schedule. Knowing the
              exact cruising window helps you plan arrival trains or cabs from Kochi without paying for wasted hours:
            </p>
          </div>

          <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-gray-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Time</th>
                  <th className="px-4 py-3 font-semibold">Stage</th>
                  <th className="px-4 py-3 font-semibold">What Actually Happens</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {scheduleTimeline.map((row) => (
                  <tr key={row[0]} className="odd:bg-white even:bg-gray-50">
                    {row.map((cell, index) => (
                      <td
                        key={`${row[0]}-${index}`}
                        className={`px-4 py-3 ${index === 0 ? "font-semibold text-gray-900 whitespace-nowrap" : "text-gray-700"}`}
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
            <h2>4. What&apos;s Included vs. Common Hidden Fees</h2>
            <p>
              If an online quote looks suspiciously cheaper than the ranges above (for example, ₹6,500 for an overnight
              1-bedroom boat during winter), check the fine print for these frequent add-ons:
            </p>
            <ul>
              <li>
                <strong>Daytime AC surcharge:</strong> Turning on bedroom AC between 12:00 PM and 9:00 PM on a Deluxe
                boat commonly adds ₹1,000–₹2,500 to your final bill.
              </li>
              <li>
                <strong>Extra adult / child charges:</strong> Base rates cover 2 guests per bedroom. Additional guests
                (with floor mattress and meals) generally add ₹1,500–₹2,500 per adult.
              </li>
              <li>
                <strong>Premium seafood requests:</strong> Standard menus include pearl spot (<em>Karimeen</em>) or
                local fish fry at lunch; tiger prawns, crab, or lobster are usually billed at market rate.
              </li>
              <li>
                <strong>GST &amp; parking fees:</strong> Confirm in writing whether 5%–12% tax and jetty parking near
                Finishing Point are included.
              </li>
              <li>
                <strong>Broker / street-tout commissions:</strong> Unsolicited agents approaching cars near Alappuzha
                town routinely add 20%–40% margins without guaranteeing boat quality.
              </li>
            </ul>

            <h2>5. Checklist: Verify a Licensed Houseboat Before Paying</h2>
            <ol>
              <li>
                <strong>Ask for the KIV registration number:</strong> Every legal Kerala houseboat must carry an active
                Kerala Inland Vessels (KIV) registration covering hull fitness, fire extinguishers, and life jackets.
              </li>
              <li>
                <strong>Request recent, unedited boat photos:</strong> Confirm the exact boat name rather than accepting
                generic &ldquo;similar category&rdquo; brochure shots.
              </li>
              <li>
                <strong>Lock AC hours &amp; menu in writing:</strong> Screenshot WhatsApp confirmation stating exact AC
                windows, whether the boat is private, and total payable balance at check-in.
              </li>
              <li>
                <strong>Know where to complain if issues arise:</strong> The District Tourism Promotion Council (DTPC)
                Alappuzha oversees tourist grievance redressal and promotes verified backwater practices.
              </li>
              <li>
                <strong>Check route limits honestly:</strong> Large multi-bedroom houseboats can only cruise wide lakes
                and major trunk canals—they cannot enter the narrow coconut-shaded village waterways of Kainakary.
              </li>
            </ol>

            <h2>6. Skipping the Overnight Houseboat? A Faster, Fixed-Rate Alternative</h2>
            <p>
              Spending ₹10,000–₹25,000+ is not necessary to experience Alleppey&apos;s best waterways—especially if you
              are visiting on a day trip or staying at a boutique lakeside resort (see our{" "}
              <Link href="/blog/where-to-stay-in-alleppey-guide">where to stay in Alleppey guide</Link>).
            </p>
            <p>
              Still deciding which vessel suits your trip? Read our side-by-side{" "}
              <Link href="/blog/speed-boat-vs-houseboat-alleppey">speed boat vs. houseboat comparison</Link>—or explore
              transparent fixed tariffs in our{" "}
              <Link href="/blog/alleppey-speed-boat-cost-price-guide-2026">
                Alleppey speed boat cost &amp; price guide
              </Link>
              . A 100% private speed boat charter from Finishing Point lets you cruise open Vembanad Lake <em>and</em>{" "}
              narrow village canals restricted to big houseboats, with fixed year-round rates starting at{" "}
              <strong>₹1,300</strong> (10-minute express) up to <strong>₹5,000</strong> (1-hour Village Discovery for
              up to 3 guests). You can also compare slower open-canopy rides in our{" "}
              <Link href="/blog/shikara-boat-vs-speed-boat-alleppey">shikara vs. speed boat guide</Link> or browse
              every backwater option in our{" "}
              <Link href="/blog/alleppey-backwater-tour-guide">complete Alleppey backwater tour guide</Link>.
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
              Fixed Year-Round Private Rates
            </p>
            <h2 className="mt-3 text-3xl font-bold">
              Explore the canals houseboats can&apos;t reach
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-emerald-50">
              Skip seasonal houseboat price surges and 5:30 PM anchoring limits. Book a 100% private speed boat directly
              from Finishing Point—starting at ₹1,300 (10 min), ₹3,000 (30 min, up to 3 guests), or ₹5,000 (1 hour
              Village Discovery, up to 3 guests) with certified life jackets and zero broker markups.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl("Hi! I'm comparing boat options in Alleppey and would like to check private speed boat availability.")}
                className="rounded-full bg-amber-400 px-6 py-3 font-extrabold text-emerald-950 transition hover:bg-amber-300"
              >
                Book Private Speed Boat on WhatsApp
              </a>
              <Link
                href="/blog/how-to-book-speed-boat-alleppey"
                className="rounded-full border border-emerald-400 px-6 py-3 font-bold text-white transition hover:bg-white/10"
              >
                Direct booking checklist
              </Link>
            </div>
          </aside>

          <div className="mt-12 border-t border-gray-200 pt-8">
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-gray-500">Continue planning</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <Link
                href="/blog/alleppey-trip-cost-budget-guide"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                Full Alleppey trip budget →
              </Link>
              <Link
                href="/blog/speed-boat-vs-houseboat-alleppey"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                Speed boat vs houseboat →
              </Link>
              <Link
                href="/blog/alleppey-speed-boat-cost-price-guide-2026"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                Speed boat price guide →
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
