import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import SubpageFooter from "@/components/SubpageFooter";

export const metadata: Metadata = {
  title: "Alleppey Travel Blog | Speed Boat Cruise Alleppey",
  description:
    "Local Alleppey travel guides: boat comparisons, backwater routes, itineraries, prices, and tips written by our team on Punnamada Lake.",
  alternates: {
    canonical: "https://speedboatalleppey.com/blog",
  },
  openGraph: {
    title: "Alleppey Travel Blog — Tips & Guides",
    description: "Expert travel guides for Alleppey, Kerala — written by locals who live and work on the backwaters every day.",
    url: "https://speedboatalleppey.com/blog",
    images: [{ url: "https://speedboatalleppey.com/hero-poster.webp", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alleppey Travel Blog | Speed Boat Cruise Alleppey",
    description: "Local travel guides, routes, itineraries, and pricing tips for Alleppey backwaters.",
    images: ["https://speedboatalleppey.com/hero-poster.webp"],
  },
};

export const posts = [
  {
    slug: "how-to-reach-alleppey-from-hyderabad",
    title: "How to Reach Alleppey from Hyderabad (2027): Best Routes",
    excerpt:
      "Plan Hyderabad to Alleppey (~1,100–1,245 km road): Sabari SF 20629 timings via Ernakulam/Kottayam, HYD–COK flights, AC buses, fares & jetty transfer tips.",
    date: "January 2027",
    readTime: "8 min read",
    category: "Route Guide",
    image: "/blog/how-to-reach-alleppey-from-hyderabad.webp",
    imageAlt:
      "Crisp late-afternoon golden light over emerald Punnamada Lake in Alleppey as a sleek white private speed boat approaches a palm-lined backwater jetty",
  },
  {
    slug: "alleppey-in-monsoon-travel-guide",
    title: "Alleppey in Monsoon (2027): Worth It, Boat Rules & Tips",
    excerpt:
      "Visiting Alleppey in monsoon (June–September 2027)? Real weather by month, 25–40% off-season discounts, boat safety rules, Karkidakam Ayurveda & packing tips.",
    date: "January 2027",
    readTime: "8 min read",
    category: "Seasonal Guide",
    image: "/blog/alleppey-in-monsoon-travel-guide.webp",
    imageAlt:
      "Lush emerald-green Alleppey backwater canal in Kerala during a misty monsoon morning, lined with rain-washed coconut palms as a sleek white private speed boat glides across calm water",
  },
  {
    slug: "how-to-reach-alleppey-from-mumbai",
    title: "How to Reach Alleppey from Mumbai (2026–2027): Best Routes",
    excerpt:
      "Plan Mumbai to Alleppey (1,450–1,600 km road / ~1,500 km rail): daily Netravati Express 16345 timings, BOM–COK flights, NH66 road trip & jetty tips.",
    date: "December 2026",
    readTime: "8 min read",
    category: "Route Guide",
    image: "/blog/how-to-reach-alleppey-from-mumbai.webp",
    imageAlt:
      "Warm golden afternoon sunlight over calm emerald Alleppey backwaters lined with coconut palms, a white private speed boat gliding toward a scenic Kerala bridge",
  },
  {
    slug: "how-to-reach-alleppey-from-chennai",
    title: "How to Reach Alleppey from Chennai (2026–2027): Best Routes",
    excerpt:
      "Plan Chennai to Alleppey (550–600 km road / 759 km rail): daily train 22639 timings (MAS to ALLP), overnight buses, MAA–COK flights & jetty transfer tips.",
    date: "December 2026",
    readTime: "8 min read",
    category: "Route Guide",
    image: "/blog/how-to-reach-alleppey-from-chennai.webp",
    imageAlt:
      "Golden morning sunlight over calm emerald Alleppey backwaters lined with coconut palms, a white private speed boat gliding beneath a scenic Kerala bridge",
  },
  {
    slug: "kerala-itinerary-5-6-7-days",
    title: "Kerala Itinerary (2026–2027): 5, 6 & 7-Day Route with Alleppey",
    excerpt:
      "Plan the classic Kerala itinerary (5, 6 or 7 days): Kochi, Munnar, Thekkady & Alleppey day-by-day schedule, distances, cab costs, houseboat & speed boat tips.",
    date: "December 2026",
    readTime: "10 min read",
    category: "Itinerary Guide",
    image: "/blog/kerala-itinerary-5-6-7-days.webp",
    imageAlt:
      "Panoramic golden-morning view uniting misty Munnar tea hills in the background with calm emerald Alleppey backwaters, a traditional thatched kettuvallam houseboat, and a sleek white private speed boat",
  },
  {
    slug: "alleppey-public-ferry-guide",
    title: "Alleppey Public Ferry Guide (2026–2027): SWTD Timings & Fares",
    excerpt:
      "Alleppey SWTD government public ferry guide: Alappuzha to Kottayam, Nedumudy, Kainakary & Changanassery timings, fares, jetty tips & boat comparison.",
    date: "December 2026",
    readTime: "8 min read",
    category: "Ferry & Local Guide",
    image: "/blog/alleppey-public-ferry-guide.webp",
    imageAlt:
      "Classic Kerala SWTD public passenger ferry gliding across calm emerald-green Alleppey Kuttanad backwaters lined with coconut palms in golden morning light",
  },
  {
    slug: "alleppey-trip-cost-budget-guide",
    title: "Alleppey Trip Cost & Budget Guide (2026–2027): Real Breakdown",
    excerpt:
      "Planning an Alleppey trip budget for 2026–2027? Compare real 1-day, 2-day & 3-day costs for solo, couples & families—stays, boats, food & local transport.",
    date: "December 2026",
    readTime: "8 min read",
    category: "Pricing & Planning",
    image: "/blog/alleppey-trip-cost-budget-guide.webp",
    imageAlt:
      "Morning sunlight over Alleppey backwaters with a Kerala lakeside homestay, a moored traditional houseboat, and a white private speed boat on calm emerald water",
  },
  {
    slug: "alleppey-before-houseboat-check-in-after-checkout",
    title: "Things to Do in Alleppey Before Houseboat Check-in & After Checkout",
    excerpt:
      "Have spare hours before 12 PM houseboat boarding or after 9 AM checkout in Alleppey? Plan sunrise speed boat rides, luggage tips, breakfast, museums & beach stops.",
    date: "December 2026",
    readTime: "8 min read",
    category: "Houseboat Tips",
    image: "/blog/alleppey-before-houseboat-check-in-after-checkout.webp",
    imageAlt:
      "Morning sunlight over Alleppey backwaters with moored Kerala houseboats along coconut palms and a white private speed boat gliding across calm emerald water",
  },
  {
    slug: "how-to-reach-alleppey-from-bangalore",
    title: "How to Reach Alleppey from Bangalore (2026–2027): Best Routes",
    excerpt:
      "Plan Bangalore to Alleppey (560–590 km): daily train 16315 timings (SBC to ALLP), KSRTC AC buses, BLR–COK flights, NH44/NH544 road trip & jetty transfer.",
    date: "December 2026",
    readTime: "8 min read",
    category: "Route Guide",
    image: "/blog/how-to-reach-alleppey-from-bangalore.webp",
    imageAlt:
      "Morning sunlight over misty emerald Alleppey backwaters lined with coconut palms and a scenic Kerala bridge with a white speed boat gliding below",
  },
  {
    slug: "alleppey-houseboat-price-guide",
    title: "Alleppey Houseboat Price Guide (2026–2027): Rates & AC Rules",
    excerpt:
      "Check 2026–2027 Alleppey houseboat prices for 1BR, 2BR & day cruises (Deluxe, Premium & Luxury), AC timings, peak surcharges, hidden fees & KIV licensing.",
    date: "December 2026",
    readTime: "8 min read",
    category: "Pricing & Planning",
    image: "/blog/alleppey-houseboat-price-guide.webp",
    imageAlt:
      "Traditional Kerala thatched kettuvallam houseboat gliding across calm emerald Alleppey backwaters lined with coconut palms in golden morning light",
  },
  {
    slug: "alleppey-honeymoon-couples-guide",
    title: "Alleppey for Couples & Honeymooners: Romantic Cruises & Guide (2026–2027)",
    excerpt:
      "Planning an Alleppey honeymoon or romantic getaway? Discover private sunset speed boat rides, boutique backwater resorts, quiet canals, and couple-friendly tips for 2026–2027.",
    date: "December 2026",
    readTime: "8 min read",
    category: "Couples & Honeymoon",
    image: "/blog/alleppey-honeymoon-couples-guide.webp",
    imageAlt:
      "Couple wearing certified life jackets enjoying a private white speed boat cruise across golden-hour Alleppey backwaters lined with coconut palms",
  },
  {
    slug: "alleppey-to-kollam-backwater-boat-guide",
    title: "Alleppey to Kollam Backwater Boat & Ferry Guide: Timings, Price & Route (2026–2027)",
    excerpt:
      "Planning the Alleppey to Kollam backwater boat? Check 2026–2027 KSWTD & DTPC ferry timings (10:30 AM), ticket prices, 8-hour route stops, and faster speed boat + train options.",
    date: "December 2026",
    readTime: "8 min read",
    category: "Route Guide",
    image: "/blog/alleppey-to-kollam-backwater-boat-guide.webp",
    imageAlt:
      "Private white speed boat gliding across calm emerald-green Alleppey backwater canals with a traditional passenger ferry cruising ahead in golden morning light",
  },
  {
    slug: "thekkady-to-alleppey-distance-route-guide",
    title: "Thekkady to Alleppey: Distance, Best Route, Cab & Bus Guide (2026–2027)",
    excerpt:
      "Travelling from Thekkady (Kumily) to Alleppey? Compare distance (140–150 km), NH 183 KK Road & AC Road routes, cab fares, KSRTC buses, and afternoon speed boat slots.",
    date: "December 2026",
    readTime: "8 min read",
    category: "Route Guide",
    image: "/blog/thekkady-to-alleppey-distance-route-guide.webp",
    imageAlt:
      "Private white speed boat gliding across calm emerald-green Alleppey backwater canals lined with coconut palms in warm afternoon light with misty Western Ghats hills on the horizon",
  },
  {
    slug: "where-to-stay-in-alleppey-guide",
    title: "Where to Stay in Alleppey: Best Areas, Backwater Resorts & Homestays (2026–2027)",
    excerpt:
      "Wondering where to stay in Alleppey? Compare Punnamada, Finishing Point, Kainakary canals, Alappuzha Beach, and Marari Beach—plus homestays vs backwater resorts and 2026–2027 rates.",
    date: "December 2026",
    readTime: "9 min read",
    category: "Accommodation & Planning",
    image: "/blog/where-to-stay-in-alleppey-guide.webp",
    imageAlt:
      "Golden-hour Kerala backwater cottage and homestay veranda among coconut palms beside Punnamada Lake in Alleppey with a white speed boat cruising in the distance",
  },
  {
    slug: "nehru-trophy-boat-race-alleppey-guide",
    title: "Nehru Trophy Boat Race Alleppey: Dates, Tickets & Local Guide (2026–2027)",
    excerpt:
      "Planning for the Nehru Trophy Boat Race in Alleppey? Get Punnamada Lake race dates, ticket pavilion prices, snake boat (Chundan Vallam) categories, and race-day tips.",
    date: "December 2026",
    readTime: "9 min read",
    category: "Festivals & Heritage",
    image: "/blog/nehru-trophy-boat-race-alleppey-guide.webp",
    imageAlt: "Two traditional wooden Chundan Vallam snake boats racing side by side with synchronized rowers on Punnamada Lake during the Nehru Trophy Boat Race in Alleppey",
  },
  {
    slug: "alleppey-food-and-toddy-shop-guide",
    title: "Alleppey Food & Toddy Shop Guide: Karimeen, Backwater Dining & Boat Stops (2026–2027)",
    excerpt:
      "What to eat in Alleppey? Discover must-try dishes like Karimeen Pollichathu & Kuttanad duck roast, toddy shop etiquette, 2026–2027 meal prices, and boat-stop lunch plans.",
    date: "December 2026",
    readTime: "8 min read",
    category: "Food & Local Guide",
    image: "/blog/alleppey-food-and-toddy-shop-guide.webp",
    imageAlt: "Kerala banana-leaf seafood spread with Karimeen Pollichathu at a palm-shaded Alleppey backwater table with a white speed boat passing on the canal",
  },
  {
    slug: "kayaking-in-alleppey-backwaters-guide",
    title: "Kayaking in Alleppey Backwaters: Sunrise Routes, Prices & Speed Boat Combo (2026–2027)",
    excerpt:
      "Planning kayaking in Alleppey? Compare sunrise vs sunset routes, 2026–2027 prices (₹600–₹1,500), Kainakary micro-canals, safety tips, and how to pair kayaking with a speed boat.",
    date: "December 2026",
    readTime: "8 min read",
    category: "Activity Guide",
    image: "/blog/kayaking-in-alleppey-backwaters-guide.webp",
    imageAlt: "Sunrise kayaking along a palm-lined Alleppey backwater canal with a white speed boat cruising in the wider lake channel ahead",
  },
  {
    slug: "alleppey-to-varkala-distance-route-guide",
    title: "Alleppey to Varkala: Distance, Train, Cab & Best Route (2026–2027)",
    excerpt:
      "Travelling from Alleppey to Varkala? Compare distance (115–125 km), Alappuzha (ALLP) to Varkala Sivagiri (VAK) trains, NH66 cab fares, KSRTC buses, and morning speed boat plans.",
    date: "December 2026",
    readTime: "8 min read",
    category: "Route Guide",
    image: "/blog/alleppey-to-varkala-distance-route-guide.webp",
    imageAlt: "Private white speed boat cruising out of palm-lined Alleppey backwaters in morning light toward coastal Kerala cliffs",
  },
  {
    slug: "alleppey-2-day-itinerary",
    title: "Alleppey 2-Day Itinerary: Backwaters, Beaches & Local Stops",
    excerpt:
      "Planning a weekend in Alleppey? Follow a relaxed two-day itinerary covering Punnamada Lake, village canals, local food, Alappuzha Lighthouse and a beach sunset.",
    date: "December 2026",
    readTime: "9 min read",
    category: "Itinerary Guide",
    image: "/blog/alleppey-2-day-itinerary.webp",
    imageAlt: "Couple wearing life jackets on a private speed boat in Alleppey backwaters at sunset",
  },
  {
    slug: "pathiramanal-island-alleppey-boat-guide",
    title: "Pathiramanal Island Alleppey: Boat Guide, Timings & Birdwatching",
    excerpt:
      "Visiting Pathiramanal Island on Vembanad Lake? Compare Finishing Point vs Muhamma jetty, private speed boat vs ferry times, migratory bird species, and island visitor tips.",
    date: "December 2026",
    readTime: "8 min read",
    category: "Island & Wildlife",
    image: "/blog/pathiramanal-island-alleppey-boat-guide.webp",
    imageAlt: "Private white speed boat cruising across calm morning waters of Vembanad Lake toward lush green Pathiramanal Island with migratory birds flying overhead",
  },
  {
    slug: "alleppey-beach-vs-marari-beach-guide",
    title: "Alleppey Beach vs Marari Beach: Lighthouse, Sunset & Backwater Guide",
    excerpt:
      "Choosing between Alleppey Beach and Marari Beach? Compare atmospheres, 1862 Lighthouse timings (closed Mondays) & fees, Marari resort transfers, and half-day backwater speed boat combos.",
    date: "December 2026",
    readTime: "8 min read",
    category: "Coastal & Beaches",
    image: "/blog/alleppey-beach-vs-marari-beach-guide.webp",
    imageAlt: "Golden-hour sunset over coconut-lined Alleppey and Marari coastline with a red-and-white lighthouse beside tranquil Kerala backwaters",
  },
  {
    slug: "munnar-to-alleppey-distance-route-guide",
    title: "Munnar to Alleppey: Distance, Best Route, Cab & Bus Guide (2026–2027)",
    excerpt:
      "Planning the classic hills-to-backwaters trip from Munnar to Alleppey? Compare all 4 road routes (160–195+ km), cab & KSRTC bus fares, waterfall stops, and afternoon speed boat slots.",
    date: "November 2026",
    readTime: "8 min read",
    category: "Route Guide",
    image: "/blog/munnar-to-alleppey-distance-route-guide.webp",
    imageAlt: "Private white speed boat gliding across palm-fringed Alleppey backwater canals with misty green hills on the horizon",
  },
  {
    slug: "alleppey-vs-kumarakom",
    title: "Alleppey vs Kumarakom: Which Backwater Destination Is Better?",
    excerpt:
      "Choosing between Alleppey and Kumarakom for your Kerala backwater trip? Compare narrow village canals vs wide Vembanad Lake resorts, boat rates, Kochi access, and day-trip value.",
    date: "November 2026",
    readTime: "9 min read",
    category: "Destination Comparison",
    image: "/blog/alleppey-vs-kumarakom.webp",
    imageAlt: "Private speed boat gliding from palm-lined Alleppey canals onto open Vembanad Lake toward Kumarakom",
  },
  {
    slug: "best-time-of-day-speed-boat-alleppey",
    title: "Best Time of Day for a Speed Boat Ride in Alleppey: Morning vs Sunset (2026 Guide)",
    excerpt:
      "Planning your backwater cruise? Discover why 6:30–8:30 AM sunrise mist and 4:30–6:30 PM golden hour are the best times for speed boating in Alleppey, plus Kerala Maritime Board curfew rules.",
    date: "November 2026",
    readTime: "7 min read",
    category: "Timings & Planning Guide",
    image: "/alleppey_best_time_of_day_speedboat.webp",
    imageAlt: "Speed boat cruising across Alleppey backwaters during golden hour sunset",
  },
  {
    slug: "how-to-book-speed-boat-alleppey",
    title: "How to Book a Speed Boat in Alleppey: Jetty Arrival, Parking & Direct Operator Tips (2026)",
    excerpt:
      "Planning a speed boat trip in Alleppey? Avoid 30–40% broker markups at Finishing Point. Get our local arrival checklist, parking guide, UPI tips, and direct operator booking guide.",
    date: "November 2026",
    readTime: "7 min read",
    category: "Booking Guide",
    image: "/alleppey_speedboat_booking_guide.webp",
    imageAlt: "Private speed boat docked cleanly at Finishing Point jetty in Alleppey, Kerala — arrival and direct booking guide",
  },
  {
    slug: "punnamada-lake-speed-boat-ride-alleppey",
    title: "Punnamada Lake Speed Boat Ride: Race Track History, Packages & Timings (2026)",
    excerpt:
      "Short on time in Alleppey? Experience the pulse of Kerala's boat racing heritage with a 10-minute speed boat sprint down the official 1.4 km Nehru Trophy race track on Punnamada Lake.",
    date: "November 2026",
    readTime: "7 min read",
    category: "Lake & Heritage",
    image: "/punnamada_lake_speed_boat.webp",
    imageAlt: "Speed boat gliding across Punnamada Lake along the Nehru Trophy race track in Alleppey",
  },
  {
    slug: "kainakary-village-canal-speed-boat-tour",
    title: "Kainakary Village Backwater Guide: Canals, Paddy Fields & Speed Boat Tour (2026)",
    excerpt:
      "Step off the tourist trail into Kuttanad's cultural heartland. Learn how private speed boats explore Kainakary's narrow palm canals, UNESCO sub-sea-level rice fields, and 1-hour cruise routes.",
    date: "October 2026",
    readTime: "8 min read",
    category: "Village & Canal Guide",
    image: "/kainakary_village_speedboat_tour.webp",
    imageAlt: "Private speed boat gliding along a narrow palm-fringed canal in Kainakary village, Alleppey",
  },
  {
    slug: "alleppey-speed-boat-safety-guide",
    title: "Is Speed Boating Safe in Alleppey? Safety Rules, Life Jackets & Guidelines (2026)",
    excerpt:
      "Wondering if speed boats are safe in Alleppey backwaters? Learn about Kerala Maritime Board safety regulations, certified life jackets, non-swimmer guidance, and weather protocols.",
    date: "October 2026",
    readTime: "8 min read",
    category: "Safety Guide",
    image: "/alleppey_speedboat_safety.webp",
    imageAlt: "Safe private speed boat cruise with certified life jackets on Alleppey backwaters",
  },
  {
    slug: "how-to-reach-alleppey-from-kochi",
    title: "How to Reach Alleppey from Kochi — Distance, Cab Fare & Best Route (2026)",
    excerpt:
      "Flying into Cochin Airport or staying in Kochi? Get exact distances, 2026 taxi fares, travel times, and step-by-step directions for the scenic NH66 route straight to Alleppey's famous backwaters.",
    date: "October 2026",
    readTime: "7 min read",
    category: "Route Guide",
    image: "/alleppey_kochi_route.webp",
    imageAlt: "Scenic Kerala road through coconut palms — driving from Kochi to Alleppey",
  },
  {
    slug: "alleppey-1-day-trip-itinerary",
    title: "Alleppey 1-Day Trip Itinerary: Best Way to Experience the Backwaters in 24 Hours",
    excerpt:
      "Short on time? Follow our hour-by-hour local itinerary covering private backwater speed boat rides, authentic Kerala seafood, colonial heritage, and sunset viewpoints without losing hours.",
    date: "October 2026",
    readTime: "8 min read",
    category: "Itinerary Guide",
    image: "/alleppey_1day_itinerary.webp",
    imageAlt: "Private speed boat gliding along Alleppey backwaters on a 1-day itinerary",
  },
  {
    slug: "evening-boat-ride-alleppey-backwaters",
    title: "Evening Boat Ride in Alleppey Backwaters: Sunset Experience, Timings & Tips",
    excerpt:
      "Why the evening golden hour is the most magical time to cruise the Kerala backwaters. Discover sunset timings, open Vembanad Lake views, dusk safety rules, and speed boat packages.",
    date: "October 2026",
    readTime: "7 min read",
    category: "Sunset & Evening",
    image: "/alleppey_sunset_boat_ride.webp",
    imageAlt: "Evening speed boat ride on Vembanad Lake during sunset in Alleppey",
  },
  {
    slug: "alleppey-speed-boat-routes-guide",
    title: "Alleppey Speed Boat Routes Explained: Punnamada, Kainakary & Vembanad Lake",
    excerpt:
      "A complete guide to Alleppey speed boat routes. Discover 10-min, 30-min, and 1-hour packages, exact distances, landmarks, and narrow village canal access.",
    date: "October 2026",
    readTime: "8 min read",
    category: "Route Guide",
    image: "/alleppey_speedboat_routes.webp",
    imageAlt: "Speed boat cruising through Alleppey backwater routes",
  },
  {
    slug: "shikara-boat-vs-speed-boat-alleppey",
    title: "Shikara Boat vs Speed Boat in Alleppey | Which is Better?",
    excerpt:
      "Comparing Shikara boats and Speed boats in Alleppey backwaters. Learn about routes, pricing, speed, and why a speed boat might be your best choice.",
    date: "October 2026",
    readTime: "7 min read",
    category: "Comparison",
    image: "/shikara_vs_speedboat.webp",
    imageAlt: "Speed boat vs Shikara in Alleppey",
  },
  {
    slug: "family-activities-alleppey",
    title: "Family Friendly Activities in Alleppey Backwaters",
    excerpt:
      "Planning a family trip to Alleppey? Discover the best family-friendly activities in the backwaters, from safe speedboat rides to village walks.",
    date: "October 2026",
    readTime: "6 min read",
    category: "Family Guide",
    image: "/blog/family-activities-alleppey.webp",
    imageAlt: "Indian family wearing orange life jackets smiling on a shaded private speed boat cruising a calm palm-lined Alleppey canal",
  },
  {
    slug: "alleppey-speed-boat-cost-price-guide-2026",
    title: "Alleppey Speed Boat Cost & Price Guide 2026",
    excerpt:
      "Planning a speed boat cruise in Alleppey? Discover exact prices, packages, and tips on how to avoid hidden fees in our transparent 2026 cost guide.",
    date: "October 2026",
    readTime: "6 min read",
    category: "Pricing Guide",
    image: "/alleppey_cost_guide.webp",
    imageAlt: "Speed boat on Alleppey backwaters — cost and price guide",
  },
  {
    slug: "things-to-do-in-alleppey",
    title: "10 Best Things to Do in Alleppey (Alappuzha) in 2026",
    excerpt:
      "From speed boat rides and houseboat stays to temple visits and coir weaving — here's the definitive local guide to the best experiences in Alleppey, Kerala.",
    date: "September 2026",
    readTime: "7 min read",
    category: "Travel Guide",
    image: "/blog/things-to-do-in-alleppey.webp",
    imageAlt: "Golden-hour view of Alleppey backwaters meeting Vembanad Lake with a traditional thatched houseboat and a private white speed boat",
  },
  {
    slug: "speed-boat-vs-houseboat-alleppey",
    title: "Speed Boat vs Houseboat in Alleppey — Which is Better for You?",
    excerpt:
      "Both are iconic Kerala experiences — but they're completely different. Here's an honest comparison to help you choose between a speed boat tour and a houseboat stay in Alleppey.",
    date: "September 2026",
    readTime: "5 min read",
    category: "Comparison",
    image: "/speedboat_vs_houseboat.webp",
    imageAlt: "Speed boat racing across Vembanad Lake in Alleppey, Kerala",
  },
  {
    slug: "best-time-to-visit-alleppey-backwaters",
    title: "Best Time to Visit Alleppey Backwaters — Month-by-Month Guide",
    excerpt:
      "When should you visit Alleppey for the best backwater experience? A local month-by-month guide covering weather, crowds, festivals, and the magical monsoon season.",
    date: "September 2026",
    readTime: "6 min read",
    category: "Planning",
    image: "/alleppey_best_time.webp",
    imageAlt: "Alleppey backwaters during golden hour — best time to visit",
  },
  {
    slug: "alleppey-backwater-tour-guide",
    title: "Complete Guide to Alleppey Backwater Tours — Prices, Tips & What to Expect",
    excerpt:
      "Everything you need to know before booking a backwater tour in Alleppey — types of tours, average prices, what's included, how to book, and insider tips from locals.",
    date: "September 2026",
    readTime: "9 min read",
    category: "Complete Guide",
    image: "/alleppey_tour_guide.webp",
    imageAlt: "Alleppey backwater tour guide — speed boat on Kerala canals",
  },
];

export default function BlogIndexPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <header className="bg-gradient-to-br from-gray-900 via-emerald-950 to-gray-900 text-white pt-20 pb-16 sm:pt-28 sm:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-400 rounded-full blur-[120px]" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 text-sm font-medium mb-8 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </Link>
          <span className="text-emerald-400 text-xs font-bold uppercase tracking-widest block mb-3">Local Knowledge</span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 leading-tight">
            Alleppey <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">Travel Blog</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-xl mx-auto">
            Tips, guides, and insider advice from people who live on the backwaters every day.
          </p>
        </div>
      </header>

      {/* Article Grid */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {posts.map((post, i) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col bg-white rounded-2xl border border-gray-200 overflow-hidden hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-500/10 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative h-48 overflow-hidden bg-gray-100">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    unoptimized={true}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    loading={i < 2 ? "eager" : "lazy"}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="text-xs font-bold uppercase tracking-wider bg-emerald-500 text-white px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
                    <span>{post.date}</span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="text-lg font-bold text-gray-900 mb-3 leading-snug group-hover:text-emerald-700 transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-sm text-gray-600 leading-relaxed flex-grow">{post.excerpt}</p>
                  <div className="mt-4 flex items-center gap-1 text-emerald-600 text-sm font-semibold">
                    Read article
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SubpageFooter />
    </main>
  );
}
