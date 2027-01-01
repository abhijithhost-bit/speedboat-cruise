import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SubpageFooter from "@/components/SubpageFooter";
import { getWhatsAppUrl } from "@/lib/contact";

const pageUrl = "https://speedboatalleppey.com/blog/how-to-reach-alleppey-from-bangalore";
const imageUrl = "https://speedboatalleppey.com/blog/how-to-reach-alleppey-from-bangalore.webp";

export const metadata: Metadata = {
  title: "Bangalore to Alleppey (2026–2027): Train, Bus & Flight",
  description:
    "Plan Bangalore to Alleppey (560–590 km): daily train 16315 timings (SBC to ALLP), KSRTC AC buses, BLR–COK flights, NH44/NH544 road trip & jetty transfer.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "How to Reach Alleppey from Bangalore (2026–2027): Best Routes",
    description:
      "Complete Bangalore (Bengaluru) to Alleppey travel guide: direct overnight train 16315, KSRTC & Volvo sleepers, BLR–COK flights, NH44/NH544 drive & Finishing Point jetty tips.",
    url: pageUrl,
    type: "article",
    publishedTime: "2026-12-21T00:00:00+05:30",
    modifiedTime: "2026-12-21T00:00:00+05:30",
    images: [
      {
        url: imageUrl,
        width: 1344,
        height: 756,
        alt: "Morning sunlight over misty emerald Alleppey backwaters lined with coconut palms and a scenic Kerala bridge with a white speed boat gliding below",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Reach Alleppey from Bangalore (2026–2027): Best Routes",
    description:
      "Direct train 16315 (SBC to ALLP), overnight AC buses, BLR–COK flights, NH44/NH544 road trip & ALLP station to jetty directions.",
    images: [imageUrl],
  },
};

const transportComparison = [
  [
    "Direct Overnight Train (16315)",
    "~12h 37m",
    "₹380–₹450 (SL) | ₹1,100–₹2,500+ (3AC/2AC)",
    "Comfort + value; arrives at ALLP at 05:12 AM in time for sunrise cruises.",
  ],
  [
    "Overnight Bus (KSRTC / Volvo)",
    "11 – 14 hrs",
    "₹1,300–₹1,700 (KSRTC) | ₹1,800–₹3,500+ (Private)",
    "Last-minute weekend planners when train berths are waitlisted.",
  ],
  [
    "Flight (BLR → COK) + Cab",
    "4 – 5 hrs total",
    "₹3,500–₹7,000+ flight + ₹2,000–₹3,000 cab",
    "Shortest travel time for long-weekend trips and families with kids.",
  ],
  [
    "Road Trip / Self-Drive (NH44–NH544)",
    "10.5 – 13.5 hrs",
    "Fuel + tolls (560–590 km)",
    "Groups wanting flexible highway stops across Salem, Coimbatore & Thrissur.",
  ],
];

const trainSchedule = [
  ["16315 (Down)", "KSR Bengaluru (SBC) → Alappuzha (ALLP)", "Departs 16:35 (Day 1)", "Arrives 05:12 (Day 2)", "Daily (~12h 37m)"],
  ["16316 (Up / Return)", "Alappuzha (ALLP) → KSR Bengaluru (SBC)", "Departs 19:15 (Day 1)", "Arrives 08:20 (Day 2)", "Daily (~13h 05m)"],
];

const faqs = [
  {
    question: "Which train goes directly from Bangalore to Alleppey (Alappuzha)?",
    answer:
      "The daily Mysuru–Thiruvananthapuram North (Kochuveli) Express (Train 16315) departs KSR Bengaluru (SBC) at 16:35 and reaches Alappuzha (ALLP) directly at 05:12 the next morning (~12h 37m). For the return journey, Train 16316 leaves Alappuzha at 19:15 and arrives at KSR Bengaluru at 08:20. Always verify live schedules and seat availability on IRCTC or NTES before travelling.",
  },
  {
    question: "Does the Island Express (16525 / 16526) stop at Alleppey?",
    answer:
      "No. Train 16525/16526 (Kanyakumari–KSR Bengaluru Island Express) runs through the inland Kottayam corridor rather than coastal Alappuzha (ALLP). Double-check the destination station code reads ALLP before confirming tickets.",
  },
  {
    question: "What is the fastest way to reach Alleppey from Bangalore?",
    answer:
      "Flying from Kempegowda International Airport (BLR) to Cochin International Airport (COK) takes about 1 hour, followed by an 80–85 km cab or bus ride south to Alleppey—roughly 4 to 5 hours door-to-door.",
  },
  {
    question: "What is the best driving route from Bangalore to Alleppey?",
    answer:
      "The smoothest corridor (560–590 km) follows NH44 south via Hosur, Krishnagiri, Dharmapuri, and Salem, then switches onto NH544 west through Avinashi, Coimbatore, Palakkad, Thrissur, and Ernakulam/Vyttila before continuing south to Alappuzha. Starting around 4:00–5:00 AM avoids Bengaluru exit traffic.",
  },
  {
    question: "How do I get from Alappuzha Railway Station (ALLP) to Finishing Point Jetty?",
    answer:
      "Finishing Point / Punnamada Jetty is 5.5 to 6.6 km (10–15 minutes) from Alappuzha Railway Station (ALLP). An auto-rickshaw costs roughly ₹100–₹150 and a taxi costs ₹250–₹400. Tell your driver 'Finishing Point / Punnamada Jetty' rather than the public town Boat Jetty near the KSRTC bus stand.",
  },
];

export default function HowToReachAlleppeyFromBangalorePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: "How to Reach Alleppey from Bangalore (2026–2027): Best Routes",
        description: metadata.description,
        image: imageUrl,
        datePublished: "2026-12-21",
        dateModified: "2026-12-21",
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
          { "@type": "ListItem", position: 3, name: "Bangalore to Alleppey Guide", item: pageUrl },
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
            <span className="text-white">Bangalore to Alleppey Guide</span>
          </nav>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
            Route Guide · Updated December 2026
          </p>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            How to Reach Alleppey from Bangalore (2026–2027): Train, Bus, Flight &amp; Road Trip
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-200">
            Planning a weekend or holiday escape from Bengaluru to Kerala&apos;s backwaters? Compare direct overnight
            train 16315 timings, KSRTC &amp; Volvo AC buses, quick BLR–COK flights, the NH44/NH544 driving corridor, and
            exact directions from Alappuzha station to Finishing Point jetty.
          </p>
          <p className="mt-5 text-sm text-gray-300">8 min read · Practical interstate route &amp; arrival guide</p>
        </div>
      </header>

      <article className="py-12 sm:py-16">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6">
          <figure className="mb-12 overflow-hidden rounded-3xl bg-gray-100 shadow-xl">
            <Image
              src="/blog/how-to-reach-alleppey-from-bangalore.webp"
              alt="Morning sunlight over misty emerald Alleppey backwaters lined with coconut palms and a scenic Kerala bridge with a white speed boat gliding below"
              width={1344}
              height={756}
              priority
              className="h-auto w-full"
            />
            <figcaption className="px-5 py-3 text-sm text-gray-500">
              Arriving early from Bengaluru lets you step straight onto calm, misty emerald backwaters in Alleppey
              hours before midday crowds build.
            </figcaption>
          </figure>

          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-emerald-700">
            <p className="lead text-xl text-gray-700">
              <strong>Reaching Alleppey (Alappuzha) from Bangalore covers 560–590 km by road</strong>—close enough for
              an effortless overnight train or sleeper bus, and just 4–5 hours door-to-door if you fly into Kochi.
              Choosing the right mode also decides whether you catch Alleppey&apos;s quietest sunrise water slot or
              spend half your first day in transit.
            </p>

            <div className="not-prose my-10 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <h2 className="text-xl font-bold text-emerald-950">Quick route snapshot: Bangalore to Alleppey</h2>
              <ul className="mt-4 space-y-2 text-emerald-950">
                <li><strong>Road distance:</strong> 560–590 km via NH44 &amp; NH544 (10.5–13.5 hrs drive).</li>
                <li><strong>Best value &amp; comfort:</strong> Daily direct Train <strong>16315</strong> (SBC 16:35 → ALLP 05:12).</li>
                <li><strong>Fastest door-to-door:</strong> Flight BLR → COK (~1 hr) + 80–85 km onward ride (~4–5 hrs total).</li>
                <li><strong>Budget overnight option:</strong> KSRTC Airavat / Swift AC sleepers (~₹1,300–₹1,700, 11–14 hrs).</li>
                <li><strong>Last mile to jetty:</strong> ALLP station to Finishing Point is 5.5–6.6 km (~10–15 min).</li>
              </ul>
            </div>

            <h2>1. Bangalore to Alleppey: Mode-by-Mode Comparison</h2>
            <p>
              Here is how the four main ways from Bengaluru to Alappuzha stack up on time, typical 2026–2027 fares, and
              arrival convenience:
            </p>
          </div>

          <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-gray-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Travel Mode</th>
                  <th className="px-4 py-3 font-semibold">Typical Duration</th>
                  <th className="px-4 py-3 font-semibold">Estimated Fare (2026–2027)</th>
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
            <h2>2. By Train: Direct Overnight Service (SBC to ALLP)</h2>
            <p>
              For most Bengaluru travellers, the train is the smoothest balance of sleep, scenery, and cost. Board in
              the late afternoon, sleep through Tamil Nadu, and wake up just as Kerala&apos;s coconut palms roll past
              your window.
            </p>
          </div>

          <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-gray-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Train No.</th>
                  <th className="px-4 py-3 font-semibold">Sector</th>
                  <th className="px-4 py-3 font-semibold">Departure</th>
                  <th className="px-4 py-3 font-semibold">Arrival</th>
                  <th className="px-4 py-3 font-semibold">Frequency &amp; Time</th>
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
            <ul>
              <li>
                <strong>Common station mix-up to avoid:</strong> Do <em>not</em> confuse the daily coastal{" "}
                <strong>16315 / 16316</strong> service with the Island Express (<strong>16525 / 16526</strong>), which
                runs inland via Kottayam and skips Alappuzha (ALLP) completely.
              </li>
              <li>
                <strong>Backup option if waitlisted:</strong> Take any frequent Bengaluru train to{" "}
                <strong>Ernakulam Junction (ERS)</strong>, then catch a 1-hour regional train, bus, or cab south to
                Alappuzha.
              </li>
              <li>
                <strong>Check live schedules:</strong> Confirm exact departure platforms, berth availability, and any
                seasonal timings directly on IRCTC or NTES before heading to KSR Bengaluru (SBC).
              </li>
            </ul>

            <h2>3. By Overnight Bus (KSRTC &amp; Private Sleepers)</h2>
            <p>
              When weekend train berths fill up weeks in advance, overnight AC buses keep Bengaluru–Alleppey flexible.
              Departures typically cluster between <strong>3:00 PM and 8:00 PM</strong>, reaching Alappuzha town early
              the next morning (11–14 hours depending on Madiwala/Electronic City exit traffic and Palakkad highway
              congestion).
            </p>
            <ul>
              <li>
                <strong>KSRTC (Kerala &amp; Karnataka SRTC):</strong> Airavat Club Class and Swift AC sleeper services
                generally price around <strong>₹1,300–₹1,700</strong> with predictable pickup points.
              </li>
              <li>
                <strong>Private Volvo / Multi-Axle Sleepers:</strong> Operators such as Kallada and Kerala Lines run
                semi-sleeper and full-berth AC coaches from <strong>₹1,800 to ₹3,500+</strong> on Friday nights and
                holiday long weekends.
              </li>
              <li>
                <strong>Standard corridor:</strong> Bengaluru → Hosur → Salem → Coimbatore → Palakkad → Thrissur →
                Ernakulam → Alappuzha.
              </li>
            </ul>

            <h2>4. By Flight: Bengaluru (BLR) to Kochi (COK)</h2>
            <p>
              Alleppey does not have its own airport. The quickest route from Bengaluru is a direct ~1-hour flight from{" "}
              <strong>Kempegowda International Airport (BLR)</strong> to{" "}
              <strong>Cochin International Airport (COK)</strong> (typically ₹3,500–₹7,000+ depending on how far ahead
              you book). From Kochi airport, Alleppey is roughly <strong>80–85 km south</strong>.
            </p>
            <p>
              For exact Kochi airport prepaid taxi fares, Ola/Uber pickup notes, and the scenic NH66 coastal leg, follow
              our dedicated{" "}
              <Link href="/blog/how-to-reach-alleppey-from-kochi">Kochi to Alleppey route &amp; cab guide</Link>.
            </p>

            <h2>5. Road Trip / Self-Drive Route (NH44 → NH544)</h2>
            <p>
              Driving from Bengaluru to Alleppey is a straightforward 560–590 km stretch with multi-lane highways for
              most of the journey:
            </p>
            <ol>
              <li>
                <strong>NH44 south (Bengaluru → Salem):</strong> Exit via Hosur, Krishnagiri, and Dharmapuri on smooth
                divided highway—ideal for making good early-morning distance.
              </li>
              <li>
                <strong>NH544 west (Salem → Ernakulam):</strong> Turn west past Avinashi and Coimbatore, cross the
                Tamil Nadu–Kerala border at Walayar/Palakkad, and continue past Thrissur and Angamaly toward
                Vyttila/Ernakulam.
              </li>
              <li>
                <strong>Coastal south leg (Ernakulam → Alappuzha):</strong> Merge southbound along NH66 into Alappuzha
                town.
              </li>
            </ol>
            <p>
              <strong>Best departure window:</strong> Leave Bengaluru around <strong>4:00 AM – 5:00 AM</strong> to skip
              city exit bottlenecks and drive Kerala&apos;s busier single-lane/widening town segments in clear daylight.
            </p>

            <h2>6. Final Mile: Alappuzha Station (ALLP) to Finishing Point Jetty</h2>
            <p>
              Whether you step off Train 16315 at dawn or alight at the KSRTC stand, getting to the main backwater
              departure hub takes only <strong>10–15 minutes (5.5–6.6 km)</strong>:
            </p>
            <ul>
              <li><strong>Auto-rickshaw:</strong> ~₹100–₹150 (best for 1–2 travellers with light backpacks).</li>
              <li><strong>Prepaid / private taxi:</strong> ~₹250–₹400 (recommended for families or larger suitcases).</li>
              <li>
                <strong>Crucial tip for drivers:</strong> Explicitly ask for{" "}
                <strong>&ldquo;Finishing Point / Punnamada Jetty&rdquo;</strong>—not the public state ferry Boat Jetty
                in the town centre near the KSRTC bus stand.
              </li>
            </ul>

            <h2>7. Turn Your Early Arrival into the Best Cruise Slot</h2>
            <p>
              Overnight trains and buses from Bengaluru drop you in Alleppey right around <strong>5:00 AM – 7:00 AM</strong>—hours
              before standard hotel or houseboat check-in (12:00 PM). Instead of sitting in a café waiting for your
              room, take advantage of the calmest water window of the day: <strong>6:30 AM – 8:30 AM</strong> (see why
              in our{" "}
              <Link href="/blog/best-time-of-day-speed-boat-alleppey">
                morning vs. sunset speed boat timing guide
              </Link>
              ).
            </p>
            <p>
              Staying overnight or turning this into a long weekend? Pair your arrival with our{" "}
              <Link href="/blog/alleppey-1-day-trip-itinerary">Alleppey 1-day trip itinerary</Link>,{" "}
              <Link href="/blog/alleppey-2-day-itinerary">Alleppey 2-day weekend itinerary</Link>, or{" "}
              <Link href="/blog/where-to-stay-in-alleppey-guide">where to stay in Alleppey guide</Link>. For fixed,
              broker-free rates on private backwater rides, check our{" "}
              <Link href="/blog/alleppey-speed-boat-cost-price-guide-2026">
                Alleppey speed boat price guide
              </Link>
              .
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
              Arriving from Bengaluru?
            </p>
            <h2 className="mt-3 text-3xl font-bold">
              Book your sunrise or afternoon private speed boat direct
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-emerald-50">
              Step off the train or bus and head straight onto Punnamada Lake and Kainakary&apos;s palm-shaded village
              canals with zero broker markups. Fixed private rates: ₹1,300 min (10-min Quick Thrill, ₹400/person),
              ₹3,000 (30-min Lake Explorer, up to 3 guests), or ₹5,000 (1-hour Village Discovery, up to 3 guests).
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl("Hi! I'm travelling from Bangalore to Alleppey and would like to book a private speed boat ride.")}
                className="rounded-full bg-amber-400 px-6 py-3 font-extrabold text-emerald-950 transition hover:bg-amber-300"
              >
                Book Speed Boat on WhatsApp
              </a>
              <Link
                href="/blog/how-to-book-speed-boat-alleppey"
                className="rounded-full border border-emerald-400 px-6 py-3 font-bold text-white transition hover:bg-white/10"
              >
                Jetty arrival checklist
              </Link>
            </div>
          </aside>

          <div className="mt-12 border-t border-gray-200 pt-8">
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-gray-500">Continue planning</p>
            <div className="grid gap-4 sm:grid-cols-3">
              <Link
                href="/blog/how-to-reach-alleppey-from-chennai"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                Chennai to Alleppey guide →
              </Link>
              <Link
                href="/blog/how-to-reach-alleppey-from-mumbai"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                Mumbai to Alleppey guide →
              </Link>
              <Link
                href="/blog/alleppey-2-day-itinerary"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                2-day weekend itinerary →
              </Link>
            </div>
          </div>
        </div>
      </article>

      <SubpageFooter />
    </main>
  );
}
