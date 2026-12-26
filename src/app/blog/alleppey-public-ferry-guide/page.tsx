import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SubpageFooter from "@/components/SubpageFooter";
import { getWhatsAppUrl } from "@/lib/contact";

const pageUrl = "https://speedboatalleppey.com/blog/alleppey-public-ferry-guide";
const imageUrl = "https://speedboatalleppey.com/blog/alleppey-public-ferry-guide.webp";
const imageAlt =
  "Classic Kerala SWTD public passenger ferry gliding across calm emerald-green Alleppey Kuttanad backwaters lined with coconut palms in golden morning light";

export const metadata: Metadata = {
  title: "Alleppey Public Ferry Guide (2026–2027): SWTD Timings & Fares",
  description:
    "Alleppey SWTD government public ferry guide: Alappuzha to Kottayam, Nedumudy, Kainakary & Changanassery timings, fares, jetty tips & boat comparison.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Alleppey Public Ferry Guide (2026–2027): SWTD Timings & Fares",
    description:
      "Complete 2026–2027 guide to Alleppey's SWTD (KSWTD) public ferry routes, Kottayam return timings, fares, Main Boat Jetty location, and honest boat comparisons.",
    url: pageUrl,
    type: "article",
    publishedTime: "2026-12-26T00:00:00+05:30",
    modifiedTime: "2026-12-26T00:00:00+05:30",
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
    title: "Alleppey Public Ferry Guide (2026–2027): SWTD Timings & Fares",
    description:
      "SWTD government ferry timings from Alappuzha to Kottayam, Nedumudy, Kainakary & Changanassery—plus fares, cash rules, and jetty directions.",
    images: [imageUrl],
  },
};

const swtdRoutes = [
  [
    "Alappuzha → Kottayam",
    "28–33 km · ~2.5–3 hrs",
    "₹25 – ₹30",
    "~07:30, 09:35, 11:30, 14:15–14:30, 17:15",
    "Most scenic line via Kuppapuram, Chithira & R-Block",
  ],
  [
    "Kottayam (Kodimatha) → Alappuzha",
    "28–33 km · ~2.5–3 hrs",
    "₹25 – ₹30",
    "~06:45, 11:30, 13:00, 15:30, 17:15",
    "Departs Kodimatha Jetty (~2 km from Kottayam KSRTC)",
  ],
  [
    "Alappuzha → Nedumudy",
    "~1 hr",
    "Under ₹25",
    "Frequent daily runs from ~05:30 AM",
    "Short Kuttanad taste; busy commuter route",
  ],
  [
    "Alappuzha → Kainakary",
    "~45–60 min",
    "Under ₹20",
    "Multiple morning & afternoon departures",
    "Village lifeline across narrow canals & jetties",
  ],
  [
    "Alappuzha → Changanassery",
    "~3–3.5 hrs",
    "₹30 – ₹40 (ordinary)",
    "~13:00 daily (return ~09:15 AM)",
    "Deep interior route; occasional weekend specials",
  ],
  [
    "Alappuzha → Champakulam",
    "~1–1.5 hrs",
    "Under ₹30",
    "Via interior Kuttanad runs (e.g. ~13:55 line)",
    "Heritage church & snake boat village stop",
  ],
];

const jettyComparison = [
  [
    "Primary Boats",
    "SWTD government public commuter ferries & Kollam tourist ferry",
    "Licensed private speed boats, shikaras & kettuvallam houseboats",
  ],
  [
    "From KSRTC Bus Stand",
    "~220 m (3–4 min walk)",
    "~2.5 km east (10 min auto)",
  ],
  [
    "From Railway Station (ALLP)",
    "~4 km (12–15 min auto)",
    "~4.5 km (15 min auto)",
  ],
  [
    "Booking & Payment",
    "Walk-in counter or onboard · Cash only recommended",
    "Direct operator / WhatsApp advance · UPI & cash",
  ],
  [
    "Inquiry Contacts",
    "+91 477 2252015 / +91 94000 50324",
    "Confirm direct operator slot before arriving",
  ],
];

const boatComparison = [
  [
    "Typical Cost",
    "₹10 – ₹40 per person",
    "₹2,000 – ₹4,000 per boat (2–4 hrs)",
    "₹1,300 min (10m) · ₹3,000 (30m) · ₹5,000 (1h)",
  ],
  [
    "Pace & Duration",
    "Slow · fixed 1–3.5 hr routes",
    "Relaxed · 2–4 hr round loop",
    "Thrilling & flexible · 10 min to 1 hr",
  ],
  [
    "Narrow Canal Access",
    "Main ferry channels only",
    "Good (shallow-draft)",
    "Excellent (enters tight Kainakary lanes)",
  ],
  [
    "Privacy & Seating",
    "Shared utility benches (often crowded)",
    "Private cushioned deck",
    "Private 7-seater with certified life jackets",
  ],
  [
    "Schedule Flexibility",
    "Strict fixed departures",
    "Flexible start time",
    "Choose sunrise, midday, or sunset slot",
  ],
  [
    "Best For",
    "Solo budget travellers & local immersion",
    "Unhurried couples wanting slow shade",
    "Short stays, families, photographers & thrill",
  ],
];

const faqs = [
  {
    question: "How much is the public ferry ticket in Alleppey (SWTD)?",
    answer:
      "SWTD (often searched as KSWTD) government public ferry tickets in Alleppey cost under ₹40 one-way on ordinary routes. Local village runs to Kainakary or Nedumudy typically cost under ₹20–₹25, the popular 2.5–3 hour Alappuzha to Kottayam ferry is around ₹25–₹30, and Alappuzha to Changanassery ordinary ferries run roughly ₹30–₹40. Always carry small cash notes because UPI and cards are rarely accepted at local counters.",
  },
  {
    question: "Where do Alleppey government public ferries depart from?",
    answer:
      "All SWTD public commuter ferries depart from the Alappuzha Main Boat Jetty (Municipal Boat Jetty), located about 220 metres from the Alappuzha KSRTC Bus Stand and roughly 4 km from Alappuzha Railway Station (ALLP). Do not confuse this with Finishing Point jetty (about 2.5 km east), which is where private speed boats, shikaras, and most houseboats operate.",
  },
  {
    question: "Can I book the Alappuzha to Kottayam SWTD ferry online?",
    answer:
      "No. Ordinary SWTD commuter ferries between Alappuzha and Kottayam do not offer online seat reservations. Buy your ticket directly at the jetty counter or from the boat conductor after boarding, and arrive 20–30 minutes early if you want window or front-row seats for photos.",
  },
  {
    question: "What is the best scenic public ferry route in Alleppey?",
    answer:
      "The Alappuzha to Kottayam route (~2.5–3 hours, 28–33 km) is widely regarded as the most scenic everyday public ferry in Kerala. It glides past Vembanad Lake, Kuppapuram, Chithira, and Kuttanad's below-sea-level R-Block paddy polders. If you have less than two hours, the shorter Alappuzha to Nedumudy (~1 hour) or Kainakary routes give a quick slice of local canal life.",
  },
  {
    question: "Should I take the public ferry or book a private speed boat?",
    answer:
      "Pick the public ferry if you are travelling solo on a strict budget, have half a day to spare, and want an authentic local commuter ride alongside villagers and students. Choose a private speed boat from Finishing Point if you are short on time (10 min to 1 hr), travelling with family or a partner, want guaranteed seating with certified life jackets, or wish to explore narrow palm-fringed Kainakary canals and stop for photos without waiting on a fixed timetable.",
  },
];

export default function AlleppeyPublicFerryGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: "Alleppey Public Ferry Guide (2026–2027): SWTD Timings & Fares",
        description: metadata.description,
        image: imageUrl,
        datePublished: "2026-12-26",
        dateModified: "2026-12-26",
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
          { "@type": "ListItem", position: 3, name: "Alleppey Public Ferry Guide", item: pageUrl },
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
            <span className="text-white">Alleppey Public Ferry Guide</span>
          </nav>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
            Ferry &amp; Local Guide · Updated December 2026
          </p>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            Alleppey Public Ferry Guide (2026–2027): SWTD Timings &amp; Fares
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-200">
            Want to see Alappuzha&apos;s backwaters for under ₹30? Here is how Kerala&apos;s State Water Transport
            Department (SWTD) government ferries work—routes, return timings, cash rules, and which jetty to head to.
          </p>
          <p className="mt-5 text-sm text-gray-300">8 min read · Local commuter ferry guide</p>
        </div>
      </header>

      <article className="py-12 sm:py-16">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6">
          <figure className="mb-12 overflow-hidden rounded-3xl bg-gray-100 shadow-xl">
            <Image
              src="/blog/alleppey-public-ferry-guide.webp"
              alt={imageAlt}
              width={1344}
              height={756}
              priority
              className="h-auto w-full"
            />
            <figcaption className="px-5 py-3 text-sm text-gray-500">
              Government-run SWTD ferries serve Kuttanad villagers every day—offering Kerala&apos;s most affordable window into backwater life.
            </figcaption>
          </figure>

          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-emerald-700">
            <p className="lead text-xl text-gray-700">
              <strong>The Alleppey public ferry—officially operated by Kerala&apos;s State Water Transport Department
              (SWTD, often searched as KSWTD)—is the cheapest way to cruise the backwaters, with one-way fares between
              ₹10 and ₹40.</strong> The most popular scenic line links Alappuzha Main Boat Jetty to Kottayam in roughly
              2.5 to 3 hours for ₹25–₹30, passing Vembanad Lake and below-sea-level Kuttanad paddy fields alongside
              daily commuters.
            </p>

            <div className="not-prose my-10 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <h2 className="text-xl font-bold text-emerald-950">Quick facts before you board</h2>
              <ul className="mt-4 space-y-2 text-emerald-950">
                <li><strong>Boarding point:</strong> Alappuzha SWTD Main Boat Jetty (~220 m from KSRTC Bus Stand, not Finishing Point).</li>
                <li><strong>Ticket price:</strong> ₹10–₹40 depending on distance (cash only at most counters; no online booking).</li>
                <li><strong>Top scenic route:</strong> Alappuzha → Kottayam (~2.5–3 hrs) via Kuppapuram, Chithira &amp; R-Block.</li>
                <li><strong>Enquiry desk:</strong> Alappuzha SWTD office <strong>+91 477 2252015</strong> / <strong>+91 94000 50324</strong> (confirm seasonal shifts).</li>
              </ul>
            </div>

            <h2>Main SWTD public ferry routes &amp; typical timings</h2>
            <p>
              Unlike tourist houseboats built around resort check-ins, SWTD passenger boats are working village lifelines
              across Alappuzha and Kottayam districts. The table below summarizes the key sightseeing-friendly routes.
              Because minor timetable shifts happen due to tides, maintenance, or monsoon water levels, always double-check
              the printed departure board at the jetty counter on the day you travel.
            </p>
          </div>

          <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-600">
                <tr>
                  <th className="px-5 py-4 font-bold">Route</th>
                  <th className="px-5 py-4 font-bold">Distance / Time</th>
                  <th className="px-5 py-4 font-bold">Typical Fare</th>
                  <th className="px-5 py-4 font-bold">Approximate Departures</th>
                  <th className="px-5 py-4 font-bold">Route Highlights</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {swtdRoutes.map(([route, time, fare, timings, notes]) => (
                  <tr key={route} className="align-top">
                    <td className="px-5 py-4 font-bold text-gray-900">{route}</td>
                    <td className="px-5 py-4 text-gray-700">{time}</td>
                    <td className="px-5 py-4 font-semibold text-emerald-700">{fare}</td>
                    <td className="px-5 py-4 text-gray-800">{timings}</td>
                    <td className="px-5 py-4 text-gray-600">{notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-emerald-700">
            <p>
              <strong>Looking for the 8-hour Kollam route instead?</strong> That long-haul inter-district tourist boat
              runs on a separate seasonal schedule. Read our dedicated{" "}
              <Link href="/blog/alleppey-to-kollam-backwater-boat-guide">
                Alleppey to Kollam backwater boat &amp; ferry guide
              </Link>{" "}
              for Kollam timings, stops, and train alternatives.
            </p>
            <p>
              Travelling onward to Kumarakom after getting off at Kottayam&apos;s Kodimatha Jetty? Kottayam sits just
              a short bus or auto ride east of Kumarakom&apos;s lake resorts—compare both bases in our{" "}
              <Link href="/blog/alleppey-vs-kumarakom">Alleppey vs Kumarakom guide</Link> before choosing where to
              overnight.
            </p>

            <h2>Alappuzha SWTD Boat Jetty vs. Finishing Point (don&apos;t confuse them)</h2>
            <p>
              One of the most common arrival mistakes first-time visitors make is asking an auto driver for simply
              &ldquo;the boat jetty.&rdquo; Alleppey has two distinct hubs—picking the right one saves both auto fare
              and missed departures:
            </p>
          </div>

          <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-600">
                <tr>
                  <th className="px-5 py-4 font-bold">Detail</th>
                  <th className="px-5 py-4 font-bold">Alappuzha SWTD Main Boat Jetty</th>
                  <th className="px-5 py-4 font-bold">Finishing Point Jetty</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {jettyComparison.map(([label, swtd, fp]) => (
                  <tr key={label} className="align-top">
                    <td className="px-5 py-4 font-bold text-gray-900">{label}</td>
                    <td className="px-5 py-4 text-gray-700">{swtd}</td>
                    <td className="px-5 py-4 text-gray-700">{fp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-emerald-700">
            <p>
              For Kodimatha Boat Jetty inquiries on the Kottayam return leg, call{" "}
              <strong>+91 94000 50371</strong>. If you are heading straight to Finishing Point for a private boat, read
              our{" "}
              <Link href="/blog/how-to-book-speed-boat-alleppey">
                Finishing Point arrival &amp; direct booking checklist
              </Link>{" "}
              to avoid roadside broker commissions.
            </p>

            <h2>Public ferry vs. shikara vs. private speed boat</h2>
            <p>
              Every boat type in Alleppey serves a different travel style. Being honest about what a ₹30 commuter ferry
              can—and cannot—do helps you pick the right mix for your budget and schedule:
            </p>
          </div>

          <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-600">
                <tr>
                  <th className="px-5 py-4 font-bold">Factor</th>
                  <th className="px-5 py-4 font-bold">SWTD Public Ferry</th>
                  <th className="px-5 py-4 font-bold">Private Shikara</th>
                  <th className="px-5 py-4 font-bold">Private Speed Boat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {boatComparison.map(([factor, ferry, shikara, speed]) => (
                  <tr key={factor} className="align-top">
                    <td className="px-5 py-4 font-bold text-gray-900">{factor}</td>
                    <td className="px-5 py-4 text-gray-700">{ferry}</td>
                    <td className="px-5 py-4 text-gray-700">{shikara}</td>
                    <td className="px-5 py-4 font-semibold text-emerald-800">{speed}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-emerald-700">
            <p>
              Still deciding between slower canal drifting and lake speed? Compare{" "}
              <Link href="/blog/shikara-boat-vs-speed-boat-alleppey">shikara vs speed boat</Link> or plan your overall
              spend with our{" "}
              <Link href="/blog/alleppey-trip-cost-budget-guide">Alleppey trip cost &amp; budget guide</Link>.
            </p>

            <h2>7 local tips for riding Alleppey&apos;s government ferry</h2>
            <ol>
              <li>
                <strong>Arrive 20–30 minutes early for the best seats:</strong> Seating is unreserved. Front-corner and
                open side benches fill first—especially on the 09:35 AM and 11:30 AM Kottayam sailings.
              </li>
              <li>
                <strong>Keep ₹10, ₹20, and ₹50 cash notes handy:</strong> Ticket counters and onboard conductors
                predominantly operate on cash; avoid relying on UPI or handing over a ₹500 note for a ₹25 ticket.
              </li>
              <li>
                <strong>Skip peak office and school windows if you want calm photos:</strong> Early morning inbound boats
                (07:30–09:00 AM) and late-afternoon returns (04:00–05:30 PM) carry heavy daily commuter crowds. Late
                morning or early afternoon departures are far quieter.
              </li>
              <li>
                <strong>Expect basic utility comfort, not a tourist cruise:</strong> Wooden or fibre benches, diesel
                engine hum, and frequent village stops are part of the charm. Carry drinking water, sunglasses, and a
                light scarf or cap for open Vembanad stretches.
              </li>
              <li>
                <strong>Build a smart Kottayam loop:</strong> Many travellers take the morning ferry from Alappuzha to
                Kottayam, grab Kerala lunch in town, and hop a KSRTC bus or train back (~1.5 hrs) instead of repeating
                the 3-hour boat ride in reverse.
              </li>
              <li>
                <strong>Pack light if you have onward transit:</strong> Narrow gangplanks and under-seat spaces are not
                designed for oversized hard-shell suitcases. Keep big luggage in hotel or station cloakroom storage.
              </li>
              <li>
                <strong>Confirm departure times before walking out:</strong> SWTD adjusts individual runs around
                monsoon tides, boat maintenance, and local festival days—a quick check at the counter or call to{" "}
                <strong>+91 477 2252015</strong> saves wasted waiting.
              </li>
            </ol>

            <h2>When pairing (or upgrading to) a private speed boat makes sense</h2>
            <p>
              If you have a full free day in Alleppey, riding the Kottayam public ferry in the morning is a rewarding
              slice of real Kerala life. Where the public ferry falls short is <strong>time efficiency and canal
              intimacy</strong>: heavy passenger boats must stay on wider dredged channels and keep moving to meet
              commuter stops.
            </p>
            <p>
              On a tight{" "}
              <Link href="/blog/alleppey-1-day-trip-itinerary">1-day Alleppey itinerary</Link>, or when travelling with
              elders, young children, or camera gear, pairing a brief local ferry ride with a{" "}
              <Link href="/blog/alleppey-speed-boat-routes-guide">private speed boat route</Link> gives you the best of
              both worlds. Our 1-hour Village Discovery cruise (₹5,000 flat for up to 3 guests, +₹500 per extra guest)
              covers 30 km including Punnamada Lake and narrow palm-fringed{" "}
              <Link href="/blog/kainakary-village-canal-speed-boat-tour">Kainakary village canals</Link>—with certified
              life jackets and zero waiting on fixed schedules. You can inspect all three fixed-rate packages in our{" "}
              <Link href="/blog/alleppey-speed-boat-cost-price-guide-2026">speed boat cost &amp; price guide</Link>.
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
              Short on time? · Private Finishing Point departures
            </p>
            <h2 className="mt-3 text-3xl font-bold">
              Explore narrow Kainakary canals on your own schedule
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-emerald-50">
              Skip crowded commuter benches and rigid timetables when you want a crisp backwater highlight. Book a
              private licensed speed boat directly—10 min (₹400/person, ₹1,300 min), 30 min (₹3,000 up to 3), or 1 hr
              (₹5,000 up to 3)—with life jackets included and zero broker markups.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl("Hi! I read your Alleppey public ferry guide and want to check private speed boat availability.")}
                className="rounded-full bg-emerald-400 px-6 py-3 font-bold text-emerald-950 transition hover:bg-emerald-300"
              >
                Check slots on WhatsApp
              </a>
              <Link
                href="/blog/alleppey-speed-boat-cost-price-guide-2026"
                className="rounded-full border border-emerald-400 px-6 py-3 font-bold text-white transition hover:bg-white/10"
              >
                View fixed boat rates
              </Link>
            </div>
          </aside>

          <div className="mt-12 border-t border-gray-200 pt-8">
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-gray-500">Continue planning</p>
            <div className="grid gap-4 sm:grid-cols-3">
              <Link
                href="/blog/alleppey-to-kollam-backwater-boat-guide"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                Alleppey to Kollam ferry →
              </Link>
              <Link
                href="/blog/alleppey-trip-cost-budget-guide"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                Alleppey trip cost guide →
              </Link>
              <Link
                href="/blog/kainakary-village-canal-speed-boat-tour"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                Kainakary canal guide →
              </Link>
            </div>
          </div>
        </div>
      </article>

      <SubpageFooter />
    </main>
  );
}
