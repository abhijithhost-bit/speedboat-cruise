import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import SubpageFooter from "@/components/SubpageFooter";

export const metadata: Metadata = {
  title: "Pathiramanal Island Alleppey: Boat Guide, Timings & Birds",
  description:
    "Planning a boat trip to Pathiramanal Island in Alleppey? Compare Finishing Point vs Muhamma jetty, boat fares, migratory birdwatching hours & speed boat times.",
  alternates: {
    canonical: "https://speedboatalleppey.com/blog/pathiramanal-island-alleppey-boat-guide",
  },
  openGraph: {
    title: "Pathiramanal Island Alleppey: Boat Guide, Timings & Birds",
    description:
      "Complete local guide to visiting Pathiramanal Island on Vembanad Lake: boat-only access from Finishing Point & Muhamma, birdwatching checklist, and private speed boat charters.",
    url: "https://speedboatalleppey.com/blog/pathiramanal-island-alleppey-boat-guide",
    type: "article",
    publishedTime: "2026-12-03T10:00:00+05:30",
    images: [
      {
        url: "https://speedboatalleppey.com/blog/pathiramanal-island-alleppey-boat-guide.webp",
        width: 1376,
        height: 768,
        alt: "Private white speed boat cruising across calm morning waters of Vembanad Lake toward lush green Pathiramanal Island with migratory birds flying overhead",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pathiramanal Island Alleppey: Boat Guide, Timings & Birds",
    description:
      "How to reach Pathiramanal Island in Alleppey, best birdwatching season, Muhamma vs Finishing Point jetty, and private speed boat vs ferry comparison.",
    images: ["https://speedboatalleppey.com/blog/pathiramanal-island-alleppey-boat-guide.webp"],
  },
};

const PathiramanalSpotlight = () => (
  <div className="my-10 bg-gradient-to-br from-emerald-50 via-teal-50 to-amber-50 border-2 border-emerald-200 rounded-3xl p-6 sm:p-8 shadow-sm">
    <div className="text-center mb-6">
      <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-100 px-3.5 py-1 rounded-full mb-3 border border-emerald-300">
        🚤 25–30 Min Across Vembanad Lake from Finishing Point
      </span>
      <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
        Cruise to Pathiramanal Island by Private Speed Boat
      </h3>
      <p className="text-gray-600 text-sm sm:text-base max-w-xl mx-auto">
        Skip the 2-hour slow ferry round-trip. Depart directly from Finishing Point Jetty in Alleppey on a private 7-seater speed boat, enjoy a guided island walk, and return on your own schedule.
      </p>
    </div>

    <div className="max-w-2xl mx-auto bg-white rounded-2xl p-6 border border-emerald-200 shadow-md">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
        <div>
          <span className="text-xs font-bold uppercase text-emerald-600 tracking-wider">100% Private Boat · Up to 7 Guests</span>
          <h4 className="text-xl font-bold text-gray-900">Vembanad Lake &amp; Island Charters</h4>
          <p className="text-xs text-gray-500 mt-0.5">Finishing Point, Alappuzha · Open Daily 6:00 AM – 6:30 PM</p>
        </div>
        <div className="sm:text-right">
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-700">₹1,300 <span className="text-sm font-normal text-gray-500">starts from</span></div>
          <span className="text-[11px] text-gray-500 font-medium">Custom 1-hr+ Pathiramanal drop &amp; wait charters</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-4 text-xs text-gray-700">
        <div className="flex items-center gap-2">
          <span className="text-emerald-500 font-bold">✔</span> Fastest crossing across open Vembanad Lake
        </div>
        <div className="flex items-center gap-2">
          <span className="text-emerald-500 font-bold">✔</span> Combine with Punnamada &amp; Kainakary canals
        </div>
        <div className="flex items-center gap-2">
          <span className="text-emerald-500 font-bold">✔</span> Licensed local captain &amp; certified life jackets
        </div>
        <div className="flex items-center gap-2">
          <span className="text-emerald-500 font-bold">✔</span> Pay at dock via UPI, GPay, PhonePe or Cash
        </div>
      </div>

      <div className="pt-2 flex flex-col sm:flex-row gap-3">
        <a
          href="https://wa.me/919947753154?text=Hi!%20I%20would%20like%20to%20book%20a%20private%20speed%20boat%20trip%20to%20Pathiramanal%20Island%20from%20Finishing%20Point."
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center py-3 px-5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold transition-all shadow-md hover:scale-[1.02] flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
          </svg>
          Check Pathiramanal Charter on WhatsApp
        </a>
        <Link
          href="/#booking-widget"
          className="text-center py-3 px-5 rounded-xl border border-gray-300 hover:border-gray-400 text-gray-800 text-xs sm:text-sm font-bold transition-colors"
        >
          Book Online Now
        </Link>
      </div>
    </div>
  </div>
);

export default function PathiramanalIslandBoatGuidePage() {
  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "Pathiramanal Island Alleppey: Boat Guide, Timings & Birds",
    image: "https://speedboatalleppey.com/blog/pathiramanal-island-alleppey-boat-guide.webp",
    datePublished: "2026-12-03T10:00:00+05:30",
    dateModified: "2026-12-03T10:00:00+05:30",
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
    description:
      "Complete local boat guide to Pathiramanal Island on Vembanad Lake, Alleppey: how to reach from Finishing Point and Muhamma, boat fares, migratory bird species, and island visitor tips.",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://speedboatalleppey.com/blog/pathiramanal-island-alleppey-boat-guide",
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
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
        name: "Pathiramanal Island Boat Guide",
        item: "https://speedboatalleppey.com/blog/pathiramanal-island-alleppey-boat-guide",
      },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I reach Pathiramanal Island from Alleppey?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Pathiramanal Island sits in the middle of Vembanad Lake and is accessible only by boat. From Alleppey Finishing Point Jetty, a private speed boat reaches the island in 25–30 minutes, while a slower shikara or houseboat takes 1.5 to 2 hours each way. Alternatively, you can drive 15 km north to Muhamma Boat Jetty and take a 15-minute local motorboat or KSWTD ferry.",
        },
      },
      {
        "@type": "Question",
        name: "What are the entry timings and ticket fee for Pathiramanal Island?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Pathiramanal Island is open during daylight hours from 6:00 AM to 6:00 PM daily. There is no entry ticket fee to walk the island trails, though you pay for your boat charter or public ferry ride.",
        },
      },
      {
        "@type": "Question",
        name: "What is the best time to visit Pathiramanal Island for birdwatching?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The peak birdwatching season is November to March, when migratory species from Europe and Siberia join over 90 resident bird species. For daily timings, early morning (6:30 AM – 9:30 AM) and late afternoon (4:00 PM – 5:30 PM) offer the highest bird activity and cooler shade.",
        },
      },
      {
        "@type": "Question",
        name: "How much time do you need on Pathiramanal Island?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Most travelers spend 30 to 45 minutes walking the shaded 1.5 km nature loop and viewing the Vembanad Lake observation points. On a private speed boat from Finishing Point, the entire round-trip with an island stop takes roughly 1.5 to 2 hours.",
        },
      },
      {
        "@type": "Question",
        name: "Are there shops, food stalls, or restrooms on Pathiramanal Island?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Pathiramanal is an uninhabited ecological sanctuary with minimal facilities. Carry your own drinking water, light snacks (pack all wrappers back out), sun protection, and mosquito repellent before boarding your boat at Finishing Point or Muhamma.",
        },
      },
      {
        "@type": "Question",
        name: "Can a speed boat wait while we explore Pathiramanal Island?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Unlike public ferries where you must wait for the next scheduled departure, a private speed boat charter docks at the island jetty and waits for you while you walk the birdwatching trails, then cruises back to Finishing Point whenever you are ready.",
        },
      },
    ],
  };

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Header Banner */}
      <header className="bg-gradient-to-br from-gray-900 via-emerald-950 to-gray-900 text-white pt-20 pb-16 sm:pt-28 sm:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-400 rounded-full blur-[120px]" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-emerald-400 hover:text-emerald-300 text-sm font-medium mb-8 transition-colors">
            <Link href="/" className="hover:underline">Home</Link>
            <span className="text-gray-500">/</span>
            <Link href="/blog" className="hover:underline">Blog</Link>
            <span className="text-gray-500">/</span>
            <span className="text-gray-300">Pathiramanal Island Boat Guide</span>
          </nav>
          <div className="max-w-3xl">
            <span className="inline-block text-xs font-bold uppercase tracking-wider bg-emerald-500 text-white px-3 py-1 rounded-full mb-4">
              Island &amp; Wildlife
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Pathiramanal Island Alleppey: Boat Guide, Timings &amp; Birdwatching
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed">
              Tucked in the center of Vembanad Lake, Pathiramanal (&quot;Sands of Night&quot;) is a 10-acre uninhabited bird sanctuary reachable only by water. Here is everything locals know about getting there fast, spotting migratory birds, and choosing between a ferry, shikara, or private speed boat.
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-6 text-sm text-gray-400">
              <span>December 2026</span>
              <span>·</span>
              <span>8 min read</span>
              <span>·</span>
              <span className="text-emerald-400 font-medium">Local Vembanad Lake Guide</span>
            </div>
          </div>
        </div>
      </header>

      {/* Article Body */}
      <article className="py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto">
            {/* Hero Image */}
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-8 shadow-lg border border-gray-100">
              <Image
                src="/blog/pathiramanal-island-alleppey-boat-guide.webp"
                alt="Private white speed boat cruising across calm morning waters of Vembanad Lake toward lush green Pathiramanal Island with migratory birds flying overhead"
                fill
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-cover"
                priority
              />
            </div>

            {/* Key Takeaways Box */}
            <div className="bg-emerald-50/80 border-l-4 border-emerald-600 rounded-r-2xl p-5 sm:p-6 mb-10 text-gray-800 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 block mb-2">
                ⚡ Pathiramanal Island Quick Facts
              </span>
              <ul className="space-y-1.5 text-sm leading-relaxed">
                <li><strong>Access:</strong> Boat-only (no road or bridge). 25–30 min by speed boat from Alleppey Finishing Point, or 15 min from Muhamma Jetty.</li>
                <li><strong>Entry Fee &amp; Hours:</strong> Free entry to walk the island · Open 6:00 AM – 6:00 PM daily.</li>
                <li><strong>Best For:</strong> Birdwatchers (90+ local &amp; 50+ migratory species), nature photographers, and travelers seeking a quiet forest walk surrounded by Vembanad Lake.</li>
                <li><strong>Peak Season:</strong> November to March for winter migratory birds; lush year-round.</li>
              </ul>
            </div>

            {/* Section 1 */}
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-10 mb-4">
              1. What Makes Pathiramanal Island Special?
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              In Malayalam, <em>Pathiramanal</em> translates to &quot;Sands of Night.&quot; Local folklore says a young Brahmin scholar dove into Vembanad Lake for his evening prayers, and the waters parted to reveal a lush sandbank that later grew into this 10-acre emerald island.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              Unlike the busy houseboat corridors near Alleppey town or the wide resort waterfronts of Kumarakom, Pathiramanal has <strong>zero permanent residents, no vehicles, and no commercial resorts</strong>. Stepping onto its timber-and-mud pathways feels like entering a quiet tropical canopy floating in the middle of Kerala&apos;s largest lake.
            </p>

            {/* Section 2 */}
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-10 mb-4">
              2. How to Reach Pathiramanal Island: Finishing Point vs Muhamma Jetty
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Because Pathiramanal sits roughly midway between Alleppey (Alappuzha) and Kumarakom on Vembanad Lake, travelers usually depart from one of two jetties:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block mb-1">
                  Option A · Most Convenient
                </span>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Finishing Point Jetty (Alleppey)</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-3">
                  Located right in Alleppey town (near Punnamada Lake). Ideal if you are staying in Alleppey or arriving for a half-day backwater tour.
                </p>
                <ul className="text-xs text-gray-700 space-y-1.5">
                  <li><strong>Speed Boat Time:</strong> ~25–30 minutes one-way</li>
                  <li><strong>Shikara / Houseboat:</strong> 1.5–2 hours one-way</li>
                  <li><strong>Bonus:</strong> Easily combine with Punnamada Lake &amp; Kainakary canals</li>
                </ul>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-600 block mb-1">
                  Option B · Shortest Crossing
                </span>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Muhamma Boat Jetty (15 km North)</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-3">
                  A small lakeside jetty north of Alleppey town (also close to Marari Beach resorts). Used mainly for quick crossings via local motorboats.
                </p>
                <ul className="text-xs text-gray-700 space-y-1.5">
                  <li><strong>Road Drive from Alleppey:</strong> 25–30 min by auto/cab</li>
                  <li><strong>Motorboat / Ferry Time:</strong> ~15 minutes one-way</li>
                  <li><strong>Trade-off:</strong> Fixed ferry schedules &amp; fewer canal routes</li>
                </ul>
              </div>
            </div>

            {/* Section 3 - Comparison Table */}
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-10 mb-4">
              3. Comparing Boat Options to Pathiramanal Island
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Your choice of boat completely changes how much of your day is spent in transit versus actually exploring the island and backwaters:
            </p>
            <div className="overflow-x-auto my-6 rounded-2xl border border-gray-200 shadow-sm">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-gray-900 text-white">
                    <th className="p-4 font-semibold">Boat Type</th>
                    <th className="p-4 font-semibold">Travel Time (from Alleppey)</th>
                    <th className="p-4 font-semibold">Island Wait &amp; Flexibility</th>
                    <th className="p-4 font-semibold">Best Suited For</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                    <td className="p-4 font-bold text-emerald-700">Private Speed Boat</td>
                    <td className="p-4 text-gray-700">25–30 mins each way</td>
                    <td className="p-4 text-gray-700">Captain waits at island dock; depart anytime</td>
                    <td className="p-4 text-gray-700">Families, photographers &amp; time-conscious travelers</td>
                  </tr>
                  <tr className="bg-gray-50/70">
                    <td className="p-4 font-bold text-gray-900">Shikara Boat</td>
                    <td className="p-4 text-gray-700">1.5–2 hours each way</td>
                    <td className="p-4 text-gray-700">Requires booking a 4–5 hour minimum charter</td>
                    <td className="p-4 text-gray-700">Slow half-day lake cruising</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-gray-900">KSWTD Public Ferry (via Muhamma)</td>
                    <td className="p-4 text-gray-700">30 min road + 15–20 min boat</td>
                    <td className="p-4 text-gray-700">Must catch fixed return ferry timings</td>
                    <td className="p-4 text-gray-700">Ultra-budget solo backpackers</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <PathiramanalSpotlight />

            {/* Section 4 */}
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-10 mb-4">
              4. Birdwatching &amp; Nature Trail Guide
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Pathiramanal is recognized as one of Kerala&apos;s premier backwater bird sanctuaries. Because the island sits away from urban noise, over <strong>90 resident bird species</strong> and <strong>50+ winter migratory species</strong> roost in its mangrove-lined edges and tall canopy.
            </p>
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 my-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                Species to Watch For on the Island Loop
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span><strong>Oriental Darter (Snakebird):</strong> Often seen drying its wings on lakeside branches.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span><strong>Kingfishers:</strong> Common, White-throated, and Pied Kingfishers diving near the reeds.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span><strong>Pheasant-tailed &amp; Bronze-winged Jacanas:</strong> Walking across floating water hyacinth mats.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span><strong>Little Cormorants &amp; Egrets:</strong> Gathering in large flocks at sunrise and before dusk.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span><strong>Migratory Ducks &amp; Terns (Nov–Mar):</strong> Pintail ducks, Whiskered Terns, and Garganeys visiting from northern latitudes.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span><strong>Butterflies &amp; Flora:</strong> Over 100 butterfly species and rare coastal medicinal plants along the shaded central path.</span>
                </li>
              </ul>
            </div>
            <p className="text-gray-700 leading-relaxed mb-6">
              <strong>Pro Tip for Photographers:</strong> Aim for a <strong>6:30 AM – 8:30 AM</strong> departure from Finishing Point. Vembanad Lake is glass-calm in the early morning, migratory birds are actively feeding along the shoreline, and you avoid the harsh midday glare.
            </p>

            {/* Section 5 */}
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-10 mb-4">
              5. Practical Visitor Tips Before You Board
            </h2>
            <ul className="space-y-3 text-gray-700 leading-relaxed mb-10">
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">1</span>
                <span><strong>Bring Drinking Water &amp; Snacks:</strong> There are no cafés or bottled-water kiosks inside the sanctuary. Carry reusable water bottles and take all wrappers back with you to keep the island plastic-free.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">2</span>
                <span><strong>Wear Comfortable Walking Shoes &amp; Repellent:</strong> The 1.5 km shaded loop can be humid under the tree canopy, so breathable clothing, sneakers or sandals with grip, and mild mosquito repellent make the walk much nicer.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">3</span>
                <span><strong>Respect the 6:00 PM Lake Curfew:</strong> Under Kerala Maritime Board safety rules, passenger boats must return to Finishing Point Jetty before dusk (around 6:30 PM). If you plan an afternoon trip, depart by 3:30–4:00 PM so you have plenty of daylight on the island and a golden-hour ride back.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">4</span>
                <span><strong>Pack Binoculars or a Zoom Lens:</strong> Many waterbirds perch on partially submerged stumps 30–50 meters off the shore—a pair of 8x42 binoculars or a 200mm+ lens turns the crossing into a wildlife highlight.</span>
              </li>
            </ul>

            {/* FAQ Section */}
            <section className="my-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                <div className="border border-gray-200 rounded-2xl p-5">
                  <h3 className="font-bold text-gray-900 mb-2">
                    How do I reach Pathiramanal Island from Alleppey?
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Pathiramanal Island sits in the middle of Vembanad Lake and is accessible only by boat. From Alleppey Finishing Point Jetty, a private speed boat reaches the island in 25–30 minutes, while a slower shikara or houseboat takes 1.5 to 2 hours each way. Alternatively, you can drive 15 km north to Muhamma Boat Jetty and take a 15-minute local motorboat or KSWTD ferry.
                  </p>
                </div>
                <div className="border border-gray-200 rounded-2xl p-5">
                  <h3 className="font-bold text-gray-900 mb-2">
                    What are the entry timings and ticket fee for Pathiramanal Island?
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Pathiramanal Island is open during daylight hours from 6:00 AM to 6:00 PM daily. There is no entry ticket fee to walk the island trails, though you pay for your boat charter or public ferry ride.
                  </p>
                </div>
                <div className="border border-gray-200 rounded-2xl p-5">
                  <h3 className="font-bold text-gray-900 mb-2">
                    What is the best time to visit Pathiramanal Island for birdwatching?
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    The peak birdwatching season is November to March, when migratory species from Europe and Siberia join over 90 resident bird species. For daily timings, early morning (6:30 AM – 9:30 AM) and late afternoon (4:00 PM – 5:30 PM) offer the highest bird activity and cooler shade.
                  </p>
                </div>
                <div className="border border-gray-200 rounded-2xl p-5">
                  <h3 className="font-bold text-gray-900 mb-2">
                    How much time do you need on Pathiramanal Island?
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Most travelers spend 30 to 45 minutes walking the shaded 1.5 km nature loop and viewing the Vembanad Lake observation points. On a private speed boat from Finishing Point, the entire round-trip with an island stop takes roughly 1.5 to 2 hours.
                  </p>
                </div>
                <div className="border border-gray-200 rounded-2xl p-5">
                  <h3 className="font-bold text-gray-900 mb-2">
                    Are there shops, food stalls, or restrooms on Pathiramanal Island?
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Pathiramanal is an uninhabited ecological sanctuary with minimal facilities. Carry your own drinking water, light snacks (pack all wrappers back out), sun protection, and mosquito repellent before boarding your boat at Finishing Point or Muhamma.
                  </p>
                </div>
                <div className="border border-gray-200 rounded-2xl p-5">
                  <h3 className="font-bold text-gray-900 mb-2">
                    Can a speed boat wait while we explore Pathiramanal Island?
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Yes. Unlike public ferries where you must wait for the next scheduled departure, a private speed boat charter docks at the island jetty and waits for you while you walk the birdwatching trails, then cruises back to Finishing Point whenever you are ready.
                  </p>
                </div>
              </div>
            </section>

            {/* Related Articles Grid */}
            <div className="border-t border-gray-200 pt-12 mb-14">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Continue Planning Your Alleppey Trip</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Link
                  href="/blog/alleppey-speed-boat-routes-guide"
                  className="p-4 rounded-xl border border-gray-200 hover:border-emerald-300 hover:shadow-md transition-all group"
                >
                  <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider block mb-1">Routes</span>
                  <h4 className="font-bold text-sm text-gray-900 group-hover:text-emerald-700 transition-colors">
                    Speed Boat Routes: Punnamada, Kainakary &amp; Vembanad →
                  </h4>
                </Link>
                <Link
                  href="/blog/best-time-of-day-speed-boat-alleppey"
                  className="p-4 rounded-xl border border-gray-200 hover:border-emerald-300 hover:shadow-md transition-all group"
                >
                  <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider block mb-1">Timings</span>
                  <h4 className="font-bold text-sm text-gray-900 group-hover:text-emerald-700 transition-colors">
                    Best Time of Day for a Speed Boat Ride in Alleppey →
                  </h4>
                </Link>
                <Link
                  href="/blog/alleppey-vs-kumarakom"
                  className="p-4 rounded-xl border border-gray-200 hover:border-emerald-300 hover:shadow-md transition-all group"
                >
                  <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider block mb-1">Comparison</span>
                  <h4 className="font-bold text-sm text-gray-900 group-hover:text-emerald-700 transition-colors">
                    Alleppey vs Kumarakom: Which Backwater Is Better? →
                  </h4>
                </Link>
              </div>
            </div>

            {/* Final Booking CTA */}
            <div className="bg-gray-900 text-white rounded-3xl p-8 sm:p-10 text-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-15 pointer-events-none">
                <div className="absolute -top-24 -right-24 w-72 h-72 bg-emerald-400 rounded-full blur-[100px]" />
              </div>
              <div className="relative z-10 max-w-xl mx-auto">
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950 px-3 py-1 rounded-full mb-3 border border-emerald-800">
                  Finishing Point Jetty, Alleppey
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold mb-3">
                  Ready to Explore Vembanad Lake &amp; Pathiramanal Island?
                </h3>
                <p className="text-gray-300 text-sm mb-6 leading-relaxed">
                  Book a private 7-seater speed boat directly with local captains at Finishing Point Jetty—no broker markups, flexible island stops, and certified safety gear for the whole family.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href="https://wa.me/919947753154?text=Hi!%20I'd%20like%20to%20book%20a%20private%20speed%20boat%20trip%20to%20Pathiramanal%20Island."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm transition-all hover:scale-105 shadow-md shadow-emerald-500/20"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                    </svg>
                    WhatsApp Direct Booking
                  </a>
                  <Link
                    href="/#booking-widget"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm transition-all shadow"
                  >
                    Select Boat &amp; Book Online →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      <SubpageFooter />
    </main>
  );
}
