import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import SubpageFooter from "@/components/SubpageFooter";
import { getWhatsAppUrl } from "@/lib/contact";

const pageUrl = "https://speedboatalleppey.com/blog/family-activities-alleppey";
const imageUrl = "https://speedboatalleppey.com/blog/family-activities-alleppey.webp";
const imageAlt =
  "Indian family wearing orange life jackets smiling on a shaded private speed boat cruising a calm palm-lined Alleppey canal";

export const metadata: Metadata = {
  title: "Family-Friendly Activities in Alleppey Backwaters",
  description:
    "Planning a family trip to Alleppey? Explore the best kid-friendly backwater activities, from safe private speed boat rides to village walks.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Family Friendly Activities in Alleppey Backwaters",
    description: "The definitive guide to family-friendly activities in Alleppey.",
    url: pageUrl,
    images: [{ url: imageUrl, width: 1344, height: 756, alt: imageAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Family-Friendly Activities in Alleppey Backwaters",
    description: "Safe, kid-friendly activities in Alleppey backwaters: private speed boat rides, village walks, and tips.",
    images: [imageUrl],
  },
};

const BookingCTA = () => (
  <div className="my-10 bg-emerald-50 border border-emerald-200 rounded-2xl p-6 sm:p-8 text-center">
    <p className="text-sm text-emerald-700 font-semibold uppercase tracking-widest mb-2">Safe &amp; Fun for All Ages</p>
    <h3 className="text-xl font-bold text-gray-900 mb-2">Book a Family Speed Boat Cruise</h3>
    <p className="text-gray-600 text-sm mb-5">Life jackets for kids &amp; adults · 100% private boat · Flexible timings</p>
    <a
      href={getWhatsAppUrl("Hi! I read your family guide and would like to book a family speed boat tour in Alleppey.")}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm transition-all hover:scale-105"
    >
      Book on WhatsApp →
    </a>
  </div>
);

const faqs = [
  {
    question: "Is a speed boat ride in Alleppey safe for young kids and seniors?",
    answer:
      "Yes. Our private 7-seater speed boats carry fitted certified life jackets for children and adults, and because the entire boat is reserved solely for your family, our licensed pilot adjusts cruising speed to suit toddlers or grandparents.",
  },
  {
    question: "Which speed boat duration is best for families with children?",
    answer:
      "The 30-minute Lake Explorer (15 km) hits the sweet spot for families with toddlers, while older kids and grandparents love the 1-hour Village Discovery (30 km) for its calmer, palm-shaded Kainakary canals and birdwatching stops.",
  },
  {
    question: "What else can kids do in Alleppey besides boating?",
    answer:
      "Families love climbing the 1862 Alappuzha Lighthouse (closed Mondays), running on Marari Beach, watching coir rope weaving, spotting migratory birds at Pathiramanal Island, and sampling mild Kerala dishes like appam with vegetable stew.",
  },
  {
    question: "Is Alleppey safe for families who do not know how to swim?",
    answer:
      "Yes. You never enter the water during speed boat, houseboat, or shikara tours. Wearing properly buckled life jackets throughout the cruise keeps non-swimmers completely safe on Punnamada Lake and village canals.",
  },
];

export default function FamilyActivitiesAlleppey() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: "Family Friendly Activities in Alleppey Backwaters",
        description: metadata.description,
        image: imageUrl,
        datePublished: "2026-10-01",
        dateModified: "2027-01-01",
        author: { "@type": "Organization", name: "Speed Boat Cruise Alleppey", url: "https://speedboatalleppey.com" },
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
          { "@type": "ListItem", position: 3, name: "Family Activities in Alleppey", item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="bg-gradient-to-br from-gray-900 via-emerald-950 to-gray-900 text-white pt-20 pb-16 sm:pt-28 sm:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-400 rounded-full blur-[120px]" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <Link href="/blog" className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 text-sm font-medium mb-8 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            All Articles
          </Link>
          <div className="max-w-3xl">
            <span className="inline-block text-xs font-bold uppercase tracking-wider bg-purple-500 text-white px-3 py-1 rounded-full mb-4">Family Guide</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Family Friendly Activities in Alleppey Backwaters
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed">
              Travelling to Kerala with kids or grandparents? Here are the safest, most engaging, and memorable family-friendly experiences across Alleppey&apos;s canals, lakes, and beaches.
            </p>
            <div className="flex items-center gap-4 mt-6 text-sm text-gray-400">
              <span>October 2026</span><span>·</span><span>7 min read</span>
            </div>
          </div>
        </div>
      </header>

      <article className="py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto">
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-10 shadow-md">
              <Image src="/blog/family-activities-alleppey.webp" alt={imageAlt} fill sizes="(max-width: 768px) 100vw, 800px" className="object-cover" priority />
            </div>

            <p className="text-xl text-gray-600 leading-relaxed font-medium border-l-4 border-emerald-500 pl-5 mb-10">
              Travelling with both energetic kids and older relatives takes smart pacing. Fortunately, Alleppey is flat, walkable, calm on the water, and packed with bite-sized adventures every generation enjoys together.
            </p>

            {[
              {
                title: "1. Take a Private Family Speed Boat Cruise",
                content: (
                  <div className="space-y-4 text-sm text-gray-600 leading-relaxed">
                    <p>
                      While overnight houseboats are iconic, toddlers can grow restless during a 21-hour slow cruise. A private 30-minute or 1-hour speed boat ride from Finishing Point keeps the whole family engaged without exhausting anyone.
                    </p>
                    <ul className="space-y-2 text-gray-700 list-disc pl-5">
                      <li><strong>Safety first:</strong> Certified life jackets sized for children and adults are included at no extra charge.</li>
                      <li><strong>Custom pace:</strong> Because the boat is 100% private, our pilot slows down whenever younger kids or grandparents prefer a gentler glide.</li>
                      <li><strong>Shade canopy:</strong> Boats carry overhead cover to shield families from bright mid-morning sun or light passing drizzle.</li>
                      <li><strong>Easy boarding:</strong> Stable boarding steps at Finishing Point make entry comfortable for seniors.</li>
                    </ul>
                  </div>
                ),
              },
              {
                title: "2. Explore Traffic-Free Village Lanes in Kuttanad",
                content: (
                  <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
                    <p>
                      Step ashore along the narrow coconut-lined footpaths of{" "}
                      <Link href="/blog/kainakary-village-canal-speed-boat-tour" className="text-emerald-700 font-semibold underline">
                        Kainakary village
                      </Link>
                      . Most island lanes are completely free of cars, turning an afternoon stroll into a safe, living geography lesson for children.
                    </p>
                    <ul className="space-y-2 text-gray-700 list-disc pl-5">
                      <li>Watch local artisans twist golden coir rope from coconut husk by hand.</li>
                      <li>Explain how Kuttanad farmers grow rice paddy fields below sea level behind earthen bunds.</li>
                      <li>Spot bright blue kingfishers, herons, cormorants, and paddling flocks of village ducks.</li>
                    </ul>
                  </div>
                ),
              },
              {
                title: "3. Birdwatching Trip to Pathiramanal Island",
                content: (
                  <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
                    <p>
                      Kids who love nature enjoy a quick boat hop across Vembanad Lake to{" "}
                      <Link href="/blog/pathiramanal-island-alleppey-boat-guide" className="text-emerald-700 font-semibold underline">
                        Pathiramanal Island
                      </Link>
                      —a lush green island sanctuary home to dozens of local and migratory bird species. Bring simple binoculars, water bottles, and comfortable walking shoes for the shaded dirt loop path.
                    </p>
                  </div>
                ),
              },
              {
                title: "4. Morning Kayaking for Older Kids & Teens",
                content: (
                  <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
                    <p>
                      If you are travelling with tweens or teenagers who want hands-on adventure, pair a sunrise paddle in calm narrow channels with our afternoon speed boat loop. See route ages, gear, and safety tips in our{" "}
                      <Link href="/blog/kayaking-in-alleppey-backwaters-guide" className="text-emerald-700 font-semibold underline">
                        kayaking in Alleppey guide
                      </Link>
                      .
                    </p>
                  </div>
                ),
              },
              {
                title: "5. Alappuzha Beach, 1862 Lighthouse & Marari",
                content: (
                  <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
                    <p>
                      Pair morning backwaters with an evening on the coast. Compare bustling Alappuzha Beach against quieter, cleaner Marari Beach in our{" "}
                      <Link href="/blog/alleppey-beach-vs-marari-beach-guide" className="text-emerald-700 font-semibold underline">
                        Alleppey Beach vs Marari Beach guide
                      </Link>
                      .
                    </p>
                    <ul className="space-y-2 text-gray-700 list-disc pl-5">
                      <li>Climb the historic red-and-white Alappuzha Lighthouse (closed Mondays) for sweeping sea-to-backwater views.</li>
                      <li>Walk beside the 150-year-old sea pier at sunset and grab fresh ice cream or snacks along the promenade.</li>
                    </ul>
                  </div>
                ),
              },
              {
                title: "6. Mild, Kid-Friendly Kerala Food Stops",
                content: (
                  <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
                    <p>
                      Kerala cuisine isn&apos;t all fiery spice—ask any lakeside restaurant for mild coconut-milk dishes that younger palates love immediately:
                    </p>
                    <ul className="space-y-2 text-gray-700 list-disc pl-5">
                      <li><strong>Appam &amp; vegetable stew:</strong> Soft lace-edged rice pancakes with creamy coconut-milk stew.</li>
                      <li><strong>Puttu &amp; ripe banana:</strong> Warm steamed rice cake ideal for easy early-morning breakfasts before boarding.</li>
                      <li><strong>Karimeen (Pearl Spot):</strong> Mildly grilled freshwater fish without heavy chili heat (available unspiced on request).</li>
                    </ul>
                  </div>
                ),
              },
            ].map((section) => (
              <div key={section.title} className="mb-9">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">{section.title}</h2>
                {section.content}
              </div>
            ))}

            <div className="p-6 rounded-2xl bg-gray-50 border border-gray-200 mb-10">
              <h2 className="text-xl font-bold text-gray-900 mb-3">Quick Packing Tips for Parents</h2>
              <ul className="space-y-2 text-sm text-gray-700 list-disc pl-5">
                <li>Bring sun hats, sunglasses, and SPF 50+ sunscreen—reflection off the lake amplifies UV exposure.</li>
                <li>Pack a spare dry shirt for kids in case of playful front-row water spray.</li>
                <li>Carry mosquito repellent for dusk walks near the canal edge and a compact reusable water bottle.</li>
              </ul>
            </div>

            <BookingCTA />

            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-5">Frequently Asked Questions</h2>
            <div className="space-y-4 mb-10">
              {faqs.map((faq) => (
                <div key={faq.question} className="p-5 rounded-xl border border-gray-200 bg-gray-50">
                  <h3 className="font-bold text-gray-900 mb-2">{faq.question}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Related Articles</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Link href="/blog/alleppey-speed-boat-safety-guide" className="p-4 rounded-xl border border-gray-200 hover:border-emerald-300 transition-colors text-sm font-medium text-gray-700 hover:text-emerald-700">🛡️ Boat Safety &amp; Kids Guide →</Link>
                <Link href="/blog/kayaking-in-alleppey-backwaters-guide" className="p-4 rounded-xl border border-gray-200 hover:border-emerald-300 transition-colors text-sm font-medium text-gray-700 hover:text-emerald-700">🛶 Kayaking in Alleppey →</Link>
                <Link href="/blog/things-to-do-in-alleppey" className="p-4 rounded-xl border border-gray-200 hover:border-emerald-300 transition-colors text-sm font-medium text-gray-700 hover:text-emerald-700">10 Best Things to Do →</Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      <SubpageFooter />
    </main>
  );
}
