import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SubpageFooter from "@/components/SubpageFooter";
import { getWhatsAppUrl } from "@/lib/contact";

const pageUrl =
  "https://speedboatalleppey.com/blog/alleppey-before-houseboat-check-in-after-checkout";
const imageUrl =
  "https://speedboatalleppey.com/blog/alleppey-before-houseboat-check-in-after-checkout.webp";
const imageAlt =
  "Morning sunlight over Alleppey backwaters with moored Kerala houseboats along coconut palms and a white private speed boat gliding across calm emerald water";

export const metadata: Metadata = {
  title: "Alleppey Before Houseboat Check-in & After Checkout (2026)",
  description:
    "Have spare hours before 12 PM houseboat check-in or after 9 AM checkout in Alleppey? Plan speed boat rides, luggage tips, breakfast, museums & beach stops.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Alleppey Before Houseboat Check-in & After Checkout (2026)",
    description:
      "Make the most of the gap hours before 12:00 PM houseboat boarding and after 9:00 AM checkout in Alleppey with local breakfast spots, narrow-canal speed boat rides, Monday closure alerts, and luggage tips.",
    url: pageUrl,
    type: "article",
    publishedTime: "2026-12-23T00:00:00+05:30",
    modifiedTime: "2026-12-23T00:00:00+05:30",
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
    title: "Alleppey Before Houseboat Check-in & After Checkout (2026)",
    description:
      "Spare hours before 12 PM boarding or after 9 AM houseboat checkout? Use this local Alleppey plan for sunrise speed boats, luggage tips, food, museums & beach stops.",
    images: [imageUrl],
  },
};

const timeWindowRows = [
  [
    "6:30 AM – 9:00 AM",
    "Before check-in",
    "Private speed boat ride (30 min – 1 hr)",
    "Punnamada Lake & Kainakary canals",
    "Yes — open daily",
  ],
  [
    "8:30 AM – 10:00 AM",
    "Before check-in",
    "Traditional Kerala breakfast & coffee",
    "Finishing Point / Alappuzha town",
    "Yes — open daily",
  ],
  [
    "9:30 AM – 11:30 AM",
    "Before check-in",
    "Revi Karunakaran Museum or Mullakkal Bazaar",
    "Central Alappuzha town",
    "Bazaar yes / Museum closed Mon",
  ],
  [
    "9:00 AM – 12:30 PM",
    "After checkout",
    "Morning speed boat sprint or indoor museums",
    "Finishing Point / Kalavoor (Coir Museum)",
    "Speed boat yes / Museums closed Mon",
  ],
  [
    "12:30 PM – 2:00 PM",
    "After checkout",
    "Banana-leaf Karimeen seafood lunch",
    "Alappuzha town & backwater stops",
    "Yes — open daily",
  ],
  [
    "2:00 PM – 6:00 PM",
    "After checkout",
    "Alappuzha Lighthouse, beach sunset & spice shopping",
    "Alappuzha Beach & Mullakkal Bazaar",
    "Beach & bazaar yes / Lighthouse closed Mon",
  ],
];

const landmarkHours = [
  [
    "Revi Karunakaran Museum",
    "9:00 AM – 5:00 PM",
    "Closed Mondays",
    "~₹200 adults | ~₹100 children (check locally)",
    "Air-conditioned crystal, ivory & vintage car museum in town",
  ],
  [
    "International Coir Museum (Kalavoor)",
    "9:30 AM – 5:00 PM",
    "Closed Mondays",
    "Nominal entry fee (verify locally)",
    "Ideal post-checkout stop heading north toward Kochi / COK",
  ],
  [
    "Alappuzha Lighthouse (1862)",
    "9:00–11:45 AM & 2:00–5:30 PM",
    "Closed Mondays & midday break",
    "~₹20 Indian adults | ~₹50 foreign | ~₹5 children",
    "Panoramic Arabian Sea & palm canopy views right beside the beach",
  ],
];

const faqs = [
  {
    question: "What are the standard houseboat check-in and checkout times in Alleppey?",
    answer:
      "Most overnight houseboats in Alleppey operate on a fixed schedule: check-in begins around 12:00 PM (with a welcome drink and lunch shortly after boarding) and checkout is at 9:00 AM the following morning after breakfast. Because the crew needs roughly three hours to clean, restock, and refuel between guests, early boarding is rarely available.",
  },
  {
    question: "What is the best thing to do in Alleppey before 12:00 PM houseboat check-in?",
    answer:
      "The highest-value use of the early morning window (6:30 AM – 8:30 AM) is a 30-minute to 1-hour private speed boat ride starting from Finishing Point. The lake is mirror-calm before midday boat traffic builds, and a compact speed boat explores narrow Kainakary village canals and the Punnamada race track that large houseboats cannot enter. Follow it with a relaxed Kerala breakfast and return to the jetty by 11:45 AM to board.",
  },
  {
    question: "Where can I keep luggage before houseboat check-in or after checkout in Alleppey?",
    answer:
      "Alappuzha Railway Station (ALLP) is compact and does not reliably offer an official automated cloakroom or luggage locker facility. Your best options are asking your houseboat operator to hold bags at their jetty office for 1–2 hours, dropping luggage at your previous or next hotel/homestay, checking station retiring rooms if booked, or keeping bags locked inside your prepaid cab when transiting to Kochi or your next destination.",
  },
  {
    question: "Is it worth taking a speed boat ride if I have already booked a houseboat?",
    answer:
      "Yes—they cover completely different parts of the backwaters. An overnight houseboat gives you slow relaxation, meals, and wide main channels, while a 30-minute or 1-hour private speed boat reaches narrow palm-lined Kuttanad village canals and lets you feel the breeze across the 1.4 km Nehru Trophy race track on Punnamada Lake. Most guests do it either before noon boarding or right after 9:00 AM checkout.",
  },
  {
    question: "What is open in Alleppey after houseboat checkout on Mondays?",
    answer:
      "Alappuzha Lighthouse, Revi Karunakaran Museum, and the International Coir Museum all close on Mondays. On a Monday, spend your post-checkout hours on the water with a private speed boat ride along Punnamada Lake and Kainakary village canals, browse spices and fresh banana chips at Mullakkal Bazaar, enjoy a Karimeen Pollichathu lunch, and walk along Alappuzha Beach late in the afternoon.",
  },
];

export default function AlleppeyBeforeHouseboatCheckInAfterCheckoutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline:
          "Things to Do in Alleppey Before Houseboat Check-in and After Checkout (2026–2027)",
        description: metadata.description,
        image: imageUrl,
        datePublished: "2026-12-23",
        dateModified: "2026-12-23",
        author: {
          "@type": "Organization",
          name: "Speed Boat Cruise Alleppey",
          url: "https://speedboatalleppey.com",
        },
        publisher: {
          "@type": "Organization",
          name: "Speed Boat Cruise Alleppey",
          logo: {
            "@type": "ImageObject",
            url: "https://speedboatalleppey.com/logo.webp",
          },
        },
        mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://speedboatalleppey.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: "https://speedboatalleppey.com/blog",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Before Check-in & After Checkout",
            item: pageUrl,
          },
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

      <header className="bg-gradient-to-br from-gray-950 via-emerald-950 to-gray-900 text-white pt-20 pb-16 sm:pt-28 sm:pb-24">
        <div className="container mx-auto max-w-5xl px-4 sm:px-6">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-sm text-emerald-200"
          >
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog" className="hover:text-white">
              Blog
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-white">Before Check-in &amp; After Checkout</span>
          </nav>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
            Houseboat Tips · Updated December 2026
          </p>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            Things to Do in Alleppey Before Houseboat Check-in and After Checkout (2026–2027)
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-200">
            Most overnight trains and morning buses drop you in Alleppey hours before the
            standard <strong>12:00 PM houseboat check-in</strong> — and disembarking at{" "}
            <strong>9:00 AM</strong> the next day often leaves half a day before your train,
            flight, or drive home. Here is how locals recommend filling both waiting windows
            without wasting time at the jetty.
          </p>
          <p className="mt-5 text-sm text-gray-300">
            8 min read · Pre-boarding &amp; post-checkout planner
          </p>
        </div>
      </header>

      <article className="py-12 sm:py-16">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6">
          <figure className="mb-12 overflow-hidden rounded-3xl bg-gray-100 shadow-xl">
            <Image
              src="/blog/alleppey-before-houseboat-check-in-after-checkout.webp"
              alt={imageAlt}
              width={1344}
              height={756}
              priority
              className="h-auto w-full"
            />
            <figcaption className="px-5 py-3 text-sm text-gray-500">
              While moored houseboats prepare for midday check-in around Finishing Point,
              morning private speed boats glide through calm Punnamada Lake and narrow
              village canals hours before crowds build.
            </figcaption>
          </figure>

          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-emerald-700">
            <p className="lead text-xl text-gray-700">
              <strong>
                In Alleppey, almost every overnight houseboat follows a 12:00 PM check-in and
                9:00 AM checkout schedule.
              </strong>{" "}
              That creates two predictable 2-to-5-hour gaps right around Finishing Point
              jetty. Instead of sitting on a bench watching crew members scrub decks, turn
              those quiet morning hours into the sharpest sightseeing block of your trip.
            </p>

            <div className="not-prose my-10 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <h2 className="text-xl font-bold text-emerald-950">
                Quick gap-window snapshot
              </h2>
              <ul className="mt-4 space-y-2 text-emerald-950">
                <li>
                  <strong>Standard houseboat timings:</strong> Check-in{" "}
                  <strong>12:00 PM</strong> · Checkout <strong>9:00 AM</strong>.
                </li>
                <li>
                  <strong>Best pre-boarding move (6:30–8:30 AM):</strong> Short private speed
                  boat into narrow village canals + traditional Kerala breakfast.
                </li>
                <li>
                  <strong>Best post-checkout move (9:00 AM–5:30 PM):</strong> Speed boat
                  sprint (if missed), indoor museums to beat heat, Karimeen lunch &amp; beach
                  sunset.
                </li>
                <li>
                  <strong>Monday watch-out:</strong> Lighthouse, Revi Karunakaran Museum &amp;
                  International Coir Museum are all <strong>closed Mondays</strong>.
                </li>
                <li>
                  <strong>Luggage tip:</strong> Do not count on an official locker at{" "}
                  <code>ALLP</code> station — plan a jetty/hotel hold or cab trunk.
                </li>
              </ul>
            </div>

            <h2>1. Time-Window Planner: What Fits Your Free Hours</h2>
            <p>
              Pick your exact spare block below to match distance, energy level, and opening
              hours without risking a late boarding or missed train:
            </p>
          </div>

          <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-gray-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Free Window</th>
                  <th className="px-4 py-3 font-semibold">Trip Phase</th>
                  <th className="px-4 py-3 font-semibold">Best Activity</th>
                  <th className="px-4 py-3 font-semibold">Area</th>
                  <th className="px-4 py-3 font-semibold">Open on Mondays?</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {timeWindowRows.map((row) => (
                  <tr key={row[0] + row[1]} className="odd:bg-white even:bg-gray-50">
                    {row.map((cell, index) => (
                      <td
                        key={`${row[0]}-${index}`}
                        className={`px-4 py-3 ${
                          index === 0 ? "font-semibold text-gray-900" : "text-gray-700"
                        }`}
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
            <h2>2. Before Houseboat Check-in (6:00 AM – 12:00 PM)</h2>
            <p>
              If your overnight train, sleeper bus, or early flight transfer lands between
              5:00 AM and 9:00 AM, you have the best weather and lightest water traffic of the
              entire day — well before your kettuvallam opens for boarding. (Still comparing
              houseboat tiers or wondering what your tariff covers? Read our{" "}
              <Link href="/blog/alleppey-houseboat-price-guide">
                Alleppey houseboat price guide
              </Link>
              .)
            </p>

            <h3>6:30 AM – 8:30 AM: Explore narrow canals by private speed boat</h3>
            <p>
              Many first-time visitors wonder if taking a speed boat before boarding a
              houseboat feels repetitive. In reality, they show you{" "}
              <strong>two different sides of Alleppey</strong>: large thatched houseboats
              cruise wide main arteries slowly, while compact speed boats dart across the{" "}
              <Link href="/blog/punnamada-lake-speed-boat-ride-alleppey">
                1.4 km Nehru Trophy race track on Punnamada Lake
              </Link>{" "}
              and slip into quiet, palm-shaded micro-channels featured in our{" "}
              <Link href="/blog/kainakary-village-canal-speed-boat-tour">
                Kainakary village canal tour guide
              </Link>
              .
            </p>
            <p>
              Early morning is also noticeably cooler, mistier, and calmer — see why in our{" "}
              <Link href="/blog/best-time-of-day-speed-boat-alleppey">
                morning vs. sunset speed boat timing guide
              </Link>
              . Because Finishing Point is where most houseboats moor anyway, a 30-minute or
              1-hour ride drops you back right beside your boarding area with zero extra town
              commute.
            </p>

            <h3>8:30 AM – 9:45 AM: Slow down for a classic Kerala breakfast</h3>
            <p>
              After the morning breeze, grab a hot breakfast of <em>appam</em> and vegetable
              or egg stew, steamed <em>puttu</em> with <em>kadala</em> curry, or crisp masala
              dosa with strong filter coffee in Alappuzha town or near Finishing Point. Avoid
              heavy midday seafood just yet — your houseboat crew will serve a full lunch
              spread shortly after 12:00 PM boarding. For dining tips and local dishes, browse
              our{" "}
              <Link href="/blog/alleppey-food-and-toddy-shop-guide">
                Alleppey food and toddy shop guide
              </Link>
              .
            </p>

            <h3>9:45 AM – 11:30 AM: One short town stop (back at the jetty by 11:45 AM)</h3>
            <p>
              With roughly ninety minutes left before boarding, pick <strong>one</strong>{" "}
              relaxed stop instead of racing across town in rising heat:
            </p>
            <ul>
              <li>
                <strong>Revi Karunakaran Memorial Museum:</strong> An air-conditioned heritage
                house displaying rare Swarovski crystal, ivory carvings, porcelain, and
                vintage cars — comfortable even on warm mornings (closed Mondays).
              </li>
              <li>
                <strong>Mullakkal Bazaar:</strong> Ideal for picking up bottled water,
                sunscreen, hats, and snacks before stepping aboard.
              </li>
              <li>
                <strong>Confirm your exact mooring spot:</strong> Call your houseboat captain
                around 11:15 AM so your auto takes you straight to the right dock at Finishing
                Point rather than wandering the public town jetty.
              </li>
            </ul>

            <h2>3. After Houseboat Checkout (9:00 AM – Evening Departure)</h2>
            <p>
              Houseboat breakfast wraps up early and guests step ashore right around{" "}
              <strong>9:00 AM</strong>. If your return train, bus, or Kochi airport cab is not
              until afternoon or evening, here is the smoothest way to sequence the rest of
              your day without carrying heavy bags through midday heat.
            </p>

            <h3>9:00 AM – 10:30 AM: Quick backwater thrill (if you skipped morning water)</h3>
            <p>
              Spent your whole houseboat stay lounging on wide main channels and want a faster
              dose of Punnamada Lake spray or deeper village canal scenery before heading
              home? A <strong>10-minute Quick Thrill</strong> or{" "}
              <strong>30-minute Lake Explorer</strong> ride right at Finishing Point fits
              effortlessly before you even call a cab into town. Check transparent direct
              tariffs in our{" "}
              <Link href="/blog/alleppey-speed-boat-cost-price-guide-2026">
                Alleppey speed boat cost guide
              </Link>
              .
            </p>

            <h3>10:00 AM – 12:30 PM: Indoor heritage stops out of the midday sun</h3>
            <p>
              Between 10:30 AM and 2:00 PM, coastal humidity climbs quickly. Shift indoors
              with one or two compact cultural stops — especially convenient if you are
              driving north toward Kochi:
            </p>
          </div>

          <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-gray-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Landmark</th>
                  <th className="px-4 py-3 font-semibold">Typical Hours</th>
                  <th className="px-4 py-3 font-semibold">Closed Day</th>
                  <th className="px-4 py-3 font-semibold">Estimated Fee</th>
                  <th className="px-4 py-3 font-semibold">Why It Fits</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {landmarkHours.map((row) => (
                  <tr key={row[0]} className="odd:bg-white even:bg-gray-50">
                    {row.map((cell, index) => (
                      <td
                        key={`${row[0]}-${index}`}
                        className={`px-4 py-3 ${
                          index === 0 ? "font-semibold text-gray-900" : "text-gray-700"
                        }`}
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
            <h3>12:30 PM – 2:00 PM: Banana-leaf Karimeen lunch</h3>
            <p>
              Use the peak afternoon sun for a sit-down Kerala lunch — crispy{" "}
              <em>Karimeen Pollichathu</em> (pearl spot fish steamed in banana leaf), prawn
              roast, or Kuttanad duck curry paired with red matta rice. See local favourites
              and typical meal prices in our{" "}
              <Link href="/blog/alleppey-food-and-toddy-shop-guide">
                Alleppey food guide
              </Link>
              .
            </p>

            <h3>2:00 PM – 6:00 PM: Lighthouse, spice shopping &amp; beach sunset</h3>
            <p>
              Once the 1862 Alappuzha Lighthouse reopens at <strong>2:00 PM</strong> (note
              the midday 11:45 AM – 2:00 PM break), climb up for sweeping views over the sea
              and coconut canopy, then wander out onto Alappuzha Beach as the heat eases. On
              your way to the station or bus stand, pause at <strong>Mullakkal Bazaar</strong>{" "}
              for fresh coconut-oil banana chips, black pepper, and cardamom. Comparing coastal
              spots before you leave? Read our{" "}
              <Link href="/blog/alleppey-beach-vs-marari-beach-guide">
                Alleppey Beach vs. Marari Beach guide
              </Link>
              .
            </p>

            <div className="not-prose my-10 rounded-2xl border border-amber-200 bg-amber-50 p-6">
              <h2 className="text-xl font-bold text-amber-950">
                Watch out for the Monday closure trap
              </h2>
              <p className="mt-3 text-amber-950">
                If your houseboat check-in or checkout falls on a <strong>Monday</strong>,
                expect <strong>all three major ticketed indoor/landmark stops</strong> —
                Alappuzha Lighthouse, Revi Karunakaran Memorial Museum, and the International
                Coir Museum — to be <strong>closed</strong>. Always confirm same-day hours
                locally if travelling on a public holiday as well.
              </p>
              <p className="mt-3 text-amber-950">
                <strong>Monday-safe alternatives:</strong> a private morning or afternoon
                speed boat ride through Punnamada Lake &amp; Kainakary canals, spice shopping
                at Mullakkal Bazaar, a long seafood lunch, and golden-hour beach walks.
              </p>
            </div>

            <h2>4. Luggage Storage &amp; Jetty Transfer (Honest Local Tips)</h2>
            <p>
              The single biggest headache during gap hours is not finding things to see — it
              is deciding what to do with suitcases. Here is what actually works in Alleppey:
            </p>
            <ul>
              <li>
                <strong>Alappuzha Railway Station (<code>ALLP</code>) reality check:</strong>{" "}
                It is a relatively small, compact station, and official railway cloakrooms or
                automated lockers are <strong>not reliably available</strong>. Do not plan
                your afternoon assuming you can drop bags at a station counter without checking
                first.
              </li>
              <li>
                <strong>Best option — ask your houseboat operator:</strong> Most reputable
                operators near Finishing Point have a jetty office where you can leave heavy
                suitcases for 1–2 hours before noon boarding or right after 9:00 AM checkout
                while you take a short speed boat ride or grab breakfast nearby.
              </li>
              <li>
                <strong>Hotels, homestays &amp; retiring rooms:</strong> If you stayed the
                night before (or are staying tonight) in Alleppey, hotels and homestays
                almost always hold bags free of charge. Travellers with a booked railway
                retiring room or dormitory can also ask staff about locker access.
              </li>
              <li>
                <strong>Using a cab to Kochi / COK / Munnar / Varkala?</strong> Keep suitcases
                locked inside your driver&apos;s boot while you explore the museum, lighthouse,
                or beach — then drive straight onward without backtracking.
              </li>
              <li>
                <strong>Direct auto tip:</strong> Always tell your driver{" "}
                <strong>&ldquo;Finishing Point / Punnamada Jetty&rdquo;</strong> (about
                5.5–6.6 km / 10–15 minutes from <code>ALLP</code> station), not the public
                state ferry Boat Jetty near the KSRTC bus stand. For arrival parking and
                direct boarding tips, see our{" "}
                <Link href="/blog/how-to-book-speed-boat-alleppey">
                  Alleppey speed boat booking &amp; jetty arrival checklist
                </Link>
                .
              </li>
            </ul>

            <h2>5. Three Ready-to-Use Gap-Window Mini-Plans</h2>
            <ul>
              <li>
                <strong>Arriving at 6:00 AM before 12:00 PM boarding:</strong> 6:30–7:30 AM
                Village Discovery speed boat (1 hr) → 7:45–9:00 AM Kerala breakfast &amp;
                coffee → 9:30–11:00 AM Revi Karunakaran Museum (or Mullakkal Bazaar on
                Mondays) → 11:45 AM board houseboat at Finishing Point.
              </li>
              <li>
                <strong>9:00 AM checkout with a 3:00–5:00 PM departure:</strong> 9:15–9:45 AM
                Lake Explorer speed boat sprint (30 min) → 10:15 AM–12:00 PM International Coir
                Museum (on the road north) or town heritage stop → 12:30–2:00 PM Karimeen
                lunch → head to <code>ALLP</code> station or Kochi highway.
              </li>
              <li>
                <strong>9:00 AM checkout with an evening departure:</strong> Morning coffee +
                museum before noon → banana-leaf lunch → 2:00–3:15 PM Alappuzha Lighthouse →
                3:30–5:00 PM Mullakkal Bazaar spice shopping &amp; beach breeze → evening train
                or bus.
              </li>
            </ul>
            <p>
              Still deciding whether to pair your stay with a broader sightseeing plan? Read
              our{" "}
              <Link href="/blog/alleppey-1-day-trip-itinerary">
                Alleppey 1-day trip itinerary
              </Link>{" "}
              or{" "}
              <Link href="/blog/speed-boat-vs-houseboat-alleppey">
                speed boat vs. houseboat comparison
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
              Waiting at Finishing Point?
            </p>
            <h2 className="mt-3 text-3xl font-bold">
              Turn your houseboat gap hours into narrow-canal adventure
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-emerald-50">
              Board directly at Finishing Point before your 12:00 PM houseboat check-in or
              right after 9:00 AM checkout — zero broker markups, certified life jackets
              included. Fixed private rates: ₹1,300 min (10-min Quick Thrill, ₹400/person),
              ₹3,000 (30-min Lake Explorer, up to 3 guests; ₹400/extra), or ₹5,000 (1-hour
              Village Discovery, up to 3 guests; ₹500/extra).
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl(
                  "Hi! I have spare time before my houseboat check-in / after checkout in Alleppey and would like to book a private speed boat ride."
                )}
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
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-gray-500">
              Continue planning
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              <Link
                href="/blog/alleppey-houseboat-price-guide"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                Houseboat price guide →
              </Link>
              <Link
                href="/blog/speed-boat-vs-houseboat-alleppey"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                Speed boat vs. houseboat →
              </Link>
              <Link
                href="/blog/alleppey-1-day-trip-itinerary"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                1-day Alleppey itinerary →
              </Link>
            </div>
          </div>
        </div>
      </article>

      <SubpageFooter />
    </main>
  );
}
