import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SubpageFooter from "@/components/SubpageFooter";
import { getWhatsAppUrl } from "@/lib/contact";

const pageUrl = "https://speedboatalleppey.com/blog/how-to-reach-alleppey-from-hyderabad";
const imageUrl = "https://speedboatalleppey.com/blog/how-to-reach-alleppey-from-hyderabad.webp";
const imageAlt =
  "Crisp late-afternoon golden light over emerald Punnamada Lake in Alleppey as a sleek white private speed boat approaches a palm-lined backwater jetty";

export const metadata: Metadata = {
  title: "How to Reach Alleppey from Hyderabad (2027): Best Routes",
  description:
    "Plan Hyderabad to Alleppey (~1,100–1,245 km road): Sabari SF 20629 timings via Ernakulam/Kottayam, HYD–COK flights, AC buses, fares & jetty transfer tips.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "How to Reach Alleppey from Hyderabad (2027): Best Routes",
    description:
      "Complete Hyderabad to Alleppey (Alappuzha) travel guide: Sabari Superfast Express 20629/20630 via Ernakulam & Kottayam, direct HYD–COK flights, AC sleeper buses, NH44 road trip, and Finishing Point jetty transfer tips.",
    url: pageUrl,
    type: "article",
    publishedTime: "2027-01-02T00:00:00+05:30",
    modifiedTime: "2027-01-02T00:00:00+05:30",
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
    title: "How to Reach Alleppey from Hyderabad (2027): Best Routes",
    description:
      "Sabari SF 20629/20630 timings via ERN & KTYM (not ALLP), HYD–COK direct flights, sleeper buses, NH44 drive & same-day sunset speed boat tips.",
    images: [imageUrl],
  },
};

const transportComparison = [
  [
    "Flight (HYD → COK) + Cab",
    "4.5 – 5.5 hrs total",
    "₹5,500–₹10,000+ flight + cab",
    "Long weekends, families, honeymooners & anyone with 2–3 days in Kerala.",
  ],
  [
    "Train (20629 Sabari SF) + Transfer",
    "~24 – 26 hrs total",
    "₹670 (SL) | ₹1,755 (3A) | ₹2,520 (2A) + local leg",
    "Budget travellers & groups; board at SC or CHZ and transfer via ERN or KTYM.",
  ],
  [
    "AC Sleeper / Volvo Bus",
    "22 – 24 hrs",
    "₹3,200 – ₹6,000",
    "Last-minute trips when trains are waitlisted and direct flights spike.",
  ],
  [
    "Road Trip / Self-Drive (NH44)",
    "21 – 27 hrs driving (2 days)",
    "Fuel + tolls (1,100–1,245 km)",
    "Slow overland explorers pairing Bengaluru, Salem or Coimbatore with Kerala.",
  ],
];

const trainSchedule = [
  [
    "20629 (Down — Daily)",
    "SC 14:25 · CHZ 14:43 (Day 1)",
    "ERN 12:50 (Day 2)",
    "KTYM 14:12 (Day 2)",
    "~22h 25m to ERN · ~23h 47m to KTYM",
  ],
  [
    "20630 (Up — Daily)",
    "KTYM 09:35 · ERN 10:45 (Day 1)",
    "CHZ 10:24 (Day 2)",
    "SC 11:02 (Day 2)",
    "~24h 17m from ERN · ~25h 27m from KTYM",
  ],
];

const onwardTransfers = [
  [
    "Ernakulam (ERN) → Alappuzha (ALLP) train",
    "45 min – 1h 20m (Vande Bharat ~50 min)",
    "₹30–₹75 (Gen) | ₹145–₹160 (SL) | ₹270–₹500+ (CC/3A)",
    "Cheapest & smoothest rail hop if you have light luggage.",
  ],
  [
    "Kottayam (KTYM) → Alleppey KSRTC / private bus",
    "1h 15m – 1h 30m (~45–50 km)",
    "Low public bus fare",
    "Direct road link via the scenic Alappuzha–Changanassery (AC) Road.",
  ],
  [
    "Kottayam (KTYM) → Alleppey cab",
    "1h – 1h 15m (~45–50 km)",
    "₹1,500–₹2,900 (Hatch/Sedan) | ₹2,100–₹4,900 (SUV)",
    "Easiest for families with heavy bags going straight to Finishing Point.",
  ],
  [
    "Kottayam → Alleppey SWTD public ferry",
    "~2.5 hrs",
    "Budget government ferry ticket",
    "Unforgettable slow backwater arrival when ferry timings match.",
  ],
];

const roadStops = [
  [
    "Day 1: Hyderabad → Bengaluru / Salem",
    "~570 – 770 km",
    "Start by 4:30 AM on NH44 past Kurnool and Anantapur. Overnight near outer Bengaluru or push to Salem to trim Day 2.",
  ],
  [
    "Day 2: Bengaluru / Salem → Alappuzha",
    "~400 – 590 km",
    "Take NH544 through Coimbatore and Palakkad, then connect onto NH66 southward past Ernakulam into Alleppey before dusk.",
  ],
];

const faqs = [
  {
    question: "Is there a direct train from Hyderabad or Secunderabad to Alleppey (ALLP)?",
    answer:
      "No regular daily direct train runs straight from Secunderabad (SC) or Hyderabad into Alappuzha (ALLP) station. The flagship daily train—the 20629 Sabari Superfast Express—runs on the inland Kottayam line via Ernakulam Town (ERN) and Kottayam (KTYM). Deboard at either ERN or KTYM and take a short 45–90 minute rail, bus, or cab transfer to Alleppey.",
  },
  {
    question: "Does the Sabari Superfast Express (20629) stop at Charlapalli (CHZ)?",
    answer:
      "Yes. Train 20629 originates at Secunderabad Junction (SC) at 14:25 and makes a 1-minute stop at Charlapalli (CHZ) at 14:43 on Day 1. On the return journey, 20630 reaches CHZ at 10:24 and terminates at SC at 11:02 on Day 2. Always double-check live boarding station and timings on IRCTC or NTES before departure.",
  },
  {
    question: "Should I get off Sabari Express at Ernakulam (ERN) or Kottayam (KTYM) for Alleppey?",
    answer:
      "Ernakulam Town (ERN) is usually easier for budget and solo travellers because frequent coastal express and MEMU trains run southward to Alappuzha (ALLP) in 45–80 minutes. Kottayam (KTYM) works better if you prefer a shorter road transfer (~45–50 km via the scenic AC Road), a direct taxi to your resort or houseboat jetty, or connecting to a government SWTD backwater ferry.",
  },
  {
    question: "What is the fastest way to reach Alleppey from Hyderabad?",
    answer:
      "Take a direct daily flight from Rajiv Gandhi International Airport (HYD) to Cochin International Airport (COK)—about 1 hour 30 to 45 minutes in the air—followed by a 75–85 km NH66 cab straight to Alleppey (~1.75–2.25 hours). Door-to-door travel takes roughly 4.5 to 5.5 hours.",
  },
  {
    question: "Is it better to fly or take an AC sleeper bus from Hyderabad to Alleppey?",
    answer:
      "If you book 3–6 weeks ahead, a direct HYD–COK economy flight often costs ₹5,400–₹7,500—very close to peak AC sleeper bus fares of ₹3,200–₹6,000—while saving nearly 18 hours of tiring road transit. Buses make sense mainly for last-minute departures when flight prices spike above ₹11,000.",
  },
  {
    question: "Can I take a speed boat ride the same afternoon I arrive in Alleppey from Hyderabad?",
    answer:
      "Yes—especially if you land at Kochi on a morning flight or transfer promptly from Sabari Express (20629), which reaches ERN around 12:50 PM and KTYM around 2:12 PM. Once you reach Finishing Point Jetty, a 30-minute Lake Explorer or 1-hour Village Discovery private speed boat cruise lets you catch golden-hour backwater views well before the night navigation curfew.",
  },
];

export default function HowToReachAlleppeyFromHyderabadPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: "How to Reach Alleppey from Hyderabad (2027): Best Routes",
        description: metadata.description,
        image: imageUrl,
        datePublished: "2027-01-02",
        dateModified: "2027-01-02",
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
          { "@type": "ListItem", position: 3, name: "Hyderabad to Alleppey Guide", item: pageUrl },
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-emerald-950 to-gray-900 pb-16 pt-20 text-white sm:pb-20 sm:pt-28">
        <div className="pointer-events-none absolute inset-0 opacity-15">
          <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-teal-400 blur-[120px]" />
        </div>
        <div className="container relative z-10 mx-auto px-4 sm:px-6">
          <Link
            href="/blog"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-emerald-400 transition-colors hover:text-emerald-300"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            All Articles
          </Link>
          <div className="max-w-3xl">
            <span className="mb-4 inline-block rounded-full bg-teal-600 px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">
              Route Guide
            </span>
            <h1 className="mb-4 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
              How to Reach Alleppey from Hyderabad (2027): Best Routes
            </h1>
            <p className="text-lg leading-relaxed text-gray-300">
              Planning a Telangana-to-Kerala getaway? Compare direct HYD–COK flights, Sabari Superfast Express
              (20629/20630) via Ernakulam and Kottayam, AC sleeper buses, the NH44 drive, and Finishing Point jetty
              transfers.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-gray-400">
              <span>January 2027</span>
              <span>·</span>
              <span>8 min read</span>
              <span>·</span>
              <span>Updated for 2027</span>
            </div>
          </div>
        </div>
      </header>

      <article className="py-12 sm:py-16">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6">
          <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-2xl shadow-lg">
            <Image
              src="/blog/how-to-reach-alleppey-from-hyderabad.webp"
              alt={imageAlt}
              fill
              priority
              unoptimized={true}
              sizes="(max-width: 768px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          <div className="mb-10 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-widest text-emerald-800">Quick Local Verdict</p>
            <p className="mt-2 leading-relaxed text-gray-800">
              <strong>Fastest overall:</strong> Take a direct morning flight from <strong>Hyderabad (HYD)</strong> to{" "}
              <strong>Kochi (COK)</strong> (~1.5–1.75 hrs) and drive 75–85 km south via NH66 straight to Alleppey.{" "}
              <strong>Best budget route:</strong> Board the daily <strong>Sabari Superfast Express (20629)</strong> at
              Secunderabad or Charlapalli—just remember it runs via <strong>Ernakulam Town (ERN)</strong> and{" "}
              <strong>Kottayam (KTYM)</strong>, <em>not</em> Alappuzha (ALLP), so plan a quick 45–90 minute final leg.
            </p>
          </div>

          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-emerald-700">
            <p>
              Hyderabad sits roughly <strong>900–950 km</strong> north of Alappuzha by air and about{" "}
              <strong>1,100–1,245 km</strong> by road. Because Alleppey has neither a commercial airport nor a regular
              daily direct train from Hyderabad, picking the right Kerala gateway station saves hours on arrival day.
            </p>

            <h2>1. Hyderabad to Alleppey: Route &amp; Cost Comparison</h2>
            <p>
              Here is how the four main ways to travel stack up for time, typical budget, and trip style in 2027:
            </p>
          </div>

          <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-gray-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Option</th>
                  <th className="px-4 py-3 font-semibold">Travel Time</th>
                  <th className="px-4 py-3 font-semibold">Approx. One-Way Cost</th>
                  <th className="px-4 py-3 font-semibold">Best For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {transportComparison.map((row) => (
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
            <h2>2. By Flight: HYD → COK + NH66 Transfer (Fastest)</h2>
            <p>
              Flying into <strong>Cochin International Airport (COK)</strong> is easily the smartest move for short
              3- to 5-day Kerala holidays. Airlines such as <strong>IndiGo</strong> and{" "}
              <strong>Air India Express</strong> operate multiple daily non-stop flights from Rajiv Gandhi International
              Airport (HYD) to COK, with flying times of roughly <strong>1 hour 30 minutes to 1 hour 45 minutes</strong>.
            </p>
            <ul>
              <li>
                <strong>Typical economy fare range:</strong> Book 1–3 months ahead for{" "}
                <strong>₹5,400–₹7,000</strong> one-way. Standard bookings average{" "}
                <strong>₹7,500–₹10,000</strong>, while last-minute departures, long weekends, Onam, and Christmas can
                climb to <strong>₹11,000–₹16,000+</strong>.
              </li>
              <li>
                <strong>Final stretch to Alleppey:</strong> COK lies roughly <strong>75–85 km</strong> north of
                Alappuzha (~1 hour 45 minutes to 2 hours 15 minutes by cab via NH66). For step-by-step prepaid taxi
                rates, pickup points, and highway timing advice, read our dedicated{" "}
                <Link href="/blog/how-to-reach-alleppey-from-kochi">Kochi to Alleppey route guide</Link>.
              </li>
              <li>
                <strong>Smart scheduling tip:</strong> Take an early-morning HYD–COK flight so you roll into Alleppey
                before lunch—perfect timing for houseboat check-in or an afternoon private speed boat ride.
              </li>
            </ul>

            <h2>3. By Train: Sabari Superfast Express (20629 / 20630)</h2>
            <p>
              This is where many outdated travel blogs trip visitors up: the old 17230/17229 Sabari Express has been
              upgraded to the <strong>Sabari Superfast Express (20629 / 20630)</strong>, and{" "}
              <strong>it does not pass through Alappuzha (ALLP)</strong>. Instead, it travels the inland route through{" "}
              <strong>Ernakulam Town (ERN)</strong> and <strong>Kottayam (KTYM)</strong> toward Kollam and
              Thiruvananthapuram.
            </p>
          </div>

          <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-gray-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Train</th>
                  <th className="px-4 py-3 font-semibold">Origin / Boarding</th>
                  <th className="px-4 py-3 font-semibold">Key Stop 1</th>
                  <th className="px-4 py-3 font-semibold">Key Stop 2 / End</th>
                  <th className="px-4 py-3 font-semibold">Approx. Duration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {trainSchedule.map((row) => (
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
            <p>
              <strong>Approximate IRCTC fares (Secunderabad / Charlapalli → Kottayam):</strong> Sleeper (SL){" "}
              <strong>~₹670</strong> · 3rd AC (3A) <strong>~₹1,755</strong> · 2nd AC (2A) <strong>~₹2,520</strong> ·
              1st AC (1A) <strong>~₹4,275</strong>. Note that east-Hyderabad travellers can conveniently board at{" "}
              <strong>Charlapalli (CHZ)</strong> instead of travelling all the way to Secunderabad.{" "}
              <em>
                Always verify current train schedules, platform changes, and fares on the official IRCTC / NTES app
                before booking.
              </em>
            </p>
            <p>
              <strong>Should you alight at Ernakulam Town (ERN) or Kottayam (KTYM)?</strong> Compare your four best
              onward connections straight into Alleppey:
            </p>
          </div>

          <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-gray-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Onward Leg</th>
                  <th className="px-4 py-3 font-semibold">Duration / Distance</th>
                  <th className="px-4 py-3 font-semibold">Approx. Fare</th>
                  <th className="px-4 py-3 font-semibold">Local Tip</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {onwardTransfers.map((row) => (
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
            <p>
              Travelling light and love slow local experiences? The Kottayam-to-Alappuzha government boat route is one
              of Kerala&apos;s greatest budget rides—check daily timings and jetty pointers in our{" "}
              <Link href="/blog/alleppey-public-ferry-guide">Alleppey SWTD public ferry guide</Link>.
            </p>
            <p>
              <em>Alternative rail route:</em> When Sabari SF berths are sold out during peak season, search for weekly
              special trains running toward Kollam or Kottayam, or book a frequent Hyderabad–Chennai / Hyderabad–Ernakulam
              connection and switch onto the coastal Kerala line.
            </p>

            <h2>4. By Bus: Direct &amp; Multi-Leg AC Sleepers</h2>
            <p>
              Private multi-axle AC sleeper and Volvo services occasionally connect Hyderabad and Alappuzha directly or
              via Bengaluru/Ernakulam. Expect <strong>22–24 hours</strong> on the road with typical ticket prices between{" "}
              <strong>₹3,200 and ₹6,000</strong> depending on operator and festival demand.
            </p>
            <p>
              <strong>Honest local advice:</strong> Because sleeper bus fares often approach advance-booked{" "}
              <strong>HYD–COK flight prices</strong>, buses usually make sense only for last-minute trips or if you
              strongly prefer skipping airports and train waitlists.
            </p>

            <h2>5. By Road / Self-Drive (NH44 → NH544 → NH66)</h2>
            <p>
              Driving from Hyderabad to Alleppey covers roughly <strong>1,100–1,245 km</strong> and takes{" "}
              <strong>21–27 hours</strong> behind the wheel depending on city exits and breaks. Split it comfortably into
              two days rather than attempting a tiring non-stop marathon:
            </p>
          </div>

          <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-gray-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Suggested Split</th>
                  <th className="px-4 py-3 font-semibold">Distance</th>
                  <th className="px-4 py-3 font-semibold">Route &amp; Timing Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {roadStops.map((row) => (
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
            <h2>6. Reaching Finishing Point Jetty &amp; Timing Your First Boat Ride</h2>
            <p>
              <strong>Finishing Point Boat Jetty</strong> is Alleppey&apos;s main hub for licensed houseboats,
              shikaras, and private speed boats:
            </p>
            <ul>
              <li>
                <strong>From Alappuzha Railway Station (ALLP):</strong> Distance is{" "}
                <strong>5.7–6.6 km (15–20 minutes)</strong>. Auto-rickshaws wait right outside the exit and typically
                charge <strong>₹100–₹150</strong> (occasionally up to ₹200 with heavy luggage or peak demand). Confirm
                the fare or meter before setting off.
              </li>
              <li>
                <strong>Using the arrival afternoon wisely:</strong> Houseboat check-in normally starts at 12:00 PM. If
                you arrive via Sabari Express (ERN ~12:50 PM or KTYM ~2:12 PM) and reach Alleppey between 3:00 and
                4:30 PM, you are right in the golden window for a{" "}
                <Link href="/blog/best-time-of-day-speed-boat-alleppey">late-afternoon speed boat cruise</Link> before
                the Kerala Maritime Board night navigation curfew (5:30 PM–6:00 AM).
              </li>
              <li>
                <strong>Skip dockside broker markups:</strong> Walk-up commissions near the jetty can inflate boat
                quotes sharply. Review direct operator tips in our{" "}
                <Link href="/blog/how-to-book-speed-boat-alleppey">how to book a speed boat in Alleppey guide</Link>,
                and if you are also budgeting an overnight kettuvallam, check realistic seasonal rates in our{" "}
                <Link href="/blog/alleppey-houseboat-price-guide">Alleppey houseboat price guide</Link>.
              </li>
            </ul>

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
              Arriving from Hyderabad?
            </p>
            <h2 className="mt-3 text-3xl font-bold">
              Step off the train or flight straight onto the backwaters
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-emerald-50">
              Message us on WhatsApp with your flight landing or Sabari Express arrival time and we will hold a private
              slot at Finishing Point Jetty. Transparent direct rates: <strong>₹1,300 min</strong> (10-min Quick Thrill,
              ₹400/person), <strong>₹3,000</strong> (30-min Lake Explorer, up to 3 guests, +₹400/extra), or{" "}
              <strong>₹5,000</strong> (1-hour Village Discovery, up to 3 guests, +₹500/extra). 25% advance locks your
              slot with free 24-hour cancellation.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl("Hi! I'm travelling to Alleppey from Hyderabad and would like to check private speed boat slots.")}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-amber-400 px-6 py-3 font-extrabold text-emerald-950 transition hover:bg-amber-300"
              >
                Check Slots on WhatsApp
              </a>
              <Link
                href="/#booking-widget"
                className="rounded-full border border-emerald-400 px-6 py-3 font-bold text-white transition hover:bg-white/10"
              >
                View speed boat packages
              </Link>
            </div>
          </aside>

          <div className="mt-12 border-t border-gray-200 pt-8">
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-gray-500">Continue planning</p>
            <div className="grid gap-4 sm:grid-cols-3">
              <Link
                href="/blog/how-to-reach-alleppey-from-kochi"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                Kochi / COK transfer guide →
              </Link>
              <Link
                href="/blog/alleppey-public-ferry-guide"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                SWTD public ferry timings →
              </Link>
              <Link
                href="/blog/alleppey-2-day-itinerary"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                Alleppey 2-day itinerary →
              </Link>
            </div>
          </div>
        </div>
      </article>

      <SubpageFooter />
    </main>
  );
}
