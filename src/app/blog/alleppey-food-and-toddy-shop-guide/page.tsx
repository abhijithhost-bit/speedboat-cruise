import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SubpageFooter from "@/components/SubpageFooter";
import { getWhatsAppUrl } from "@/lib/contact";

const pageUrl = "https://speedboatalleppey.com/blog/alleppey-food-and-toddy-shop-guide";
const imageUrl = "https://speedboatalleppey.com/blog/alleppey-food-and-toddy-shop-guide.webp";

export const metadata: Metadata = {
  title: "Alleppey Food & Toddy Shop Guide: Karimeen & Backwater Dining (2026–2027)",
  description:
    "What to eat in Alleppey? Discover must-try dishes like Karimeen Pollichathu & Kuttanad duck roast, toddy shop etiquette, 2026–2027 meal prices, and boat-stop lunch plans.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Alleppey Food & Toddy Shop Guide: Karimeen & Backwater Dining (2026–2027)",
    description:
      "Local guide to the best food in Alleppey: Karimeen Pollichathu, Kuttanad toddy shops vs family restaurants, spice & hygiene tips, and pairing lunch with a speed boat ride.",
    url: pageUrl,
    type: "article",
    publishedTime: "2026-12-08T00:00:00+05:30",
    modifiedTime: "2026-12-08T00:00:00+05:30",
    images: [
      {
        url: imageUrl,
        width: 1376,
        height: 768,
        alt: "Kerala banana-leaf seafood spread with Karimeen Pollichathu at a palm-shaded Alleppey backwater table with a white speed boat passing on the canal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alleppey Food & Toddy Shop Guide: Karimeen & Backwater Dining (2026–2027)",
    description:
      "Must-try Alleppey dishes, Kuttanad toddy shop etiquette, 2026–2027 prices, and how to combine a morning speed boat ride with a backwater seafood lunch.",
    images: [imageUrl],
  },
};

const mustTryDishes = [
  [
    "Karimeen Pollichathu",
    "₹350 – ₹650",
    "Fresh backwater pearl spot fish marinated in shallots, curry leaves & tamarind, wrapped in banana leaf and slow-grilled.",
    "The signature dish of Alleppey—order at both family restaurants and toddy shops.",
  ],
  [
    "Kuttanad Duck Roast / Tharavu Mappas",
    "₹280 – ₹450",
    "Slow-braised duck cooked with roasted Kerala spices, black pepper, and thick coconut milk.",
    "Pairs best with soft palappam or flaky Kerala parotta.",
  ],
  [
    "Chemmeen (Prawn) Roast",
    "₹320 – ₹550",
    "Juicy backwater prawns sautéed with caramelised onions, ginger, garlic, and crushed black pepper.",
    "Great starter to share with kappa (tapioca) or red matta rice.",
  ],
  [
    "Kappa & Meen Curry",
    "₹180 – ₹300",
    "Mashed steamed tapioca served alongside fiery Malabar tamarind (kudampuli) fish curry.",
    "Classic Kuttanad comfort lunch—ask for mild spice if you are sensitive to heat.",
  ],
  [
    "Appam & Vegetable / Chicken Stew",
    "₹120 – ₹240",
    "Lacy, fermented rice-and-coconut-milk hoppers served with a mild, aromatic coconut-milk stew.",
    "Ideal non-spicy breakfast or light dinner for kids and travellers.",
  ],
  [
    "Fresh Palm Toddy (Kallu)",
    "₹100 – ₹180 / bottle",
    "Mildly fermented coconut palm sap tapped fresh each morning; sweet early in the day, tangier by afternoon.",
    "Available only at licensed toddy shops; best before 1:00 PM for mild sweetness.",
  ],
];

const diningComparison = [
  [
    "Licensed Toddy Shops (Shaap)",
    "Rustic, lively, traditional Kuttanad dishes (duck, crab, beef fry, karimeen) and fresh toddy.",
    "Mostly spicy; many now have separate family-friendly AC/garden cabins, though main halls can be noisy.",
  ],
  [
    "Canal-Side Family Restaurants",
    "Clean waterfront seating with full Kerala meals, seafood platters, and milder spice options.",
    "Best all-rounder for families with kids, vegetarians, and mixed groups.",
  ],
  [
    "Alleppey Town Cafés & Bakeries",
    "Appam, puttu-kadala, filter coffee, banana chips, and quick South Indian tiffins.",
    "Fast, budget-friendly (₹150–₹300/person), and convenient near Finishing Point or the beach.",
  ],
];

const boatAndLunchSchedule = [
  [
    "9:00 AM",
    "Morning Speed Boat from Finishing Point",
    "Cruise across Punnamada Lake and deep into Kainakary's narrow palm canals while the morning air is still cool.",
  ],
  [
    "10:30 AM",
    "Return to Jetty & Short Transfer",
    "Finish your 1-hour or 30-minute private ride fresh and hungry—no 4-hour sluggish boat fatigue.",
  ],
  [
    "11:30 AM",
    "Early Lunch Before the Peak Rush",
    "Reach a popular Kuttanad toddy shop or backwater seafood restaurant before the 12:30 PM–2:00 PM crowd, when fresh karimeen and toddy are at their best.",
  ],
  [
    "1:30 PM",
    "Relaxed Afternoon at Alleppey or Marari Beach",
    "Head back to your resort for a siesta or continue toward Marari Beach and the 1862 Alappuzha Lighthouse for sunset.",
  ],
];

const faqs = [
  {
    question: "What is the most famous food to try in Alleppey?",
    answer:
      "Karimeen Pollichathu (pearl spot fish marinated in spices, wrapped in a banana leaf, and pan-roasted) is Alleppey's signature dish. Other local Kuttanad favourites include Tharavu Mappas (duck in spiced coconut milk), Chemmeen Roast (prawns), and Kappa with kudampuli fish curry.",
  },
  {
    question: "Are Alleppey toddy shops safe and suitable for families?",
    answer:
      "Yes—many well-known Kuttanad toddy shops near Alleppey and Kainakary now offer clean, separate family dining sections away from the main bar hall. Visit between 11:30 AM and 1:30 PM for the freshest food, and confirm spice levels if you are dining with children.",
  },
  {
    question: "How much does a seafood lunch cost in Alleppey?",
    answer:
      "A traditional Kerala meals (sadya/thali) with fish curry costs ₹150–₹280 per person. Adding a whole Karimeen Pollichathu (₹350–₹650 depending on fish size) or prawn/duck dishes brings a generous meal for two to around ₹900–₹1,600.",
  },
  {
    question: "Are there good vegetarian food options in Alleppey?",
    answer:
      "Yes. While toddy shops focus heavily on seafood and meat, Alleppey town and canal-side restaurants serve traditional vegetarian Kerala Sadya on banana leaves, appam with vegetable stew, puttu-kadala, avial, and crispy dosas.",
  },
  {
    question: "Can I combine an Alleppey speed boat ride with a backwater lunch?",
    answer:
      "Yes. A 30-minute or 1-hour morning speed boat ride from Finishing Point (between 8:30 AM and 11:00 AM) fits seamlessly right before an early 11:30 AM–12:30 PM Kuttanad seafood lunch, letting you enjoy the backwaters without the slow midday heat.",
  },
];

export default function AlleppeyFoodAndToddyShopGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: "Alleppey Food & Toddy Shop Guide: Karimeen, Backwater Dining & Boat Stops (2026–2027)",
        description: metadata.description,
        image: imageUrl,
        datePublished: "2026-12-08",
        dateModified: "2026-12-08",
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
          { "@type": "ListItem", position: 3, name: "Alleppey Food & Toddy Shop Guide", item: pageUrl },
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
            <span className="text-white">Alleppey Food &amp; Toddy Shops</span>
          </nav>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
            Food &amp; Local Guide · Updated December 2026
          </p>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            Alleppey Food &amp; Toddy Shop Guide: Karimeen, Backwater Dining &amp; Boat Stops (2026–2027)
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-200">
            Alleppey (Alappuzha) is famous for its backwaters—but its Kuttanad kitchen is half the reason locals and
            travellers fall in love with the region. Here is what to order, how toddy shops work, realistic 2026–2027
            prices, and how to pair lunch with a morning speed boat cruise.
          </p>
          <p className="mt-5 text-sm text-gray-300">8 min read · Local food &amp; dining guide</p>
        </div>
      </header>

      <article className="py-12 sm:py-16">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6">
          <figure className="mb-12 overflow-hidden rounded-3xl bg-gray-100 shadow-xl">
            <Image
              src="/blog/alleppey-food-and-toddy-shop-guide.webp"
              alt="Kerala banana-leaf seafood spread with Karimeen Pollichathu at a palm-shaded Alleppey backwater table with a white speed boat passing on the canal"
              width={1376}
              height={768}
              priority
              className="h-auto w-full"
            />
            <figcaption className="px-5 py-3 text-sm text-gray-500">
              Banana-leaf Karimeen Pollichathu, duck roast, and fresh backwater views—best enjoyed right after a morning canal cruise.
            </figcaption>
          </figure>

          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-emerald-700">
            <p className="lead text-xl text-gray-700">
              <strong>Alleppey&apos;s food culture is built around Kuttanad&apos;s rivers, paddy fields, and coconut palms.</strong>{" "}
              Unlike generic tourist menus, local kitchens serve pearl spot fish (<em>karimeen</em>) caught the same
              morning, slow-roasted duck, steamed tapioca, and fresh palm toddy—often within minutes of the backwater
              jetties.
            </p>

            <div className="not-prose my-10 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <h2 className="text-xl font-bold text-emerald-950">Quick dining summary</h2>
              <ul className="mt-4 space-y-2 text-emerald-950">
                <li><strong>#1 Dish to order:</strong> Karimeen Pollichathu (banana-leaf grilled pearl spot fish).</li>
                <li><strong>Best time for toddy &amp; seafood:</strong> 11:30 AM – 1:30 PM (fresh catch, milder toddy, fewer sell-outs).</li>
                <li><strong>Typical meal budget:</strong> ₹200–₹400/person at local cafés; ₹500–₹900/person for full seafood spreads.</li>
                <li><strong>Smartest combo:</strong> Take a morning{" "}
                  <Link href="/blog/alleppey-speed-boat-routes-guide" className="font-semibold underline">
                    private speed boat cruise
                  </Link>{" "}
                  from Finishing Point, then head straight to lunch before the afternoon heat.
                </li>
              </ul>
            </div>

            <h2>6 Must-Try Alleppey Dishes &amp; 2026–2027 Prices</h2>
            <p>
              Whether you dine at a riverside family restaurant or a rustic Kuttanad toddy shop, these six dishes define
              the local palate:
            </p>
          </div>

          <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-gray-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Dish / Drink</th>
                  <th className="px-4 py-3 font-semibold">2026–2027 Price</th>
                  <th className="px-4 py-3 font-semibold">What It Is</th>
                  <th className="px-4 py-3 font-semibold">Local Tip</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {mustTryDishes.map((row) => (
                  <tr key={row[0]} className="odd:bg-white even:bg-gray-50">
                    {row.map((cell, index) => (
                      <td key={`${row[0]}-${index}`} className={`px-4 py-3 ${index === 0 ? "font-semibold text-gray-900" : "text-gray-700"}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-emerald-700">
            <h2>Toddy Shops (Shaap) vs Backwater Restaurants vs Town Cafés</h2>
            <p>
              Many visitors hear about Kerala&apos;s famous <em>kallu shaaps</em> (toddy shops) and wonder if they are
              appropriate for couples or families. Today, Alleppey has three distinct dining tiers:
            </p>
          </div>

          <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-emerald-950 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Dining Style</th>
                  <th className="px-4 py-3 font-semibold">What to Expect</th>
                  <th className="px-4 py-3 font-semibold">Best For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {diningComparison.map((row) => (
                  <tr key={row[0]} className="odd:bg-white even:bg-gray-50">
                    {row.map((cell, index) => (
                      <td key={`${row[0]}-${index}`} className={`px-4 py-3 ${index === 0 ? "font-semibold text-gray-900" : "text-gray-700"}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-emerald-700">
            <h2>Practical Toddy Shop &amp; Seafood Etiquette in Alleppey</h2>
            <ul>
              <li>
                <strong>Ask for the family room:</strong> Larger Kuttanad toddy shops along the Alappuzha–Changanassery
                road and Kainakary side have air-conditioned or garden family cabins separate from the main counter.
              </li>
              <li>
                <strong>Check whole-fish pricing upfront:</strong> Karimeen, crab, and tiger prawns are often priced by
                weight or daily market catch—ask for the exact plate price before ordering.
              </li>
              <li>
                <strong>Go early for popular items:</strong> Duck roast and fresh karimeen frequently sell out by 2:30 PM
                on weekends and holidays.
              </li>
              <li>
                <strong>Keep cash or UPI handy:</strong> While town restaurants accept cards, rural canal-side eateries
                and toddy shops strongly prefer UPI or cash.
              </li>
            </ul>

            <h2>How to Pair a Morning Speed Boat Ride with a Backwater Lunch</h2>
            <p>
              Unlike an overnight houseboat where meals are fixed on board, booking a short private speed boat leaves
              you free to choose Alleppey&apos;s best local kitchens. Here is the smoothest half-day flow:
            </p>
          </div>

          <div className="my-10 overflow-hidden rounded-2xl border border-gray-200">
            {boatAndLunchSchedule.map(([time, title, detail], index) => (
              <div
                key={time}
                className={`grid gap-2 p-5 sm:grid-cols-[110px_1fr] ${
                  index !== boatAndLunchSchedule.length - 1 ? "border-b border-gray-200" : ""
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
              Want to explore the Kuttanad canals right where Alleppey&apos;s paddy fields and toddy groves sit? Read our{" "}
              <Link href="/blog/kainakary-village-canal-speed-boat-tour">Kainakary village canal guide</Link> or check our{" "}
              <Link href="/blog/alleppey-speed-boat-cost-price-guide-2026">2026 speed boat rate card</Link> to plan your
              morning slot.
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
              Morning cruise + local lunch
            </p>
            <h2 className="mt-3 text-3xl font-bold">Book a private speed boat before your Alleppey lunch</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-emerald-50">
              Cruise Punnamada Lake and Kainakary canals in 30 minutes or 1 hour, then ask our local crew for their
              favourite karimeen and family-friendly restaurant picks nearby.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl("Hi! I'm visiting Alleppey and want to book a morning speed boat ride before lunch.")}
                className="rounded-full bg-emerald-400 px-6 py-3 font-bold text-emerald-950 transition hover:bg-emerald-300"
              >
                Book morning slot on WhatsApp
              </a>
              <Link
                href="/blog/how-to-book-speed-boat-alleppey"
                className="rounded-full border border-emerald-400 px-6 py-3 font-bold text-white transition hover:bg-white/10"
              >
                Jetty arrival &amp; booking tips
              </Link>
            </div>
          </aside>

          <div className="mt-12 border-t border-gray-200 pt-8">
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-gray-500">Continue planning</p>
            <div className="grid gap-4 sm:grid-cols-3">
              <Link
                href="/blog/kainakary-village-canal-speed-boat-tour"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                Kainakary village canals →
              </Link>
              <Link
                href="/blog/alleppey-1-day-trip-itinerary"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                Alleppey 1-day itinerary →
              </Link>
              <Link
                href="/blog/things-to-do-in-alleppey"
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-800 hover:border-emerald-400 hover:text-emerald-700"
              >
                10 best things to do →
              </Link>
            </div>
          </div>
        </div>
      </article>

      <SubpageFooter />
    </main>
  );
}
