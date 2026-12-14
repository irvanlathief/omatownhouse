// Lifestyle / "Living in Kaba Kaba" content for OMA Townhouse.
//
// This module is the single source of truth for the lifestyle articles rendered
// in the "Living in Kaba Kaba" section. The tRPC `lifestyle.list` query returns
// this data directly when no database is configured (e.g. the Vercel deploy),
// and seeds it into MySQL when a database IS available. The content-automation
// routine in /automation appends new articles here.
//
// Writing rules (see automation/HUMANIZER.md): no em dashes, en dashes, curly
// quotes, emoji, or rule-of-three pile-ups. Distance ranges in prose use the
// word "to" (e.g. "25 to 30 minutes"); the hyphenated form is only used inside
// the venue chips. Yield / return claims are framed as ranges and never as
// guarantees.

export interface Venue {
  name: string;
  distance: string;
  coords: string;
  url?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface GalleryImage {
  url: string; // served from client/public/blog/* or an absolute URL
  alt?: string;
  caption?: string;
  credit?: string;
  sourceUrl?: string;
}

export interface Citation {
  label: string;
  url: string;
}

export type LayoutVariant = "standard" | "gallery" | "map" | "qa";

export interface LifestyleArticleSeed {
  slug: string;
  title: string;
  category: string;
  imageUrl: string | null;
  sortOrder: number;
  body: string; // HTML
  venues: Venue[];
  metaDescription?: string;
  faq?: FaqItem[];
  publishedAt?: string; // ISO date, used for sitemap lastmod / sorting

  // Blog / Insights fields. All optional and additive: existing articles stay
  // valid, and the prerendered /blog/:slug page fills sensible defaults (hero
  // and gallery by category, layout variant by slug hash) when these are unset.
  isInsight?: boolean; // surfaced in the homepage Insights row
  heroImage?: string; // hero image for the blog page
  gallery?: GalleryImage[]; // relevant, topic-specific images
  citations?: Citation[]; // Tier 1 / Tier 2 sources, shown as "Sources"
  showMap?: boolean; // embed a map of the area on the blog page
  mapCoords?: string; // "lat,lng" centre for the embedded map
  layoutVariant?: LayoutVariant; // overrides the slug-hash default
  readingTime?: number; // minutes; estimated from body when unset
  author?: string;
  updatedAt?: string; // ISO date, defaults to publishedAt
}

// OMA Townhouse coordinates, used for Google Maps directions links.
export const OMA_COORDS = "-8.576677,115.145663";

export const LIFESTYLE_ARTICLES: LifestyleArticleSeed[] = [
  {
    slug: "gyms-fitness",
    title: "Gyms and Fitness Near Kaba Kaba",
    category: "fitness",
    imageUrl:
      "https://files.manuscdn.com/user_upload_by_module/session_file/310419663028072074/OZqFwqmLzpWwJFpW.webp",
    sortOrder: 1,
    metaDescription:
      "Gyms and fitness near Kaba Kaba, Bali: Reload Sanctuary, Omni Gym and The Block are a short drive from OMA Townhouse and Canggu.",
    body: `<p>One question buyers ask before going off-plan in Kaba Kaba is simple. Can you keep a serious training routine this far from Canggu? The answer is yes. <a href="https://www.instagram.com/reloadsanctuary/" data-external="true">Reload Sanctuary</a> in Canggu is a 6,000 sqm wellness complex with a full gym, rooftop performance zone, recovery spa and biohacking rooms, about 25 to 30 minutes from OMA.</p><p>Closer in, <a href="https://www.instagram.com/omnibali/" data-external="true">Omni Gym</a> in Pererenan is a 20 to 25 minute drive and a favourite among serious lifters. <a href="https://www.instagram.com/theblockbali/" data-external="true">The Block Bali</a> runs functional and CrossFit style sessions, and <a href="https://www.instagram.com/nirvanalifebali/" data-external="true">Nirvana Life</a> pairs training with longer wellness retreats.</p><p>For an off-plan investor this matters more than it looks. A location that supports the daily habits owners and tenants actually want is a location that rents. You trade the Canggu traffic for rice field views on the drive, and the gym is still there when you arrive.</p>`,
    venues: [
      { name: "Reload Sanctuary", distance: "25-30 min", coords: "-8.6478,115.1385", url: "https://www.instagram.com/reloadsanctuary/" },
      { name: "Omni Gym", distance: "20-25 min", coords: "-8.6395,115.1290", url: "https://www.instagram.com/omnibali/" },
      { name: "The Block Bali", distance: "20-25 min", coords: "-8.6410,115.1310", url: "https://www.instagram.com/theblockbali/" },
      { name: "Nirvana Life", distance: "25-30 min", coords: "-8.6550,115.1400", url: "https://www.instagram.com/nirvanalifebali/" },
    ],
    faq: [
      {
        question: "Are there good gyms near Kaba Kaba?",
        answer:
          "Yes. Omni Gym in Pererenan is 20 to 25 minutes away, and Canggu venues like Reload Sanctuary and The Block Bali are roughly 25 to 30 minutes from OMA Townhouse.",
      },
      {
        question: "How far is Kaba Kaba from Canggu?",
        answer:
          "About 25 minutes by car, which keeps Canggu gyms, cafes and beach clubs within easy reach while land prices stay well below Canggu levels.",
      },
    ],
  },
  {
    slug: "cafes-dining",
    title: "Cafes and Dining Around Kaba Kaba and Seseh",
    category: "dining",
    imageUrl:
      "https://files.manuscdn.com/user_upload_by_module/session_file/310419663028072074/ABCQFXQbtcsZAkdh.webp",
    sortOrder: 2,
    metaDescription:
      "Cafes and restaurants near Kaba Kaba and Seseh, Bali, from Open House Seseh to Yuki Canggu, all a short drive from OMA Townhouse.",
    body: `<p>What is the food scene like if you buy off-plan near Kaba Kaba? Strong, and getting stronger. In Seseh, 15 to 20 minutes away, <a href="https://www.instagram.com/openhouseseseh/" data-external="true">Open House Seseh</a> has become the local favourite for rice field views and a slow morning. <a href="https://www.instagram.com/neighbourhoodseseh/" data-external="true">Neighbourhood Seseh</a> and <a href="https://www.instagram.com/thalassabali/" data-external="true">Thalassa</a> fill out the same stretch.</p><p>Toward Canggu, 25 to 30 minutes from OMA, <a href="https://www.instagram.com/yukicanggu/" data-external="true">Yuki Canggu</a> on Batu Bolong runs a 14 course omakase and a modern izakaya menu. <a href="https://www.instagram.com/chottomatto.bali/" data-external="true">Chotto Matto</a> handles ramen and Japanese street food, and <a href="https://www.instagram.com/cratecafebali/" data-external="true">Crate Cafe</a> remains a reliable work-and-coffee spot with meals from about 50k IDR.</p><p>For a rental owner the takeaway is practical. Guests want options within a short drive, and Kaba Kaba sits between the quiet Seseh cafes and the busier Canggu names without putting you in the middle of either crowd.</p>`,
    venues: [
      { name: "Yuki Canggu", distance: "25-30 min", coords: "-8.6510,115.1380", url: "https://www.instagram.com/yukicanggu/" },
      { name: "Chotto Matto", distance: "25-30 min", coords: "-8.6500,115.1370", url: "https://www.instagram.com/chottomatto.bali/" },
      { name: "Crate Cafe", distance: "25-30 min", coords: "-8.6490,115.1360", url: "https://www.instagram.com/cratecafebali/" },
      { name: "Open House Seseh", distance: "15-20 min", coords: "-8.6200,115.1250", url: "https://www.instagram.com/openhouseseseh/" },
      { name: "Neighbourhood Seseh", distance: "15-20 min", coords: "-8.6180,115.1240", url: "https://www.instagram.com/neighbourhoodseseh/" },
    ],
    faq: [
      {
        question: "Where are the best cafes near Kaba Kaba?",
        answer:
          "Open House Seseh and Neighbourhood Seseh are 15 to 20 minutes away, while Crate Cafe and the wider Canggu cafe scene sit around 25 to 30 minutes from OMA Townhouse.",
      },
    ],
  },
  {
    slug: "beach-clubs",
    title: "Beach Clubs Near Kaba Kaba, Minus the Traffic",
    category: "lifestyle",
    imageUrl:
      "https://files.manuscdn.com/user_upload_by_module/session_file/310419663028072074/PDCHwUSBfHEidARn.webp",
    sortOrder: 3,
    metaDescription:
      "Beach clubs near Kaba Kaba, Bali: Luna Beach Club at Nuanu is 10 to 15 minutes from OMA Townhouse, with Finns, La Brisa and Atlas close by.",
    body: `<p>How close are the beach clubs if you invest off-plan in Kaba Kaba? Closer than most people expect. Your nearest is <a href="https://www.instagram.com/lunabeachclub/" data-external="true">Luna Beach Club</a> at Nuanu, 10 to 15 minutes from OMA, with sunset views and no Batu Bolong gridlock on the way.</p><p><a href="https://www.instagram.com/finnsbeachclub/" data-external="true">Finns Beach Club</a> sits 25 to 30 minutes away with its oceanfront pools and bars. <a href="https://www.instagram.com/labrisabali/" data-external="true">La Brisa</a> on Echo Beach, built from repurposed fishing boats, has some of the better sunsets on this coast. <a href="https://www.instagram.com/atlasbeachclub/" data-external="true">Atlas Beach Club</a>, one of the largest anywhere, is also within reach.</p><p>That mix is part of the off-plan case for the area. You hold an asset in a calm rice field village and still put owners and guests at a world ranked beach club inside fifteen minutes.</p>`,
    venues: [
      { name: "Luna Beach Club", distance: "10-15 min", coords: "-8.5950,115.1100", url: "https://www.instagram.com/lunabeachclub/" },
      { name: "Finns Beach Club", distance: "25-30 min", coords: "-8.6560,115.1350", url: "https://www.instagram.com/finnsbeachclub/" },
      { name: "La Brisa", distance: "25-30 min", coords: "-8.6530,115.1320", url: "https://www.instagram.com/labrisabali/" },
      { name: "Atlas Beach Club", distance: "30-35 min", coords: "-8.6600,115.1400", url: "https://www.instagram.com/atlasbeachclub/" },
    ],
    faq: [
      {
        question: "What is the closest beach club to OMA Townhouse?",
        answer:
          "Luna Beach Club at Nuanu, about 10 to 15 minutes away, with Finns, La Brisa and Atlas Beach Club reachable in 25 to 35 minutes.",
      },
    ],
  },
  {
    slug: "spas-wellness",
    title: "Wellness and Spas Within Reach of Kaba Kaba",
    category: "wellness",
    imageUrl:
      "https://files.manuscdn.com/user_upload_by_module/session_file/310419663028072074/NAcHHeirtQpdYOqQ.webp",
    sortOrder: 4,
    metaDescription:
      "Spas and wellness near Kaba Kaba, Bali: Ulaman Retreat is minutes from OMA Townhouse, with Therapy, Udara and Canggu spas a short drive away.",
    body: `<p>Wellness is one of the quieter reasons people buy off-plan in this part of Tabanan. Right in the Kaba Kaba area, <a href="https://www.instagram.com/ulamanretreat/" data-external="true">Ulaman Retreat</a> is an eco-luxury resort that has put the village on the map for high-end travellers, 5 to 10 minutes from OMA.</p><p>In Pererenan, 20 to 25 minutes out, <a href="https://www.instagram.com/therapybali/" data-external="true">Therapy Day Spa</a> offers toxin-free treatments in a calm setting. <a href="https://www.instagram.com/goldustbali/" data-external="true">Goldust Spa</a> and <a href="https://www.instagram.com/amospabali/" data-external="true">AMO Spa</a> are long-running Canggu names. In Seseh, <a href="https://www.instagram.com/udarabali/" data-external="true">Udara Bali</a> combines yoga retreats with detox and spa services, and <a href="https://www.instagram.com/solacefloat/" data-external="true">Solace Float</a> covers float therapy.</p><p>For a rental property a nearby retreat like Ulaman does real work. It signals the kind of guest the area attracts and supports the nightly rates that make the yield case stand up.</p>`,
    venues: [
      { name: "Ulaman Retreat", distance: "5-10 min", coords: "-8.5800,115.1500", url: "https://www.instagram.com/ulamanretreat/" },
      { name: "Therapy Day Spa", distance: "20-25 min", coords: "-8.6380,115.1280", url: "https://www.instagram.com/therapybali/" },
      { name: "Udara Bali", distance: "15-20 min", coords: "-8.6150,115.1220", url: "https://www.instagram.com/udarabali/" },
      { name: "Goldust Spa", distance: "25-30 min", coords: "-8.6480,115.1350", url: "https://www.instagram.com/goldustbali/" },
    ],
    faq: [
      {
        question: "Is there a wellness retreat near Kaba Kaba?",
        answer:
          "Yes. Ulaman Retreat, an eco-luxury wellness resort, is 5 to 10 minutes from OMA Townhouse, with more spas in Seseh and Canggu within 25 minutes.",
      },
    ],
  },
  {
    slug: "local-community",
    title: "Living in Kaba Kaba and the Local Scene",
    category: "community",
    imageUrl:
      "https://files.manuscdn.com/user_upload_by_module/session_file/310419663028072074/wMIMhbjKOmFFjkpP.webp",
    sortOrder: 5,
    metaDescription:
      "Living in Kaba Kaba, Bali: a real village community near Canggu, anchored by Kaba Kaba Social and Ulaman, with modern amenities a short drive away.",
    body: `<p>What is it actually like to live in Kaba Kaba? The draw is not only what sits nearby, it is the village itself. <a href="https://www.instagram.com/kabakaba.social/" data-external="true">Kaba Kaba Social</a> is the local hub where residents and expats mix in a way the bigger areas no longer manage.</p><p><a href="https://www.instagram.com/ulamanretreat/" data-external="true">Ulaman Resort</a> brings international wellness travellers through, which keeps the area grounded but outward looking. Balinese ceremonies, temple festivals and a real sense of neighbourhood are still part of daily life here.</p><p>People often describe this as the Canggu of about ten years ago, before the crowds and the price jumps, except you now get modern amenities a short drive away. For an off-plan buyer, the gap between today's land price and the direction the area is heading is the whole point.</p>`,
    venues: [
      { name: "Kaba Kaba Social", distance: "2-5 min", coords: "-8.5780,115.1480", url: "https://www.instagram.com/kabakaba.social/" },
      { name: "Ulaman Resort", distance: "5-10 min", coords: "-8.5800,115.1500", url: "https://www.instagram.com/ulamanretreat/" },
    ],
    faq: [
      {
        question: "What is the community like in Kaba Kaba?",
        answer:
          "A genuine Balinese village with active ceremonies and a local social scene, plus an international crowd drawn by Ulaman, all about 25 minutes from Canggu.",
      },
    ],
  },
  {
    slug: "hotels-development",
    title: "Why Tabanan and Kaba Kaba Are Drawing Investment",
    category: "development",
    imageUrl: "/blog/nuanu-creative-city.jpg",
    sortOrder: 6,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-01-20",
    gallery: [
      { url: "/blog/luna-beach-club.jpg", alt: "Luna Beach Club at Nuanu Creative City near Kaba Kaba" },
      { url: "/blog/tabanan-villa-construction.webp", alt: "New villa development underway near Kaba Kaba, Tabanan" },
    ],
    citations: [
      { label: "Nuanu Creative City (official site)", url: "https://www.nuanu.com" },
      { label: "Alila Hotels by Hyatt", url: "https://www.hyatt.com/brands/alila" },
    ],
    metaDescription:
      "Tabanan and Kaba Kaba are drawing investment: Alila Hotels, the 44 hectare Nuanu Creative City and quality-tourism policy are reshaping the area.",
    body: `<p>Why buy off-plan in Tabanan rather than a finished villa in Canggu? Look at who is moving in. <a href="https://www.instagram.com/alilahotels/" data-external="true">Alila Hotels</a> is opening in the Tabanan area, and when established luxury operators commit, land values tend to follow.</p><p><a href="https://www.nuanu.com" data-external="true">Nuanu Creative City</a> is a 44 hectare development 10 to 15 minutes from OMA, bringing coworking, international schools, wellness venues and <a href="https://www.instagram.com/lunabeachclub/" data-external="true">Luna Beach Club</a> to the doorstep. That is a large, funded build happening next door rather than a forecast on a brochure.</p><p>The Tabanan government is promoting quality tourism, meaning higher-end, lower-density development that protects the landscape. Early Canggu buyers saw their land multiply over the cycle, and off-plan pricing in Kaba Kaba is positioned against that same pattern today. None of this is a guarantee, so treat the figures as ranges and not as financial advice, but the direction of travel is hard to miss.</p>`,
    venues: [
      { name: "Nuanu Creative City", distance: "10-15 min", coords: "-8.5950,115.1100", url: "https://www.nuanu.com" },
      { name: "Alila (coming soon)", distance: "15-20 min", coords: "-8.5900,115.1200", url: "https://www.instagram.com/alilahotels/" },
    ],
    faq: [
      {
        question: "Is Kaba Kaba a good place to invest in Bali?",
        answer:
          "The area sits beside the 44 hectare Nuanu development and incoming hotel brands like Alila, with land priced well below Canggu. Returns are never guaranteed, so treat any projection as a range.",
      },
      {
        question: "What is Nuanu Creative City?",
        answer:
          "A 44 hectare development 10 to 15 minutes from OMA Townhouse with international schools, coworking, wellness venues and Luna Beach Club.",
      },
    ],
  },
  {
    slug: "schools-family",
    title: "Schools and Healthcare Near Kaba Kaba for Families",
    category: "family",
    imageUrl:
      "https://files.manuscdn.com/user_upload_by_module/session_file/310419663028072074/LQcTfcrQovcgmBPl.webp",
    sortOrder: 7,
    metaDescription:
      "Schools and healthcare near Kaba Kaba, Bali: Grow International and ProEd at Nuanu plus Tabanan hospitals, all a short drive from OMA Townhouse.",
    body: `<p>Can you relocate to Kaba Kaba with a family and still cover school and healthcare? Yes, and it is better connected than the location suggests. <a href="https://growinkedungu.com/" data-external="true">Grow International School</a> in Kedungu is about 10 minutes away and runs a Cambridge curriculum with a shuttle. <a href="https://www.nuanu.com" data-external="true">ProEd Global School at Nuanu</a> gives a second international option right next door.</p><p>For healthcare, Kasih Ibu Hospital in Tabanan is 15 to 20 minutes out for everyday needs. <a href="https://www.bfriendhospital.com/" data-external="true">BFriend Hospital</a> and <a href="https://www.siloamhospitals.com/" data-external="true">Siloam Hospital</a> handle more specialised care 30 to 40 minutes away.</p><p>For a buyer weighing an off-plan home as a place to actually live, that combination of schooling, hospitals and a safe village setting is what makes Kaba Kaba workable for families rather than only for investors.</p>`,
    venues: [
      { name: "Grow International School", distance: "10 min", coords: "-8.5900,115.1150", url: "https://growinkedungu.com/" },
      { name: "Nuanu / ProEd", distance: "10-15 min", coords: "-8.5950,115.1100", url: "https://www.nuanu.com" },
      { name: "Kasih Ibu Hospital", distance: "15-20 min", coords: "-8.5400,115.1700", url: "https://maps.google.com/?q=Kasih+Ibu+Hospital+Tabanan" },
    ],
    faq: [
      {
        question: "Are there international schools near Kaba Kaba?",
        answer:
          "Yes. Grow International School in Kedungu is about 10 minutes away, and ProEd Global School at Nuanu is 10 to 15 minutes from OMA Townhouse.",
      },
    ],
  },
  {
    slug: "foreigners-buy-property-bali",
    title: "Can US and Dubai Investors Buy Property in Bali?",
    category: "investment",
    imageUrl: "/blog/bali-villa-tropical-pool.webp",
    sortOrder: 8,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-02-03",
    layoutVariant: "qa",
    metaDescription:
      "Can US and Dubai investors buy property in Bali? Yes, through leasehold, Hak Pakai or a PT PMA company. Here is how each route works for foreign buyers.",
    body: `<p>Yes, foreigners can invest in Bali property, including buyers from the United States and the United Arab Emirates. What changes is the structure, not the eligibility. Indonesian law does not let a foreign individual hold freehold (Hak Milik) land title, so overseas buyers use one of a few established routes instead.</p><p>The first is leasehold, where you hold the right to use a property for a fixed term, commonly 25 or 40 years, often with an agreed extension. The entry price is lower and the paperwork is simpler, which is why many first-time buyers start here. OMA Townhouse offers 25 and 40 year leasehold on this basis.</p><p>The second is Hak Pakai, a right-to-use title available to a foreigner who holds an Indonesian residence permit such as a KITAS or KITAP. The third is a foreign-owned company, a <a href="https://oss.go.id" data-external="true">PT PMA</a>, which can hold Hak Guna Bangunan, the right to build and use the land. A PT PMA is the route most buyers take when they want freehold-style control and the ability to run the property as a rental business. OMA offers freehold through this structure.</p><p>For a US citizen or a Dubai-based investor, the practical point is that your nationality does not block any of these. You work within the same framework as every other foreign buyer. Money you transfer into Indonesia is reported through the banking system, so keep clean records of the funds you bring in.</p><p>This is general information and not legal or tax advice. Permit categories and rules change, so confirm the current position with a licensed Indonesian notary (PPAT) and the OMA Townhouse team before you commit.</p>`,
    venues: [],
    citations: [
      { label: "Indonesia Investment Coordinating Board (BKPM)", url: "https://www.bkpm.go.id" },
      { label: "Online Single Submission (OSS) company portal", url: "https://oss.go.id" },
    ],
    gallery: [
      { url: "/blog/property-contract-signing.webp", alt: "Signing a Bali property purchase agreement" },
      { url: "/blog/bali-villa-aerial-pool.webp", alt: "Aerial view of a Bali villa and private pool" },
    ],
    faq: [
      {
        question: "Can a US citizen buy property in Bali?",
        answer:
          "Yes. US citizens use the same routes as other foreigners: leasehold for a fixed term, Hak Pakai with an Indonesian residence permit, or a PT PMA company for freehold-style ownership.",
      },
      {
        question: "Can foreigners own freehold land in Bali?",
        answer:
          "Not as individuals. Freehold (Hak Milik) is reserved for Indonesian citizens. Foreigners reach freehold-style control through a PT PMA company that holds Hak Guna Bangunan.",
      },
      {
        question: "Do I need to live in Bali to buy?",
        answer:
          "No. The leasehold and PT PMA routes do not require residency. Hak Pakai does require an Indonesian residence permit such as a KITAS or KITAP.",
      },
    ],
  },
  {
    slug: "bali-vs-dubai-property",
    title: "Bali vs Dubai Property for Foreign Investors",
    category: "investment",
    imageUrl: "/blog/dubai-skyline-day.webp",
    sortOrder: 9,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-02-17",
    metaDescription:
      "Bali vs Dubai property for foreign investors: Dubai allows direct freehold, Bali uses leasehold or a PT PMA company. Compare ownership, entry price and tax.",
    body: `<p>For a foreign investor choosing between Bali and Dubai, the clearest difference is ownership. In Dubai you can buy freehold as a foreigner in designated freehold zones, a right set out in the emirate's 2002 property reforms, and hold the title in your own name. In Bali you cannot hold freehold as an individual. You use leasehold, a Hak Pakai right-to-use title, or a PT PMA company, the same routes covered in our <a href="/blog/foreigners-buy-property-bali">guide for foreign buyers</a>.</p><p>Entry price is the next split. Dubai's established freehold districts tend to start higher in absolute terms. Emerging Bali areas such as Tabanan sit lower, which is part of the off-plan case. At OMA Townhouse, founding-release leasehold pricing starts at 159,000 USD and the PT PMA route starts at 299,000 USD. Units 04-12 will use revised release pricing.</p><p>Both markets draw international rental demand, so the question is less about which is busier and more about where your capital fits. Rental yields move with season, management quality and location, so treat any figure you read as a range rather than a promise.</p><p>Tax also differs. The UAE has no personal income tax, while Indonesia taxes rental income, so a Bali rental needs that built into the numbers. A Dubai buyer used to tax-free rental should plan for it rather than be caught out by it.</p><p>Neither market is universally better. Dubai offers direct freehold and a tax-light setup. Bali offers a lower entry point and a different lifestyle, with ownership handled through leasehold or a company. This is general information, not financial, legal or tax advice, so confirm current rules and pricing with a qualified adviser and the OMA Townhouse team.</p>`,
    venues: [],
    citations: [
      { label: "Dubai Land Department", url: "https://dubailand.gov.ae" },
      { label: "Indonesia Investment Coordinating Board (BKPM)", url: "https://www.bkpm.go.id" },
    ],
    gallery: [
      { url: "/blog/bali-villa-garden-pool.webp", alt: "Bali villa with a garden and private pool" },
      { url: "/blog/dubai-skyline-sunset.webp", alt: "Dubai skyline and Burj Khalifa at sunset" },
    ],
    faq: [
      {
        question: "Is Bali or Dubai better for property investment?",
        answer:
          "Neither is universally better. Dubai allows direct foreign freehold and has no personal income tax. Bali has a lower entry point but uses leasehold or a PT PMA company and taxes rental income. The right choice depends on your budget and goals.",
      },
      {
        question: "Can foreigners own freehold in Dubai but not Bali?",
        answer:
          "Yes. Dubai lets foreigners own freehold in designated zones. Indonesia reserves freehold for citizens, so foreign buyers in Bali use leasehold, Hak Pakai or a PT PMA company.",
      },
      {
        question: "Are Bali rental yields higher than in Dubai?",
        answer:
          "Yields in both markets vary with location, season and management, so treat any single figure as a range. This is not financial advice.",
      },
    ],
  },
  {
    slug: "tax-for-foreign-property-owners-bali",
    title: "Bali Rental Income Tax for Foreign Owners",
    category: "investment",
    imageUrl: "/blog/tax-prep-checklist.webp",
    sortOrder: 10,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-06-22",
    layoutVariant: "qa",
    metaDescription:
      "How is a Bali rental taxed for a foreign owner? Non-residents face 20 percent PPh 26 on gross rent. A PT PMA pays 22 percent corporate tax on net profit.",
    body: `<p>What tax do foreign property owners pay on a Bali rental? Two main lines apply. If you hold the villa in your own name as a non-resident, Indonesia withholds 20 percent of the gross rent under Article 26 of the income tax law, known as PPh 26. If you hold the property through a PT PMA company instead, the company pays 22 percent corporate income tax on net profit and you take the cash out as a dividend.</p><p>If you become an Indonesian tax resident, by spending 183 days or more in any 12 month period, the rule shifts to <a href="https://www.pajak.go.id/en/node/34297" data-external="true">PPh Pasal 4 ayat 2</a>, a 10 percent final tax on the gross rent from land and buildings. The legal basis is Government Regulation 34/2017.</p><p>Short-term holiday rental also pulls in a local tax, PHR, charged by the regency at up to 10 percent of accommodation revenue. The annual property tax, PBB (Pajak Bumi dan Bangunan), is set as a small percent of the government-assessed value, known as the NJOP. Rates vary by regency and generally sit in a 0.1 to 0.5 percent band on the taxable base. The Directorate General of Taxes covers the framework on its <a href="https://www.pajak.go.id/en/node/57517" data-external="true">PBB page</a>.</p><p>Repatriating rental income from Indonesia is routine when the paperwork is clean. PT PMA dividends paid to a foreign shareholder carry a 20 percent withholding tax under PPh 26, often reduced under a treaty if you provide a Certificate of Domicile. The company must also file quarterly LKPM reports to BKPM as a condition of operating and remitting profit. For a US owner the cleared funds land in your home account in USD. For a Dubai-based owner the UAE does not tax personal income, so once the Indonesian side is settled the receipt is clean.</p><p>One practical comparison. A Dubai freehold throws off rent in your own name with no local income tax. A Bali villa pays Indonesian tax first, then the after-tax cash comes home. None of this is tax advice, so confirm your position with a qualified Indonesian tax adviser and the OMA Townhouse team before you commit. The same routes are covered in our <a href="/blog/foreigners-buy-property-bali">guide for foreign buyers</a>.</p>`,
    venues: [],
    citations: [
      { label: "Directorate General of Taxes: PPh Pasal 4 ayat 2 (rental of land and buildings)", url: "https://www.pajak.go.id/en/node/34297" },
      { label: "Directorate General of Taxes: Pajak Bumi dan Bangunan (PBB)", url: "https://www.pajak.go.id/en/node/57517" },
      { label: "PwC Worldwide Tax Summaries: Indonesia individual income", url: "https://taxsummaries.pwc.com/indonesia/individual/income-determination" },
      { label: "ILA Global Consulting: real estate tax in Indonesia", url: "https://ilaglobalconsulting.com/real-estate-tax-indonesia/" },
    ],
    gallery: [
      { url: "/blog/tax-form-calculator.webp", alt: "Income tax form with a calculator" },
      { url: "/blog/bali-villa-loungers.webp", alt: "Bali rental villa with poolside loungers" },
    ],
    faq: [
      {
        question: "How is rental income taxed for foreigners in Indonesia?",
        answer:
          "Non-residents face a 20 percent withholding tax on gross rent under Article 26 (PPh 26). Indonesian tax residents pay a 10 percent final tax on gross rent from land and buildings under PPh Pasal 4 ayat 2. A PT PMA holds the asset as a company and pays 22 percent corporate income tax on net profit instead.",
      },
      {
        question: "Can a US or UAE owner repatriate Bali rental income?",
        answer:
          "Yes. PT PMA profits and dividends can be transferred abroad once Indonesian tax is settled and quarterly LKPM reports are filed with BKPM. Dividends to a foreign shareholder carry a 20 percent withholding tax, sometimes reduced under a tax treaty if a Certificate of Domicile is provided.",
      },
      {
        question: "Is there annual property tax (PBB) in Bali?",
        answer:
          "Yes. PBB (Pajak Bumi dan Bangunan) is the annual land and building tax. Rates depend on the regency and the government-assessed value (NJOP), generally falling in a 0.1 to 0.5 percent band on the taxable base.",
      },
    ],
  },
  {
    slug: "buy-bali-off-plan-property-remotely",
    title: "How to Buy Bali Off-Plan Property Remotely",
    category: "investment",
    imageUrl: "/blog/house-under-construction.webp",
    sortOrder: 11,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-06-23",
    layoutVariant: "qa",
    metaDescription:
      "How to buy Bali off-plan property remotely from the US or Dubai. Power of attorney, PPJB and AJB, notary (PPAT), and the rupiah transfer rule explained.",
    body: `<p>Yes, you can buy Bali off-plan property remotely from the US or Dubai. Most foreign buyers sign through a notarised Power of Attorney filed with an Indonesian notary, and never need to fly in before closing. The notary, a PPAT, handles title verification at the National Land Agency (BPN) on your behalf.</p><p>Indonesia joined the Hague Apostille Convention on 4 June 2022, which replaced the older embassy legalisation chain with a single apostille from your home country. In the US that is the state Secretary of State; the UAE issues apostilles through its Ministry of Foreign Affairs. The Indonesian notary drafts your Power of Attorney, you sign and notarise it at home, you apostille it, then you courier it to Bali. Articles 1792 to 1819 of the Indonesian Civil Code (KUHPerdata) cover proxy signing, so your appointed attorney can execute the deeds for you.</p><p>The paperwork follows a known order. A Letter of Intent reserves the unit against a deposit, usually around 10 percent. The PPJB (Perjanjian Pengikatan Jual Beli) is the binding pre-sale agreement that locks in price, payment schedule and delivery date during the build. The notarial deed, AJB for freehold or a lease deed for leasehold, completes the transfer once the unit is delivered and the title is ready to register at <a href="https://www.atrbpn.go.id" data-external="true">BPN</a>. Only a licensed PPAT can register title in Indonesia, so both deeds are signed before one.</p><p>Money is the part that catches most first-time foreign buyers. <a href="https://www.abnrlaw.com/news/regulation-on-mandatory-use-of-rupiah-and-prohibition-of-dual-price-denomination" data-external="true">Bank Indonesia Regulation 17/3/PBI/2015</a> requires domestic property transactions to be denominated and settled in rupiah, so wires from your home bank in USD or AED convert to IDR on arrival. Off-plan payments usually stage 10 to 20 percent at signing, then milestone payments at foundation, roof and handover. Third-party escrow is available at around 1 to 2 percent of the deal and is worth using; Indonesian law does not mandate it, so favour a developer with a track record and a payment schedule tied to construction milestones.</p><p>For a US buyer, transfers above 25,000 USD per month into rupiah need underlying-transaction documents at the receiving bank, so keep your PPJB, invoices and POA on hand. A Dubai-based buyer has no UAE-side exchange control to worry about. This is general information and not legal, tax or financial advice; confirm the current rules with a licensed Indonesian notary before you commit. Ownership routes are covered in our <a href="/blog/foreigners-buy-property-bali">guide for foreign buyers</a>, and tax in our <a href="/blog/tax-for-foreign-property-owners-bali">rental income tax guide</a>.</p>`,
    venues: [],
    citations: [
      { label: "Ministry of Law and Human Rights: Indonesia Apostille service", url: "https://apostille.ahu.go.id" },
      { label: "Bank Indonesia Regulation 17/3/PBI/2015 (Mandatory Use of Rupiah)", url: "https://peraturan.bpk.go.id/Details/135519/peraturan-bi-no-173pbi2015-tahun-2015" },
      { label: "ABNR Counsellors at Law: Mandatory Use of Rupiah and Dual Price Denomination", url: "https://www.abnrlaw.com/news/regulation-on-mandatory-use-of-rupiah-and-prohibition-of-dual-price-denomination" },
      { label: "Conventus Law: Apostille Convention In Full Effect In Indonesia", url: "https://conventuslaw.com/report/apostille-convention-finally-in-full-effect-in-indonesia/" },
    ],
    gallery: [
      { url: "/blog/buyer-remote-laptop.webp", alt: "Foreign buyer reviewing property documents on a laptop" },
      { url: "/blog/architectural-floor-plan.webp", alt: "Architectural floor plan of an off-plan villa" },
    ],
    faq: [
      {
        question: "Do you need to fly to Bali to buy off-plan?",
        answer:
          "No. Most foreign buyers sign through a notarised Power of Attorney filed with an Indonesian notary (PPAT). Since Indonesia joined the Hague Apostille Convention on 4 June 2022, a single apostille from your home country replaces the older embassy legalisation chain.",
      },
      {
        question: "How do due diligence and notary (PPAT) steps work remotely?",
        answer:
          "A licensed Indonesian notary (PPAT) verifies the title at the National Land Agency (BPN), drafts the PPJB pre-sale agreement, and later executes the AJB or lease deed. Your appointed attorney signs on your behalf under your apostilled Power of Attorney, then the PPAT submits the deed to BPN for registration.",
      },
      {
        question: "How are off-plan payments transferred internationally?",
        answer:
          "You wire USD or AED from your home bank. The funds convert to IDR on arrival because Bank Indonesia Regulation 17/3/PBI/2015 requires domestic property transactions to settle in rupiah. Payments typically stage 10 to 20 percent at signing, then at foundation, roof and handover.",
      },
    ],
  },
  {
    slug: "is-bali-off-plan-a-good-investment-2026",
    title: "Is Bali Off-Plan a Good Investment in 2026?",
    category: "investment",
    imageUrl: "/blog/off-plan-construction.webp",
    sortOrder: 12,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-06-24",
    layoutVariant: "qa",
    metaDescription:
      "Is Bali off-plan property a good investment for foreigners in 2026? Yields, the new Tabanan land conversion rule, and how Bali stacks up against US benchmarks.",
    body: `<p>Bali off-plan property can be a sound investment for a foreign buyer in 2026, but the answer turns on the ownership structure and where you buy. The market split is now clear. Professionally managed villas in supply-constrained pockets are holding occupancy, while oversupplied corridors like central Canggu have compressed on nightly rate. Off-plan in an emerging area such as Tabanan is where the lower land basis still leaves room to grow.</p><p>On yields, place numbers in context. <a href="https://www.colliers.com/en-id/research/colliers-quarterly-property-market-report-q1-2026-bali-hotel" data-external="true">Colliers</a> puts Bali gross villa yields in roughly a 4.4 to 6.9 percent band, with managed luxury operators reporting higher net figures once season and management quality are accounted for. Treat any figure as a range. By comparison, US residential gross yields averaged about 6.56 percent in late 2025 according to the <a href="https://www.globalpropertyguide.com/north-america/united-states/rental-yields" data-external="true">Global Property Guide</a>, and <a href="https://www.attomdata.com/news/market-trends/single-family-rental/2026-single-family-rental-market-report/" data-external="true">ATTOM's 2026 read</a> shows single-family rental yields falling in roughly 55 percent of US counties.</p><p>The bigger 2026 shift is regulatory. Bali Governor's Instruction Number 5 of 2025, in force from 2 December 2025, prohibits the conversion of productive rice fields to tourism use across six regencies that include Tabanan. <a href="https://thebalisun.com/balancing-land-conversion-and-tourism-development-to-be-key-focus-for-bali-in-2026/" data-external="true">The Bali Sun</a> walks through the policy, and <a href="https://emerhub.com/news/bali-criminalizes-rice-field-conversions/" data-external="true">Emerhub</a> covers the legal teeth, including penalties under Law 41 of 2009. Projects already licensed on non-agricultural land continue. For an off-plan buyer on a permitted, non-rice-paddy site, the practical effect is a cap on future competing supply that over time supports rate and resale.</p><p>Demand is still moving. Bali drew 6.94 million foreign visitors in 2025 and the provincial 2026 target is 6.63 million, per the plan covered by <a href="https://jakartaglobe.id/lifestyle/bali-targets-66-million-international-visitors-in-2026" data-external="true">Jakarta Globe</a>. A villa in Tabanan within 25 to 30 minutes of Canggu rents on the spillover of the busier corridor while you carry the lower land basis.</p><p>Risks are real. Off-plan delivery can slip, and the 2024 to 2025 villa oversupply has pressured nightly rate on weaker product. Mitigate by picking a developer with a track record. Tie the payment schedule to construction milestones, and check that the title sits on properly zoned, non-agricultural land before you sign. Foreigners hold through leasehold, Hak Pakai or a PT PMA company, as covered in our <a href="/blog/foreigners-buy-property-bali">guide for foreign buyers</a>; rental income is then taxed under the rules in our <a href="/blog/tax-for-foreign-property-owners-bali">rental income tax guide</a>. This is general information and not financial, legal or tax advice. Confirm the specifics with a qualified Indonesian notary and the OMA Townhouse team before you commit.</p>`,
    venues: [],
    citations: [
      { label: "Colliers Quarterly Property Market Report Q1 2026 Bali Hotel", url: "https://www.colliers.com/en-id/research/colliers-quarterly-property-market-report-q1-2026-bali-hotel" },
      { label: "Global Property Guide: United States residential rental yields", url: "https://www.globalpropertyguide.com/north-america/united-states/rental-yields" },
      { label: "ATTOM Data: 2026 Single-Family Rental Market Report", url: "https://www.attomdata.com/news/market-trends/single-family-rental/2026-single-family-rental-market-report/" },
      { label: "The Bali Sun: Balancing Land Conversion and Tourism Development in 2026", url: "https://thebalisun.com/balancing-land-conversion-and-tourism-development-to-be-key-focus-for-bali-in-2026/" },
      { label: "Emerhub: Bali Criminalizes Rice Field Conversions", url: "https://emerhub.com/news/bali-criminalizes-rice-field-conversions/" },
      { label: "Jakarta Globe: Bali Targets 6.6 Million International Visitors in 2026", url: "https://jakartaglobe.id/lifestyle/bali-targets-66-million-international-visitors-in-2026" },
    ],
    gallery: [
      { url: "/blog/bali-villa-white-pool.webp", alt: "Modern Bali villa with a private pool" },
      { url: "/blog/blueprint-compass.webp", alt: "Architectural blueprint with a drafting compass" },
    ],
    faq: [
      {
        question: "What are the risks for a foreign off-plan buyer in Bali?",
        answer:
          "The main risks are delivery delays, title or zoning issues, and rate compression in oversupplied micro-markets. Mitigate by choosing a developer with a track record, a payment schedule tied to construction milestones, and a clean non-agricultural title that complies with Bali Governor's Instruction Number 5 of 2025.",
      },
      {
        question: "How do Bali yields compare to US rental markets?",
        answer:
          "Independent trackers put Bali gross villa yields in roughly a 4 to 7 percent band, with managed luxury operators reporting higher net figures. US residential gross yields averaged about 6.56 percent in late 2025 according to the Global Property Guide, and ATTOM's 2026 read shows single-family yields falling in roughly 55 percent of US counties. Treat any figure as a range, not a promise.",
      },
      {
        question: "What protects an off-plan buyer if the build slips?",
        answer:
          "Most protection sits in the PPJB, the binding pre-sale agreement, which fixes price, payment schedule and delivery date and sets penalties for late delivery. Stage payments against construction milestones and consider third-party escrow at around 1 to 2 percent of the deal. This is general information, not legal advice.",
      },
    ],
  },
  {
    slug: "freehold-vs-leasehold-bali",
    title: "Freehold vs Leasehold in Bali for Foreign Buyers",
    category: "investment",
    imageUrl: "/blog/property-contract-signature.webp",
    sortOrder: 13,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-06-25",
    layoutVariant: "qa",
    metaDescription:
      "Freehold vs leasehold in Bali for a foreign buyer: PT PMA holds HGB for up to 80 years, leasehold runs 25 to 30 years per term with negotiated extension.",
    body: `<p>For a foreign buyer in Bali, freehold and leasehold are not what they would be in the US or the UAE. Indonesian law reserves freehold, called Hak Milik, for Indonesian citizens only under Article 21(1) of the 1960 Basic Agrarian Law, so a foreign individual cannot hold it. The two routes that actually work for a foreign buyer are a PT PMA, an Indonesian company you own that holds <a href="https://www.aseanbriefing.com/news/indonesias-omnibus-law-relaxed-foreign-ownership-laws-on-real-estate/" data-external="true">Hak Guna Bangunan (HGB)</a> on the land, and leasehold (Hak Sewa), where you hold the right to use a property for a fixed term.</p><p>The PT PMA freehold route gives the strongest claim a foreigner can hold in Bali. Under Government Regulation 18 of 2021, HGB is granted for an initial 30 years, extendable for 20 years, then renewable for another 30 years, for up to 80 years. The asset belongs to the company, so on exit you can transfer the property out of the PT PMA or sell the company shares. Setup is heavier: <a href="https://www.cekindo.com/blog/minimum-capital-investment-in-indonesia" data-external="true">BKPM Regulation 5 of 2025</a> lowered the minimum paid-up capital to IDR 2.5 billion, around 150,000 USD, with a 10 billion IDR total investment plan per business code still required.</p><p>Leasehold is the simpler entry. Any foreigner can sign a Hak Sewa without an Indonesian residence permit and without forming a company. Bali leases commonly run 25 to 30 years per agreement, and an extension clause is usually negotiated up front to push the effective term toward 70 to 80 years. There is no statutory cap on lease length in Indonesian law, but many notaries decline to draft a single-term lease beyond 30 years. At OMA Townhouse, leasehold runs at 25 or 40 years with extension built in, and freehold via PT PMA is offered as a separate price band.</p><p>Which fits depends on your goal. A long-hold rental you intend to pass on tends to fit the PT PMA freehold route. A second home with a clean exit and a lower entry price tends to fit leasehold. Hak Pakai, a right-to-use title held in your own name, sits between the two and needs a KITAS or KITAP residence permit. Ownership routes are also covered in our <a href="/blog/foreigners-buy-property-bali">guide for foreign buyers</a>. This is general information, not legal advice, so confirm the current rules with a licensed Indonesian notary (PPAT) and the OMA Townhouse team before you commit.</p>`,
    venues: [],
    citations: [
      { label: "Indonesia Basic Agrarian Law (UU No. 5 of 1960)", url: "https://faolex.fao.org/docs/pdf/ins3920.pdf" },
      { label: "ASEAN Briefing: Indonesia's Omnibus Law on Real Estate Ownership", url: "https://www.aseanbriefing.com/news/indonesias-omnibus-law-relaxed-foreign-ownership-laws-on-real-estate/" },
      { label: "Cekindo: PT PMA Minimum Capital in Indonesia (2026)", url: "https://www.cekindo.com/blog/minimum-capital-investment-in-indonesia" },
      { label: "Emerhub: Investing in Leasehold vs Freehold Properties in Bali", url: "https://emerhub.com/bali/understanding-investing-in-leasehold-vs-freehold-properties-in-bali/" },
    ],
    gallery: [
      { url: "/blog/bali-villa-aframe.webp", alt: "A-frame Bali villa with a private pool" },
      { url: "/blog/lease-document-signing.webp", alt: "Signing a Bali leasehold agreement" },
    ],
    faq: [
      {
        question: "Which is better for a US or UAE buyer, leasehold or PT PMA?",
        answer:
          "There is no single answer. A US or UAE buyer who wants a long-hold rental run as a business tends to take the PT PMA freehold route, since HGB runs up to 80 years and the asset transfers via company shares on exit. A buyer who wants a simpler entry, lower setup cost and no Indonesian company tends to take leasehold. This is general information, not legal or financial advice.",
      },
      {
        question: "How long are Bali leaseholds and can they be extended?",
        answer:
          "Bali leases commonly run 25 to 30 years per single agreement. Most contracts include an extension clause that pushes the effective term toward 70 to 80 years. There is no statutory cap in Indonesian law, but many notaries decline to draft a single-term lease beyond 30 years.",
      },
      {
        question: "What happens to a leasehold at the end of the term?",
        answer:
          "Without an exercised extension, the land and any built improvements revert to the landowner at the end of the lease term. That is why the extension mechanism, the renewal price and the dispute clauses in the original Hak Sewa agreement matter as much as the headline length.",
      },
    ],
  },
  {
    slug: "what-is-off-plan-property-bali",
    title: "What Is Off-Plan Property in Bali?",
    category: "investment",
    imageUrl: "/blog/blog-nuanu-creative.webp",
    sortOrder: 14,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-06-26",
    layoutVariant: "qa",
    metaDescription:
      "What is off-plan property in Bali? A unit bought before completion via a PPJB pre-sale agreement, with payments staged against construction milestones.",
    body: `<p>Off-plan property in Bali is a unit you buy before it is finished, often before construction starts, secured through a PPJB (Perjanjian Pengikatan Jual Beli), a binding pre-sale agreement that fixes the price, payment schedule and delivery date while the developer builds. You pay in stages tied to the build rather than handing over the full price on day one, and you take possession once the unit is complete and the title is ready to transfer.</p><p>Indonesian law puts a floor under how early a developer can sell this way. Under Article 10(1) of <a href="https://peraturan.bpk.go.id/Details/128152/permen-pupr-no-11prtm2019-tahun-2019" data-external="true">Permen PUPR No. 11/PRT/M/2019</a>, a developer cannot sign a PPJB until physical construction has reached at least 20 percent completion, alongside clear land certainty and a building permit already in hand. A reservation deposit ahead of that point is routine. The binding PPJB itself is meant to wait until the threshold is met.</p><p>The building permit referenced above is the PBG (Persetujuan Bangunan Gedung), introduced by <a href="https://peraturan.bpk.go.id/Details/161846/pp-no-16-tahun-2021" data-external="true">PP No. 16 of 2021</a> to replace the older IMB system. A developer who cannot show a PBG for the land has not cleared the basic legal step that off-plan buyers are relying on, so asking to see it before you sign anything is a reasonable, ordinary request.</p><p>Price is the other half of why buyers choose off-plan. <a href="https://www.exotiqproperty.com/blog/buying-off-plan-property-in-bali" data-external="true">Exotiq Property</a> notes that off-plan payment plans in Bali run construction-linked, where each instalment matches a building milestone, or time-linked, where payments fall on a fixed calendar regardless of progress, and that construction-linked is the safer structure for a buyer. Early off-plan pricing sits below the cost of an equivalent finished villa, since the developer is selling future delivery rather than a turnkey asset, though the discount is a range that varies by project and is not a guaranteed return.</p><p>Off-plan is not risk free. Builds can slip, and a thin developer can stall. Weigh that against a finished property, which costs more upfront but removes the construction and delivery risk entirely. Stage your payments against the milestones in the PPJB, confirm the PBG and land certificate before you sign, and use a licensed Indonesian notary (PPAT) throughout. Ownership routes for a foreign buyer are covered in our <a href="/blog/foreigners-buy-property-bali">guide for foreign buyers</a>, and the remote buying process in our <a href="/blog/buy-bali-off-plan-property-remotely">guide to buying off-plan remotely</a>. This is general information, not legal or financial advice, so confirm the specifics of any project with a licensed notary before you commit.</p>`,
    venues: [],
    citations: [
      { label: "Permen PUPR No. 11/PRT/M/2019: Sistem Perjanjian Pendahuluan Jual Beli Rumah", url: "https://peraturan.bpk.go.id/Details/128152/permen-pupr-no-11prtm2019-tahun-2019" },
      { label: "PP No. 16 Tahun 2021: Peraturan Pelaksanaan UU No. 28/2002 tentang Bangunan Gedung", url: "https://peraturan.bpk.go.id/Details/161846/pp-no-16-tahun-2021" },
      { label: "Exotiq Property: Buying Off Plan Property in Bali", url: "https://www.exotiqproperty.com/blog/buying-off-plan-property-in-bali" },
    ],
    gallery: [
      { url: "/blog/blog-nuanu-creative.webp", alt: "Off-plan development under construction near Kaba Kaba" },
      { url: "/blog/rice-terraces.jpg", alt: "Tabanan rice terraces, Bali" },
      { url: "/blog/blog-rice-field.webp", alt: "Rice fields near Kaba Kaba, Tabanan" },
    ],
    faq: [
      {
        question: "How does off-plan payment work in Bali?",
        answer:
          "Off-plan payments in Bali are usually staged, either construction-linked, where each instalment matches a building milestone such as foundation, structure and roof, or time-linked, where payments fall on a fixed calendar. A reservation deposit comes first, then the PPJB locks in the schedule once the project clears the legal construction threshold for that agreement. Construction-linked plans give the buyer more protection if the build slows down.",
      },
      {
        question: "Is buying off-plan property in Bali safe for a foreigner?",
        answer:
          "It can be, provided the basics are in place. Confirm the developer holds a PBG (building approval) and a clean land certificate, that the PPJB only follows the legal construction threshold under Permen PUPR No. 11/PRT/M/2019, and that payments are staged against verified progress. A licensed Indonesian notary (PPAT) should review every document before you sign.",
      },
      {
        question: "Off-plan vs completed property in Bali, which is better?",
        answer:
          "Neither is universally better. Off-plan usually costs less upfront and lets a buyer lock in current pricing ahead of completion, but it carries construction and delivery risk. A completed property costs more but removes that risk immediately. The right choice depends on your timeline, budget and tolerance for build risk.",
      },
    ],
  },
  {
    slug: "rental-yield-tabanan-bali",
    title: "Rental Yield in Tabanan, Bali: What to Expect",
    category: "investment",
    imageUrl: "/blog/real-estate-growth-chart.webp",
    sortOrder: 15,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-06-26",
    layoutVariant: "qa",
    metaDescription:
      "What rental yield can you expect in Tabanan, Bali? Colliers puts Bali gross villa yields at 4.4 to 6.9 percent, plus what actually drives appreciation nearby.",
    body: `<p>The rental yield a foreign owner buying off-plan in Tabanan should expect sits inside Bali's published gross villa yield range, roughly 4.4 to 6.9 percent according to <a href="https://www.colliers.com/en-id/research/colliers-quarterly-property-market-report-q1-2026-bali-hotel" data-external="true">Colliers' Q1 2026 Bali Hotel report</a>, treated as a range, not a promise. No tracker breaks that figure out for Tabanan specifically, since the area is still building its own rental history, so the island-wide band is the honest starting point, with the outcome on any villa shaped by occupancy ramp-up, management quality and micro-location.</p><p>Canggu is the comparison every Tabanan buyer makes. The same Colliers report finds that villas in supply-constrained pockets are holding occupancy, while oversupplied corridors, central Canggu among them, have compressed on nightly rate after the 2024 to 2025 building wave. Tabanan has not been overbuilt, so fewer villas are chasing the same demand, which is why an off-plan unit there can reach stabilized occupancy without competing against a saturated strip of near identical listings.</p><p>Capital appreciation here rests on two concrete events, not a hope that prices follow Canggu's. Bali Governor's Instruction Number 5 of 2025, in force from 2 December 2025, bans converting productive rice fields to tourism use across six regencies including Tabanan, per <a href="https://thebalisun.com/balancing-land-conversion-and-tourism-development-to-be-key-focus-for-bali-in-2026/" data-external="true">The Bali Sun</a> and the legal detail in <a href="https://emerhub.com/news/bali-criminalizes-rice-field-conversions/" data-external="true">Emerhub's coverage</a>. That caps future tourism supply on agricultural land, the opposite of what fueled overbuilding elsewhere. Separately, <a href="https://www.nuanu.com" data-external="true">Nuanu Creative City</a>, a 44 hectare development with schools, coworking and a beach club a short drive from Kaba Kaba, is already funded and under construction, the kind of project that tends to lift land values nearby; see our <a href="/blog/hotels-development">guide to why Tabanan is drawing investment</a>.</p><p>A foreign individual cannot legally rent out a Bali villa directly. The compliant route runs through a PT PMA holding a Villa license under KBLI 55193, licensed through Indonesia's OSS system under Government Regulation 28 of 2025, with a valid NIB in place before the unit takes bookings, per <a href="https://emerhub.com/bali/renting-out-villa-in-bali/" data-external="true">Emerhub's guide to renting out a Bali villa</a>. Most owners then hand bookings to a licensed villa management company. <a href="https://ilaglobalconsulting.com/foreigners-rent-out-property-bali/" data-external="true">ILA Global Consulting</a> puts typical pricing at 10 to 20 percent of rental revenue depending on service level, on top of any booking platform commission, so build that into any projection before comparing it to the headline Colliers range. This is general information, not financial or legal advice. Ownership structure is covered in our <a href="/blog/foreigners-buy-property-bali">guide for foreign buyers</a> and rental income tax in our <a href="/blog/tax-for-foreign-property-owners-bali">tax guide</a>; confirm current licensing requirements with the OMA Townhouse team and a licensed Indonesian notary before you commit.</p>`,
    venues: [],
    citations: [
      { label: "Colliers Quarterly Property Market Report Q1 2026 Bali Hotel", url: "https://www.colliers.com/en-id/research/colliers-quarterly-property-market-report-q1-2026-bali-hotel" },
      { label: "The Bali Sun: Balancing Land Conversion and Tourism Development in 2026", url: "https://thebalisun.com/balancing-land-conversion-and-tourism-development-to-be-key-focus-for-bali-in-2026/" },
      { label: "Emerhub: Bali Criminalizes Rice Field Conversions", url: "https://emerhub.com/news/bali-criminalizes-rice-field-conversions/" },
      { label: "Nuanu Creative City (official site)", url: "https://www.nuanu.com" },
      { label: "Emerhub: A Guide to Renting out Villas in Bali as a Foreign Investor", url: "https://emerhub.com/bali/renting-out-villa-in-bali/" },
      { label: "ILA Global Consulting: How To Rent Out Property As A Foreign Investor In Bali", url: "https://ilaglobalconsulting.com/foreigners-rent-out-property-bali/" },
    ],
    gallery: [
      { url: "/blog/real-estate-growth-chart.webp", alt: "Model houses on a real estate growth chart", credit: "Artful Homes / Pexels", sourceUrl: "https://www.pexels.com/photo/20208884/" },
      { url: "/blog/tabanan-rice-terrace-aerial.webp", alt: "Aerial view of rice terraces near Tabanan, Bali", credit: "Tom Fisk / Pexels", sourceUrl: "https://www.pexels.com/photo/36810327/" },
      { url: "/blog/balinese-villa-garden-pavilion.webp", alt: "Traditional Balinese villa pavilion set in a tropical garden", credit: "Onna Bugeisha / Pexels", sourceUrl: "https://www.pexels.com/photo/36107525/" },
    ],
    faq: [
      {
        question: "How do Tabanan yields compare to Canggu?",
        answer:
          "No published tracker breaks Bali yields out by sub-regency, so there is no separate Tabanan figure to set against Canggu. What is documented, per Colliers, is that supply-constrained pockets are holding occupancy while oversupplied corridors such as central Canggu have compressed on nightly rate after the 2024 to 2025 building wave. Tabanan's lower density today is the practical reason it has room to perform well as the area matures.",
      },
      {
        question: "What drives capital appreciation near Canggu and Tabanan?",
        answer:
          "Two concrete drivers, not just a hope that prices follow Canggu. Bali Governor's Instruction Number 5 of 2025 bans new tourism development on productive rice fields across six regencies including Tabanan, capping future competing supply. Nuanu Creative City, a 44 hectare development with schools, coworking and a beach club minutes from Kaba Kaba, is already funded and under construction, the kind of project that tends to lift land values nearby.",
      },
      {
        question: "How is rental managed for an off-plan villa?",
        answer:
          "A foreign individual cannot rent out a Bali villa directly. The compliant structure is a PT PMA holding a Villa license under KBLI 55193, licensed through Indonesia's OSS system under Government Regulation 28 of 2025, with day to day bookings handled by a licensed villa management company for a fee that commonly runs 10 to 20 percent of revenue.",
      },
    ],
  },
  {
    slug: "where-is-kaba-kaba-bali",
    title: "Where Is Kaba Kaba, Bali? Distance to Canggu",
    category: "location",
    imageUrl: "/blog/tanah-lot-temple-coast.webp",
    sortOrder: 16,
    isInsight: false,
    author: "OMA Townhouse",
    publishedAt: "2026-06-27",
    layoutVariant: "map",
    metaDescription:
      "Where is Kaba Kaba, Bali? It sits in Tabanan Regency, about 20 to 25 minutes from Canggu, 10 minutes from Tanah Lot and roughly an hour from the airport.",
    body: `<p>Kaba Kaba is a village in Kediri district, Tabanan Regency, on Bali's south west coast, about 20 to 25 minutes by car from the heart of Canggu and 10 to 15 minutes from the closer Nuanu and Seseh stretch of coastline. It sits inland from the beach road, surrounded by rice terraces rather than beachfront traffic, which is the main reason land here costs a fraction of Canggu's.</p><p>Administratively the village borders Nyambu to the north, Cepaka to the east, Munggu in neighboring Badung Regency to the south and Buwit to the west, according to <a href="https://kabakaba.desa.id/artikel/2024/8/27/profil-wilayah-desa-kaba-kaba" data-external="true">Desa Kaba-kaba's own village profile</a>. The same profile puts it about 10 km from Tabanan town, the regency capital, and 21 km from Denpasar. <a href="https://en.wikipedia.org/wiki/Tanah_Lot" data-external="true">Tanah Lot</a>, Bali's well known sea temple, sits in the same Kediri district, a drive of roughly 10 minutes.</p><p>That distance is also the off-plan thesis. <a href="https://www.nuanu.com" data-external="true">Nuanu Creative City</a>, a 44 hectare development with schools, coworking and a beach club, is 10 to 15 minutes away and already under construction, and early Canggu buyers are the reference point most people in Tabanan use for what land near a growing hub can become; see our <a href="/blog/hotels-development">guide to why Tabanan is drawing investment</a>. None of that is a guarantee, and any return should be read as a range rather than a promise.</p><p>For a buyer flying in from the US or Dubai, <a href="https://ngurahraiairport.com/" data-external="true">Ngurah Rai International Airport</a>, known as DPS, is about 25 km away, roughly an hour by car depending on traffic, the same drive any Canggu villa owner already makes. Once you are on the ground, Kaba Kaba functions less like a remote outpost and more like a quieter neighborhood a short ring road away from everything Bali's south coast offers.</p>`,
    venues: [
      { name: "Tanah Lot Temple", distance: "10 min", coords: "-8.6212,115.0868", url: "https://en.wikipedia.org/wiki/Tanah_Lot" },
      { name: "Canggu (Berawa/Batu Bolong)", distance: "20-25 min", coords: "-8.6478,115.1385", url: "https://maps.google.com/?q=Canggu+Bali" },
      { name: "Nuanu Creative City", distance: "10-15 min", coords: "-8.5950,115.1100", url: "https://www.nuanu.com" },
      { name: "Ngurah Rai International Airport (DPS)", distance: "55-65 min", coords: "-8.7467,115.1667", url: "https://ngurahraiairport.com/" },
    ],
    citations: [
      { label: "Desa Kaba-kaba: Profil Wilayah Desa (official village profile)", url: "https://kabakaba.desa.id/artikel/2024/8/27/profil-wilayah-desa-kaba-kaba" },
      { label: "Tanah Lot - Wikipedia", url: "https://en.wikipedia.org/wiki/Tanah_Lot" },
      { label: "Nuanu Creative City (official site)", url: "https://www.nuanu.com" },
      { label: "I Gusti Ngurah Rai International Airport (official)", url: "https://ngurahraiairport.com/" },
    ],
    gallery: [
      { url: "/blog/tanah-lot-temple-coast.webp", alt: "Tanah Lot sea temple on the Bali coast near Kaba Kaba", credit: "Tina P. / Pexels", sourceUrl: "https://www.pexels.com/photo/scenic-view-of-tanah-lot-temple-in-bali-34136174/" },
      { url: "/blog/bali-rural-road-rice-fields.webp", alt: "Rural road winding through rice terraces in Bali", credit: "Agung Pandit Wiguna / Pexels", sourceUrl: "https://www.pexels.com/photo/aerial-view-of-a-road-and-rice-terraces-17716415/" },
      { url: "/blog/canggu-beach-sunset-crowd.webp", alt: "Crowded Canggu beach at sunset, Bali", credit: "Peggy Anke / Pexels", sourceUrl: "https://www.pexels.com/photo/people-at-the-beach-during-sunset-5289209/" },
    ],
    faq: [
      {
        question: "Kaba Kaba vs Canggu for living and investment?",
        answer:
          "Kaba Kaba is about 20 to 25 minutes from central Canggu by car, so you trade walking distance to the beach for land at a fraction of Canggu's price, set in a working rice field village. For investment, that price gap combined with the Nuanu development nearby is the underlying case; for living, expect a quieter, more local daily routine.",
      },
      {
        question: "How do you get from Kaba Kaba to the airport?",
        answer:
          "By car. Ngurah Rai International Airport, known as DPS, is roughly 25 km away, about an hour's drive depending on traffic, the same route used by villa owners in Canggu and Seminyak.",
      },
      {
        question: "What is the area around Kaba Kaba like?",
        answer:
          "Rural and agricultural, with rice terraces rather than beachfront development. Tanah Lot temple is about 10 minutes away, the Nuanu and Seseh coastline is 10 to 15 minutes away, and central Canggu is 20 to 25 minutes away.",
      },
    ],
  },
  {
    slug: "what-is-nuanu-creative-city",
    title: "What Is Nuanu Creative City, Bali? Property Impact",
    category: "development",
    imageUrl: "/blog/bali-coastal-cliff-tabanan.webp",
    sortOrder: 17,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-06-28",
    metaDescription:
      "Nuanu Creative City is a 44 hectare creative hub on Tabanan coast near Kaba Kaba, with schools, wellness and a beach club shaping nearby land values.",
    body: `<p>Nuanu Creative City is a 44 hectare development on Bali's Tabanan coast built around art, education and wellness rather than the usual resort retail mix, and it matters to a Kaba Kaba buyer because a funded build of this size moving in next door is a stronger signal than any sales brochure. <a href="https://www.nuanu.com" data-external="true">Nuanu</a> sits between Nyanyi Beach and Tanah Lot Temple in Tabanan Regency, about 10 to 15 minutes from OMA Townhouse.</p><p>The project was founded in 2020 by Sergey Solonin, the entrepreneur behind the Russian payments company Qiwi, with construction starting in 2021 and the first school campus opening in 2023. The site now mixes a boutique hotel, the Luna Beach Club, a wellness and spa complex, sound healing and yoga spaces, an alpaca farm and a butterfly breeding program aimed at local biodiversity. A second hotel, the four star X Hotel, is set to open in late 2026, one of about 18 more projects underway toward a planned total near 50 spaces across the site. Nuanu has pledged to keep two-thirds of the land as natural landscape rather than build it out completely.</p><p>For property nearby, the case is straightforward rather than guaranteed: when an operator commits dozens of projects and a school to one stretch of coast over several years, land around it tends to draw more buyers and more services, the same pattern that played out as Canggu grew. Treat any future price move as a range, not a promise, and read it alongside our <a href="/blog/hotels-development">guide to why Tabanan is drawing investment</a> rather than on its own. None of this is financial advice.</p>`,
    venues: [
      { name: "Nuanu Creative City", distance: "10-15 min", coords: "-8.5950,115.1100", url: "https://www.nuanu.com" },
      { name: "Tanah Lot Temple", distance: "10 min", coords: "-8.6212,115.0868", url: "https://en.wikipedia.org/wiki/Tanah_Lot" },
    ],
    citations: [
      { label: "Nuanu Creative City (official site)", url: "https://www.nuanu.com" },
      { label: "The Urban List: Delve Into Art, Nature and Innovation at Nuanu Creative City", url: "https://www.theurbanlist.com/a-list/nuanu-creative-city-bali" },
    ],
    gallery: [
      { url: "/blog/bali-coastal-cliff-tabanan.webp", alt: "Limestone cliffs along Bali's coastline", credit: "ArtHouse Studio / Pexels", sourceUrl: "https://www.pexels.com/photo/verdant-balangan-cliff-in-bali-overlooking-blue-ocean-4534136/" },
      { url: "/blog/balinese-garden-sculpture.webp", alt: "Traditional Balinese stone sculpture in a tropical garden", credit: "hakki Ulucay / Pexels", sourceUrl: "https://www.pexels.com/photo/balinese-ganesha-statue-in-lush-tropical-garden-35070472/" },
      { url: "/blog/bali-tropical-rainforest-foliage.webp", alt: "Dense tropical rainforest foliage in Bali", credit: "Kyle Vermeulen / Pexels", sourceUrl: "https://www.pexels.com/photo/lush-tropical-foliage-in-bali-s-rainforest-34710865/" },
    ],
    faq: [
      {
        question: "What is inside Nuanu Creative City?",
        answer:
          "A boutique hotel, the Luna Beach Club, a wellness and spa complex, an international school campus, sound healing and yoga spaces, an alpaca farm and a butterfly breeding program, with a second hotel and more projects planned through 2026 and beyond.",
      },
      {
        question: "How far is Nuanu from Kaba Kaba?",
        answer:
          "About 10 to 15 minutes by car from OMA Townhouse, on the same stretch of Tabanan coast between Nyanyi Beach and Tanah Lot Temple.",
      },
      {
        question: "Does Nuanu affect nearby land values?",
        answer:
          "A development of this scale tends to draw more buyers and services to the surrounding area over time, the same pattern seen as Canggu grew. That is a pattern, not a guarantee, so treat any projection as a range and not financial advice.",
      },
    ],
  },
  {
    slug: "relocating-to-bali-with-family-kaba-kaba",
    title: "Relocating to Bali With a Family Near Kaba Kaba",
    category: "family",
    imageUrl: "/blog/family-pool-tropical-villa.webp",
    sortOrder: 18,
    isInsight: false,
    author: "OMA Townhouse",
    publishedAt: "2026-06-29",
    metaDescription:
      "You can relocate to Bali with a family near Kaba Kaba on a Second Home Visa or dependent KITAS, with schools at Grow or ProEd and Kasih Ibu Hospital nearby.",
    body: `<p>Yes, you can relocate to Bali with a family near Kaba Kaba. Most families use one of two legal routes: a Second Home Visa held by one parent, or a Dependent KITAS sponsored by a spouse who already holds a work or investor permit. Neither requires living in Bali full time first, but both need paperwork ready before you move.</p><p>The Second Home Visa, KITAS index E33, lets a foreigner live in Indonesia for 5 or 10 years without a local sponsor, according to <a href="https://emerhub.com/indonesia/indonesian-second-home-visa/" data-external="true">Emerhub's guide to the visa</a>. It is non-working, and the financial bar is real: within 90 days of arrival you must show a deposit of at least USD 130,000 in a state-owned Indonesian bank, or own Indonesian property worth at least USD 1,000,000. A spouse and children under 18 can be added as dependents on the same application, which is the route most off-plan buyers use once their unit is registered.</p><p>If only one parent qualifies on income or investment grounds, for example through a PT PMA, the rest of the family typically joins on a Dependent KITAS instead. <a href="https://www.cekindo.com/blog/dependent-visa-indonesia" data-external="true">Cekindo's guide to the dependent visa</a> notes the sponsor must hold a valid KITAS or KITAP and show sufficient financial capability, and the dependent permit is valid for 6 to 12 months, renewed in line with the sponsor's own permit. Applications for either route run through the <a href="https://evisa.imigrasi.go.id" data-external="true">official Indonesian e-Visa portal</a>.</p><p>Daily life near Kaba Kaba then covers the basics families ask about. <a href="https://growinkedungu.com/" data-external="true">Grow International School</a> in Kedungu runs a Cambridge curriculum about 10 minutes away, and <a href="https://www.nuanu.com" data-external="true">ProEd Global School at Nuanu</a> is a second option 10 to 15 minutes out. Our <a href="/blog/schools-family">guide to schools and healthcare near Kaba Kaba</a> covers both in more detail.</p><p>For healthcare, Kasih Ibu Hospital in Tabanan is 15 to 20 minutes away for everyday care, while <a href="https://www.bimcbali.com" data-external="true">BIMC Hospital</a> in Kuta, with English-speaking staff and a 24 hour emergency room, is closer to 45 to 50 minutes. Day-to-day costs away from beachfront Canggu tend to run lower, tracking local Tabanan prices rather than tourist-strip ones, though that is a pattern, not a fixed number. This is general information, not immigration, legal or tax advice. Confirm current visa requirements with a licensed Indonesian immigration agent, and see our <a href="/blog/tax-for-foreign-property-owners-bali">rental income tax guide</a> if you plan to rent out the property.</p>`,
    venues: [
      { name: "Grow International School", distance: "10 min", coords: "-8.5900,115.1150", url: "https://growinkedungu.com/" },
      { name: "Nuanu / ProEd", distance: "10-15 min", coords: "-8.5950,115.1100", url: "https://www.nuanu.com" },
      { name: "Kasih Ibu Hospital", distance: "15-20 min", coords: "-8.5400,115.1700", url: "https://maps.google.com/?q=Kasih+Ibu+Hospital+Tabanan" },
      { name: "BIMC Hospital Kuta", distance: "45-50 min", coords: "-8.7210,115.1730", url: "https://www.bimcbali.com" },
    ],
    citations: [
      { label: "Emerhub: Indonesia Second Home Visa, Requirements and Application Process", url: "https://emerhub.com/indonesia/indonesian-second-home-visa/" },
      { label: "Cekindo: Dependent Visa Indonesia, 5 Things You Should Know", url: "https://www.cekindo.com/blog/dependent-visa-indonesia" },
      { label: "Official Indonesian e-Visa portal (Direktorat Jenderal Imigrasi)", url: "https://evisa.imigrasi.go.id" },
      { label: "Grow International School (official site)", url: "https://growinkedungu.com/" },
      { label: "Nuanu Creative City (official site)", url: "https://www.nuanu.com" },
      { label: "BIMC Hospital (official site)", url: "https://www.bimcbali.com" },
    ],
    gallery: [
      { url: "/blog/family-pool-tropical-villa.webp", alt: "Family with children relaxing by a pool at a tropical villa in Bali", credit: "Atlantic Ambience / Pexels", sourceUrl: "https://www.pexels.com/photo/11266606/" },
      { url: "/blog/international-school-art-class.webp", alt: "Children in an arts and crafts class at an international school", credit: "Yan Krukau / Pexels", sourceUrl: "https://www.pexels.com/photo/8612983/" },
      { url: "/blog/family-unpacking-moving-boxes.webp", alt: "Family unpacking moving boxes after relocating to a new home", credit: "cottonbro studio / Pexels", sourceUrl: "https://www.pexels.com/photo/family-unpacking-after-moving-4569340/" },
    ],
    faq: [
      {
        question: "Can you relocate to Bali with a family near Kaba Kaba?",
        answer:
          "Yes. Most families use a Second Home Visa, which covers a spouse and children under 18 as dependents, or a Dependent KITAS sponsored by a parent who already holds a work or investor permit.",
      },
      {
        question: "What international schools are near Kaba Kaba?",
        answer:
          "Grow International School in Kedungu is about 10 minutes away on a Cambridge curriculum, and ProEd Global School at Nuanu is a second option 10 to 15 minutes out.",
      },
      {
        question: "What is healthcare like near Tabanan?",
        answer:
          "Kasih Ibu Hospital in Tabanan covers everyday care 15 to 20 minutes from Kaba Kaba. For more complex needs, BIMC Hospital in Kuta has English-speaking staff and a 24 hour emergency room, about 45 to 50 minutes away.",
      },
      {
        question: "What does it cost to live near Canggu?",
        answer:
          "Day-to-day costs away from beachfront Canggu tend to run lower, since rent and dining follow local Tabanan prices rather than tourist-strip ones. That is a general pattern, not a fixed figure, and it depends on the household.",
      },
    ],
  },
  {
    slug: "why-buy-off-plan-bali",
    title: "Why Buy Off-Plan Instead of a Finished Villa in Bali?",
    category: "investment",
    imageUrl: "/blog/villa-frame-construction-tropical.webp",
    sortOrder: 19,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-06-30",
    layoutVariant: "qa",
    metaDescription:
      "Why buy off-plan instead of a finished villa in Bali? Lower entry price, staged payments and a customization window are the main reasons foreign buyers choose off-plan.",
    body: `<p>Off-plan costs less than a finished villa because you are buying future delivery, not a turnkey asset. Developers price early units below projected completion value to fund construction and attract buyers who take on the build timeline. A foreign buyer who signs at an early stage locks in today's pricing rather than paying the post-completion market rate for the same villa.</p><p>Payments are staged. Instead of moving the full purchase amount in a single wire, you contribute in tranches tied to verified construction milestones: a reservation deposit, then a payment at foundation, another at structural frame, and the balance at handover. That keeps more capital available in your home market between transfers, which matters when a US or UAE buyer is also managing other assets while the Bali unit is under construction. <a href="https://www.exotiqproperty.com/blog/buying-off-plan-property-in-bali" data-external="true">Exotiq Property's guide to buying off-plan in Bali</a> notes that construction-linked plans, where each tranche is tied to a verified milestone rather than a calendar date, give buyers more protection if the build slows.</p><p>A third factor is customization. At an early off-plan stage, buyers often have input on finishes and fixtures. A finished villa comes as-is.</p><p>The risks are real. Construction can run late. A developer running on thin cash flow can stall. Indonesian law sets a floor: under Article 10(1) of <a href="https://peraturan.bpk.go.id/Details/128152/permen-pupr-no-11prtm2019-tahun-2019" data-external="true">Permen PUPR No. 11/PRT/M/2019</a>, the binding pre-sale agreement, the PPJB, cannot be signed until physical construction has reached at least 20 percent completion, the developer holds clear land title and a building permit (PBG) is already in hand. That threshold means the project is not purely on paper when you commit, though it is still well short of handover. Staging your payments against verified progress, confirmed by a licensed Indonesian notary, is the main additional protection.</p><p>A finished villa removes build risk entirely and can generate rental income from day one. The right choice depends on your timeline and how much risk you are prepared to carry while construction runs. Ownership structures for a foreign buyer are covered in our <a href="/blog/foreigners-buy-property-bali">guide for foreign buyers</a>, and the full remote purchase process in our <a href="/blog/buy-bali-off-plan-property-remotely">guide to buying off-plan remotely</a>. This is general information and not financial, legal or tax advice.</p>`,
    venues: [],
    citations: [
      { label: "Permen PUPR No. 11/PRT/M/2019: Sistem Perjanjian Pendahuluan Jual Beli Rumah", url: "https://peraturan.bpk.go.id/Details/128152/permen-pupr-no-11prtm2019-tahun-2019" },
      { label: "Exotiq Property: Buying Off Plan Property in Bali", url: "https://www.exotiqproperty.com/blog/buying-off-plan-property-in-bali" },
    ],
    heroImage: "/blog/villa-frame-construction-tropical.webp",
    gallery: [
      { url: "/blog/construction-workers-villa-scaffolding.webp", alt: "Construction workers on scaffolding at a villa building site with palm trees", credit: "Pavel Khlyatunov / Pexels", sourceUrl: "https://www.pexels.com/photo/14989326/" },
      { url: "/blog/modern-white-villa-exterior.webp", alt: "Completed contemporary white villa exterior surrounded by lush tropical greenery", credit: "Gustavo Galeano Maz / Pexels", sourceUrl: "https://www.pexels.com/photo/7501130/" },
    ],
    faq: [
      {
        question: "What are the risks of buying off-plan in Bali?",
        answer:
          "Build delays and developer cash-flow problems are the main ones. Specification changes or quality cuts during construction are a related concern. Mitigate by requiring the PPJB only after the legal 20 percent construction threshold is met under Permen PUPR No. 11/PRT/M/2019, staging payments against verified milestones and using a licensed Indonesian notary throughout.",
      },
      {
        question: "How much cheaper is off-plan than completed property in Bali?",
        answer:
          "There is no single fixed discount. Developers price early off-plan units below their projected post-completion market value to fund construction and attract early buyers, and that gap narrows as construction progresses. The actual saving depends on the project, developer and market conditions. This is general information, not financial advice.",
      },
      {
        question: "What protections exist for off-plan buyers in Bali?",
        answer:
          "Under Article 10(1) of Permen PUPR No. 11/PRT/M/2019, a developer cannot sign the binding pre-sale agreement (PPJB) until physical construction has reached at least 20 percent completion, with clear land title and a building permit (PBG) in hand. The PPJB must fix price, payment schedule and delivery date and set penalties for late delivery. Staging payments against verified construction progress adds further protection.",
      },
    ],
  },
  {
    slug: "pt-pma-setup-bali-property",
    title: "How to Set Up a PT PMA to Buy Bali Property",
    category: "investment",
    imageUrl: "/blog/pt-pma-company-stamp-registration.webp",
    sortOrder: 21,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-07-02",
    layoutVariant: "qa",
    metaDescription:
      "How to set up a PT PMA to buy Bali property as a foreigner: IDR 2.5 billion paid-up capital, 4 to 6 weeks via the OSS system, HGB title for up to 80 years.",
    body: `<p>A PT PMA (Perseroan Terbatas Penanaman Modal Asing) is the company structure that lets a foreign buyer hold freehold-equivalent property title in Bali. Registration runs through Indonesia's <a href="https://oss.go.id" data-external="true">Online Single Submission (OSS) system</a> and the core incorporation typically takes 4 to 6 weeks. A licensed Indonesian notary and incorporation firm can handle every step under your Power of Attorney, so no visit to Indonesia is required at any stage.</p><p>The minimum paid-up capital under BKPM Regulation No. 5 of 2025 is IDR 2.5 billion, around USD 150,000, reduced from the previous IDR 10 billion floor. The company must also carry a total investment plan exceeding IDR 10 billion per business code, though for a property company the value of land and buildings counts toward that figure. You need at least two shareholders, foreign individuals qualify, one director and one commissioner, plus a registered business address in Indonesia in the province where the company operates.</p><p>The setup follows a fixed sequence. Your notary reserves the company name and drafts the Deed of Establishment, which your attorney signs under Power of Attorney if you are abroad. The deed goes to the Ministry of Law for approval, then the <a href="https://oss.go.id" data-external="true">OSS portal</a> issues a Business Identification Number (NIB) and sector licenses. The company opens a local bank account and deposits the paid-up capital. After that, it applies to the National Land Agency (BPN) for Hak Guna Bangunan (HGB). Under <a href="https://peraturan.bpk.go.id/Home/Details/161848/pp-no-18-tahun-2021" data-external="true">Government Regulation 18 of 2021</a>, HGB runs for an initial 30 years, extendable by 20, then renewable for a further 30, for up to 80 years in total.</p><p>Annual compliance covers corporate tax returns and quarterly LKPM investment reports filed with BKPM. A PT PMA renting out a Bali villa also needs a sector license under KBLI 55193 before taking bookings, a process covered in our <a href="/blog/rental-yield-tabanan-bali">rental yield guide</a>. Professional fees and ongoing compliance costs depend on the adviser and the company's scope, so get written quotes from a licensed incorporation firm before you commit. The freehold versus leasehold comparison is in our <a href="/blog/freehold-vs-leasehold-bali">freehold vs leasehold guide</a>, and all foreign buyer ownership options are in our <a href="/blog/foreigners-buy-property-bali">guide for foreign buyers</a>. This is general information, not legal, tax or company-formation advice. Confirm the current rules with a licensed Indonesian notary (PPAT) and the OMA Townhouse team before you start the setup.</p>`,
    venues: [],
    heroImage: "/blog/pt-pma-company-stamp-registration.webp",
    gallery: [
      {
        url: "/blog/corporate-contract-signing-office.webp",
        alt: "Business professional signing a corporate contract at an office desk",
        credit: "Kampus Production / Pexels",
        sourceUrl: "https://www.pexels.com/photo/8730015/",
      },
      {
        url: "/blog/tropical-villa-lush-greenery.webp",
        alt: "White tropical villa set among lush greenery and palm trees in Bali",
        credit: "KSU Eli Studio / Pexels",
        sourceUrl: "https://www.pexels.com/photo/8681218/",
      },
    ],
    citations: [
      { label: "Indonesia OSS (Online Single Submission) company registration portal", url: "https://oss.go.id" },
      { label: "Government Regulation PP No. 18 of 2021 (Hak Pengelolaan, Hak Atas Tanah)", url: "https://peraturan.bpk.go.id/Home/Details/161848/pp-no-18-tahun-2021" },
      { label: "Cekindo: PT PMA Minimum Capital in Indonesia (2026)", url: "https://www.cekindo.com/blog/minimum-capital-investment-in-indonesia" },
      { label: "ILA Global Consulting: Setting Up a PT PMA in Indonesia", url: "https://ilaglobalconsulting.com/setting-up-pt-pma-indonesia/" },
    ],
    faq: [
      {
        question: "How long does it take to set up a PT PMA in Indonesia?",
        answer:
          "The core incorporation typically takes 4 to 6 weeks through the OSS system, covering name reservation, Deed of Establishment, Ministry of Law approval and NIB issuance. Opening a bank account and depositing the paid-up capital can add a further 2 to 4 weeks, so the company is usually fully operational within 6 to 10 weeks of engagement.",
      },
      {
        question: "How much does a PT PMA cost to set up and maintain?",
        answer:
          "Setup costs include the minimum paid-up capital of IDR 2.5 billion (around USD 150,000) plus professional fees paid to a notary and incorporation firm. Annual compliance, covering tax filings, bookkeeping and quarterly LKPM reports to BKPM, is an ongoing cost on top of that. Get written quotes from a licensed Indonesian incorporation firm for current fee ranges. This is general information, not financial or legal advice.",
      },
      {
        question: "Do I need to be in Indonesia to set up a PT PMA?",
        answer:
          "No. The full registration process can be handled remotely through a licensed Indonesian notary acting under a notarised, apostilled Power of Attorney. Indonesia joined the Hague Apostille Convention on 4 June 2022, replacing the older embassy legalisation chain with a single apostille from your home country. The remote signing process is the same as for buying off-plan property remotely.",
      },
    ],
  },
  {
    slug: "bali-property-exit-strategy",
    title: "Bali Property Exit Strategy for Foreign Investors",
    category: "investment",
    imageUrl: "/blog/property-sold-sign-realtor.webp",
    sortOrder: 20,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-07-01",
    layoutVariant: "qa",
    metaDescription:
      "How do you exit a Bali property investment? Leasehold assignment or PT PMA share sale are the two main routes, each with different tax rates and timelines.",
    body: `<p>Yes, you can sell a Bali property investment as a foreign buyer, and the process follows an established legal path. The route depends on how you hold the asset. A leasehold holder assigns their lease rights to a new buyer. A PT PMA holder can either transfer the company shares or sell the property out of the company. Each route carries different tax treatment and a different timeline.</p><p>A Hak Sewa (leasehold) gives you the right to use a property for a fixed term. When you sell before that term ends, a licensed Indonesian notary (PPAT) drafts an assignment deed and the new buyer steps into your position for the remaining years. Most lease contracts require the original Indonesian landowner's written consent to the assignment, so check your contract before you list. On the seller's side, <a href="https://peraturan.bpk.go.id/Details/5755/pp-no-34-tahun-2016" data-external="true">Government Regulation PP No. 34 of 2016</a> sets a final income tax (PPh Final) of 2.5 percent of the gross transaction value, paid before the notary can execute the deed. The buyer pays BPHTB, the land and building acquisition duty, at 5 percent. Holding an Indonesian tax number (NPWP) before you sell matters: without one, a higher withholding rate can apply to a foreign seller under Article 26 of the income tax law.</p><p>If the property sits inside a PT PMA company, the quickest exit is usually a company share sale. The buyer acquires your PT PMA shares and with them the property title, without any fresh title registration at BPN. For a non-resident seller, <a href="https://www.pajak.go.id/en/income-tax-article-26-income-tax-foreign-taxpayers" data-external="true">Article 26 withholding tax</a> applies to the sale proceeds at up to 20 percent; that rate may be reduced if your home country has a tax treaty with Indonesia and you present a Certificate of Domicile. Both the US and the UAE have tax treaties with Indonesia. The actual rate on a private company share sale depends on how Indonesian tax authorities treat the gain and should be confirmed with a qualified Indonesian tax adviser before you close. Share transfers typically complete in 2 to 4 months.</p><p>The alternative PT PMA exit is to sell the property itself out of the company. The PT PMA as seller pays PPh Final at 2.5 percent under PP No. 34/2016. The buyer pays BPHTB at 5 percent, a fresh title registers at BPN and a new land certificate issues. This takes 4 to 6 months and costs more in transaction taxes, but delivers a clean property transfer. You will need to wind down or repurpose the PT PMA company separately afterward.</p><p>Indonesia does not impose a standalone capital gains tax on property sales. PPh Final on an asset transfer applies to the gross transaction value, not only the profit. A seller who paid USD 200,000 and sells for USD 350,000 pays 2.5 percent on USD 350,000, not just on the USD 150,000 difference. Plan for 3 to 6 months from committed buyer to funds in your home account; marketing, due diligence and tax clearance each add time. Keep your original PPJB, land certificate copy and PT PMA records on file, since a buyer will request them. Ownership structures are covered in our <a href="/blog/foreigners-buy-property-bali">guide for foreign buyers</a> and our <a href="/blog/freehold-vs-leasehold-bali">freehold vs leasehold guide</a>. This is general information and not tax, legal or financial advice; confirm your specific position with a licensed Indonesian notary and a qualified tax adviser before you sell.</p>`,
    venues: [],
    heroImage: "/blog/property-sold-sign-realtor.webp",
    gallery: [
      {
        url: "/blog/real-estate-keys-documents-desk.webp",
        alt: "Property keys on real estate documents with colourful house models, symbolising a property transfer",
        credit: "Jakub Zerdzicki / Pexels",
        sourceUrl: "https://www.pexels.com/photo/real-estate-keys-and-documents-with-house-models-34135038/",
      },
      {
        url: "/blog/agent-handing-property-key.webp",
        alt: "Real estate agent in a suit handing property keys to a buyer",
        credit: "Kampus Production / Pexels",
        sourceUrl: "https://www.pexels.com/photo/real-estate-agent-handing-house-keys-8815915/",
      },
    ],
    citations: [
      {
        label: "Government Regulation PP No. 34/2016: PPh Final on property transfers (BPK)",
        url: "https://peraturan.bpk.go.id/Details/5755/pp-no-34-tahun-2016",
      },
      {
        label: "Directorate General of Taxes: Income Tax Article 26 (non-resident withholding)",
        url: "https://www.pajak.go.id/en/income-tax-article-26-income-tax-foreign-taxpayers",
      },
      {
        label: "Exotiq Property: Selling Property in Bali in 2026",
        url: "https://www.exotiqproperty.com/blog/selling-property-in-bali-2026",
      },
    ],
    faq: [
      {
        question: "How do you assign a Bali leasehold to a new buyer?",
        answer:
          "You transfer your lease rights via a notarial assignment deed drafted by a licensed Indonesian notary (PPAT). Most lease contracts require the original Indonesian landowner's written consent first. The seller pays PPh Final at 2.5 percent of the transaction value under Government Regulation PP No. 34/2016, and the buyer pays BPHTB at 5 percent.",
      },
      {
        question: "What tax does a foreign seller pay when selling Bali property?",
        answer:
          "For a direct property asset transfer, the seller pays PPh Final at 2.5 percent of the gross transaction value under PP No. 34/2016, regardless of the profit made. The buyer pays BPHTB at 5 percent. For a PT PMA share sale, Article 26 withholding tax applies to a non-resident seller at up to 20 percent, potentially reduced under a tax treaty. This is general information, not tax advice.",
      },
      {
        question: "Is a PT PMA share transfer faster than selling the property directly?",
        answer:
          "Yes. A PT PMA share sale transfers the company and the property inside it without a fresh land title registration at BPN, typically completing in 2 to 4 months. A direct asset transfer requires a new deed registered at BPN and a new land certificate, and generally takes 4 to 6 months or more.",
      },
    ],
  },
  {
    slug: "bali-property-due-diligence-checklist",
    title: "Bali Off-Plan Property Due Diligence Checklist",
    category: "investment",
    imageUrl: "/blog/property-inspection-checklist-clipboard.webp",
    sortOrder: 22,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-07-03",
    layoutVariant: "qa",
    metaDescription:
      "What due diligence before buying off-plan in Bali? Verify the BPN land certificate, check RTRW zoning, confirm the PBG permit, and review the PPJB carefully.",
    body: `<p>Before buying off-plan property in Bali, a foreign buyer should complete five checks: verify the land certificate at BPN, confirm the zoning, see the building permit, review the PPJB, and check the developer's track record. A licensed Indonesian notary (PPAT) acting under your Power of Attorney can handle each of these remotely, so no site visit is needed before you sign.</p><p>Start with the land certificate. Ask for the original from the seller and have your PPAT cross-check it at the local <a href="https://www.atrbpn.go.id" data-external="true">Ministry of ATR/BPN</a> office. The check confirms the registered owner, the plot boundaries, and any encumbrance such as a Hak Tanggungan mortgage. Certificate type matters for a foreign buyer: only Indonesian citizens can hold Sertifikat Hak Milik (SHM, freehold). A PT PMA company holds Hak Guna Bangunan (SHGB/HGB), and a foreigner with an Indonesian residence permit can hold Hak Pakai. Legacy village tax records such as Girik or Letter C are not registered titles under Indonesian law and cannot be transferred without first converting them at BPN. A seller who can only show a Girik is a significant red flag, not a routine condition to overlook.</p><p>Next, confirm the zoning. The regency spatial plan (RTRW) and its detailed layer (RDTR) set what construction is permitted on each plot. Agricultural land bars permanent buildings entirely; tourism or residential zones allow villa development. In Tabanan, verify that the plot is not productive agricultural land covered by Bali Governor's Instruction Number 5 of 2025, which bans rice field conversion to tourism across six regencies from 2 December 2025, per <a href="https://emerhub.com/news/bali-criminalizes-rice-field-conversions/" data-external="true">Emerhub's coverage</a>. Then check the building permit. Under <a href="https://peraturan.bpk.go.id/Details/161846/pp-no-16-tahun-2021" data-external="true">PP No. 16/2021</a>, the PBG (Persetujuan Bangunan Gedung) replaced the older IMB. A developer who cannot show a PBG has not cleared the step that off-plan buyers are depending on.</p><p>The PPJB is the binding pre-sale agreement that locks in your price, payment schedule, unit specification, and delivery date. Under Article 10(1) of <a href="https://peraturan.bpk.go.id/Details/128152/permen-pupr-no-11prtm2019-tahun-2019" data-external="true">Permen PUPR No. 11/PRT/M/2019</a>, a developer cannot sign a PPJB until physical construction has reached at least 20 percent completion, the land title is clear, and the PBG is in hand. The PPJB should name both parties, describe the unit and its specification, set penalties for late delivery, and include a dispute resolution clause. Stage your payments against verified construction milestones rather than calendar dates, so each tranche is tied to confirmed progress. Finally, check the developer's track record: verify their NIB through the <a href="https://oss.go.id" data-external="true">OSS portal</a>, ask for completed project addresses, and confirm those titles are cleanly registered at BPN. A developer who presses you to pay before the PPJB legal threshold is met is a clear warning sign. Foreign buyers cannot hold SHM in any form, and nominee structures where an Indonesian national holds freehold on your behalf are not legally enforceable. The ownership routes that work are leasehold, Hak Pakai, or a PT PMA company, as covered in our <a href="/blog/foreigners-buy-property-bali">guide for foreign buyers</a>. This is general information, not legal or investment advice; have a licensed Indonesian notary review every document before you commit.</p>`,
    venues: [],
    heroImage: "/blog/property-inspection-checklist-clipboard.webp",
    gallery: [
      {
        url: "/blog/due-diligence-document-magnifying-glass.webp",
        alt: "Magnifying glass on financial documents representing property due diligence review",
        credit: "Anna Nekrashevich / Pexels",
        sourceUrl: "https://www.pexels.com/photo/magnifying-glass-on-top-of-document-6801648/",
      },
      {
        url: "/blog/off-plan-site-inspector-hardhat.webp",
        alt: "Construction site inspector in hard hat holding a clipboard at an off-plan development",
        credit: "Mikael Blomkvist / Pexels",
        sourceUrl: "https://www.pexels.com/photo/man-in-the-construction-site-holding-a-clipboard-8961004/",
      },
    ],
    citations: [
      { label: "Ministry of ATR/BPN: National Land Agency (official)", url: "https://www.atrbpn.go.id" },
      { label: "PP No. 16/2021: PBG building approval (BPK)", url: "https://peraturan.bpk.go.id/Details/161846/pp-no-16-tahun-2021" },
      { label: "Permen PUPR No. 11/PRT/M/2019: PPJB pre-sale agreement system (BPK)", url: "https://peraturan.bpk.go.id/Details/128152/permen-pupr-no-11prtm2019-tahun-2019" },
      { label: "Emerhub: Bali Criminalizes Rice Field Conversions (Governor's Instruction No. 5/2025)", url: "https://emerhub.com/news/bali-criminalizes-rice-field-conversions/" },
      { label: "Indonesia OSS portal: NIB company verification", url: "https://oss.go.id" },
    ],
    faq: [
      {
        question: "How do I check the land certificate before buying in Bali?",
        answer:
          "Ask the seller for the original land certificate and have a licensed Indonesian notary (PPAT) cross-check it at the local Ministry of ATR/BPN office. The check confirms the registered owner, the exact plot boundaries, and any encumbrance on the title. Confirm the certificate type at the same time: SHM (freehold) is reserved for Indonesian citizens, while a PT PMA holds SHGB/HGB and a foreigner with a residence permit can hold Hak Pakai.",
      },
      {
        question: "What developer track record checks matter for off-plan in Bali?",
        answer:
          "Verify the developer's NIB (Business Identification Number) via Indonesia's OSS portal. Ask for the addresses of completed projects and confirm that those titles are cleanly registered at BPN with no outstanding encumbrances. A developer who cannot produce completed project certificates, or who asks for payment before the legal PPJB threshold under Permen PUPR No. 11/PRT/M/2019 is met, is a warning sign worth taking seriously.",
      },
      {
        question: "What is a PPJB and what should it include?",
        answer:
          "A PPJB (Perjanjian Pengikatan Jual Beli) is the binding pre-sale agreement for off-plan property. Under Article 10(1) of Permen PUPR No. 11/PRT/M/2019, it can only be signed once physical construction reaches at least 20 percent completion, the developer holds a clean land certificate, and the PBG building permit is in hand. The PPJB should include both parties' identities, a full description of the unit with its specification, the purchase price and staged payment schedule, the delivery date, penalties for late delivery, and a dispute resolution clause.",
      },
    ],
  },
  {
    slug: "villa-management-bali-remote-owners",
    title: "Managing a Bali Rental Villa from Abroad",
    category: "investment",
    imageUrl: "/blog/villa-rental-pool-management.webp",
    sortOrder: 23,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-07-04",
    metaDescription:
      "Manage a Bali rental villa from the US or Dubai using a local company. Fees run 20-30% of gross; they handle staff, OTAs, and monthly reports. PT PMA required.",
    body: `<p>You manage a Bali rental villa from the US or Dubai by appointing a local villa management company. They handle the daily operations: hiring and supervising staff, setting nightly rates across <a href="https://www.airbnb.com" data-external="true">Airbnb</a>, Booking.com, and Agoda through a channel manager, responding to guest inquiries, coordinating maintenance, and sending you a monthly profit and loss report. Your role is reviewing that report, approving any significant repair, and making decisions by email or a shared owner portal.</p><p>Before you take a single booking, you need the right legal structure in place. Individual foreigners cannot hold an accommodation license under Indonesian law. Rental income from a Bali villa must flow through a PT PMA (Perseroan Terbatas Penanaman Modal Asing) company that holds the Villa license under business code KBLI 55193 and a registered business identification number (NIB) issued through <a href="https://oss.go.id" data-external="true">Indonesia's OSS portal</a>. Operating without this structure puts your listing at risk of removal from OTA platforms and exposes you to fines. The PT PMA setup is covered in more detail in the <a href="/blog/foreigners-buy-property-bali">foreign ownership guide</a>.</p><p>A full-service management contract typically runs 20 to 30 percent of gross rental revenue. That fee covers staff management, dynamic pricing across OTA channels, guest communication and check-in logistics, routine maintenance oversight, and monthly owner reporting with dashboard access. Separately, OTA platforms take their own commission of roughly 15 percent per booking. Your net after both layers is roughly 55 to 65 percent of gross before utilities and ongoing maintenance costs, a structure comparable to hiring a property manager for a US short-term rental where similar all-in costs apply.</p><p>Listing directly on Airbnb without a management company is possible once your PT PMA and NIB are active, but most absentee owners find a professional manager delivers better occupancy. Dynamic pricing tools, timely guest review management, and on-site coordination eliminate the time-zone problem. Compare that to Dubai, where owners engage RERA-licensed managers under a simpler licensing path, but the day-to-day logic is the same: appoint a local operator, agree on a fee, and review the numbers each month. This is general information, not financial or legal advice.</p>`,
    venues: [],
    heroImage: "/blog/villa-rental-pool-management.webp",
    gallery: [
      {
        url: "/blog/digital-nomad-cafe.webp",
        alt: "Remote workers on laptops in a Bali coworking cafe, illustrating remote property management",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/",
      },
      {
        url: "/blog/remote-owner-reviewing-reports.webp",
        alt: "Property owner reviewing monthly rental income reports on a laptop from a remote location",
        credit: "Karolina Grabowska / Pexels",
        sourceUrl: "https://www.pexels.com/photo/woman-using-a-laptop-4050290/",
      },
    ],
    citations: [
      {
        label: "Emerhub: Renting Out a Villa in Bali as a Foreign Investor",
        url: "https://emerhub.com/bali/renting-out-villa-in-bali/",
      },
      {
        label: "Cekindo: How to Rent a Villa in Bali Legally",
        url: "https://www.cekindo.com/blog/villa-in-bali",
      },
      {
        label: "Indonesia OSS Portal: NIB and accommodation business licensing",
        url: "https://oss.go.id",
      },
    ],
    faq: [
      {
        question: "What does a Bali villa management company do?",
        answer:
          "A villa management company handles everything an on-site owner would: hiring and supervising staff, managing OTA listings and nightly pricing, coordinating guest check-ins, resolving maintenance issues, and producing monthly financial statements. Most provide an owner portal so you can see bookings, maintenance logs, and cash flow without calling anyone.",
      },
      {
        question: "How much does Bali villa management cost?",
        answer:
          "Full-service villa management typically runs 20 to 30 percent of gross rental revenue. On top of that, OTA platforms such as Airbnb and Booking.com charge roughly 15 percent per booking. Your net after both layers is approximately 55 to 65 percent of gross before utilities and ongoing maintenance. Some companies offer tiered packages at lower percentages but exclude staff management or marketing. This is a general range, not a guarantee of any specific return.",
      },
      {
        question: "Can I list my Bali villa on Airbnb directly?",
        answer:
          "Yes, if your PT PMA company holds the Villa license (KBLI 55193) and a valid NIB registered through Indonesia's OSS portal. Without a PT PMA, a foreigner cannot legally hold the accommodation license required to take bookings on OTA platforms. Most remote owners appoint a management company to handle the listing because professional dynamic pricing and on-site guest coordination produce higher occupancy than self-management from overseas.",
      },
    ],
  },
  {
    slug: "bali-visa-property-owner-investor",
    title: "What Visa Do I Need to Live in Bali as a Property Owner?",
    category: "lifestyle",
    imageUrl: "/blog/bali-second-home-visa-passport-stamps.webp",
    sortOrder: 24,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-07-05",
    layoutVariant: "qa",
    metaDescription:
      "What visa do you need to live in Bali as a property owner? Buying alone does not give you a visa. The Second Home Visa E33 gives 5 or 10 year residency.",
    body: `<p>Buying a Bali villa does not automatically give you a visa. A leasehold or PT PMA property can be owned and rented out as an absentee investor, visiting on a standard tourist visa, without an Indonesian stay permit. The visa question becomes relevant when you want to live in Bali long-term. The main route for a property owner in that position is the Second Home Visa, index E33, which gives 5 or 10 years of residency without a local employer, a local sponsor or any minimum age requirement.</p><p>The E33 is established under Directorate General of Immigration Circular Letter IMI-0820.GR.01.01 of 2022 and applications go through <a href="https://evisa.imigrasi.go.id" data-external="true">Indonesia's official e-visa portal</a>. To qualify, you must show financial capacity within 90 days of the stay permit being issued: either an IDR 2 billion deposit (approximately USD 130,000) in a state-owned Indonesian bank such as Bank Mandiri, BNI or BRI, or ownership of Indonesian property worth at least USD 1,000,000. Most buyers at typical off-plan villa price points use the deposit route, since the property value threshold sits well above starting prices in the Kaba Kaba market. The visa does not allow local work or Indonesian income sources; remote income from an employer or business based abroad is treated separately. Your spouse, children and parents can join as dependents on the same application without providing a separate IDR 2 billion deposit.</p><p>A PT PMA company structure opens a second permit route. A shareholder who holds a minimum personal shareholding of IDR 10 billion inside the PT PMA can apply for an Investor KITAS, index E28A. That IDR 10 billion shareholding bar sits higher than, and separate from, the IDR 2.5 billion minimum paid-up capital required to incorporate the PT PMA itself, so the Second Home Visa deposit route tends to be simpler for most buyers. PT PMA setup details are in our <a href="/blog/pt-pma-setup-bali-property">PT PMA guide</a>.</p><p>One practical link between visa status and ownership structure: Hak Pakai, the right-to-use title a foreign individual can hold directly in their own name, requires a valid Indonesian stay permit. Leasehold (Hak Sewa) and PT PMA freehold do not carry that requirement, which is why most absentee investors use one of those two structures. After three continuous years on an E33, the holder can apply for a KITAP, Indonesia's permanent stay permit, which has no fixed-term renewal. Ownership routes are in our <a href="/blog/foreigners-buy-property-bali">guide for foreign buyers</a> and our <a href="/blog/freehold-vs-leasehold-bali">freehold vs leasehold guide</a>. This is general information, not immigration or legal advice; confirm current requirements with a licensed Indonesian immigration agent and the OMA Townhouse team before you apply.</p>`,
    venues: [],
    heroImage: "/blog/bali-second-home-visa-passport-stamps.webp",
    gallery: [
      {
        url: "/blog/travel-documents-passport-visa-application.webp",
        alt: "Passport and travel documents on a fabric surface representing a visa application",
        credit: "Jakub Zerdzicki / Pexels",
        sourceUrl: "https://www.pexels.com/photo/32060712/",
      },
      {
        url: "/blog/bali-resort-terrace-outdoor-living.webp",
        alt: "Outdoor terrace with wicker seating at a Bali-style resort showing the day-to-day lifestyle for long-stay residents",
        credit: "Kevin Yung / Pexels",
        sourceUrl: "https://www.pexels.com/photo/34811443/",
      },
    ],
    citations: [
      {
        label: "Directorate General of Immigration: E33 Visa Rumah Kedua (official)",
        url: "https://www.imigrasi.go.id/wna/permohonan-visa-republik-indonesia/e33-visa-rumah-kedua",
      },
      {
        label: "Indonesia Official e-Visa portal (Direktorat Jenderal Imigrasi)",
        url: "https://evisa.imigrasi.go.id",
      },
      {
        label: "Emerhub: Indonesia Second Home Visa, Requirements and Application Process",
        url: "https://emerhub.com/indonesia/indonesian-second-home-visa/",
      },
      {
        label: "ILA Global Consulting: Setting Up a PT PMA in Indonesia",
        url: "https://ilaglobalconsulting.com/setting-up-pt-pma-indonesia/",
      },
    ],
    faq: [
      {
        question: "Can I get a Bali visa by buying property?",
        answer:
          "Not automatically. Buying a villa does not trigger a visa. The Second Home Visa (E33) has two financial routes: an IDR 2 billion deposit (approximately USD 130,000) in a state-owned Indonesian bank, or ownership of Indonesian property worth at least USD 1,000,000. Most buyers at typical off-plan Bali prices use the deposit route, since the property value threshold is above starting prices in the Kaba Kaba market.",
      },
      {
        question: "What is the Bali Second Home Visa and who qualifies?",
        answer:
          "The Second Home Visa, index E33, is a stay permit for foreigners who want to live in Indonesia for 5 or 10 years without working there locally. You qualify by showing either an IDR 2 billion bank deposit or USD 1 million in Indonesian property within 90 days of the permit being issued. A spouse, children and parents can join as dependents without a separate deposit. Applications go through Indonesia's official e-visa portal.",
      },
      {
        question: "Do I need a visa to rent out my Bali property?",
        answer:
          "No. A stay permit is not required to own or rent out a Bali villa as an absentee investor. The rental structure must still be legal: a PT PMA company holding the accommodation license under KBLI 55193, with a valid NIB from Indonesia's OSS portal. You can manage the rental remotely without holding an Indonesian visa and visit on a standard tourist entry.",
      },
    ],
  },
  {
    slug: "bali-property-financing-foreigners",
    title: "Can Foreigners Get Financing to Buy Bali Property?",
    category: "investment",
    imageUrl: null,
    sortOrder: 25,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-07-06",
    layoutVariant: "qa",
    metaDescription:
      "Bali property financing for foreigners: an Indonesian KPR mortgage requires KITAS. Most off-plan buyers use a developer payment plan instead.",
    body: `<p>Most foreign buyers fund a Bali property purchase through one of three routes: a developer payment plan, funds from their home market, or an Indonesian bank loan. For off-plan buyers the developer plan is the most common, because it requires no Indonesian residence permit and no local credit check. An Indonesian bank mortgage is possible, but the conditions rule it out for most absentee investors.</p><p>Indonesian bank mortgages, known as KPR, are available to foreign nationals who hold a valid KITAS or KITAP, the Indonesian temporary or permanent stay permit. The property must hold HGB title under a PT PMA company, since under <a href="https://peraturan.bpk.go.id/Home/Details/161848/pp-no-18-tahun-2021" data-external="true">ATR/BPN Ministerial Regulation 18 of 2021</a>, leasehold cannot be registered as bank collateral. The unit must be ready to occupy. In June 2025, <a href="https://www.thejakartapost.com/adv/2025/06/04/permata-bank-offers-new-foreign-mortgage-program-for-jakarta-property-buyers.html" data-external="true">Permata Bank launched Indonesia's first dedicated foreigner mortgage program</a>, the KPR iB IMBT WNA, offering up to 60 percent loan-to-value on properties worth at least IDR 2 billion, with a minimum monthly income of IDR 25 million and a loan tenor of 3 to 10 years. J Trust Bank, backed by a Japanese financial group, also offers KPR to foreign residents with KITAS. Across both products, expect a 30 to 40 percent down payment. Off-plan units under construction are excluded because there is no completed HGB title to register as collateral during the build.</p><p>Developer payment plans fill that gap for off-plan buyers. A deposit of roughly 10 to 30 percent secures the unit, with the balance paid in stages tied to verified construction milestones: foundation, structural frame, roofing and handover. The plan runs interest-free over 12 to 24 months, as <a href="https://www.exotiqproperty.com/blog/buying-off-plan-property-in-bali" data-external="true">Exotiq Property's off-plan guide</a> explains. No KITAS, bank credit history or Indonesian tax number is required, which is why most foreign off-plan buyers in Bali use this route.</p><p>If you prefer a lump-sum wire from your home country, all Indonesian property transactions settle in rupiah under Bank Indonesia Regulation 17/3/PBI/2015, covered in our <a href="/blog/buy-bali-off-plan-property-remotely">guide to buying off-plan remotely</a>. US-based buyers sometimes draw on a HELOC or cash-out refinance on US property and wire the proceeds to Indonesia, where the bank converts to IDR. UAE-based buyers typically transfer cash directly. In both cases, keep your PPJB and source-of-funds documentation on hand for the receiving bank. Ownership structures are in our <a href="/blog/foreigners-buy-property-bali">guide for foreign buyers</a>. This is general information, not financial, legal or tax advice; confirm your financing options with a licensed Indonesian notary and the OMA Townhouse team before you commit.</p>`,
    venues: [],
    heroImage: "/blog/mortgage-loan-rates-meeting.webp",
    gallery: [
      {
        url: "/blog/real-estate-floor-plan-banknotes.webp",
        alt: "Property agent holding banknotes over an off-plan floor plan, representing a developer payment plan for a Bali villa",
        credit: "Pavel Danilyuk / Pexels",
        sourceUrl: "https://www.pexels.com/photo/7937704/",
      },
      {
        url: "/blog/currency-exchange-usd-bank.webp",
        alt: "Hands exchanging US dollars and local currency at a bank counter, representing an international funds transfer for a Bali property purchase",
        credit: "audy-of-course / Pexels",
        sourceUrl: "https://www.pexels.com/photo/18804128/",
      },
    ],
    citations: [
      {
        label: "Ministry of ATR/BPN Regulation 18 of 2021 (land rights and collateral rules)",
        url: "https://peraturan.bpk.go.id/Home/Details/161848/pp-no-18-tahun-2021",
      },
      {
        label: "The Jakarta Post: Permata Bank launches first foreigner mortgage program in Indonesia (June 2025)",
        url: "https://www.thejakartapost.com/adv/2025/06/04/permata-bank-offers-new-foreign-mortgage-program-for-jakarta-property-buyers.html",
      },
      {
        label: "ILA Global Consulting: How to Get a Loan as a Foreigner in Indonesia and Bali",
        url: "https://ilaglobalconsulting.com/how-to-get-a-loan-as-foreigner-in-indonesia-and-bali/",
      },
      {
        label: "Exotiq Property: Buying Off Plan Property in Bali",
        url: "https://www.exotiqproperty.com/blog/buying-off-plan-property-in-bali",
      },
    ],
    faq: [
      {
        question: "Can I get an Indonesian bank loan as a foreigner?",
        answer:
          "Yes, if you hold a valid KITAS or KITAP and the property carries HGB title under a PT PMA. Banks including Permata Bank, which launched a dedicated foreigner mortgage program in June 2025, and J Trust Bank offer KPR to foreign residents. Expect a 30 to 40 percent down payment. Off-plan units under construction do not qualify as collateral because there is no completed HGB title to register during the build.",
      },
      {
        question: "What developer financing options exist for Bali off-plan?",
        answer:
          "A construction-linked payment plan is standard: a deposit of 10 to 30 percent secures the unit, with the balance paid in interest-free stages at foundation, structural frame, roofing and handover. The plan typically spans 12 to 24 months and requires no KITAS, bank credit history or Indonesian tax number. This is the route most foreign off-plan buyers in Bali use.",
      },
      {
        question: "Can I use a home equity loan from the US to buy Bali property?",
        answer:
          "Yes. A HELOC or cash-out refinance on US property gives you a lump sum that you can wire to Indonesia, where it converts to IDR as required by Bank Indonesia Regulation 17/3/PBI/2015. There is no Indonesian restriction on the source of funds as long as the transaction settles in rupiah and you keep documentation of the underlying property purchase. This is general information, not financial advice.",
      },
    ],
  },
  {
    slug: "bali-vs-thailand-property-investment",
    title: "Bali vs Thailand Property for Foreign Investors",
    category: "investment",
    imageUrl: null,
    sortOrder: 26,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-07-07",
    layoutVariant: "qa",
    metaDescription:
      "Bali vs Thailand property investment: Thailand allows condo freehold within a 49% quota; Bali uses leasehold or PT PMA. Compare ownership, yields and rental tax.",
    heroImage: "/blog/phuket-island-beach-aerial.webp",
    body: `<p>For a foreign investor comparing Bali and Thailand, the first question is usually ownership, and the answer splits by property type. In Thailand, buying a condominium in your own name is straightforward: Section 19(2) of Thailand's Condominium Act B.E. 2522 (1979) allows foreign nationals to hold freehold title on condo units, provided total foreign-held floor area in the building stays within 49 percent of saleable space. That Chanote title deed registers in your name at the Thai Land Office. For a villa or any landed property in Thailand, the legal ceiling is a 30-year registered leasehold under the Thai Civil and Commercial Code, with renewals left as a contractual promise rather than a statutory right. Nominee company structures that were historically used to work around this have faced active prosecution in Thailand since 2024, with criminal penalties under the Land Code.</p><p>Bali does not offer direct individual freehold, but the villa holding structure extends further. A PT PMA company holds Hak Guna Bangunan (HGB) for up to 80 years under <a href="https://peraturan.bpk.go.id/Home/Details/161848/pp-no-18-tahun-2021" data-external="true">Government Regulation 18 of 2021</a>: an initial 30 years, extendable by 20, then renewable for 30. Company formation requires a minimum paid-up capital of IDR 2.5 billion, around USD 150,000, under BKPM Regulation 5 of 2025. For a buyer who wants a simpler entry, Bali leasehold (Hak Sewa) is available to any foreigner without a residence permit, and is commonly structured at 25 to 40 years per term with an extension clause built in. Ownership routes are covered fully in our <a href="/blog/freehold-vs-leasehold-bali">freehold vs leasehold guide</a>.</p><p>On yields, the two markets land in an overlapping published range, though the data sources differ. <a href="https://www.colliers.com/en-id/research/colliers-quarterly-property-market-report-q1-2026-bali-hotel" data-external="true">Colliers' Q1 2026 Bali Hotel report</a> puts Bali gross villa yields at roughly 4.4 to 6.9 percent. <a href="https://www.colliers.com/en-th/research/phuket-residential-report-2025_2026" data-external="true">Colliers' Phuket Residential Report 2025-2026</a> and Savills Thailand both cite 5 to 8 percent gross for managed villas in Phuket's west coast corridor. Both figures are before management fees, which typically run 20 to 30 percent of revenue in either market, local taxes, and operating costs. Treat them as a range, not a promise. This is not financial advice.</p><p>Rental tax is one area where Thailand holds a marginal advantage for a non-resident. A non-resident landlord in Thailand pays 15 percent withholding on gross rental income, and both the US-Thailand and UAE-Thailand double tax agreements can reduce or credit that charge, according to <a href="https://www.hlbthai.com/thai-rental-properties-and-personal-income-tax-2/" data-external="true">HLB Thailand</a>. Indonesia's PPh 26 charges a non-resident individual 20 percent of gross rental income. A PT PMA company pays 22 percent corporate income tax on net profit instead, with dividends then subject to a further 20 percent withholding, though Indonesia has double tax treaties with both the US and UAE. The full Bali rental tax picture is in our <a href="/blog/tax-for-foreign-property-owners-bali">tax guide</a>.</p><p>A supply-side difference matters if you are looking at Tabanan specifically. Bali's Governor's Instruction Number 5 of 2025, in force from December 2, 2025, bans the conversion of productive rice fields to tourism use across six regencies including Tabanan, per <a href="https://emerhub.com/news/bali-criminalizes-rice-field-conversions/" data-external="true">Emerhub's coverage</a>. Phuket has no equivalent restriction and continues to absorb substantial new condominium supply, which has pressured yields in oversupplied corridors.</p><p>What the two markets offer is a different buyer profile, not a universal winner. Thailand's condo route delivers the simplest foreign freehold path for a buyer who wants a Chanote deed in their own name with no company formation required. Bali's PT PMA route gives a villa investor a longer statutory holding period and an off-plan entry price in emerging areas like Tabanan, in exchange for company setup and annual compliance costs. A US or UAE buyer with a preference for a private pool villa over a longer holding period tends to weigh those two variables against each other and decide based on budget and how much company overhead they are willing to manage. This is general information, not financial, legal, or tax advice. Confirm current ownership rules and licensing requirements with a qualified adviser in whichever market you buy. Foreign ownership and PT PMA details are in our <a href="/blog/foreigners-buy-property-bali">guide for foreign buyers</a>.</p>`,
    venues: [],
    gallery: [
      {
        url: "/blog/phuket-island-beach-aerial.webp",
        alt: "Aerial view of Koh Khai Nai island in Phuket, Thailand, with turquoise water and a sandy beach reached by a floating pier",
        credit: "Aykut Ekinci / Pexels",
        sourceUrl: "https://www.pexels.com/photo/aerial-view-with-drone-koh-khai-nai-island-phuket-thailand-beautiful-tropical-island-with-white-sand-beach-and-turquoise-clear-water-17422289/",
      },
      {
        url: "/blog/thailand-villa-sunset-property.webp",
        alt: "Villa property in Thailand at sunset, with a formal garden, tall trees and mountain views in the background",
        credit: "Optical Chemist / Pexels",
        sourceUrl: "https://www.pexels.com/photo/charming-tuscan-style-villa-at-sunset-in-thailand-31999010/",
      },
      {
        url: "/blog/phuket-coast-development-aerial.webp",
        alt: "Aerial view of Phuket's developed west coast hillside, showing the density of resort and villa construction along the bay",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/aerial-view-of-phuket-coast-in-thailand-12358328/",
      },
    ],
    citations: [
      {
        label: "Colliers Phuket Residential Report 2025-2026",
        url: "https://www.colliers.com/en-th/research/phuket-residential-report-2025_2026",
      },
      {
        label: "Colliers Quarterly Property Market Report Q1 2026 Bali Hotel",
        url: "https://www.colliers.com/en-id/research/colliers-quarterly-property-market-report-q1-2026-bali-hotel",
      },
      {
        label: "Savills Thailand: Foreign Buyer's Complete Guide to Thai Property Law (2025 Edition)",
        url: "https://www.savills.co.th/blog/article/225735/singapore-articles/the-foreign-buyer-s-complete-guide-to-thai-property-law-(2025-edition).aspx",
      },
      {
        label: "HLB Thailand: Thai Rental Properties and Personal Income Tax",
        url: "https://www.hlbthai.com/thai-rental-properties-and-personal-income-tax-2/",
      },
      {
        label: "Government Regulation PP No. 18 of 2021 (Hak Pengelolaan, Hak Atas Tanah)",
        url: "https://peraturan.bpk.go.id/Home/Details/161848/pp-no-18-tahun-2021",
      },
      {
        label: "Emerhub: Bali Criminalizes Rice Field Conversions (Governor's Instruction No. 5/2025)",
        url: "https://emerhub.com/news/bali-criminalizes-rice-field-conversions/",
      },
    ],
    faq: [
      {
        question: "Can foreigners own property in Thailand more easily than Bali?",
        answer:
          "For condominiums, yes. Thailand's Condominium Act B.E. 2522 lets a foreigner hold freehold on a condo unit within the 49 percent foreign quota per building, with the title deed registering in their own name. For villas and landed property, Thailand's legal ceiling is a 30-year leasehold with no statutory renewal guarantee, while Bali's PT PMA company structure holds Hak Guna Bangunan for up to 80 years. The simpler route depends on the asset type.",
      },
      {
        question: "Are Bali or Phuket rental yields higher for villas?",
        answer:
          "The published gross ranges overlap. Colliers puts Bali villa yields at roughly 4.4 to 6.9 percent for 2026, and Colliers and Savills Thailand both cite 5 to 8 percent gross for managed Phuket villas. Actual net yields in either market depend heavily on occupancy, management quality, and location, so treat any figure as a range. This is not financial advice.",
      },
      {
        question: "Is Thailand or Bali better for a short-term rental property?",
        answer:
          "Neither is universally better. A Phuket villa in a managed program can earn year-round on international OTA channels, and the condo freehold route gives a simpler title. A Bali villa in a supply-constrained area like Tabanan rents on spillover demand from Canggu with a lower off-plan entry price, but requires a PT PMA company and a Villa license under KBLI 55193 before taking bookings. The better fit depends on your budget, preferred holding structure, and how much company formation overhead you are willing to manage.",
      },
    ],
  },
  {
    slug: "bali-property-prices-2026",
    title: "Bali Property Prices in 2026: What the Market Shows",
    category: "investment",
    imageUrl: "/blog/bali-villa-cluster-aerial.webp",
    sortOrder: 27,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-07-08",
    layoutVariant: "qa",
    metaDescription:
      "Bali property prices in 2026 split by area: supply-constrained pockets hold value while oversupplied corridors compress. Canggu vs Tabanan land price gap explained.",
    body: `<p>Bali property prices are moving in two directions at once in 2026. Supply-constrained pockets of the southern corridors and newer locations like Tabanan are holding or rising in asking price. Oversupplied corridors, notably parts of central Canggu where villa density built up sharply in 2023 and 2024, have seen nightly rate compression that is feeding into resale sentiment. Indonesia's national residential property price index grew just 0.62 percent year on year in Q1 2026 per <a href="https://www.bi.go.id/en/publikasi/laporan/Documents/Residential-Property-Survey-Quarter-1-2026.pdf" data-external="true">Bank Indonesia's quarterly survey</a>, well below what foreign buyers often assume when they read headline reports about Bali.</p><p>Demand is not the problem. <a href="https://bali.bps.go.id/en/pressrelease/2026/02/02/718014/tourism-overview-of-bali-province--december-2025.html" data-external="true">BPS-Statistics Indonesia Bali Province</a> recorded 6,948,754 direct foreign arrivals in 2025, up 9.72 percent year on year, the strongest annual figure the island has recorded. That sustains rental occupancy in well-run villas and keeps buyer interest from the US and UAE in place. The issue is that supply in some corridors has outrun demand, so the market has split.</p><p><a href="https://www.colliers.com/en-id/research/colliers-quarterly-property-market-report-q1-2026-bali-hotel" data-external="true">Colliers' Q1 2026 Bali Hotel report</a> puts gross villa yields across the island in a 4.4 to 6.9 percent band, and notes that supply-constrained pockets are holding occupancy and rate. Oversaturated stretches, by contrast, face discounted nightly rates and weaker resale interest. A buyer comparing listings on headline price alone, without checking local rental occupancy in that specific pocket, is looking at the wrong variable.</p><p>On land, <a href="https://www.exotiqproperty.com/blog/bali-land-price-trends-what-investors-need-to-know" data-external="true">Exotiq Property's land price guide</a> lists prime Canggu freehold plots in a range of IDR 600 million to IDR 1.5 billion per are (one are equals 100 square metres), with top-corridor land above that. Tabanan, including the Kaba Kaba and Kediri areas, sits well below those levels. That land-basis gap is the core argument for off-plan buyers evaluating the area. Any listed figure is an asking price in a negotiated market, not a fixed rate, so treat it as a range.</p><p>The supply picture for Tabanan also changed in late 2025. Bali Governor's Instruction Number 5 of 2025, in force from 2 December 2025, bans the conversion of productive rice fields to tourism use across six regencies including Tabanan, as <a href="https://emerhub.com/news/bali-criminalizes-rice-field-conversions/" data-external="true">Emerhub</a> and <a href="https://thebalisun.com/balancing-land-conversion-and-tourism-development-to-be-key-focus-for-bali-in-2026/" data-external="true">The Bali Sun</a> have covered. Projects on non-agricultural land that already hold a building permit continue, but the instruction caps the future pipeline of competing sites on agricultural land. This is general information and not financial, tax or investment advice. Treat any price, yield or appreciation figure as a range at a point in time. Ownership structures for a foreign buyer are in our <a href="/blog/foreigners-buy-property-bali">guide for foreign buyers</a> and rental tax in our <a href="/blog/tax-for-foreign-property-owners-bali">rental income tax guide</a>.</p>`,
    venues: [],
    heroImage: "/blog/bali-villa-cluster-aerial.webp",
    gallery: [
      {
        url: "/blog/bali-villa-rice-fields-aerial.webp",
        alt: "Aerial view of a Bali villa with a pool set beside rice fields, illustrating the land-use contrast in Tabanan",
        credit: "Tom Fisk / Pexels",
        sourceUrl: "https://www.pexels.com/photo/aerial-view-of-luxurious-bali-villa-and-pool-36965360/",
      },
      {
        url: "/blog/bali-luxury-resort-aerial-pool.webp",
        alt: "Overhead aerial of a Bali luxury resort lap pool flanked by villa pavilions, showing the premium end of the island's property market",
        credit: "Lukas Jahn / Pexels",
        sourceUrl: "https://www.pexels.com/photo/aerial-view-of-bali-resort-pool-and-villas-35068661/",
      },
    ],
    citations: [
      {
        label: "Bank Indonesia: Residential Property Price Survey Q1 2026",
        url: "https://www.bi.go.id/en/publikasi/laporan/Documents/Residential-Property-Survey-Quarter-1-2026.pdf",
      },
      {
        label: "BPS-Statistics Indonesia Bali Province: Tourism Overview December 2025",
        url: "https://bali.bps.go.id/en/pressrelease/2026/02/02/718014/tourism-overview-of-bali-province--december-2025.html",
      },
      {
        label: "Colliers Quarterly Property Market Report Q1 2026 Bali Hotel",
        url: "https://www.colliers.com/en-id/research/colliers-quarterly-property-market-report-q1-2026-bali-hotel",
      },
      {
        label: "Exotiq Property: Bali Land Price Trends, What Investors Need to Know",
        url: "https://www.exotiqproperty.com/blog/bali-land-price-trends-what-investors-need-to-know",
      },
      {
        label: "Emerhub: Bali Criminalizes Rice Field Conversions (Governor's Instruction No. 5/2025)",
        url: "https://emerhub.com/news/bali-criminalizes-rice-field-conversions/",
      },
      {
        label: "The Bali Sun: Balancing Land Conversion and Tourism Development in 2026",
        url: "https://thebalisun.com/balancing-land-conversion-and-tourism-development-to-be-key-focus-for-bali-in-2026/",
      },
    ],
    faq: [
      {
        question: "Are Bali property prices still rising in 2026?",
        answer:
          "In supply-constrained pockets, yes. In oversupplied corridors like parts of central Canggu, nightly rate compression is feeding into resale sentiment. Indonesia's national residential property price index grew 0.62 percent year on year in Q1 2026 per Bank Indonesia, a modest figure. Bali's villa segment is more differentiated than that average suggests, and the direction depends heavily on which area and which product quality you are looking at.",
      },
      {
        question: "How have Canggu land prices changed over the past 5 years?",
        answer:
          "Established Bali agencies including Exotiq Property list prime Canggu freehold land in a range of IDR 600 million to IDR 1.5 billion per are (100 square metres), with top-corridor plots higher. Appreciation over the past five years has been significant relative to the regional baseline, but oversupply in some sub-corridors has since pressured nightly rates, which flows into weaker resale demand for lower-quality stock. Asking prices vary by exact location, zoning and road access. This is general information, not financial advice.",
      },
      {
        question: "What areas of Bali have the most property price growth?",
        answer:
          "No tracker publishes a consistent sub-regency breakdown with enough history to rank areas by annual appreciation. What Colliers documents for 2026 is that supply-constrained pockets are holding occupancy and value better than oversupplied corridors. Emerging locations like Tabanan also offer a significantly lower entry price than the Canggu corridor, which leaves more room for future movement from a lower base. Treat any projection you read as a range, not a forecast. This is not financial advice.",
      },
    ],
  },
  {
    slug: "usd-idr-exchange-rate-bali-property",
    title: "USD/IDR Exchange Rate and Your Bali Property Investment",
    category: "investment",
    imageUrl: null,
    sortOrder: 28,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-07-09",
    layoutVariant: "qa",
    metaDescription:
      "How does the USD/IDR exchange rate affect your Bali property investment? Priced in USD, settled in IDR, with rental income flowing in rupiah.",
    body: `<p>The USD/IDR exchange rate affects your Bali property investment at two points: when you buy, and when you repatriate rental income. The two effects run in opposite directions, and knowing which applies to which step keeps the numbers honest.</p><p>Off-plan villas in Bali are typically priced in US dollars for foreign buyers. The USD figure is the working reference, but <a href="https://peraturan.bpk.go.id/Details/135519/peraturan-bi-no-173pbi2015-tahun-2015" data-external="true">Bank Indonesia Regulation 17/3/PBI/2015</a> requires domestic transactions to settle in rupiah. Your payment wire converts to IDR at the <a href="https://www.bi.go.id/en/statistik/informasi-kurs/jisdor/default.aspx" data-external="true">Bank Indonesia JISDOR rate</a>, the Jakarta Interbank Spot Dollar Rate published daily on business days. The JISDOR tracked from roughly IDR 15,397 per dollar at end-2023 to IDR 16,095 at end-2024 per <a href="https://data.worldbank.org/indicator/PA.NUS.FCRF?locations=ID" data-external="true">World Bank annual exchange rate data</a>, and reached an all-time high of IDR 18,171 on 8 June 2026 per Bank Indonesia records. If your sale and purchase agreement specifies fixed IDR amounts at each payment milestone, a weaker rupiah means each milestone costs more in dollar terms.</p><p>Rental income runs in the opposite direction. Revenue from your Bali villa reaches the PT PMA company in rupiah, whether the guest paid in IDR or the booking platform converted from another currency. When you repatriate that profit, you exchange IDR back to dollars at the market rate. The rupiah has depreciated roughly 34 percent against the dollar since 2015 per World Bank data, an average of about 3 percent per year in nominal terms. <a href="https://www.knightfrank.co.id/research" data-external="true">Knight Frank Indonesia's 2024 research</a> puts gross rental yields for Bali daily-rental villas in a 7 to 12 percent band, measured in IDR. Once you apply annual IDR depreciation, management fees (commonly 20 to 30 percent of gross rental revenue) and Indonesian rental income tax, the USD-equivalent return narrows considerably from that headline range. Treat all yield figures as a range, not a guarantee, and this is not financial advice.</p><p>A natural hedge sits inside the structure already. Villa operating costs, including staff, maintenance and management fees, are denominated in rupiah. When IDR weakens, your local cost base softens in dollar terms alongside rental revenue, so day-to-day operations are self-balancing in IDR. The exchange rate only bites at the repatriation step. Most operators manage this by holding an IDR account at an Indonesian bank for operating float, timing remittances when the rupiah is relatively stronger, and converting each payment milestone separately rather than locking a rate up front. Formal hedging instruments for IDR, called Non-Deliverable Forwards, are available from major international banks but carry a cost tied to the Indonesia-US interest rate differential that typically makes them impractical for individual villa investors. A Dubai-based buyer holding UAE dirhams faces a second conversion layer; because the AED is pegged to the US dollar, AED-to-IDR movements track the USD/IDR rate directly.</p><p>Check the current JISDOR on bi.go.id before planning any milestone payment. Rental income tax and repatriation rules are in our <a href="/blog/tax-for-foreign-property-owners-bali">rental income tax guide</a>, and ownership structures are in our <a href="/blog/foreigners-buy-property-bali">guide for foreign buyers</a>. This is general information and not financial, legal or tax advice; confirm current exchange rates and your specific situation with a qualified Indonesian adviser before you commit.</p>`,
    venues: [],
    heroImage: "/blog/idr-rupiah-banknotes-denominations.webp",
    gallery: [
      {
        url: "/blog/usd-hundred-dollar-bills-stack.webp",
        alt: "US one-hundred dollar bills with Benjamin Franklin portrait, representing the investor capital currency in a Bali property purchase",
        credit: "Jonathan Borba / Pexels",
        sourceUrl: "https://www.pexels.com/photo/14820469/",
      },
      {
        url: "/blog/bali-villa-pool-tropical-greenery.webp",
        alt: "Private lap pool at a Bali villa surrounded by lush tropical garden and frangipani trees, showing the asset a foreign investor is buying",
        credit: "Mark Direen / Pexels",
        sourceUrl: "https://www.pexels.com/photo/36418268/",
      },
    ],
    citations: [
      {
        label: "Bank Indonesia JISDOR (Jakarta Interbank Spot Dollar Rate)",
        url: "https://www.bi.go.id/en/statistik/informasi-kurs/jisdor/default.aspx",
      },
      {
        label: "World Bank: Official Exchange Rate (Indonesia), IDR per USD annual average",
        url: "https://data.worldbank.org/indicator/PA.NUS.FCRF?locations=ID",
      },
      {
        label: "Bank Indonesia Regulation 17/3/PBI/2015: Mandatory Use of Rupiah (BPK)",
        url: "https://peraturan.bpk.go.id/Details/135519/peraturan-bi-no-173pbi2015-tahun-2015",
      },
      {
        label: "Knight Frank Indonesia: Research and market reports",
        url: "https://www.knightfrank.co.id/research",
      },
    ],
    faq: [
      {
        question: "What happens to my Bali investment if the rupiah weakens?",
        answer:
          "The effect depends on the step. At purchase, if your sale and purchase agreement specifies IDR settlement amounts at each milestone, a weaker rupiah means your USD buys more IDR and each milestone potentially costs fewer dollars than projected. For rental income, a weaker rupiah means each dollar of repatriated profit requires more IDR to buy, reducing the USD value of an IDR-denominated yield. The two effects offset each other partially, but the net position depends on how your SPA is structured and when you remit.",
      },
      {
        question: "Are Bali property prices quoted in USD or IDR?",
        answer:
          "Off-plan villa prices for foreign buyers are typically quoted in USD by developers and agents. Legal settlement must occur in rupiah under Bank Indonesia Regulation 17/3/PBI/2015. Most sale and purchase agreements name a USD reference price and specify conversion to IDR at the Bank Indonesia JISDOR rate on each payment date, bridging the gap between the marketing convention and the legal requirement.",
      },
      {
        question: "How do I manage currency risk in a Bali property investment?",
        answer:
          "The most practical steps are: keep an IDR operating account at an Indonesian bank to match local costs against local income; time remittances when the rupiah is relatively stronger against your home currency; and convert each payment milestone separately rather than fixing a single rate at signing. Formal Non-Deliverable Forward contracts for USD/IDR are available from major banks but the carry cost tied to the Indonesia-US interest rate differential typically makes them impractical for individual villa investors. This is general information, not financial advice.",
      },
    ],
  },
  {
    slug: "annual-costs-owning-bali-villa",
    title: "Annual Costs of Owning a Bali Villa as a Foreign Investor",
    category: "investment",
    imageUrl: null,
    sortOrder: 29,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-07-10",
    layoutVariant: "qa",
    metaDescription:
      "Annual costs of owning a Bali villa: PBB land tax, PT PMA compliance fees from USD 2,500/year, PLN electricity, insurance, and pool maintenance explained.",
    body: `<p>Owning a Bali villa through a PT PMA company carries six main annual cost lines: land and building tax (PBB-P2), PT PMA compliance, electricity, insurance, pool and garden maintenance, and staff wages. For a mid-range three-bedroom pool villa, the combined holding costs typically run USD 12,000 to 24,000 per year before villa management fees or capital expenditure reserves.</p><p>PBB-P2 (Pajak Bumi dan Bangunan) is the annual land and building tax. The PT PMA, as registered title holder, receives an annual tax notice (SPPT) from the local revenue authority (BAPENDA) and pays by 31 August each year. Under <a href="https://djpk.kemenkeu.go.id" data-external="true">Law No. 1 of 2022 (HKPD)</a>, each Bali regency sets its own rate up to a national ceiling. In Badung regency, which covers Canggu, Seminyak, and Kuta, the commercial rate is around 0.3 percent of the government-assessed value (NJOP). On a villa with an NJOP of IDR 5 billion (roughly USD 310,000), that comes to approximately IDR 15 million per year (about USD 940). The non-taxable base threshold is IDR 12 million. Tabanan rates are set by a separate local regulation and should be confirmed with BAPENDA Tabanan or a licensed Indonesian tax adviser before budgeting.</p><p>PT PMA annual compliance covers monthly PPh withholding tax returns, an annual corporate income tax filing (SPT Tahunan Badan, due by end of April), and quarterly Investment Activity Reports (LKPM) submitted to BKPM via <a href="https://oss.go.id" data-external="true">Indonesia's OSS portal</a>. Outsourcing these to a local accounting and compliance firm costs USD 2,500 to 5,800 per year for a single-asset villa company, according to <a href="https://ilaglobalconsulting.com/setting-up-pt-pma-indonesia/" data-external="true">ILA Global Consulting</a> and <a href="https://www.cekindo.com/blog/requirements-for-pt-pma" data-external="true">Cekindo</a>.</p><p>PLN electricity for rental villas falls under the commercial B-2 tariff at <a href="https://web.pln.co.id/pelanggan/tarif-tenaga-listrik" data-external="true">IDR 1,444.70 per kWh</a>. A three to four-bedroom pool villa consuming 1,500 to 5,000 kWh per month incurs annual electricity bills of roughly IDR 30 million to 87 million (about USD 1,900 to 5,400). Property All Risks (PAR) insurance runs roughly 0.2 percent of the insured building value per year. On a villa insured at IDR 5 billion to 10 billion, expect IDR 10 million to 20 million annually (about USD 625 to 1,250), available from providers including <a href="https://www.allianzinsurancebali.com/property-insurance/" data-external="true">Allianz Insurance Bali</a> and BCA Insurance.</p><p>Pool maintenance (professional cleaning visits two to three times per week including chemicals) runs IDR 1.5 million to 2 million per month. If the villa employs two permanent staff, total employer costs including wages, <a href="https://www.bpjsketenagakerjaan.go.id/en/penerima-upah.html" data-external="true">BPJS social security contributions</a> at around 10 percent of wages, and the mandatory annual THR bonus come to roughly USD 6,000 to 9,000 per year. These holding costs run whether the villa is occupied or not. Budget a capital expenditure reserve of 3 to 5 percent of property value per year for appliances, roofing, and pool equipment. Villa management fees of 20 to 30 percent of gross rental revenue, covered in the <a href="/blog/villa-management-bali-remote-owners">villa management guide</a>, sit on top of these fixed costs. This is general information, not financial or legal advice; confirm your cost profile with a licensed Indonesian tax adviser before committing.</p>`,
    venues: [],
    heroImage: "/blog/villa-annual-budget-planning.webp",
    gallery: [
      {
        url: "/blog/tropical-resort-villas-pool-beach.webp",
        alt: "Southeast Asian resort villas with infinity pool set among tropical greenery above a sandy beach, illustrating the type of property incurring annual holding costs",
        credit: "Quang Nguyen Vinh / Pexels",
        sourceUrl: "https://www.pexels.com/photo/photo-of-villas-near-beach-2476632/",
      },
      {
        url: "/blog/tropical-villa-garden-lawn.webp",
        alt: "White two-storey tropical villa with wooden balconies surrounded by a well-maintained green lawn, banana trees, and tropical planting",
        credit: "Quang Nguyen Vinh / Pexels",
        sourceUrl: "https://www.pexels.com/photo/14024968/",
      },
    ],
    citations: [
      {
        label: "Ministry of Finance DJPK: UU HKPD No. 1/2022 on regional fiscal relations (PBB-P2 framework)",
        url: "https://djpk.kemenkeu.go.id",
      },
      {
        label: "ILA Global Consulting: Setting Up a PT PMA in Indonesia (annual compliance costs)",
        url: "https://ilaglobalconsulting.com/setting-up-pt-pma-indonesia/",
      },
      {
        label: "Cekindo: PT PMA Requirements and Annual Obligations",
        url: "https://www.cekindo.com/blog/requirements-for-pt-pma",
      },
      {
        label: "PT PLN (Persero): Official Electricity Tariff Table (B-2 commercial rate)",
        url: "https://web.pln.co.id/pelanggan/tarif-tenaga-listrik",
      },
      {
        label: "OwnPropertyAbroad: Bali Villa Insurance Guide",
        url: "https://ownpropertyabroad.com/indonesia/bali/villa-insurance-in-bali/",
      },
      {
        label: "BPJS Ketenagakerjaan: Employer contribution rates for employees (official)",
        url: "https://www.bpjsketenagakerjaan.go.id/en/penerima-upah.html",
      },
    ],
    faq: [
      {
        question: "How much is the annual property tax (PBB) on a Bali villa?",
        answer:
          "The PBB-P2 rate is set by each Bali regency under Law No. 1 of 2022 (HKPD). In Badung regency (Canggu, Seminyak, Kuta), the commercial rate is around 0.3 percent of the government-assessed value (NJOP). On a villa with an NJOP of IDR 5 billion, that is roughly IDR 15 million per year (about USD 940). The non-taxable threshold is IDR 12 million. Tabanan rates are set separately by local regulation. The PT PMA receives an annual tax notice (SPPT) and pays by 31 August each year.",
      },
      {
        question: "What does PT PMA annual compliance cost in Indonesia?",
        answer:
          "For a single-asset villa company, outsourcing PT PMA compliance to a local accounting firm typically costs USD 2,500 to 5,800 per year. This covers monthly PPh withholding tax returns, the annual corporate income tax return (SPT Tahunan Badan), and quarterly LKPM investment reports to BKPM via the OSS portal. The higher end applies when nominee director services or a foreign director KITAS work permit renewal is included. ILA Global Consulting and Cekindo publish ranges in this band.",
      },
      {
        question: "What are the ongoing holding costs for a Bali investment villa?",
        answer:
          "For a mid-range three-bedroom pool villa held via PT PMA, the main annual holding costs are: PBB land tax (roughly IDR 6 million to 15 million), PT PMA compliance (USD 2,500 to 5,800), PLN commercial electricity (IDR 30 million to 87 million), property insurance at roughly 0.2 percent of insured value, pool maintenance (IDR 18 million to 24 million), and staff wages and BPJS if employing permanent staff. The combined total for a mid-range villa typically runs USD 12,000 to 24,000 per year before villa management fees. This is a general estimate, not financial advice.",
      },
    ],
  },
  {
    slug: "bali-vs-portugal-property-investment",
    title: "Bali vs Portugal Property for Foreign Investors",
    category: "investment",
    imageUrl: null,
    sortOrder: 30,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-07-11",
    layoutVariant: "qa",
    metaDescription:
      "How Bali and Portugal compare for foreign buyers: ownership rules, gross yields, transfer taxes, and what changed after Portugal ended its Golden Visa.",
    body: `<p>Both Bali and Portugal attract foreign property buyers, but the two markets work differently. In Portugal, US and UAE nationals can own freehold property directly in their own name with the same legal rights as a Portuguese citizen. In Bali, foreigners cannot hold freehold title (Hak Milik). The common routes are a leasehold of up to 25 years with a renewal option, or a PT PMA foreign company structure that holds a registered land right for up to 80 years under Indonesian government regulation.</p><p>On gross rental yield, Bali typically runs ahead. Established Bali agencies such as <a href="https://www.kibarer-property.com" data-external="true">Kibarer Property</a> cite gross yields of 8 to 15 percent for well-managed short-term rental villas in Canggu and Uluwatu. Portugal's Lisbon and Algarve markets average around 5 to 7 percent gross, according to <a href="https://www.globalpropertyguide.com/europe/portugal/rental-yields" data-external="true">Global Property Guide</a>. These are gross figures before management fees, taxes, and operating costs. Net returns in both markets are substantially lower. This is general information and not financial advice; actual returns depend on location, management quality, and occupancy.</p><p>Transaction costs differ. Portugal applies a 7.5 percent IMT transfer tax on purchases by non-residents, plus 0.8 percent stamp duty. Indonesia charges BPHTB at 5 percent on the buyer's side. Annual property taxes are light in both markets: <a href="https://www.pwc.pt/en/pwcinforfisco/tax-guide/2025/imi-aimi.html" data-external="true">Portugal's IMI</a> runs 0.3 to 0.45 percent of the government-assessed value; Indonesia's PBB effective rate is lower still. Where the two markets differ more sharply is rental income. Portugal taxes non-resident rental income at a flat 28 percent on net income. Indonesia withholds 20 percent on gross rent paid to a non-resident under Article 26 of the income tax law, a rate confirmed by the <a href="https://www.pajak.go.id/en/income-tax-article-26-income-tax-foreign-taxpayers" data-external="true">Indonesian Directorate General of Taxes</a>.</p><p>Portugal ended its real estate-based Golden Visa on 7 October 2023 under <a href="https://dre.pt/dre/detalhe/lei/56-2023-211449274" data-external="true">Law 56/2023</a>. Foreign buyers can still purchase freely, but the purchase no longer creates a path to EU residency. Portugal's NHR tax regime was also closed to new applicants at the end of 2023. Its replacement, the IFICI program, targets researchers and innovation workers and does not benefit passive rental investors, as covered by the <a href="https://www.ibanet.org/overview-Portugal-new-IFICI-regime" data-external="true">International Bar Association</a>. Bali's 5-year Second Home Visa is tied to demonstrating a fund balance rather than property ownership. For Bali ownership structures, see our <a href="/blog/foreigners-buy-property-bali">guide for foreign buyers</a> and our <a href="/blog/freehold-vs-leasehold-bali">leasehold vs freehold guide</a>.</p>`,
    venues: [],
    heroImage: "/blog/algarve-coastline-top-view.webp",
    gallery: [
      {
        url: "/blog/algarve-rocky-coast-drone.webp",
        alt: "Drone aerial of the Algarve rocky coastline in Portugal showing sea caves, ochre cliffs, and turquoise Atlantic water",
        credit: "Mo Eid / Pexels",
        sourceUrl: "https://www.pexels.com/photo/drone-shot-of-a-rocky-coast-of-algarve-portugal-24377407/",
      },
      {
        url: "/blog/lisbon-portugal-city-aerial.webp",
        alt: "Panoramic view of Lisbon, Portugal with red-tiled rooftops, pastel facades, and the Tagus estuary in the background",
        credit: "ClickerHappy / Pexels",
        sourceUrl: "https://www.pexels.com/photo/city-lisbon-houses-portugal-9253/",
      },
    ],
    citations: [
      {
        label: "Investropa: Portugal property foreign ownership rights for non-EU nationals (2026)",
        url: "https://investropa.com/blogs/news/portugal-foreigner-rights",
      },
      {
        label: "PwC Portugal 2025 Tax Guide: IMT (Municipal Property Transfer Tax)",
        url: "https://www.pwc.pt/en/pwcinforfisco/tax-guide/2025/imt.html",
      },
      {
        label: "Idealista Portugal: Portugal raises property transfer tax for non-resident buyers (December 2025)",
        url: "https://www.idealista.pt/en/news/property-for-sale-in-portugal/2025/12/09/71789-portugal-raises-property-transfer-tax-for-non-resident-buyers-what-you-need",
      },
      {
        label: "PwC Portugal 2025 Tax Guide: IMI (Annual Municipal Property Tax)",
        url: "https://www.pwc.pt/en/pwcinforfisco/tax-guide/2025/imi-aimi.html",
      },
      {
        label: "Global Property Guide: Gross rental yields in Portugal, Lisbon and Algarve",
        url: "https://www.globalpropertyguide.com/europe/portugal/rental-yields",
      },
      {
        label: "International Bar Association: Overview of Portugal's new IFICI regime",
        url: "https://www.ibanet.org/overview-Portugal-new-IFICI-regime",
      },
      {
        label: "Portuguese Republic Official Gazette: Lei 56/2023 (Mais Habitacao, Golden Visa end)",
        url: "https://dre.pt/dre/detalhe/lei/56-2023-211449274",
      },
      {
        label: "Indonesian Directorate General of Taxes: Income Tax Article 26 (non-resident withholding)",
        url: "https://www.pajak.go.id/en/income-tax-article-26-income-tax-foreign-taxpayers",
      },
    ],
    faq: [
      {
        question: "Can foreigners own property more easily in Portugal or Bali?",
        answer:
          "Portugal is simpler for direct ownership. US and UAE nationals can hold freehold title in their own name with no company or residency requirement. In Bali, foreigners cannot hold freehold; the main routes are a leasehold of typically 25 years plus a renewal, or a PT PMA foreign company structure. A PT PMA takes 4 to 8 weeks to set up and carries annual compliance costs of roughly USD 2,500 to 5,800.",
      },
      {
        question: "Are Bali or Portugal rental yields higher for villas?",
        answer:
          "Bali typically shows higher gross yields. Established Bali agencies cite 8 to 15 percent gross for well-managed short-term rental villas. Portugal's Lisbon and Algarve markets average around 5 to 7 percent gross. Net yields in both markets are substantially lower after management fees, taxes, and operating costs. These are ranges, not guarantees, and not financial advice.",
      },
      {
        question: "How does rental income tax compare for Bali vs Portugal?",
        answer:
          "Portugal taxes non-resident rental income at a flat 28 percent on net income (gross receipts minus allowable expenses). Indonesia withholds 20 percent on the gross rent paid to a non-resident under Article 26 of the income tax law. If you hold a Bali villa through a PT PMA company, the company pays 22 percent corporate income tax on net profit instead. Confirm your specific tax position with a qualified adviser before committing.",
      },
      {
        question: "Does buying property in Portugal still lead to EU residency?",
        answer:
          "No. Portugal ended its real estate-based Golden Visa on 7 October 2023 under Law 56/2023. Foreign nationals can still buy property freely, but a purchase no longer creates a path to EU or Schengen-area residency. The Golden Visa program continues via other qualifying routes such as investment funds and scientific research.",
      },
    ],
  },
  {
    slug: "retiring-to-bali-us-uae-investors",
    title: "Can I Retire in Bali? A Guide for US and UAE Investors",
    category: "lifestyle",
    imageUrl: null,
    sortOrder: 31,
    isInsight: false,
    author: "OMA Townhouse",
    publishedAt: "2026-07-12",
    heroImage: "/blog/kedungu-beach.jpg",
    metaDescription:
      "Yes, US and UAE citizens can retire in Bali using a Retirement KITAS, Silver Hair Visa or Second Home Visa. Visa options, costs and healthcare explained.",
    body: `<p>Yes, you can retire in Bali as a US or UAE citizen. The practical question is which visa fits your age, income and available capital, since Indonesia offers three distinct routes for long-term retirement residence.</p><p>The Retirement KITAS (E33F) is the standard annual permit for those aged 55 and over. Specialist firms such as <a href="https://emerhub.com/indonesia/retirement-visa-indonesia-guide/" data-external="true">Emerhub</a> and <a href="https://ilaglobalconsulting.com/retirement-visa-in-bali/" data-external="true">ILA Global Consulting</a> report that Indonesian immigration typically expects pension income in the range of USD $1,500 to $3,000 per month. The permit runs one year and renews annually; after four years you can apply for the KITAP, the closest thing to permanent residency for a foreign retiree in Indonesia.</p><p>If you are 60 or older, the Silver Hair Visa (E33E) covers five years without annual renewal in exchange for a USD $50,000 deposit in an Indonesian state bank and proof of USD $3,000 per month in pension income. The deposit stays in your account and earns interest.</p><p>The Second Home Visa (E33) removes the age requirement entirely. You place IDR 2 billion, around USD $130,000, in your own account at a state bank such as BNI, BRI or Mandiri, or you own Indonesian property worth at least USD $1 million under a Hak Pakai title. It runs five or ten years and does not require you to hire domestic staff. <a href="https://emerhub.com/indonesia/indonesian-second-home-visa/" data-external="true">Emerhub's Second Home Visa guide</a> covers the full application process and 90-day document window.</p><p>A comfortable single retirement in Bali typically costs USD $1,500 to $2,500 per month, covering a private villa, a mix of local and imported dining, and local transport, based on cost-of-living data from <a href="https://internationalliving.com/countries/indonesia/cost-of-living-in-bali/" data-external="true">International Living</a>. A Western lifestyle with frequent travel costs more.</p><p>Bali's private hospitals are more capable than many first-time visitors expect. <a href="https://bimcbali.com" data-external="true">BIMC Hospital</a> runs a 24-hour international emergency service and Siloam Hospitals Bali holds Joint Commission International accreditation, the global benchmark for hospital quality. Medical costs in Bali run roughly three to five times below US levels, though private international health insurance is still recommended and is a legal requirement under the Retirement KITAS.</p><p>US citizens receive Social Security in Indonesia through the <a href="https://www.ssa.gov/international/payments_outsideUS.html" data-external="true">SSA International Direct Deposit program</a>; the sign-up form is SSA-1199-OP36. Under the 1988 <a href="https://www.irs.gov/pub/irs-trty/indo.pdf" data-external="true">US-Indonesia tax treaty</a>, Social Security income is taxed only in the US, not in Indonesia. US citizens still file US taxes on worldwide income from abroad, and any Indonesian bank account that exceeds USD $10,000 at any point in the year triggers an annual FBAR filing. UAE citizens face no comparable home-country reporting obligation.</p><p>This is general information and not legal, visa or tax advice. Visa rules change, so confirm current requirements with a licensed Indonesian immigration consultant and a qualified adviser before you commit.</p>`,
    venues: [],
    gallery: [
      {
        url: "/blog/retired-couple-spa-wellness.webp",
        alt: "Retired couple relaxing together in a spa pool",
        credit: "cottonbro studio / Pexels",
        sourceUrl: "https://www.pexels.com/photo/an-elderly-couple-in-a-swimming-pool-7222576/",
      },
      {
        url: "/blog/senior-outdoor-dining-retirement.webp",
        alt: "Senior man enjoying a meal at an outdoor restaurant",
        credit: "RDNE Stock project / Pexels",
        sourceUrl: "https://www.pexels.com/photo/man-in-white-button-up-shirt-sitting-on-chair-with-his-coffee-5637630/",
      },
    ],
    citations: [
      { label: "Emerhub: Retirement Visa Indonesia Guide", url: "https://emerhub.com/indonesia/retirement-visa-indonesia-guide/" },
      { label: "Emerhub: Second Home Visa Indonesia", url: "https://emerhub.com/indonesia/indonesian-second-home-visa/" },
      { label: "ILA Global Consulting: Retirement Visa in Bali", url: "https://ilaglobalconsulting.com/retirement-visa-in-bali/" },
      { label: "US Social Security Administration: Payments Outside the US", url: "https://www.ssa.gov/international/payments_outsideUS.html" },
      { label: "IRS: US-Indonesia Income Tax Treaty", url: "https://www.irs.gov/pub/irs-trty/indo.pdf" },
      { label: "International Living: Cost of Living in Bali", url: "https://internationalliving.com/countries/indonesia/cost-of-living-in-bali/" },
    ],
    faq: [
      {
        question: "What does it cost to live in Bali in retirement?",
        answer:
          "A comfortable single retirement in Bali typically runs USD $1,500 to $2,500 per month, covering a private villa or apartment, a mix of local and imported dining, and local transport. A Western lifestyle with frequent travel will cost more. Budget-focused retirees eating mainly at local warungs and renting in quieter areas can live on closer to USD $1,200 to $1,500 per month.",
      },
      {
        question: "Is Bali a good place to retire for US citizens?",
        answer:
          "Many US retirees find the cost of living, year-round climate, access to private international hospitals and the available visa options make Bali a practical retirement base. The main considerations are the ongoing US tax obligation on worldwide income, the FBAR requirement for Indonesian bank accounts, and finding the right visa structure. None of these are barriers, but each needs a qualified adviser to handle correctly.",
      },
      {
        question: "Can I retire to Bali on a Second Home Visa?",
        answer:
          "Yes. The Second Home Visa (E33) has no minimum age and runs five or ten years without annual renewal. You qualify by placing IDR 2 billion, roughly USD $130,000, in a state-owned Indonesian bank in your own name, or by owning Indonesian property worth at least USD $1 million under a Hak Pakai title. The deposit stays yours and earns interest.",
      },
    ],
  },
  {
    slug: "hak-pakai-bali-foreign-buyers",
    title: "What Is Hak Pakai? Bali Property Ownership for Foreigners",
    category: "investment",
    imageUrl: null,
    sortOrder: 32,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-07-13",
    heroImage: "/blog/property-title-handshake-documents.webp",
    metaDescription:
      "Hak Pakai is the only title foreigners can hold directly in Bali. Learn eligibility, duration up to 80 years, and how it compares to leasehold.",
    body: `<p>Hak Pakai, Indonesian for "right of use," is the only land title a foreign individual can register in their own name at Indonesia's land office (BPN). Defined under PP 103/2015, it gives the holder a statutory recorded interest in the land rather than a private contract with the owner. To qualify you need a valid KITAS or KITAP; a tourist or visit visa does not meet the BPN requirement.</p><p>The title runs in three periods: 30 years on first grant, extendable by 20 years, then by a further 30 years, giving a practical ceiling of 80 years over the property's life. Each extension requires a valid Indonesian stay permit at the time of renewal, so uninterrupted permit renewal matters. The <a href="/blog/bali-visa-property-owner-investor">Second Home Visa (E33)</a> qualifies and, at five or ten years, keeps permit administration straightforward.</p><p>Two financial thresholds apply in Bali. Landed houses must be valued at a minimum of IDR 2 billion, roughly USD $125,000 at current exchange rates. Land area is capped at around 2,000 sqm per title. Each foreigner may hold one Hak Pakai title at a time. The transaction runs through a licensed PPAT (land deed official) who prepares the notarial deed and files the BPN registration.</p><p>The title is for residential use. Personal occupation and holiday use are permitted; earning commercial rental income under a personal Hak Pakai is not covered by the regulation. Operators who run villas as a rental business typically structure this through a <a href="/blog/pt-pma-setup-bali-property">PT PMA company</a> registered with the correct KBLI business code.</p><p>Compared with leasehold, Hak Pakai is a registered BPN title, giving a stronger legal position, but it requires an active permit, a minimum purchase value, and is limited to one title per person for residential use. Leasehold is a private contract between two parties, requires no KITAS, carries no statutory minimum value, and suits investors who do not hold a continuous stay permit or who want to operate the property commercially. The right structure depends on residency plans and intended use.</p>`,
    venues: [],
    gallery: [
      {
        url: "/blog/property-legal-document-review.webp",
        alt: "Professional reviewing legal property documents at a desk",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/7821683/",
      },
      {
        url: "/blog/bali-villa-pool-tropical-bale.webp",
        alt: "Aerial view of a Bali villa pool surrounded by tropical gardens and thatched bale pavilions",
        credit: "Michael Block / Pexels",
        sourceUrl: "https://www.pexels.com/photo/3225531/",
      },
    ],
    citations: [
      { label: "PP 103/2015: Indonesian Government Regulation on Foreign Individual Property Ownership", url: "https://peraturan.bpk.go.id/Details/5547/pp-no-103-tahun-2015" },
      { label: "Emerhub: Laws and Regulations for Buying Property in Indonesia", url: "https://emerhub.com/indonesia/laws-and-regulations-for-buying-property-in-indonesia/" },
      { label: "Cekindo: Guide to Buying Land in Indonesia", url: "https://www.cekindo.com/blog/buying-land-indonesia" },
    ],
    faq: [
      {
        question: "How long does Hak Pakai last in Bali and can it be extended?",
        answer:
          "Under PP 103/2015, Hak Pakai runs for an initial 30 years, with a first renewal of 20 years and a second renewal of 30 years, for a maximum of 80 years over the property's life. Each extension requires a valid Indonesian stay permit at the time of renewal. A PPAT handles the extension paperwork and BPN re-registration.",
      },
      {
        question: "What visa do I need to hold Hak Pakai in Bali?",
        answer:
          "You need a valid KITAS (temporary stay permit) or KITAP (permanent stay permit). The Second Home Visa (E33), which runs five or ten years, qualifies and is popular among property buyers for its long validity and relatively straightforward renewal. A tourist or social visit visa does not satisfy the BPN requirement.",
      },
      {
        question: "Is Hak Pakai better than leasehold for a foreign property buyer in Bali?",
        answer:
          "It depends on your situation. Hak Pakai gives a registered BPN title, which is a stronger legal instrument than a private leasehold contract, and it runs up to 80 years. However, it requires an active KITAS or KITAP, a minimum property value of IDR 2 billion in Bali, and is limited to one title per person for residential use. Leasehold suits buyers who want more flexibility, do not hold a stay permit, or plan to operate the property commercially through a PT PMA structure.",
      },
    ],
  },
  {
    slug: "bali-tourist-levy-rental-income",
    title: "The Bali Tourist Levy: What Villa Owners Need to Know",
    category: "investment",
    imageUrl: null,
    sortOrder: 33,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-07-14",
    heroImage: "/blog/bali-ulun-danu-temple-lake.webp",
    metaDescription:
      "The Bali tourist levy (IDR 150,000) is paid by the guest, not the villa owner. Learn how the PWA is collected, who enforces it, and what it means for your rental yield.",
    body: `<p>The Bali tourist levy is paid by the arriving foreign visitor, not by the villa owner. If you own or plan to own a rental villa in Bali, the levy does not reduce your rental income. It is a guest-side cost of IDR 150,000, roughly USD 10, charged once per visit to Bali regardless of how long the stay is.</p><p>The levy, officially called the Pungutan Wisatawan Asing (PWA), was introduced on 14 February 2024 under <a href="https://jdih.baliprov.go.id/produk-hukum/peraturan-perundang-undangan/perda/29179" data-external="true">Bali Provincial Regulation No. 6 of 2023</a>, titled "Levies for Foreign Tourists for the Protection of Culture and Natural Environment of Bali." Guests pay via the <a href="https://lovebali.baliprov.go.id" data-external="true">official LoveBali portal</a> before or during their trip, or at cashless counters in the arrivals hall at Ngurah Rai International Airport. Payment produces a QR code sent by email, which some hotels and villas ask to see at check-in.</p><p>Hotels, registered travel agents, and certain tourism operators are authorized to collect the levy on behalf of guests, earning a commission of up to 3 percent. If your villa is managed by a professional management company, ask whether they are registered as a PWA collection point. Collecting for guests can simplify the guest experience while generating a small administrative fee of up to IDR 4,500 per stay.</p><p>In 2024, Bali collected IDR 318 billion (about USD 19.2 million) in levy revenue between February 14 and December 31, according to the <a href="https://bmc.baliprov.go.id/news/title/realisasi-pwa-2024-lampaui-target-sekda-dewa-indra-pastikan-teralokasi-sesuai-peruntukannya" data-external="true">Bali Media Center</a>. That came from roughly 2.1 million payers out of 6.3 million international arrivals, a compliance rate of about 33 percent. The Bali government has since introduced spot checks at major attractions including Tanah Lot and the Jatiluwih rice terraces. Levy funds are directed to traditional villages (desa adat), subak water cooperatives, and environmental programs across Bali's regencies.</p><p>For a yield calculation, a USD 10 arrival fee for the guest is unlikely to affect occupancy for a villa priced at several hundred dollars per night. The levy applies equally to every international visitor, whether they stay in a private villa, a hotel, or a homestay. For context on how Indonesian taxes affect your rental income as a foreign owner, see our guide on <a href="/blog/tax-for-foreign-property-owners-bali">rental income tax for Bali property owners</a>. This article is general information and not tax or legal advice.</p>`,
    venues: [],
    gallery: [
      {
        url: "/blog/balinese-dance-uluwatu-ceremony.webp",
        alt: "Balinese dancers in traditional gold and green costume perform at Uluwatu Temple split gate at sunset with the Indian Ocean behind them",
        credit: "Pragyan Bezbaruah / Pexels",
        sourceUrl: "https://www.pexels.com/photo/traditional-balinese-dance-at-uluwatu-temple-32877903/",
      },
      {
        url: "/blog/tourist-bali-candi-bentar-gate.webp",
        alt: "Female tourist with a straw hat stands before the ornate split gate (candi bentar) at the Gate of Heaven viewpoint in Bali with ocean panorama behind her",
        credit: "Kachonk Adventure / Pexels",
        sourceUrl: "https://www.pexels.com/photo/tourist-in-front-of-split-gateway-of-a-temple-17956745/",
      },
    ],
    citations: [
      {
        label: "Bali JDIH: Peraturan Daerah Provinsi Bali No. 6 of 2023 (Levies for Foreign Tourists)",
        url: "https://jdih.baliprov.go.id/produk-hukum/peraturan-perundang-undangan/perda/29179",
      },
      {
        label: "Disparda Bali: Official launch of the Pungutan Wisatawan Asing (February 2024)",
        url: "https://disparda.baliprov.go.id/luncurkan-pwa-wisatawan-asing-masuk-bali-wajib-bayar-rp-150-ribu/2024/02/",
      },
      {
        label: "Bali Media Center: 2024 PWA collections exceeded target (official provincial report)",
        url: "https://bmc.baliprov.go.id/news/title/realisasi-pwa-2024-lampaui-target-sekda-dewa-indra-pastikan-teralokasi-sesuai-peruntukannya",
      },
      {
        label: "LoveBali: Official Foreign Tourist Levy FAQ and payment portal",
        url: "https://lovebali.baliprov.go.id/faq",
      },
    ],
    faq: [
      {
        question: "Does the Bali tourist levy reduce my rental yield as a villa owner?",
        answer:
          "No. The Bali tourist levy (IDR 150,000, roughly USD 10) is paid by the arriving foreign guest, not by the property owner. It is a one-off arrival fee that does not appear in your rental accounts or reduce your gross rental income. At USD 10 per visit, the levy is unlikely to deter guests from booking a villa that costs several hundred dollars per night.",
      },
      {
        question: "Who pays the Bali tourist levy, the guest or the owner?",
        answer:
          "The guest pays it. Under Bali Provincial Regulation No. 6 of 2023, every international visitor entering Bali must pay IDR 150,000 once per trip. The obligation sits with the traveller, not the accommodation operator. Villa management companies that are registered as collection points can pay on behalf of guests and earn a commission of up to 3 percent.",
      },
      {
        question: "How is the Bali tourist levy collected and enforced?",
        answer:
          "Guests pay via the official LoveBali portal (lovebali.baliprov.go.id) before or during their trip, or at cashless counters in the arrivals area at Ngurah Rai International Airport. After payment, a QR code is sent by email as proof. Hotels and registered operators can collect on arrival. The Bali government conducts spot checks at major attractions including Tanah Lot and the Jatiluwih terraces.",
      },
    ],
  },
  {
    slug: "off-plan-villa-construction-timeline-bali",
    title: "How Long Does It Take to Build an Off-Plan Villa in Bali?",
    category: "investment",
    imageUrl: null,
    sortOrder: 34,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-07-15",
    heroImage: "/blog/tropical-villa-frame-under-construction.webp",
    metaDescription:
      "A Bali off-plan villa takes 12 to 18 months from contract to handover. Learn the construction phases, what causes delays, and what your PPJB should include.",
    body: `<p>A Bali off-plan villa typically takes 12 to 18 months from contract signing to handover when you include design, permitting, and construction. A compact two-bedroom build with a small pool usually finishes toward the lower end of that range. A larger multi-bedroom villa with full landscaping and an outdoor pavilion commonly runs 16 to 18 months.</p><p>Before groundbreaking, the developer needs a PBG (Persetujuan Bangunan Gedung), Indonesia's building approval. Under <a href="https://peraturan.bpk.go.id/Details/161846/pp-no-16-tahun-2021" data-external="true">PP 16/2021</a>, the statutory review is 28 working days from a complete application, but the KKPR (spatial conformity clearance) and certified architectural drawings must be in hand first. In practice, the full pre-construction phase is 2 to 3 months. This is time the developer works through in parallel with early payment milestones, not time you sit idle after signing.</p><p>Once groundbreaking starts, the build moves through five stages: foundation (1 to 2 months), structural work and walls (3 to 4 months), roofing (1 month), MEP fitout and finishing (2 to 3 months), then pool and landscaping, which usually run alongside finishing. Construction from slab to handover is 8 to 12 months for most villa footprints, according to established Bali villa builders and advisers who track these projects.</p><p>The rainy season, roughly November to April, is the biggest schedule risk. Foundation excavation can flood and concrete curing slows in heavy rain; some builders report foundation phases running 20 to 40 percent longer when groundbreaking falls in the wet season. Starting groundbreaking in the dry season, May to October, gives the project its best chance to hold its schedule. Material supply logistics and labor availability are secondary factors that a well-capitalized developer manages proactively.</p><p>A well-drafted <a href="/blog/bali-property-due-diligence-checklist">PPJB (sale-and-purchase agreement)</a> states a specific handover date, ties stage payments to named milestones such as foundation completion, structural completion, and practical completion, and includes a financial penalty clause that activates if the developer delivers late. Handover is formalized in a BAST (Berita Acara Serah Terima), after which the developer carries maintenance responsibility for 100 days. Have a licensed PPAT or property lawyer review the milestone schedule and delivery terms before you sign. This article is general information and not legal advice.</p>`,
    venues: [],
    gallery: [
      {
        url: "/blog/construction-supervisor-site-clipboard.webp",
        alt: "Property inspector in a white hard hat and business attire reviewing notes on a clipboard at a construction site",
        credit: "Pavel Danilyuk / Pexels",
        sourceUrl: "https://www.pexels.com/photo/7937689/",
      },
      {
        url: "/blog/construction-worker-cement-tropical-site.webp",
        alt: "Construction worker carrying a cement bag on their head at a tropical house building site with a concrete mixer and lush greenery in the background",
        credit: "Kenneth Surillo / Pexels",
        sourceUrl: "https://www.pexels.com/photo/28427819/",
      },
    ],
    citations: [
      {
        label: "PP No. 16 Tahun 2021: Building Permit (PBG) statutory review timeline (28 working days)",
        url: "https://peraturan.bpk.go.id/Details/161846/pp-no-16-tahun-2021",
      },
      {
        label: "Emerhub: Building a Villa in Bali - Cost, Key Considerations, and Process",
        url: "https://emerhub.com/bali/building-a-villa-in-bali-and-what-you-need-to-know/",
      },
      {
        label: "Emerhub: PBG Building Permit in Bali - Application, Documents, Cost, and Timeline",
        url: "https://emerhub.com/bali/building-permit-pbg/",
      },
      {
        label: "Cekindo: Buy House in Indonesia - Sale and Purchase Agreement (PPJB) guide",
        url: "https://www.cekindo.com/blog/buy-house-indonesia-agreement",
      },
    ],
    faq: [
      {
        question: "What causes off-plan delays in Bali and how can buyers protect themselves?",
        answer:
          "The rainy season from November to April is the main risk. Heavy rain slows foundation excavation and concrete curing, and some builds report foundation phases running 20 to 40 percent longer when groundbreaking falls in the wet season. Starting construction in the dry season, May to October, helps. On the contract side, a PPJB with a named delivery date, milestone-linked stage payments, and a late-delivery penalty gives you legal recourse if the developer falls behind schedule.",
      },
      {
        question: "How many months does it take from contract to handover for a Bali off-plan villa?",
        answer:
          "Budget 12 to 18 months from contract signing to handover. Design and permitting takes roughly 2 to 3 months, and construction from groundbreaking to practical completion is 8 to 12 months. A compact two-bedroom villa finishes toward the lower end of that range. A larger build with full landscaping, outdoor pavilion, and pool runs toward the higher end.",
      },
      {
        question: "What should the PPJB say about construction milestones and the delivery date?",
        answer:
          "Your PPJB should state a specific handover date, not only a construction period. Stage payments should tie to named milestones, such as foundation complete, structural complete, roofing complete, and practical completion, rather than to calendar dates alone. The agreement should also include a financial penalty for late delivery and specify the 100-day defects period that begins after the BAST (Berita Acara Serah Terima) handover document is signed. Ask a licensed PPAT or property lawyer to review these terms before you sign.",
      },
    ],
  },
  {
    slug: "bali-villa-property-insurance",
    title: "Bali Villa Insurance: What Foreign Owners Need",
    category: "investment",
    imageUrl: null,
    sortOrder: 35,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-07-16",
    heroImage: "/blog/villa-insurance-policy-review.webp",
    metaDescription:
      "Bali villa property insurance: what PSAKI covers, why earthquake and flood riders matter, how much it costs, and how foreigners qualify as policyholders.",
    body: `<p>A Bali villa needs at minimum a PSAKI fire policy, which covers fire, lightning, explosion, and smoke, plus two riders most owners overlook: EQVET for earthquake, volcanic eruption, and tsunami, and FTSWD for flood and storm. Earthquake cover matters because standard PSAKI and Property All Risk (PAR) policies both exclude seismic events by default, and Indonesia sits directly on the Pacific Ring of Fire.</p><p>Indonesian property insurance is governed by <a href="https://www.ojk.go.id/en/kanal/iknb/pages/asuransi.aspx" data-external="true">OJK (Otoritas Jasa Keuangan)</a> under Law No. 40 of 2014, with policy standards set by AAUI (Asosiasi Asuransi Umum Indonesia). The base PSAKI covers five named perils: fire, lightning, explosion, aircraft impact, and smoke. A Property All Risk (PAR) policy adds riot, strike, and malicious damage, plus usually flood and storm, but the EQVET earthquake endorsement remains excluded even from PAR and must be added explicitly. Premium rates for earthquake cover are set by OJK Circular Letter SEOJK 6/2017, which establishes minimum and maximum rates by province and seismic zone. Bali falls in a high seismic risk zone, so earthquake premiums run higher than for properties in lower-risk parts of Indonesia.</p><p>Annual premiums for base property cover run roughly 0.1% to 0.35% of the insured value, with the earthquake rider added on top. For a villa insured at around IDR 2 billion, that puts the base annual premium in the range of IDR 2 million to IDR 7 million, depending on construction class, location, and the covers chosen. These are indicative market figures from Bali property advisers, not a binding quote. Get proposals from two or three OJK-licensed insurers or work with a licensed Indonesian insurance broker. This article is general information, not financial or insurance advice.</p><p>If you rent the villa short-term, add third-party liability cover (Tanggung Gugat Pihak Ketiga). It covers bodily injury or property damage to guests and neighbouring properties. Limits of IDR 500 million to IDR 2.5 billion are available, at an additional cost of roughly 0.1% to 0.3% of the chosen limit per year.</p><p>Both PT PMA companies and leasehold holders qualify as policyholders. A PT PMA is an Indonesian legal entity and can be named insured with any OJK-licensed insurer. A leasehold holder insures the building improvements representing their economic interest, even though the land title stays with the Indonesian landowner. One compliance note: a villa operating without a valid PBG (Persetujuan Bangunan Gedung) and SLF (Sertifikat Laik Fungsi) risks having a claim voided, since unlicensed commercial use can breach policy conditions. Get your <a href="/blog/bali-property-due-diligence-checklist">permits in order</a> before relying on cover. See also <a href="/blog/pt-pma-setup-bali-property">how to set up a PT PMA</a> if you are considering the corporate ownership route.</p>`,
    venues: [],
    gallery: [
      {
        url: "/blog/earthquake-damage-property.webp",
        alt: "Buildings destroyed by earthquake showing why earthquake insurance riders are essential for Bali villa owners on the Pacific Ring of Fire",
        credit: "Serkan Gonultas / Pexels",
        sourceUrl: "https://www.pexels.com/photo/destroyed-buildings-and-houses-in-town-in-turkey-after-earthquake-17142571/",
      },
      {
        url: "/blog/tropical-villa-flood-damage.webp",
        alt: "Tropical house surrounded by floodwater with palm trees illustrating flood risk for Bali villas during the wet season",
        credit: "Anoop VS / Pexels",
        sourceUrl: "https://www.pexels.com/photo/flooded-tropical-house-with-palm-trees-32442294/",
      },
    ],
    citations: [
      {
        label: "AAUI: Polis Standar Asuransi Kebakaran Indonesia (PSAKI) - Indonesian standard fire insurance policy",
        url: "https://aaui.or.id/polis-standar-asuransi-kebakaran-indonesia/",
      },
      {
        label: "OJK SEOJK No. 6/SEOJK.05/2017: mandatory minimum and maximum premium rates for property insurance by zone",
        url: "https://ojk.go.id/id/kanal/iknb/regulasi/asuransi/surat-edaran-ojk/Pages/Surat-Edaran-Otoritas-Jasa-Keuangan-Nomor-6-SEOJK.05-2017.aspx",
      },
      {
        label: "AAUI: Polis Standar Asuransi Gempa Bumi Indonesia (PSAGBI) - earthquake insurance standard policy wording",
        url: "https://aaui.or.id/wp-content/uploads/2025/10/9-PSAGBI-rev-dispute-2021.pdf",
      },
      {
        label: "MSIG Indonesia: Home Shield Insurance - property coverage including earthquake and flood extensions",
        url: "https://msig.co.id/personal-insurance/home-shield-insurance",
      },
      {
        label: "Be Protected Indonesia: what insurance does a Bali villa owner need - coverage types and eligibility",
        url: "https://www.beprotectedindonesia.com/post/blog-villa-insurance-bali",
      },
      {
        label: "Bali Property Rules: villa licensing guide - PBG and SLF compliance and impact on insurance claims",
        url: "https://balipropertyrules.com/guides/bali-villa-licensing-foreigners/",
      },
    ],
    faq: [
      {
        question: "Does Indonesian property insurance cover earthquake and flood?",
        answer:
          "No, not by default. The standard PSAKI fire policy covers fire, lightning, explosion, aircraft impact, and smoke only. Earthquake, volcanic eruption, and tsunami must be added as a separate EQVET rider. Flood and storm (FTSWD) is excluded from PSAKI and must be added as an endorsement. A Property All Risk (PAR) policy typically includes flood and storm but still excludes the earthquake endorsement. Always confirm the exact policy wording with your insurer, as the EQVET exclusion applies even under PAR.",
      },
      {
        question: "How much does villa insurance cost in Bali?",
        answer:
          "Bali property advisers cite annual premiums of roughly 0.1% to 0.35% of the insured value for base property cover, before the earthquake rider is added. For a villa insured at around IDR 2 billion, that puts the base annual premium in the range of IDR 2 million to IDR 7 million, depending on construction class, location, and coverage breadth. The earthquake endorsement adds more, and third-party liability adds further if included. Get quotes from at least two OJK-licensed insurers. These figures are general estimates, not financial advice.",
      },
      {
        question: "Can I insure a Bali villa I own through a PT PMA?",
        answer:
          "Yes. A PT PMA is an Indonesian limited liability company, so it can enter insurance contracts with any OJK-licensed insurer and be named as policyholder. Leasehold holders can also insure their building improvements. In both cases, make sure the property holds a valid PBG (Persetujuan Bangunan Gedung) and SLF (Sertifikat Laik Fungsi), since operating without these building permits can give an insurer grounds to void a claim even if the policy was properly issued.",
      },
    ],
  },
  {
    slug: "canggu-vs-tabanan-property-investment",
    title: "Canggu vs Tabanan for Property Investment",
    category: "location",
    imageUrl: null,
    sortOrder: 36,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-07-17",
    heroImage: "/blog/canggu-bali-beachfront-development-aerial.webp",
    metaDescription:
      "Canggu vs Tabanan property: Tabanan land is 30-50% cheaper, rental yields are similar, but fewer new permits apply and the airport drive is longer.",
    body: `<p>Tabanan land costs 30 to 50 percent less than comparable plots in Canggu, and that price gap is the starting point for most buyers who compare the two areas. You get larger plots, a quieter setting with rice field views, and a lower entry price; in exchange, transaction liquidity is thinner and the drive from Kaba Kaba to Ngurah Rai Airport is around 55 to 65 minutes, roughly double the time from central Canggu.</p><p>Canggu, in Badung Regency, leads Bali in transaction volume with around a third of all island property sales. Prime land there runs from about IDR 1.5 billion to 3 billion per are, or roughly USD 90,000 to 180,000 per are at current exchange rates. Tabanan's southern villages, including Kaba Kaba, Munggu, and Nyambu, sit inside the same broad market catchment but with land prices 30 to 50 percent below, according to <a href="https://www.exotiqproperty.com/blog/bali-land-price-trends-what-investors-need-to-know" data-external="true">Exotiq Property</a>. Established beach clubs, coworking spaces, and high short-term rental occupancy underpin Canggu's premium. Tabanan's case is the opposite: more land per dollar, less proven guest demand, and a longer drive to the airport.</p><p>Gross rental yields for well-managed pool villas run broadly 8 to 12 percent annually in both areas. Canggu commands the upper part of that range more consistently because of deeper guest demand and repeat bookings. Tabanan properties close to <a href="/blog/what-is-nuanu-creative-city">Nuanu Creative City</a> and the Badung border are approaching similar figures as operators expand west. These are ranges, not guarantees, and net returns depend on management costs and occupancy. This is not financial advice.</p><p>A regulatory point worth verifying for any Tabanan project: from 2026, Bali's provincial government stopped issuing permits for new tourism development on productive agricultural land in six regencies, including Tabanan, per <a href="https://www.thejakartapost.com/indonesia/2025/09/17/bali-to-issue-regulationbanning-villa-and-hotel-construction-on-agricultural-land.html" data-external="true">The Jakarta Post</a>. Badung, which covers Canggu, is not in the restricted group. For off-plan buyers, confirming that a project holds its permits before this restriction took effect is a due diligence essential, not optional.</p><p>One infrastructure project that could reduce the distance gap is the planned <a href="https://www.balidiscovery.com/stalled-bali-toll-project-to-resume-in-2025/" data-external="true">Gilimanuk-Mengwi toll road</a>, a 96.84-km highway that will run through Tabanan Regency. The project has faced delays and was targeting completion in the late 2020s as of its most recent update. If delivered, drive times from Tabanan's southern villages to Denpasar and the airport would fall meaningfully.</p><p>The comparison comes down to certainty versus price. Canggu offers proven rental demand, easier resale, and a short airport run. Tabanan, and Kaba Kaba in particular, suits buyers focused on lower entry prices and larger plots, who are buying on a medium-term horizon and have confirmed the permits on their project.</p>`,
    venues: [
      { name: "Canggu (Batu Bolong Beach)", distance: "20-25 min", coords: "-8.6478,115.1385", url: "https://maps.google.com/?q=Canggu+Bali" },
      { name: "Kaba Kaba, Tabanan (OMA area)", distance: "", coords: "-8.576677,115.145663" },
      { name: "Ngurah Rai Airport (DPS)", distance: "55-65 min from Kaba Kaba", coords: "-8.7467,115.1667", url: "https://ngurahraiairport.com/" },
    ],
    showMap: true,
    mapCoords: "-8.620,115.147",
    gallery: [
      {
        url: "/blog/tabanan-bali-agricultural-land-aerial.webp",
        alt: "Aerial view of open rice fields and agricultural land in Bali, typical of the Tabanan countryside around Kaba Kaba",
        credit: "Tom Fisk / Pexels",
        sourceUrl: "https://www.pexels.com/photo/35386125/",
      },
      {
        url: "/blog/bali-property-development-construction-site.webp",
        alt: "Aerial view of a large off-plan property development under construction in Bali showing foundation work and plotted land",
        credit: "Tom Fisk / Pexels",
        sourceUrl: "https://www.pexels.com/photo/36422828/",
      },
    ],
    citations: [
      {
        label: "Exotiq Property: Bali land price trends and area comparison (Tier 2 agency report)",
        url: "https://www.exotiqproperty.com/blog/bali-land-price-trends-what-investors-need-to-know",
      },
      {
        label: "The Jakarta Post: Bali to issue regulation banning villa and hotel construction on agricultural land (Sep 2025)",
        url: "https://www.thejakartapost.com/indonesia/2025/09/17/bali-to-issue-regulationbanning-villa-and-hotel-construction-on-agricultural-land.html",
      },
      {
        label: "Bali Discovery: Gilimanuk-Mengwi toll road project update and resumption",
        url: "https://www.balidiscovery.com/stalled-bali-toll-project-to-resume-in-2025/",
      },
      {
        label: "Invest Land Bali: Bali real estate market data and transaction volume by area (2026)",
        url: "https://investlandbali.com/bali-real-estate-market",
      },
    ],
    faq: [
      {
        question: "Why are Tabanan land prices lower than Canggu?",
        answer:
          "Tabanan lacks Canggu's beachfront location and established tourist infrastructure, so land there trades at 30 to 50 percent below Canggu prices. You get more land for your money and space for larger villas, but with fewer cafes, shops, and walkable beach access within the immediate neighbourhood.",
      },
      {
        question: "Is Tabanan or Canggu better for rental yield?",
        answer:
          "Both areas generate broadly similar gross yields for well-managed pool villas, in the range of 8 to 12 percent annually. Canggu's deeper guest market means it hits the upper end more reliably. Tabanan is closing that gap as management operators expand west, but Canggu still carries lower occupancy risk on average. These are ranges, not guarantees; this is not financial advice.",
      },
      {
        question: "How far is Tabanan from the airport vs Canggu?",
        answer:
          "Canggu is about 20 to 30 minutes from Ngurah Rai Airport under normal traffic. Kaba Kaba, in southern Tabanan, is around 55 to 65 minutes from the airport by car. Both drives extend during peak hours.",
      },
    ],
  },
  {
    slug: "indonesian-bank-account-foreign-investor",
    title: "Opening an Indonesian Bank Account as a Foreign Investor",
    category: "investment",
    imageUrl: null,
    sortOrder: 37,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-07-18",
    heroImage: "/blog/bank-counter-usd-to-local-currency.webp",
    metaDescription:
      "How foreign investors open an Indonesian bank account for Bali property: PT PMA corporate accounts, which banks accept foreigners, KITAS requirements, SWIFT transfers, and the USD 25,000 documentation rule.",
    body: `<p>A foreign investor buying Bali property almost always needs an Indonesian bank account. For buyers using a <a href="/blog/pt-pma-setup-bali-property">PT PMA structure</a>, the account comes before the purchase: paid-up capital must be deposited into a company bank account before a notary can transfer title.</p><p>There are two tracks. A personal savings account requires a valid passport plus a KITAS or KITAP (Indonesian residence permit), a local address, and a minimum initial deposit. Bank Negara Indonesia (BNI) sets that minimum at IDR 250,000; Bank Central Asia (BCA) and Bank Mandiri both require IDR 500,000. OCBC Indonesia and CIMB Niaga operate more flexible policies for some foreigners, occasionally accepting a passport alone for limited accounts.</p><p>For a PT PMA corporate account, the company must be fully incorporated first. Indonesian banks require the Ministry of Law and Human Rights approval of the deed of establishment, a Business Identification Number (NIB) from the OSS system, and a company tax registration number (NPWP). A foreign director must also hold a valid KITAS before any Indonesian bank will add them as an authorized signatory. With complete documents in hand, the account typically opens within one to four weeks. BCA, Bank Mandiri, BNI, and HSBC Indonesia all serve PT PMA clients.</p><p>Under BKPM Regulation No. 5 of 2025, the minimum paid-up capital for a new PT PMA is IDR 2.5 billion, roughly USD 150,000. That amount goes into the company account and is subject to a 12-month lock-up: it cannot be withdrawn except to pay for assets, construction, or verified operating costs declared through the OSS system.</p><p>Sending funds from abroad is handled via SWIFT. BCA uses code CENAIDJAXXX; Mandiri uses BMRIIDJAXXX. Transfers typically arrive in two to five business days. Bank Indonesia requires supporting documentation for any foreign currency purchase against Rupiah that exceeds the equivalent of USD 25,000 per month, so keep your sale and purchase agreement and proof of funds ready before wiring larger amounts. OCBC Indonesia offers multi-currency accounts, which lets you hold USD and convert to Rupiah at a time that suits your exchange-rate view.</p><p>This article is for general information only and is not financial or legal advice. Speak with a licensed Indonesian legal or tax professional before making decisions about company structure or banking.</p>`,
    venues: [],
    faq: [
      {
        question: "Do I need to be in Indonesia to open a PT PMA bank account?",
        answer:
          "The company's authorized signatory, typically the director, must appear in person at the bank. A foreign director must also hold a valid KITAS before the bank will register them as signatory, which means completing the KITAS process beforehand. Many Indonesia company formation firms handle PT PMA registration and bank account opening as a single service.",
      },
      {
        question: "Which Indonesian bank is best for a foreign property investor?",
        answer:
          "BCA and Bank Mandiri are the most widely used by foreign-owned companies in Bali. Both offer SWIFT international transfers and multi-currency facilities. OCBC Indonesia is a strong option if you want to hold USD alongside IDR, which gives you more control over when you convert funds.",
      },
      {
        question: "What is the USD 25,000 rule for sending money to Indonesia?",
        answer:
          "Bank Indonesia requires supporting documentation for any foreign currency purchase against Rupiah that exceeds the equivalent of USD 25,000 per month per sender. For a property payment, your bank will typically ask for the sale and purchase agreement and proof of funds before processing the transfer. This is a routine compliance step under Bank Indonesia foreign exchange regulations, not a bar on the transaction.",
      },
      {
        question: "How long is the PT PMA paid-up capital locked up after deposit?",
        answer:
          "Under BKPM Regulation No. 5 of 2025, the minimum paid-up capital of IDR 2.5 billion deposited into the PT PMA bank account is locked for 12 months. You can withdraw from it during that period only to pay for assets, construction, or verified operating expenses, and the company must submit a lock-up declaration through the OSS system at incorporation.",
      },
    ],
    gallery: [
      {
        url: "/blog/bank-officer-account-review.webp",
        alt: "Bank officer reviewing account documents with a foreign investor at a desk",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/7821671/",
      },
      {
        url: "/blog/international-currencies-usd-transfer.webp",
        alt: "Mixed US dollar and euro banknotes representing international fund transfers for overseas property purchases",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/8193975/",
      },
    ],
    citations: [
      {
        label: "Emerhub: Opening a Corporate Bank Account in Indonesia - Guide for Foreign Investors (Tier 2)",
        url: "https://emerhub.com/indonesia/opening-a-bank-account/",
      },
      {
        label: "XPND: Required Documents for PT PMA Incorporation in Indonesia 2026 (Tier 2)",
        url: "https://xpnd.co.id/blogs/required-documents-pt-pma-incorporation-indonesia-2026/",
      },
      {
        label: "Bank Indonesia: Foreign Exchange and Money Market Regulations (Tier 1)",
        url: "https://www.bi.go.id/en/peraturan/moneter/Pages/default.aspx",
      },
      {
        label: "BKPM / OSS: Investment Regulations including PT PMA Capital Requirements (Tier 1)",
        url: "https://oss.go.id/informasi/bkpm-regulasi",
      },
    ],
  },
  {
    slug: "bali-vs-lombok-property-investment",
    title: "Bali vs Lombok for Property Investment in 2026",
    category: "investment",
    imageUrl: null,
    sortOrder: 38,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-07-19",
    heroImage: "/blog/lombok-beach-kuta-pristine.webp",
    metaDescription:
      "Bali vs Lombok for foreign property investors in 2026: how ownership rules, tourism volume, entry prices, and resale liquidity compare on each island.",
    body: `<p>Both Bali and Lombok follow identical Indonesian national law on foreign property ownership, so the legal framework is the same on each island. The choice between them is not about what you can own but about what kind of market you are buying into: Bali is established and liquid; Lombok is earlier stage and carries more growth potential alongside more execution risk.</p><p>Foreigners on either island can hold property through a long-term leasehold (Hak Sewa), through Hak Pakai if they hold an Indonesian residence permit and plan to use the property personally, or through a <a href="/blog/pt-pma-setup-bali-property" data-external="false">PT PMA company</a> for commercial short-term rental under Hak Guna Bangunan title. Practical support for these structures is more mature and better tested in Bali, where notaries, legal firms, and accountants with foreign-client experience are more widely available.</p><p>On tourism, Bali recorded nearly 6.95 million direct international arrivals in 2025, a 9.72 percent increase on the prior year according to the <a href="https://bali.bps.go.id/en/pressrelease/2026/02/02/718014/tourism-overview-of-bali-province--december-2025.html" data-external="true">BPS Bali provincial statistics office</a>. Lombok's Zainuddin Abdul Madjid International Airport handled roughly 430,000 international arrivals in 2024 based on <a href="https://ntb.bps.go.id/en/statistics-table/2/NDkyIzI=/jumlah-kunjungan-wisata-mancanegara-ke-bandara-international-lombok-menurut-kebangsaan.html" data-external="true">BPS NTB data</a>. That gap in visitor volume means Bali landlords are drawing from a far larger pool of short-stay tenants, which directly supports occupancy stability. Lombok's numbers are growing from a low base, which can translate to faster percentage gains but also to higher occupancy risk in a slow year.</p><p>On price, prime Bali coastal land in areas like Canggu or Seminyak trades at a significant premium to comparable Lombok beachfront. The government-backed <a href="https://www.bkpm.go.id/en/info/announcements/the-mandalika-indonesia-tourism-development-corporation-itdc" data-external="true">Mandalika Special Economic Zone</a> on Lombok's south coast covers roughly 1,175 hectares and has received infrastructure financing from the Asian Infrastructure Investment Bank. That pipeline of resort openings, roads, and utilities has lifted land values in the Kuta Lombok and Mandalika corridor, narrowing part of the historic price gap with Bali, but entry prices in most of Lombok still sit well below comparable Bali addresses.</p><p>For a buyer who wants rental income, a track record of resales, and a broad choice of management operators, Bali is the more straightforward market. For a buyer prepared to hold for five years or more and comfortable with thinner short-stay liquidity in the near term, Lombok's lower entry cost and government-backed infrastructure investment offer a different risk and reward profile. Neither choice is a guaranteed return, and outcomes depend on location, management quality, and the overall direction of Indonesian tourism. This article is for general information only and is not financial or legal advice. Speak with a licensed Indonesian legal or tax professional before making any investment decision.</p>`,
    venues: [],
    faq: [
      {
        question: "Can foreigners own property in Lombok the same way as in Bali?",
        answer:
          "Yes. The same Indonesian national law applies on both islands. Foreigners can hold property through a long-term leasehold, through Hak Pakai with a valid Indonesian residence permit, or through a PT PMA company under Hak Guna Bangunan title for commercial rental. The practical difference is that Bali has a larger, more established network of notaries, legal firms, and accountants experienced with foreign buyers.",
      },
      {
        question: "Are Lombok property prices lower than Bali?",
        answer:
          "Generally yes, particularly outside the Mandalika SEZ corridor. Prime Bali coastal land in areas like Canggu and Seminyak commands a significant premium over comparable Lombok beachfront. The Mandalika development has pushed values up in southern Lombok, narrowing part of that gap in key zones, but most of the island still offers lower entry prices than Bali's established tourist areas.",
      },
      {
        question: "Which has higher rental yields, Bali or Lombok?",
        answer:
          "Gross yield projections in Lombok, particularly around the Mandalika corridor, are sometimes quoted higher than established Bali areas, partly because entry prices are lower relative to advertised nightly rates. However, Bali's much higher tourism volume, nearly 6.95 million international arrivals in 2025 versus around 430,000 for Lombok, means occupancy in Bali is typically more predictable. Yield figures on either island are highly dependent on location, management, and seasonality. This is not financial advice; ranges vary widely and are not guaranteed.",
      },
      {
        question: "What is the Mandalika SEZ and why does it matter for Lombok property?",
        answer:
          "The Mandalika Special Economic Zone is a 1,175-hectare government-backed tourism development on Lombok's southern coast, master-planned and operated by the state-owned Indonesia Tourism Development Corporation (ITDC). It includes international-standard roads, utilities, a MotoGP racing circuit, and a pipeline of resort openings. The AIIB has provided infrastructure financing of USD 248.4 million. Proximity to Mandalika has raised land values in the surrounding Kuta Lombok corridor, making it the main concentration of buyer activity on the island.",
      },
    ],
    gallery: [
      {
        url: "/blog/mandalika-circuit-lombok-aerial.webp",
        alt: "Aerial view of the Mandalika Circuit in Lombok's Special Economic Zone with the ocean and green hills in the background",
        credit: "Pexels / Afif Ramdhasuma",
        sourceUrl: "https://www.pexels.com/photo/aerial-view-of-mandalika-circuit-lombok-30013597/",
      },
      {
        url: "/blog/lombok-coastal-hills-turquoise.webp",
        alt: "Green coastal hills and turquoise water along the West Nusa Tenggara coastline of Lombok",
        credit: "Pexels / Captura Visual Moment",
        sourceUrl: "https://www.pexels.com/photo/scenic-view-of-west-nusa-tenggara-coastline-32332180/",
      },
    ],
    citations: [
      {
        label: "BPS Bali: Tourism Overview of Bali Province, December 2025 - 6.95M foreign arrivals (Tier 1)",
        url: "https://bali.bps.go.id/en/pressrelease/2026/02/02/718014/tourism-overview-of-bali-province--december-2025.html",
      },
      {
        label: "BPS NTB: Foreign Tourist Visits to Lombok International Airport by Nationality (Tier 1)",
        url: "https://ntb.bps.go.id/en/statistics-table/2/NDkyIzI=/jumlah-kunjungan-wisata-mancanegara-ke-bandara-international-lombok-menurut-kebangsaan.html",
      },
      {
        label: "BKPM / ITDC: The Mandalika - Indonesia Tourism Development Corporation (Tier 1)",
        url: "https://www.bkpm.go.id/en/info/announcements/the-mandalika-indonesia-tourism-development-corporation-itdc",
      },
      {
        label: "AIIB: Indonesia Mandalika Urban and Tourism Infrastructure Project - USD 248.4M loan (Tier 1)",
        url: "https://www.aiib.org/en/projects/details/2025/_download/indonesia/PIMR_SBF_Indonesia_P000069_No.12_January_2025_Public-Version.pdf",
      },
      {
        label: "ILA Global Consulting: Ultimate Guide to Buying Property in Lombok 2026 (Tier 2)",
        url: "https://ilaglobalconsulting.com/lombok-real-estate-guide-2026/",
      },
    ],
  },
  {
    slug: "bali-capital-gains-tax-foreign-seller",
    title: "Capital Gains Tax When Selling Bali Property as a Foreigner",
    category: "investment",
    imageUrl: null,
    sortOrder: 39,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-07-20",
    heroImage: "/blog/property-sale-taxes-usd-lightbox.webp",
    metaDescription:
      "Selling Bali property as a foreigner: the seller pays 2.5% PPh final with an NPWP, or 20% Article 26 without one. US and UAE treaty impacts explained.",
    body: `<p>When you sell Bali property as a foreigner, the main seller-side tax is a final income tax (PPh) of 2.5 percent of the gross sale price, established by <a href="https://datacenter.ortax.org/ortax/aturan/show/16100" data-external="true">Government Regulation No. 34 of 2016</a>. That rate applies only if you hold an Indonesian tax number, known as an NPWP. Without one, the <a href="https://www.pajak.go.id/en/income-tax-article-26-income-tax-foreign-taxpayers" data-external="true">Directorate General of Taxes</a> treats the proceeds as income to a non-resident and applies the Article 26 withholding rate of 20 percent instead.</p><p>The difference matters in practice. On a USD 250,000 sale, the gap between 2.5 percent and 20 percent is roughly USD 43,750. Register for an NPWP well before you find a buyer, not after. The PPAT notary cannot execute the transfer deed until the seller produces proof of PPh payment, so the tax must be settled before closing day.</p><p>The buyer pays a separate acquisition tax, BPHTB (Bea Perolehan Hak atas Tanah dan Bangunan), at 5 percent of the purchase value above the local exemption threshold. That comes out of the buyer's funds, not the seller's, but experienced buyers price it into their offers, so it affects overall deal economics.</p><p>US sellers face an added home-country layer. Indonesia and the United States have a tax convention listed in the <a href="https://www.irs.gov/businesses/international-businesses/indonesia-tax-treaty-documents" data-external="true">IRS treaty library</a>. The treaty can reduce Indonesian withholding in certain situations, but the US taxes its citizens on worldwide income regardless of where the property sits. Indonesian PPh paid is generally creditable against the US capital gains liability, though the net outcome depends on your holding period and personal rate. Get advice from a CPA with international property experience before you list.</p><p>UAE residents face a cleaner home-country picture. Indonesia and the UAE have a double taxation agreement, registered on the <a href="https://datacenter.ortax.org/ortax/treaty/show/87" data-external="true">Ortax treaty database</a>, that entered into force for income received from January 2022. The UAE levies no personal income tax on individuals, so once Indonesian PPh is settled the sale proceeds arrive without a second domestic tax.</p><p>Sellers who hold through a <a href="/blog/pt-pma-setup-bali-property">PT PMA company</a> and exit via a share transfer rather than the property title directly face a different tax treatment. Gains are recognised at the company level, and separate withholding rules may apply under the relevant treaty. That route needs its own legal and tax analysis before you commit. This article is for general information only and is not financial, tax or legal advice; confirm your position with a qualified Indonesian tax professional before any sale.</p>`,
    venues: [],
    faq: [
      {
        question: "Do I pay the same seller tax as an Indonesian when selling Bali property?",
        answer:
          "With an NPWP (Indonesian tax number), yes. Both resident and non-resident sellers pay 2.5 percent PPh final on the gross sale price under Government Regulation No. 34 of 2016. Without an NPWP, the Directorate General of Taxes applies the Article 26 non-resident withholding rate of 20 percent instead, which is eight times higher.",
      },
      {
        question: "Do US citizens owe US capital gains tax on top of Indonesian PPh when selling Bali property?",
        answer:
          "Yes. The US taxes citizens on worldwide income regardless of where the property sits. Indonesian PPh paid can be credited against the US capital gains liability, but a residual US amount can remain depending on the gain size, holding period, and personal rate. A CPA with international property experience should review the position before the sale.",
      },
      {
        question: "How is selling via PT PMA shares different from a direct property sale in Bali?",
        answer:
          "Exiting through a PT PMA share transfer means the gain is recognised at the company level rather than on a direct property title transfer. Different withholding rules apply under the relevant tax treaty, and the overall tax burden varies by structure. This route requires specific legal and tax advice from an Indonesian adviser experienced with PT PMA disposals.",
      },
    ],
    gallery: [
      {
        url: "/blog/tax-calculation-sale-proceeds-notebook.webp",
        alt: "Person calculating property sale tax with a notebook and US dollar bills on a wooden desk",
        credit: "Pexels / Olia Danilevich",
        sourceUrl: "https://www.pexels.com/photo/close-up-of-hands-using-a-calculator-with-notebook-and-cash-5466812/",
      },
      {
        url: "/blog/sold-property-blueprints-hardhat.webp",
        alt: "Architectural blueprints with a SOLD sign and a hard hat on a sunlit surface, representing a completed property sale",
        credit: "Pexels / Thirdman",
        sourceUrl: "https://www.pexels.com/photo/blueprints-with-a-sold-sign-and-hard-hat-8470061/",
      },
    ],
    citations: [
      {
        label: "Government Regulation No. 34 of 2016: Final Income Tax on Property Transfers (PP 34/2016) - Ortax (Tier 1)",
        url: "https://datacenter.ortax.org/ortax/aturan/show/16100",
      },
      {
        label: "Directorate General of Taxes: Income Tax Article 26 - Non-Resident Withholding at 20% (Tier 1)",
        url: "https://www.pajak.go.id/en/income-tax-article-26-income-tax-foreign-taxpayers",
      },
      {
        label: "IRS: Indonesia Tax Treaty Documents - 1988 US-Indonesia Tax Convention (Tier 1)",
        url: "https://www.irs.gov/businesses/international-businesses/indonesia-tax-treaty-documents",
      },
      {
        label: "Ortax: Indonesia-UAE Double Tax Avoidance Agreement (Perpres No. 34/2021, effective Jan 2022) (Tier 1)",
        url: "https://datacenter.ortax.org/ortax/treaty/show/87",
      },
      {
        label: "ILA Global Consulting: Dubai to Bali - Indonesia-UAE Tax Treaty for Property Investors (Tier 2)",
        url: "https://ilaglobalconsulting.com/tax-treaty-dubai-bali/",
      },
    ],
  },
  {
    slug: "power-of-attorney-bali-property-purchase",
    title: "Using a Power of Attorney to Buy Bali Property from Abroad",
    category: "investment",
    imageUrl: null,
    sortOrder: 40,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-07-21",
    heroImage: "/blog/poa-notary-lawyer-desk-justice.webp",
    metaDescription:
      "A Surat Kuasa Khusus lets a foreign buyer complete a Bali property purchase remotely. US apostille path, UAE steps, and what the POA can and cannot sign.",
    body: `<p>Yes, you can complete most of a Bali property purchase from the US or Dubai using a Surat Kuasa Khusus, which translates as Special Power of Attorney. This document, governed by the Indonesian Civil Code (KUHPerdata, <a href="https://adcolaw.com/blog/understanding-power-of-attorney-functions-types-and-examples/" data-external="true">Articles 1792 to 1819</a>), authorises a named representative in Indonesia to sign property documents on your behalf. In practice that representative is an independent Indonesian lawyer. The scope of authority must be written out in full detail, because the PPAT (the land deed official) will reject any document that lists acts in vague or general terms.</p><p>If you sign the POA at home, the authentication path differs by country. US buyers benefit from Indonesia joining the Hague Apostille Convention in June 2022, established by <a href="https://www.allenandgledhill.com/sg/publication/articles/21911/apostille-convention-enters-into-force-for-indonesia" data-external="true">Presidential Regulation No. 2 of 2021</a>. You notarise the document before a US notary public, obtain an apostille from the relevant state Secretary of State, and then submit it to the Indonesian notary or PPAT. The process typically takes a few days. UAE buyers face extra steps because the UAE has not joined the Apostille Convention. The document must be attested with the UAE Ministry of Foreign Affairs and then legalised at the Indonesian Embassy in Abu Dhabi or the Consulate General in Dubai before it is valid in Indonesia.</p><p>Once authenticated, your representative can sign the PPJB (preliminary sale and purchase agreement) before a licensed notary, then appear before the PPAT to execute the AJB, which is the formal deed of sale and title transfer. The PPAT must file the title change with the National Land Agency (BPN) within seven working days of signing. Your lawyer must physically attend the PPAT appointment; the POA replaces your physical presence, not the presence of a competent authorised signatory.</p><p>A power of attorney authorises a process, not an ownership structure. Foreigners still cannot hold Hak Milik (freehold) in their own names regardless of how a POA is written. Valid structures remain leasehold, Hak Pakai for those with an Indonesian residency permit, or ownership through a <a href="/blog/pt-pma-setup-bali-property">PT PMA company</a>. Never grant a POA to the seller's agent or the developer's recommended notary. Appoint your own independent Indonesian lawyer and confirm in writing that the lawyer's role is to represent your interests alone. This article is for general information only and is not legal advice; confirm your position with a qualified Indonesian lawyer before signing any property documents.</p>`,
    venues: [],
    faq: [
      {
        question: "Do I need a notarized power of attorney to buy property in Bali from the US or UAE?",
        answer:
          "Yes. In Indonesia the relevant instrument is a Surat Kuasa Khusus (Special Power of Attorney). US buyers notarise it and obtain an apostille from their state Secretary of State, since Indonesia joined the Hague Apostille Convention in June 2022. UAE buyers must go through UAE Ministry of Foreign Affairs attestation and then Indonesian Embassy legalisation, as the UAE has not joined the Apostille Convention.",
      },
      {
        question: "What does a Bali property power of attorney cover?",
        answer:
          "A properly drafted Surat Kuasa Khusus can authorise signing the PPJB (preliminary sale agreement) before a licensed notary, signing the AJB (deed of sale and title transfer) before the PPAT, paying transfer taxes, and filing the title update at the National Land Agency (BPN). Each act must be listed explicitly. A vague or general POA will be rejected by the PPAT.",
      },
      {
        question: "Can my Indonesian lawyer sign property documents on my behalf?",
        answer:
          "Yes, provided the POA is correctly authenticated and explicitly authorises each step. Your lawyer must physically appear before the PPAT to sign the AJB on your behalf. Appoint a lawyer who is independent of the seller, developer, and any agent, and confirm that the authority to act is clearly set out in the document.",
      },
    ],
    gallery: [
      {
        url: "/blog/poa-property-document-signing-formal.webp",
        alt: "Man in a suit signing a formal legal document at a desk, representing a power of attorney signing for a Bali property purchase",
        credit: "Pexels / Mikhail Nilov",
        sourceUrl: "https://www.pexels.com/photo/elegant-man-signing-documents-8730998/",
      },
      {
        url: "/blog/poa-legal-scales-gavel.webp",
        alt: "Scales of justice and a wooden gavel on a desk, representing the legal framework for Indonesian property transactions",
        credit: "Pexels / Sora Shimazaki",
        sourceUrl: "https://www.pexels.com/photo/close-up-photo-of-gavel-5669619/",
      },
    ],
    citations: [
      {
        label: "Allen & Gledhill: Apostille Convention Enters into Force for Indonesia (Presidential Regulation No. 2/2021) (Tier 2)",
        url: "https://www.allenandgledhill.com/sg/publication/articles/21911/apostille-convention-enters-into-force-for-indonesia",
      },
      {
        label: "ADCO Law: Understanding Power of Attorney in Indonesia - Types and Legal Basis (KUHPerdata Articles 1792-1819) (Tier 2)",
        url: "https://adcolaw.com/blog/understanding-power-of-attorney-functions-types-and-examples/",
      },
      {
        label: "Emerhub: Laws and Regulations for Buying Property in Indonesia as a Foreigner (Tier 2)",
        url: "https://emerhub.com/indonesia/laws-and-regulations-for-buying-property-in-indonesia/",
      },
      {
        label: "Apostille USA: Powers of Attorney Apostille Services for Indonesia - Hague Convention Process (Tier 2)",
        url: "https://apostille-usa.com/2024/04/powers-of-attorney-apostille-services-for-indonesia/",
      },
    ],
  },
  {
    slug: "short-term-rental-permit-bali-villa",
    title: "What Permit Does a Bali Villa Need to Rent Short-Term?",
    category: "investment",
    imageUrl: null,
    sortOrder: 41,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-07-22",
    heroImage: "/blog/bali-villa-short-term-rental-aerial.webp",
    metaDescription:
      "A Bali villa renting to guests needs a Pondok Wisata or Villa license via OSS. Foreign PT PMA owners face a regulatory Catch-22 under Permenpar 18/2016 and the new KBLI 2025 codes.",
    body: `<p>A Bali villa renting to guests by the night needs either a Pondok Wisata license (for Indonesian citizen owners) or, for a foreign-owned <a href="/blog/pt-pma-setup-bali-property">PT PMA company</a>, a Villa accommodation license under Indonesia's OSS business registration system. Without one, the property cannot legally list on Airbnb, Booking.com, or any other platform under Ministerial Regulation Permenpar No. 6 of 2025.</p><p>The Pondok Wisata (KBLI code 55130) is Indonesia's standard short-term rental license, defined under <a href="https://peraturan.bpk.go.id/Details/171166/permenpar-no-18-tahun-2016" data-external="true">Permenpar No. 18 of 2016</a>. It covers residential properties rented to tourists on a nightly or weekly basis, with a ceiling of five bedrooms. Properties above that threshold require a Hotel Melati classification, which carries higher staffing and inspection standards. The license is issued through Indonesia's OSS portal as a Nomor Induk Berusaha (NIB) combined with a Sertifikat Standar, is valid for five years, and must be renewed. One restriction is non-negotiable: Permenpar 18/2016 limits the Pondok Wisata to Indonesian citizens. Foreigners cannot hold it in their own name.</p><p>A foreign investor must own and operate a Bali rental villa through a PT PMA company, as set out in our <a href="/blog/freehold-vs-leasehold-bali">ownership structure guide</a>. The difficulty is that the Villa code (KBLI 55193) most PT PMAs have historically used is formally reserved for cooperatives and Indonesian micro and small enterprises under Presidential Regulation No. 10 of 2021. A standard large-scale PT PMA cannot obtain KBLI 55193 through the OSS system in a straightforward way. New classification codes introduced by Peraturan BPS No. 7 of 2025 (effective December 2025) are expected to clarify the licensing path for PT PMAs in this situation, but the OSS implementation was still stabilising as of mid-2026. An independent Indonesian legal adviser can identify the current compliant route.</p><p>Before filing in OSS, the property needs three things in place: a PBG (the commercial building approval), an SLF (certificate of occupancy for commercial use), and confirmed tourism zone (pink zone) zoning under Bali's spatial plan. A villa in a residential or protected green zone cannot hold any short-term rental license.</p><p>Enforcement is no longer theoretical. On July 22, 2025, Bali's Governor personally oversaw the demolition of 48 unlicensed structures at Bingin Beach. Fines for unlicensed rental operation start at IDR 50 million. Foreigners running a rental business without PT PMA authorisation face deportation and an entry ban of one to six years. Operating through an Indonesian nominee to hold the license on a foreigner's behalf is illegal and since February 2026 carries criminal penalties under Bali's regional regulation Perda No. 4/2026. This is general information, not legal or financial advice; confirm your licensing position with a qualified adviser before listing your villa.</p>`,
    venues: [],
    faq: [
      {
        question:
          "What is the difference between a Pondok Wisata and a hotel license in Bali?",
        answer:
          "A Pondok Wisata (KBLI 55130) covers residential properties of up to five bedrooms, is available to Indonesian citizens only, and is designed for owner-operated short-term rentals. Properties with six or more guest rooms need a Hotel Melati classification, which requires a formal company structure, additional staffing, and more stringent safety inspections. Both licenses are issued through Indonesia's OSS system as a NIB combined with a Sertifikat Standar.",
      },
      {
        question: "Can a PT PMA hold a short-term rental permit in Bali?",
        answer:
          "A PT PMA cannot hold a Pondok Wisata license, which is restricted to Indonesian citizens under Permenpar No. 18 of 2016. The Villa code (KBLI 55193) most PT PMAs have used is formally reserved for Indonesian micro and small enterprises under Presidential Regulation No. 10 of 2021, creating a regulatory conflict for foreign-owned companies. New KBLI codes introduced in December 2025 under Peraturan BPS No. 7 of 2025 are expected to provide a clearer path, but the OSS implementation is still being established. Confirm the current compliant route with an Indonesian legal adviser.",
      },
      {
        question: "What happens if I rent my Bali villa without a permit?",
        answer:
          "Unlicensed villas face fines starting at IDR 50 million, property sealing by Satpol PP, and delisting from Airbnb and Booking.com under Ministerial Regulation Permenpar No. 6 of 2025. Foreigners operating without proper PT PMA authorisation can be deported and banned from re-entering Indonesia for one to six years. Since February 2026, using an Indonesian nominee to hold the permit on a foreigner's behalf is a criminal offence under Bali's regional regulation Perda No. 4/2026, carrying up to five years imprisonment.",
      },
    ],
    gallery: [
      {
        url: "/blog/bali-rental-permit-stamp-approval.webp",
        alt: "Hands pressing an official rubber stamp onto a document, representing the approval of a tourism business permit or NIB for a Bali short-term rental villa",
        credit: "Pexels / Anna Tarazevich",
        sourceUrl: "https://www.pexels.com/photo/a-person-s-hand-using-a-stamp-6358840/",
      },
      {
        url: "/blog/rental-property-compliance-inspection.webp",
        alt: "A property inspector in a hard hat and high-visibility vest checking a building door with a clipboard, representing the SLF compliance inspection required before a Bali villa rental permit is issued",
        credit: "Pexels / RDNE Stock project",
        sourceUrl: "https://www.pexels.com/photo/a-male-inspector-in-a-hard-hat-conducts-a-property-inspection-outdoors-with-a-clipboard-8293667/",
      },
    ],
    citations: [
      {
        label: "Permenpar No. 18 Tahun 2016 - BPK Official Legal Database (Tier 1): primary regulation defining Pondok Wisata and tourism business registration",
        url: "https://peraturan.bpk.go.id/Details/171166/permenpar-no-18-tahun-2016",
      },
      {
        label: "KBLI 55130 Pondok Wisata - BPS Official KBLI Database (Tier 1): Indonesian standard business classification for homestay accommodation",
        url: "https://klasifikasi.web.bps.go.id/app/view/kbli2009/55130",
      },
      {
        label: "Emerhub: Understanding the Pondok Wisata Bali Homestay License (Tier 2)",
        url: "https://emerhub.com/bali/pondok-wisata-bali-homestay-license/",
      },
      {
        label: "ILA Global Consulting: Indonesia Villa Rental Regulations 2026 - PT PMA requirements and fines (Tier 2)",
        url: "https://ilaglobalconsulting.com/indonesia-villa-rental-regulations-2026/",
      },
      {
        label: "Seven Stones Indonesia: KBLI 2025 Tourism Accommodation Codes and PT PMA licensing path (Tier 2)",
        url: "https://sevenstonesindonesia.com/blog/kbli-2025-2026-tourism-accommodation-codes-saving-the-day-for-pt-pmas-in-bali/",
      },
    ],
  },
  {
    slug: "ppjb-contract-bali-off-plan-explained",
    title: "What Is a PPJB? Bali Off-Plan Contract Explained",
    category: "investment",
    imageUrl: null,
    sortOrder: 42,
    metaDescription:
      "A PPJB is Indonesia's preliminary binding off-plan purchase agreement, signed before a notary. Know what it must include before committing to a Bali villa.",
    body: `<p>A PPJB (Perjanjian Pengikatan Jual Beli) is Indonesia's preliminary binding purchase agreement for <a href="/blog/what-is-off-plan-property-bali">off-plan property</a>. It secures the deal before the villa is ready for a formal title transfer, and under Ministerial Regulation Permen PUPR No. 11 of 2019 it must be drawn up as a notarial deed signed before a licensed Notaris. The buyer has a legal right to seven working days to review it before signing.</p><p>The PPJB is not a title transfer. It creates only a personal right between buyer and developer. The AJB (Akta Jual Beli) is the final deed that actually shifts ownership and must be executed before a PPAT (Pejabat Pembuat Akta Tanah) and registered at Indonesia's National Land Agency (BPN). For a Bali off-plan villa, the PPJB typically precedes handover by 12 to 24 months.</p><p>Government Regulation PP No. 12 of 2021 adds a key rule: a developer cannot sign a PPJB until the project is at least 20% physically complete and the building permit (PBG) has been issued. Permen PUPR 11/2019 sets the mandatory content, which includes both parties' identities, a full property description with specifications, the purchase price and payment schedule, the agreed handover date, developer guarantees, rights and obligations, cancellation terms, and a dispute resolution clause.</p><p>Beyond the statutory minimum, ask your independent lawyer to add milestone-linked payments rather than calendar-date tranches, a daily denda (penalty) if the developer misses the delivery date, a retention holdback at final payment until defects are fixed, and a defect liability window of at least 90 days post-handover. Indonesian law does not require escrow for off-plan residential property. Deposits typically go directly to the developer. Negotiating for funds to sit at a commercial bank or through a notary trust arrangement reduces that risk.</p><p>For foreign buyers, the ownership structure must be settled before the PPJB is signed because it determines what deed follows at completion. A leasehold buyer converts to an Akta Sewa. A KITAS holder can convert to a Hak Pakai deed registered at BPN. A buyer using a <a href="/blog/pt-pma-setup-bali-property">PT PMA company</a> converts via an AJB to a HGB title. See our <a href="/blog/freehold-vs-leasehold-bali">ownership structures guide</a> for a full comparison. This is general information, not legal or financial advice. Always engage an independent Indonesian lawyer to review your PPJB before signing.</p>`,
    venues: [],
    faq: [
      {
        question:
          "What is the difference between a PPJB and an AJB in a Bali property transaction?",
        answer:
          "A PPJB (Perjanjian Pengikatan Jual Beli) is a preliminary binding agreement signed before a Notaris. It creates a personal right between buyer and developer but does not transfer land title. An AJB (Akta Jual Beli) is the final transfer deed, executed before a PPAT (land conveyancer) and registered at BPN, that actually shifts legal ownership. In an off-plan Bali villa purchase, the PPJB comes first, typically 12 to 24 months before handover, and the final deed follows once construction is complete.",
      },
      {
        question: "What clauses protect the buyer in a Bali PPJB?",
        answer:
          "Under Permen PUPR No. 11 of 2019, a PPJB must include the handover date, developer guarantees, cancellation terms, and a dispute resolution clause. Beyond those, buyers should negotiate for payments tied to construction milestones, a denda (daily penalty) for late delivery, a retention holdback until defects are fixed, a defect liability period of at least 90 days post-handover, and funds held by a commercial bank rather than deposited directly with the developer. Indonesian law does not mandate escrow for residential off-plan, so that protection must be written into the PPJB itself.",
      },
      {
        question:
          "When does a PPJB convert to a full title transfer in Bali?",
        answer:
          "It depends on the buyer's ownership structure. A leasehold buyer converts from PPJB to an Akta Sewa (lease deed) once the build is complete and all payments are made. A KITAS holder using Hak Pakai converts to a Hak Pakai deed registered at BPN. A foreign buyer holding through a PT PMA company converts via an AJB to a HGB title in the company's name. Under PP No. 12 of 2021, the developer must have at least 20% physical completion and a valid PBG (building permit) before the PPJB can be signed, so the timeline typically runs 12 to 24 months from signing to handover.",
      },
    ],
    publishedAt: "2026-07-23",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/ppjb-buyer-legal-consultation.webp",
    gallery: [
      {
        url: "/blog/off-plan-new-build-contract-signing.webp",
        alt: "A couple and their agent signing purchase documents inside a new-build apartment under construction, representing the moment a Bali off-plan PPJB is executed",
        credit: "Pexels / cottonbro studio",
        sourceUrl:
          "https://www.pexels.com/photo/a-couple-signing-real-estate-documents-with-a-realtor-inside-a-new-apartment-7647387/",
      },
      {
        url: "/blog/ppjb-contract-clause-review.webp",
        alt: "Two professionals reviewing a formal property contract clause by clause at a desk, representing the seven-day buyer review period required under Indonesian PPJB regulations",
        credit: "Pexels / Ketut Subiyanto",
        sourceUrl:
          "https://www.pexels.com/photo/two-adults-reviewing-and-discussing-a-business-contract-with-a-pen-and-clipboard-8730976/",
      },
    ],
    citations: [
      {
        label:
          "Permen PUPR No. 11/PRT/M/2019 - BPK RI JDIH: Ministerial Regulation governing PPJB form, mandatory clauses and notary obligations (Tier 1)",
        url: "https://peraturan.bpk.go.id/Home/Details/128152/permen-pupr-no-11prtm2019-tahun-2019",
      },
      {
        label:
          "PP No. 12 Tahun 2021 - BPK RI JDIH: Government Regulation defining the PPJB system and the 20% construction completion requirement (Tier 1)",
        url: "https://peraturan.bpk.go.id/Details/161842/pp-no-12-tahun-2021",
      },
      {
        label:
          "ILA Global Consulting: Property Handover Delay in Indonesia - buyer rights and denda clauses under Indonesian law (Tier 2)",
        url: "https://ilaglobalconsulting.com/property-handover-delay-in-indonesia/",
      },
      {
        label:
          "Emerhub: Bali Property Investment Guide for Foreign Investors - PPJB process and buyer protections (Tier 2)",
        url: "https://emerhub.com/bali/property-investment-in-bali/",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "bali-property-transfer-taxes-bphtb",
    title: "Transfer Taxes When Buying Bali Property: BPHTB and PPh",
    category: "investment",
    imageUrl: null,
    sortOrder: 43,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-07-24",
    heroImage: "/blog/bphtb-property-transfer-tax-rates-review.webp",
    metaDescription:
      "BPHTB at 5% and PPh Final at 2.5% apply at every Bali property closing. Who pays what, how each is calculated, and what changes for a PT PMA share transfer.",
    body: `<p>When you buy property in Bali, two one-time transfer taxes fall due at closing. The buyer pays BPHTB (Bea Perolehan Hak atas Tanah dan Bangunan, the Acquisition Duty on Land and Buildings) at 5% of the taxable acquisition value above a regional exemption floor. The seller simultaneously pays Final Income Tax (PPh Final) at 2.5% of the gross transaction price. Both must be settled before the PPAT (the land deed official) can sign the title deed, so they are closing costs, not deferred obligations.</p><p>BPHTB is a regional tax administered by each regency under <a href="https://peraturan.bpk.go.id/Details/38763/uu-no-28-tahun-2009" data-external="true">Law No. 28 of 2009 on Regional Taxes and Levies</a>. The formula is 5% multiplied by (NPOP minus NPOPTKP). NPOP (the Tax Object Acquisition Value) is the higher of the agreed sale price or the government's annual NJOP assessment. NPOPTKP is the regency's tax-free floor; national law sets the minimum at IDR 60 million for standard purchases, and Bali regencies including Tabanan set theirs in that range. On a villa priced at IDR 3 billion with an IDR 60 million floor, the BPHTB works out to 5% of IDR 2.94 billion, which is IDR 147 million. The PPAT calculates the amount, issues a payment slip, and you pay at a government-appointed bank before the deed signing. The validated receipt must be presented at the PPAT appointment.</p><p>The seller pays PPh Final under <a href="https://peraturan.bpk.go.id/Details/5755/pp-no-34-tahun-2016" data-external="true">Government Regulation No. 34 of 2016</a>. The rate is 2.5% of the gross transaction price or the NJOP, whichever is higher. For that same IDR 3 billion property, the seller's tax is IDR 75 million. PPh Final is a definitive tax: once paid, the seller has no further income tax exposure on that transaction regardless of actual profit. For government-subsidised simple housing below official price ceilings, the rate drops to 1%, but that category does not apply to the villa market.</p><p>If you buy a Bali villa by acquiring the shares of the <a href="/blog/pt-pma-setup-bali-property">PT PMA company</a> that holds it, the tax picture changes. No property title changes hands in a share sale, so BPHTB does not apply. What the selling shareholders face instead is income tax on their gain. For a non-resident seller, Indonesian law imposes Article 26 withholding tax at 20% on an estimated net figure equal to 25% of gross sale proceeds, giving an effective rate of 5% on proceeds, reduced if a double tax treaty applies. The buyer inherits the company along with all its obligations, so independent legal due diligence on the PT PMA's corporate records, contracts, and liabilities is essential before signing any share purchase agreement.</p><p>Beyond BPHTB and PPh, closing a Bali property deal involves a PPAT fee (capped at 1% of the transaction value by regulation and typically split between buyer and seller by agreement), a BPN land certificate registration fee, and notary charges. Total buyer-side transaction costs for a direct purchase generally run between 4% and 6% of the purchase price. These are estimates; confirm the exact figures with your PPAT or an independent Indonesian tax adviser before signing. This article is for general information only and is not financial or legal advice.</p>`,
    venues: [],
    faq: [
      {
        question: "Who pays BPHTB, the buyer or seller in a Bali property deal?",
        answer:
          "BPHTB is the buyer's tax. The seller pays PPh Final at 2.5% of the gross sale price under Government Regulation No. 34 of 2016. Both taxes must be paid before the PPAT can execute the title deed. The PPAT calculates both amounts, issues separate payment slips, and requires the validated bank receipts at the signing appointment.",
      },
      {
        question: "How is BPHTB calculated on a Bali villa purchase?",
        answer:
          "The formula is 5% multiplied by (NPOP minus NPOPTKP). NPOP is the higher of the agreed sale price or the government NJOP annual assessment. NPOPTKP is the regency tax-free floor, with a national minimum of IDR 60 million under Law No. 28 of 2009. On a villa priced at IDR 3 billion with a floor of IDR 60 million, the BPHTB bill is approximately IDR 147 million. You pay at a government-appointed bank before the deed appointment and present the validated slip to the PPAT.",
      },
      {
        question: "Are transfer taxes different for a PT PMA share transfer versus a direct property sale?",
        answer:
          "Yes. A direct property sale triggers BPHTB for the buyer (5%) and PPh Final for the seller (2.5%), both paid at closing. A PT PMA share transfer avoids BPHTB entirely because no property title changes hands. The selling shareholders pay income tax on their gain instead, with a 20% Article 26 withholding rate applied to 25% of proceeds for non-resident sellers, which is an effective rate of 5%, potentially reduced by a double tax treaty. Each route carries different tax exposure and different due diligence requirements, so model both options with an Indonesian tax adviser before signing.",
      },
    ],
    gallery: [
      {
        url: "/blog/property-purchase-deed-offer-signing.webp",
        alt: "Hands signing an Offer to Purchase Real Estate document at a closing table, representing the moment when BPHTB and PPh transfer taxes must be cleared before the Bali property deed is executed",
        credit: "Pexels / RDNE Stock project",
        sourceUrl: "https://www.pexels.com/photo/8292787/",
      },
      {
        url: "/blog/bphtb-tax-calculation-two-people-desk.webp",
        alt: "Two people reviewing tax forms with a calculator at a wooden desk, representing the calculation of BPHTB and PPh Final transfer taxes for a Bali property purchase",
        credit: "Pexels / Mikhail Nilov",
        sourceUrl: "https://www.pexels.com/photo/6963053/",
      },
    ],
    citations: [
      {
        label: "UU No. 28 Tahun 2009 - BPK RI JDIH: Law on Regional Taxes and Levies, governing BPHTB rate (max 5%), NPOPTKP floor (min IDR 60 million), and regional administration of the acquisition duty (Tier 1)",
        url: "https://peraturan.bpk.go.id/Details/38763/uu-no-28-tahun-2009",
      },
      {
        label: "PP No. 34 Tahun 2016 - BPK RI JDIH: Government Regulation on Final Income Tax from Transfer of Land and Building Rights, setting the 2.5% PPh Final rate for the seller (Tier 1)",
        url: "https://peraturan.bpk.go.id/Details/5755/pp-no-34-tahun-2016",
      },
      {
        label: "KPMG Indonesia Tax News Flash October 2016: Analysis of Government Regulation No. 34/2016 on income tax from land and building rights transfer (Tier 2)",
        url: "https://assets.kpmg.com/content/dam/kpmg/id/pdf/2016/10/id-tnf-oct16-tax-transfer-land-building-rights-gr34.pdf",
      },
      {
        label: "Emerhub: Bali Property Investment Guide for Foreign Investors - BPHTB, PPh Final, and PPAT fee breakdown (Tier 2)",
        url: "https://emerhub.com/bali/property-investment-in-bali/",
      },
    ],
  },
  {
    slug: "bali-vs-spain-property-investment",
    title: "Bali vs Spain Property for Foreign Investors",
    category: "investment",
    imageUrl: null,
    sortOrder: 44,
    metaDescription:
      "Spain offers freehold ownership and EU legal security; Bali offers higher yields and lower taxes. How the Costa del Sol and Bali compare for foreign investors.",
    body: `<p>Spain allows any foreign buyer, including US and UAE nationals, to own residential property as full freehold in perpetuity. No leasehold term, no company structure, and no residency permit is required. In Bali, the Basic Agrarian Law reserves Hak Milik (freehold title) for Indonesian citizens only. Foreign buyers must use a leasehold arrangement (typically 25 years with an optional renewal) or set up a <a href="/blog/pt-pma-setup-bali-property">PT PMA company</a> to hold a Hak Guna Bangunan title. Spain's ownership model is simpler and more liquid.</p><p>Entry prices differ sharply. Marbella property averaged roughly EUR 4,400 to EUR 5,500 per square metre by early 2026, up 8.1% in 2025 according to <a href="https://www.knightfrank.com/research/article/2026/4/piri-100-ultimate-prime-residential-property-index" data-external="true">Knight Frank's PIRI 100 index</a>. A modest villa on the Costa del Sol starts around EUR 1 million. Bali off-plan villas can be acquired for far less in US dollar terms, with leasehold product in the Tabanan area priced from around USD 200,000. Purchase taxes in Andalusia run 7% ITP on resale property, or 10% IVA plus 1.2% stamp duty on new builds. In Bali, the buyer pays BPHTB at 5% of the acquisition value while the seller covers PPh Final at 2.5%.</p><p>Rental yield is where Bali holds its clearest advantage. Prime villa areas such as Canggu typically produce gross yields of 7% to 15% depending on occupancy, management, and season. Marbella and the wider Costa del Sol deliver more in the range of 4% to 7% gross for villas, with the luxury segment at the lower end. Net returns in both markets fall after management fees, local taxes, and vacancy. These are illustrative ranges, not guarantees. This is general information, not financial advice.</p><p>Annual taxes are higher in Spain for non-EU owners. Rental income from Spanish property is taxed at 24% of gross income for non-EU residents with no expense deductions, per Spain's tax authority <a href="https://sede.agenciatributaria.gob.es/Sede/en_gb/no-residentes/irnr-sin-establecimiento-permanente/cuestiones-especificas-sobre-tributacion-inmuebles/renta-imputada-inmueble-urbano-uso-propio.html" data-external="true">AEAT</a>. Owners of vacant Spanish property also pay an annual imputed income tax. IBI council tax runs 0.4% to 1.1% of the cadastral value each year. A progressive wealth tax applies to Spanish-situs assets above EUR 700,000. In Bali, rental income is taxed at a flat 10% final withholding tax, PBB land tax is minimal, and there is no wealth tax on foreign-held property.</p><p>On short-term rentals, Malaga city froze new tourist rental licenses until August 2028 under a 2025 municipal moratorium. Marbella continues to issue licenses but now requires a 3/5 majority approval from the building's community of owners alongside a national registry registration. Bali requires a Pondok Wisata permit and local zoning compliance, but the licensing path remains open across most areas including the Tabanan corridor near OMA Townhouse. A local lawyer in each market is essential before signing.</p>`,
    venues: [],
    faq: [
      {
        question:
          "Can foreigners own freehold property in Spain more easily than in Bali?",
        answer:
          "Yes. Any non-resident, including US and UAE nationals, can purchase residential property in Spain as full freehold in perpetuity. No leasehold term, company structure, or residency visa is needed. In Bali, the Basic Agrarian Law reserves Hak Milik freehold title for Indonesian citizens only. Foreign buyers use either a leasehold arrangement or a PT PMA company structure to hold property. Spain's ownership is simpler and easier to sell or inherit, though it comes with higher entry costs and heavier ongoing taxes for non-EU owners.",
      },
      {
        question:
          "Are Bali or Spanish coastal rental yields higher for foreign investors?",
        answer:
          "Bali yields are generally higher. Prime villa areas such as Canggu report gross yields of 7% to 15%, though net returns depend heavily on occupancy and management quality. Marbella and the Costa del Sol typically deliver 4% to 7% gross for villas, with luxury product at the lower end. These are ranges, not guarantees, and net yields fall further once management fees, local taxes, and vacancy are factored in. This is general information, not financial advice.",
      },
      {
        question:
          "How do taxes compare for foreign property owners in Spain vs Bali?",
        answer:
          "Spain carries a significantly higher tax burden for non-EU owners such as US and UAE nationals. Rental income is taxed at 24% of gross with no expense deductions for non-EU residents, per Spain's AEAT. Vacant property owners pay an annual imputed income tax. IBI council tax, a progressive wealth tax on Spanish assets above EUR 700,000, and a Solidarity Tax on assets above EUR 3 million add further annual obligations. In Bali, rental income is taxed at a flat 10% final withholding tax, PBB land tax is minimal, and there is no wealth tax.",
      },
    ],
    publishedAt: "2026-07-25",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/marbella-costa-del-sol-aerial.webp",
    gallery: [
      {
        url: "/blog/marbella-white-villas-aerial.webp",
        alt: "Aerial view of densely packed whitewashed villas in a hillside residential development near Marbella, Costa del Sol, Spain, showing the scale of the local property market",
        credit: "mike-art-visual-creator / Pexels",
        sourceUrl:
          "https://www.pexels.com/photo/aerial-view-of-whitewashed-villas-in-marbella-36288577/",
      },
      {
        url: "/blog/marbella-beachfront-costa-del-sol.webp",
        alt: "Marbella beachfront from the sea, showing La Concha mountain backdrop, palm trees, and a row of residential properties along the Costa del Sol shoreline",
        credit: "WeDesignMarbella / Pexels",
        sourceUrl:
          "https://www.pexels.com/photo/beautiful-coastal-view-of-marbella-spain-37800921/",
      },
    ],
    citations: [
      {
        label:
          "Knight Frank PIRI 100 2026 - Prime Marbella residential prices rose 8.1% in 2025, above the 3.2% global luxury market average (Tier 2)",
        url: "https://www.knightfrank.com/research/article/2026/4/piri-100-ultimate-prime-residential-property-index",
      },
      {
        label:
          "DM Properties Marbella - Market Price Trends 2025-2026: Marbella averaged EUR 4,424/m2 in 2025 with 7.67% year-on-year growth (Tier 2)",
        url: "https://www.dmproperties.com/47867-marbella-property-market-price-trends-2025-2026",
      },
      {
        label:
          "AEAT (Spanish Tax Agency) - IRNR: imputed income and rental income tax for non-resident property owners, official rates (Tier 1)",
        url: "https://sede.agenciatributaria.gob.es/Sede/en_gb/no-residentes/irnr-sin-establecimiento-permanente/cuestiones-especificas-sobre-tributacion-inmuebles/renta-imputada-inmueble-urbano-uso-propio.html",
      },
      {
        label:
          "Welex Marbella - 2% ITP property transfer tax in Andalusia: key points for 2026, including the standard 7% ITP flat rate for resale property (Tier 2)",
        url: "https://www.welex.es/2-property-transfer-tax-in-andalusia-key-points-for-real-estate-professionals-in-2026/",
      },
      {
        label:
          "Lucas Fox / Dils - Capital gains tax for non-residents in Spain 2025: 24% rate on gains, 3% buyer withholding via Modelo 211 (Tier 2)",
        url: "https://www.lucasfox.com/news-and-press/articles/complete-guide-to-capital-gains-tax-for-non-residents-in-spain-2025-1",
      },
      {
        label:
          "Investropa - Spain property foreign ownership 2026: no restrictions on non-EU buyers; full freehold rights available to any nationality (Tier 2)",
        url: "https://investropa.com/blogs/news/spain-foreigner-rights",
      },
      {
        label:
          "Relo Real Estate - Best areas for high rental yields on the Costa del Sol 2026: Marbella villa yields typically 4% to 7% gross (Tier 2)",
        url: "https://www.reloreal.com/news/best-areas-to-invest-in-costa-del-sol-for-high-rental-yields-in-2026",
      },
    ],
    layoutVariant: "standard",
  },
  {
    slug: "hak-guna-bangunan-bali-pt-pma",
    title: "What Is Hak Guna Bangunan? PT PMA Property in Bali",
    category: "investment",
    imageUrl: null,
    sortOrder: 45,
    metaDescription:
      "Hak Guna Bangunan (HGB) is the Right to Build title a PT PMA uses to hold Bali property. Initial 30 years, up to 80 years with renewals. Complete guide.",
    body: `<p>Hak Guna Bangunan (HGB), or Right to Build, is the title a <a href="/blog/pt-pma-setup-bali-property">PT PMA company</a> holds when it acquires property in Bali. Defined under Article 35 of Indonesia's Basic Agrarian Law (Law No. 5 of 1960), HGB grants the right to construct and own buildings on land for a certified period, registered as a Sertifikat HGB with the <a href="https://www.atrbpn.go.id" data-external="true">National Land Agency (BPN)</a>. Foreigners cannot hold HGB in their own name. Only Indonesian citizens and Indonesian legal entities, including a PT PMA, qualify as holders.</p><p>Under Government Regulation No. 18 of 2021 (PP 18/2021), HGB on state or government-managed land runs for an initial 30 years, extendable by 20 years, then renewable for a final 30 years, giving a maximum of 80 years of tenure. On land originally held as Hak Milik (freehold owned by an Indonesian individual), HGB is limited to 30 years and is renewable only by private agreement with the landowner. Most Bali villas sold to PT PMA buyers start as Hak Milik land, and the title converts to HGB at the point of transfer.</p><p>Three titles matter to foreign investors. Hak Milik is perpetual freehold, reserved by law for Indonesian citizens only and unavailable to any company. Hak Pakai (Right to Use) can be held directly by a foreigner with a valid KITAS or KITAP residence permit for one personal residential property, but it generally cannot be mortgaged as bank collateral. HGB through a PT PMA is the standard commercial title. Its key practical advantage is that the SHGB certificate can be registered as Hak Tanggungan (a security interest) with an Indonesian bank, making leverage possible in a way Hak Pakai for a company does not allow.</p><p>When a PT PMA buys from an Indonesian seller holding Hak Milik, the title must convert. The seller formally releases the Hak Milik, and BPN issues a new Sertifikat HGB in the PT PMA's name. A licensed PPAT (Pejabat Pembuat Akta Tanah, the land deed official) prepares the Akta Jual Beli (sale and purchase deed). The PT PMA pays BPHTB acquisition duty at 5% of the transaction value, and the seller pays PPh Final at 2.5% of the gross amount. BPN registration typically takes several weeks to a few months depending on the local office and whether a title conversion is required.</p><p>A PT PMA holding HGB can exit in two ways. It can transfer the title directly to another eligible buyer through a new Akta Jual Beli executed before a PPAT, or it can sell the shares of the PT PMA itself, leaving the land certificate in the company's name while changing who owns the company. The <a href="/blog/bali-property-exit-strategy">exit strategy guide</a> covers both routes and the applicable taxes. One practical point to track: since mid-2025, BPN has tightened enforcement of the rule that HGB land must be actively developed within two years of acquisition, and renewal applications must be filed before the 30-year certificate lapses.</p>`,
    venues: [],
    faq: [
      {
        question:
          "How long does a Hak Guna Bangunan title last and can it be renewed?",
        answer:
          "HGB has a three-stage tenure structure under Government Regulation No. 18 of 2021. On state or government-managed land, the initial grant is up to 30 years, extendable by 20 years, and renewable for a final 30 years, giving a maximum of 80 years total. On land originally held as Hak Milik (Indonesian freehold), HGB is limited to 30 years and renewable only by private agreement with the landowner. Renewal applications must be submitted before the certificate lapses; HGB that expires without renewal may revert to state control, a rule BPN has enforced more strictly since mid-2025.",
      },
      {
        question:
          "What is the difference between HGB, Hak Pakai, and Hak Milik in Bali?",
        answer:
          "Hak Milik is perpetual freehold available only to Indonesian citizens. No company, whether locally or foreign-owned, can hold Hak Milik. Hak Pakai (Right to Use) can be held directly by a foreigner with a KITAS or KITAP residence permit for one personal residential property, and also by a PT PMA, but it generally cannot be registered as Hak Tanggungan (mortgage security) with an Indonesian bank. HGB (Right to Build) is held by a PT PMA company, valid for up to 80 years with renewals on state land, and it can be mortgaged as bank collateral. That mortgageability makes HGB the preferred title for PT PMA investors in rental villas and commercial property.",
      },
      {
        question: "Can a PT PMA sell a property held under HGB title?",
        answer:
          "Yes. A PT PMA holding HGB can transfer the title to another eligible buyer through an Akta Jual Beli (sale and purchase deed) signed before a licensed PPAT. The direct property transfer triggers BPHTB at 5% for the buyer and PPh Final at 2.5% for the selling PT PMA. Alternatively, the owner can transfer the shares of the PT PMA itself, which keeps the land certificate in the company name and changes only who owns the company. This share transfer method does not trigger BPHTB in the same way as a direct sale, but carries its own tax and due diligence implications. A licensed Indonesian notary-PPAT should be engaged for either route.",
      },
    ],
    publishedAt: "2026-07-26",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/land-certificate-stamped-verification.webp",
    gallery: [
      {
        url: "/blog/construction-plans-hardhat-topview.webp",
        alt: "Top-down view of architectural floor plans, a Purchase and Sale Agreement, and a white hard hat laid out on a surface in dramatic sunlight, representing the Right to Build planning documents a PT PMA requires before construction",
        credit: "Thirdman / Pexels",
        sourceUrl: "https://www.pexels.com/photo/8470057/",
      },
      {
        url: "/blog/legal-certificate-justice-law-desk.webp",
        alt: "A framed legal completion certificate alongside a Lady Justice bronze statue on a law firm desk, representing the certified property title (Sertifikat HGB) issued by Indonesia's National Land Agency (BPN) to a PT PMA company",
        credit: "Pavel Danilyuk / Pexels",
        sourceUrl: "https://www.pexels.com/photo/8112198/",
      },
    ],
    citations: [
      {
        label:
          "Indonesian Basic Agrarian Law (UUPA) Law No. 5 of 1960, Articles 35-40: defines Hak Guna Bangunan as the right to erect and own buildings on land; Article 36 lists eligible holders including Indonesian legal entities (PT PMA) (Tier 1)",
        url: "https://faolex.fao.org/docs/pdf/ins3920.pdf",
      },
      {
        label:
          "Government Regulation No. 18 of 2021 (PP 18/2021) on Land Rights and Registration: updated HGB duration to 30+20+30 years for a maximum of 80 years on state land (Tier 1)",
        url: "https://iglolaw.com/regulations/government-no-18-of-2021/",
      },
      {
        label:
          "ILA Global Consulting - Land Ownership and Title Transfer in Bali and Lombok: HGB, Hak Pakai, Hak Milik, and PT PMA acquisition process explained (Tier 2)",
        url: "https://ilaglobalconsulting.com/land-ownership-land-title-transfer-bali-lombok/",
      },
      {
        label:
          "Cekindo - Buying Property in Bali for Foreigners: PT PMA holds HGB for commercial property; Hak Milik reserved for Indonesian citizens only (Tier 2)",
        url: "https://www.cekindo.com/blog/buying-property-in-bali-essentials-for-foreigners",
      },
    ],
    layoutVariant: "standard",
  },
  {
    slug: "bali-property-inheritance-foreign-owners",
    title: "Bali Property Inheritance: What Foreign Owners Need to Know",
    category: "investment",
    imageUrl: null,
    sortOrder: 46,
    metaDescription:
      "Indonesia has no inheritance tax. This guide explains how Bali property passes to foreign heirs across PT PMA, leasehold, and Hak Pakai structures.",
    body: `<p>Indonesia has no inheritance or estate tax. What happens to your Bali property when you die comes down to how you hold it, and the PT PMA company structure is by far the most succession-friendly option for foreign investors.</p><p><strong>PT PMA (company ownership):</strong> Your heirs inherit shares in the Indonesian company, not the property itself. The company's HGB title stays unchanged, so there is no BPHTB (property acquisition duty) triggered by the transfer. Heirs update the shareholder register with Indonesia's Ministry of Law and Human Rights and may need a notarized share transfer deed. This is why the <a href="/blog/pt-pma-setup-bali-property">PT PMA structure</a> works well for families who want a clear handover path.</p><p><strong>Leasehold:</strong> A <a href="/blog/freehold-vs-leasehold-bali">leasehold right</a> can pass to heirs for the remaining contract term, but only if the original agreement contains an explicit assignability-on-death clause. Without that clause, a foreign heir may need a court order to claim the right. Always review this clause before signing any lease contract.</p><p><strong>Hak Pakai:</strong> Hak Pakai can transfer to a foreign heir only if the heir is legally resident in Indonesia with a valid <a href="/blog/bali-visa-property-owner-investor">KITAS or KITAP stay permit</a>. A non-resident foreign heir who inherits Hak Pakai must sell or transfer the title within one year under the Basic Agrarian Law (UUPA Law No. 5 of 1960), or it reverts to the state.</p><p>On tax: inheritance of property is exempt from Indonesian income tax under PPh Law No. 36 of 2008, Article 4(3)(a), and PMK 81/2024 confirms that land or building transfers caused by death are not subject to final income tax. If an actual land or building title transfers to an heir (as opposed to PT PMA shares), BPHTB applies at 5% of the taxable value above IDR 300 million, a more favorable threshold than a regular purchase. PT PMA share inheritance is handled under company law and does not trigger BPHTB.</p><p>The most practical estate planning step is an Indonesian notarial will that covers your Indonesian assets specifically. A foreign will is recognized in Indonesia when apostilled, translated into Bahasa Indonesia by a certified sworn translator, and registered with Indonesia's Central Will Registry. For a PT PMA, the company's articles of association should also name a succession mechanism directly. Work with an Indonesian notary and a specialist inheritance lawyer before any issue arises rather than after.</p>`,
    venues: [],
    faq: [
      {
        question:
          "Can I leave my Bali leasehold or PT PMA to a non-Indonesian heir?",
        answer:
          "With PT PMA, yes. Your heirs inherit your company shares, not the property directly, which is a standard corporate succession process under Indonesian company law. Neither the heir nor the property needs to change status. A leasehold can also pass to any heir for the remaining contract term, provided the lease agreement contains an explicit assignability-on-death clause. Neither path requires the heir to be an Indonesian citizen.",
      },
      {
        question:
          "Does Indonesia recognize a foreign will for Bali property?",
        answer:
          "Yes. A foreign will can be recognized in Indonesia if it is apostilled by the issuing country, translated into Bahasa Indonesia by a certified sworn translator, and registered with Indonesia's Central Will Registry. For a PT PMA, the company's articles of association and any shareholder agreement should address share succession separately, as company law governs those transfers rather than personal inheritance law.",
      },
      {
        question:
          "What is the inheritance tax on Bali property for foreigners?",
        answer:
          "Indonesia has no inheritance or estate tax. If an heir receives actual land or a building (a leasehold assignment or Hak Pakai transfer), they pay BPHTB at 5% of the value above an IDR 300 million threshold, which is more favorable than the standard purchase rate. A PT PMA share transfer on death does not trigger BPHTB, because no land title changes hands at the property level.",
      },
    ],
    publishedAt: "2026-07-27",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/estate-will-signing-elderly.webp",
    gallery: [
      {
        url: "/blog/inheritance-lawyer-consultation-couple.webp",
        alt: "A lawyer consults with a couple across a desk in a professional office, with a Lady Justice statue visible, representing the legal advice foreign Bali property owners should seek for estate planning",
        credit: "Karola G / Pexels",
        sourceUrl: "https://www.pexels.com/photo/7876150/",
      },
      {
        url: "/blog/estate-planning-law-firm-documents.webp",
        alt: "A Lady Justice bronze statue sits among legal documents and a laptop on a law firm desk, representing the Indonesian notarial process for registering a foreign will and succession documents",
        credit: "Karola G / Pexels",
        sourceUrl: "https://www.pexels.com/photo/7876093/",
      },
    ],
    citations: [
      {
        label:
          "PwC Worldwide Tax Summaries - Indonesia Individual Other Taxes: Indonesia has no inheritance, estate, or gift taxes (Tier 2)",
        url: "https://taxsummaries.pwc.com/indonesia/individual/other-taxes",
      },
      {
        label:
          "ILA Global Consulting - Inheritance in Indonesia for Foreigners: PT PMA share succession, Hak Pakai eligibility for resident heirs, will registration requirements (Tier 2)",
        url: "https://ilaglobalconsulting.com/inheritance-in-indonesia-for-foreigners/",
      },
      {
        label:
          "MUC Tax Advisory - Inheritance assets exempt from income tax under PPh Law No. 36/2008 Article 4(3)(a); BPHTB on inherited land/buildings at 5% above IDR 300 million threshold (Tier 2)",
        url: "https://muc.co.id/en/article/procedure-for-obtaining-a-tax-clearance-certificate-for-inheritance-assets",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "bali-vs-greece-property-investment",
    title: "Bali vs Greece Property for Foreign Investors",
    category: "investment",
    imageUrl: null,
    sortOrder: 47,
    metaDescription:
      "Greece lets US and UAE buyers own freehold; Bali requires leasehold or PT PMA. Compare yields, transfer taxes, rental tax, and the Greek Golden Visa change.",
    body: `<p>Greece and Bali both attract US and UAE property buyers, but ownership works very differently. In Greece, US and UAE nationals can buy freehold property in their own name in most of the country, with the same title rights as a Greek citizen. In Bali, Indonesian law reserves freehold title (Hak Milik) for Indonesian nationals. Foreign buyers access the market through a leasehold (commonly structured as 25 years with a 25-year renewal option, or 30 years with a 20-year extension), or a PT PMA foreign-owned company that holds a renewable Hak Guna Bangunan land right. Our <a href="/blog/foreigners-buy-property-bali">foreign ownership guide</a> explains each structure.</p><p>Transaction costs favour Greece at the point of purchase. Buyers of existing Greek residential property pay a transfer tax of 3.09% (3% plus a 0.09% municipal surcharge) on the higher of the contract price or the government's assessed value, per <a href="https://elxis.com/blog/how-much-is-property-transfer-tax-in-greece" data-external="true">Elxis</a>. In Indonesia, buyers pay BPHTB at 5% of the taxable acquisition value. Notary and registration fees apply on top in both markets.</p><p>Rental income tax differs in structure. Greece taxes non-resident rental income at a progressive rate: 15% on the first EUR 12,000, 25% on the amount up to EUR 35,000, and 45% above that, applied on gross rent after a 5% deemed expense deduction, per <a href="https://taxsummaries.pwc.com/greece/individual/other-taxes" data-external="true">PwC Greece</a>. Non-residents must file an annual Greek tax return. Indonesia withholds a flat 20% of gross rental income from non-residents under <a href="https://www.pajak.go.id/en/income-tax-article-26-income-tax-foreign-taxpayers" data-external="true">Article 26 of the income tax law</a>. No US-Indonesia tax treaty exists, so US nationals pay the full 20%. UAE residents may qualify for a reduced rate under the bilateral Indonesia-UAE treaty by providing a Certificate of Domicile.</p><p>On gross rental yield, Bali's established short-term rental areas typically run ahead. Agents and operators cite 8 to 15% gross for well-managed villas in Canggu and Uluwatu. Greek island short-term rentals in Mykonos and Santorini produce roughly 5 to 7% gross; Athens residential units average around 5%, per <a href="https://www.globalpropertyguide.com/europe/greece/rental-yields" data-external="true">Global Property Guide</a>. These are gross, pre-expense figures. Management fees, taxes, maintenance, and seasonal vacancy reduce net returns substantially in both markets. This is general market information and not financial advice.</p><p>Greece's Golden Visa was restructured under <a href="https://www.wfw.com/articles/understanding-the-new-golden-visa-law-%CE%BD%CE%BF-5100-2024-key-points-and-implications/" data-external="true">Law 5100/2024</a>, effective 31 August 2024. The minimum investment in high-demand zones (Attica, Thessaloniki, Mykonos, Santorini, and any island with more than 3,100 residents) rose to EUR 800,000, and qualifying properties are now prohibited from being listed on short-term rental platforms. Bali's five-year Second Home Visa is tied to a demonstrated bank balance, not property ownership, so buying a villa does not by itself create a residency pathway. For a comparison with other markets, see our guides on <a href="/blog/bali-vs-portugal-property-investment">Bali vs Portugal</a> and <a href="/blog/bali-vs-spain-property-investment">Bali vs Spain</a>.</p>`,
    venues: [],
    faq: [
      {
        question:
          "Can foreigners own freehold property in Greece more easily than in Bali?",
        answer:
          "Yes. US and UAE nationals can buy Greek property in freehold, in their own name, with full title rights in most of the country. In Bali, freehold is restricted to Indonesian nationals. Foreign buyers use a long-term leasehold (typically 25+25 or 30+20 years) or a PT PMA company holding a renewable HGB title. A border-zone exception applies in parts of northern Greece and certain eastern Aegean islands, where a Ministry of Defense permit is required before a non-EU buyer can complete a purchase.",
      },
      {
        question:
          "Are Bali or Greek island rental yields higher for villas?",
        answer:
          "Bali's established short-term rental areas typically report gross yields of 8 to 15% for well-managed villas in Canggu and Uluwatu. Mykonos and Santorini short-term rentals produce roughly 5 to 7% gross; Athens residential property averages around 5%. Both sets of figures are gross and pre-expense. Management fees, maintenance, seasonal vacancy, and local taxes reduce net returns significantly, and are not a guarantee of actual performance.",
      },
      {
        question:
          "How do taxes compare for foreign property owners in Greece vs Bali?",
        answer:
          "In Greece, non-resident rental income is taxed at 15% to 45% on a progressive scale (after a 5% deemed deduction), with an annual tax return required. In Indonesia, a flat 20% of gross rental income is withheld from non-resident foreign owners under Article 26 of the income tax law. At purchase, Greece charges 3.09% transfer tax for existing residential property; Indonesia charges BPHTB at 5%. Both markets impose annual property holding taxes (ENFIA in Greece, PBB in Indonesia) that are generally modest relative to property value.",
      },
    ],
    publishedAt: "2026-07-28",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/santorini-cliffside-villas-aegean.webp",
    gallery: [
      {
        url: "/blog/mykonos-cycladic-villa-pool.webp",
        alt: "Whitewashed Cycladic villa with a private pool and clear blue sky in Mykonos, Greece, showing the freehold property style available to foreign buyers",
        credit: "Abdulrahman Alyaarobi / Pexels",
        sourceUrl:
          "https://www.pexels.com/photo/whitewashed-villas-and-pool-in-mykonos-greece-38035858/",
      },
      {
        url: "/blog/mykonos-town-harbor-aerial.webp",
        alt: "Aerial sunset view of Mykonos town with whitewashed buildings and churches clustered on a rocky promontory surrounded by the Aegean Sea",
        credit: "Kelly / Pexels",
        sourceUrl:
          "https://www.pexels.com/photo/aerial-view-of-scenic-mykonos-town-in-greece-37844831/",
      },
    ],
    citations: [
      {
        label:
          "Greek Ministry of Economy and Finance: ENFIA (Single Real Estate Ownership Tax) - official overview of the annual Greek property tax applying to resident and non-resident owners (Tier 1)",
        url: "https://minfin.gov.gr/en/tax-policy/tax-guide/single-real-estate-ownership-tax-enfia/",
      },
      {
        label:
          "PwC Worldwide Tax Summaries - Greece Individual Other Taxes: non-resident rental income progressive tax rates (15%/25%/45%) and ENFIA surtax on portfolios above EUR 500,000 (Tier 2)",
        url: "https://taxsummaries.pwc.com/greece/individual/other-taxes",
      },
      {
        label:
          "Elxis: Property Transfer Tax in Greece - 3.09% rate (3% plus 0.09% municipal surcharge) on existing residential purchases (Tier 2)",
        url: "https://elxis.com/blog/how-much-is-property-transfer-tax-in-greece",
      },
      {
        label:
          "Watson Farley & Williams: Understanding Greek Golden Visa Law 5100/2024 - EUR 800,000 threshold in high-demand zones, short-term rental prohibition on qualifying properties (Tier 2)",
        url: "https://www.wfw.com/articles/understanding-the-new-golden-visa-law-%CE%BD%CE%BF-5100-2024-key-points-and-implications/",
      },
      {
        label:
          "Global Property Guide: Gross rental yields in Greece - Athens 4.99% average; island and regional market benchmarks (Tier 2)",
        url: "https://www.globalpropertyguide.com/europe/greece/rental-yields",
      },
      {
        label:
          "Indonesian Directorate General of Taxes (DJP): Article 26 income tax - 20% flat withholding on gross rental income paid to non-resident foreign taxpayers (Tier 1)",
        url: "https://www.pajak.go.id/en/income-tax-article-26-income-tax-foreign-taxpayers",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "bali-villa-building-permit-pbg-explained",
    title: "PBG Building Permits for Bali Villas: What Buyers Must Know",
    category: "investment",
    imageUrl: null,
    sortOrder: 48,
    metaDescription:
      "Indonesia replaced the old IMB building permit with PBG in 2021. Here is what every off-plan Bali villa buyer needs to know about PBG and SLF.",
    body: `<p>The PBG (Persetujuan Bangunan Gedung) is the building approval a developer must hold before starting construction in Indonesia. If you are buying off-plan in Bali, confirming the PBG exists and matches the unit you are purchasing is one of the most consequential due diligence checks you can make.</p><p>Indonesia retired the old IMB (Izin Mendirikan Bangunan) building licence in 2021 under Government Regulation No. 16 of 2021 (PP 16/2021), which implemented the Job Creation Law (Law No. 11 of 2020) for the construction sector. The old IMB was a discretionary administrative licence; the PBG is a standards-based approval issued when a design meets Indonesia's national technical building standards (NSPK). A PBG carries lifetime validity once issued. Applications go through the government's <a href="https://simbg.pu.go.id" data-external="true">SIMBG portal</a>, run by the Ministry of Public Works, with a statutory processing time of 28 working days from a complete submission. Before a developer can file for a PBG, they need a KKPR (zoning conformity approval) confirming the land is in a permitted tourism or residential zone and not in an agricultural green zone.</p><p>A second document, the SLF (Sertifikat Laik Fungsi), must be in hand at handover. The SLF is issued after construction is complete, once a government inspector confirms the finished structure, fire systems, and electrical and plumbing work match the approved PBG and meet safety standards. Without an SLF, the villa cannot be legally occupied, cannot be listed on short-term rental platforms, and cannot hold a Pondok Wisata or villa accommodation licence. For rental-use villas, the SLF is valid for five years before renewal is required.</p><p>Foreigners cannot hold a PBG personally. A legally structured Bali villa must show the PBG in the name of the developer's PT PMA, which holds an HGB (Hak Guna Bangunan) land right over the plot. You or your lawyer can verify the permit number directly on the SIMBG portal. See our <a href="/blog/bali-property-due-diligence-checklist">full due diligence checklist</a> for the complete list of documents to request before signing.</p><p>Enforcement has become concrete. In July 2025, authorities demolished 48 structures at Bingin Beach, Uluwatu, after a provincial inspection found they lacked valid permits. Bali Gubernatorial Decree No. 5 of 2025 prohibits new villa construction on rice fields, and Regional Regulation No. 4 of 2026 made agricultural land conversion a criminal offence with penalties up to five years in prison. For an off-plan buyer, the commercial risk is direct: multiple Bali agencies report that resale buyers demand 40 to 50 percent off the price of a property that cannot produce a clean permit chain.</p><p>When you sign a <a href="/blog/ppjb-contract-bali-off-plan-explained">PPJB (binding sale agreement)</a>, ask your notary to check the KKPR and PBG documents before you sign, not after construction ends. The contract should name delivery with a valid PBG and an issued SLF as a developer obligation, not a best-efforts promise.</p>`,
    venues: [],
    faq: [
      {
        question: "What replaced the IMB building permit in Indonesia?",
        answer:
          "Government Regulation No. 16 of 2021 (PP 16/2021) replaced the IMB (Izin Mendirikan Bangunan) with the PBG (Persetujuan Bangunan Gedung), implementing the Job Creation Law (Law No. 11 of 2020). The PBG is a standards-based approval confirming a building design meets national technical standards. It carries lifetime validity once issued. IMBs granted before 2021 remain valid for their original build.",
      },
      {
        question:
          "Does a Bali villa need both a PBG and an SLF before it can be rented out?",
        answer:
          "Yes. The PBG approves the building plans before construction starts. The SLF (Sertifikat Laik Fungsi) is issued after construction, once an inspector confirms the finished building matches approved plans and meets safety standards. A rental villa cannot legally operate or hold a Pondok Wisata or villa accommodation licence without both a valid PBG and a current SLF. For commercial rental villas, the SLF must be renewed every five years.",
      },
      {
        question:
          "Can an off-plan buyer verify a developer has the correct Bali building permit?",
        answer:
          "Yes. Permit numbers can be searched on the government SIMBG portal at simbg.pu.go.id, operated by the Ministry of Public Works. You or your Indonesian lawyer can confirm the PBG exists, covers the right floor area and building use, and is held in the developer's PT PMA name. Checking this before signing the PPJB is strongly recommended. The developer should also be able to show the KKPR zoning conformity approval, which must be in place before any PBG can be filed.",
      },
    ],
    publishedAt: "2026-07-29",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/pbg-permit-approval-stamp-document.webp",
    gallery: [
      {
        url: "/blog/construction-foundation-rebar-site-inspection.webp",
        alt: "Two workers inspecting a steel rebar grid at a building foundation during construction, illustrating the site inspection stage before a building approval is issued",
        credit: "Tkirkgoz / Pexels",
        sourceUrl: "https://www.pexels.com/photo/37733179/",
      },
      {
        url: "/blog/building-safety-inspection-team-hardhat.webp",
        alt: "A team of inspectors wearing hard hats conducting a safety walkthrough of a completed building, representing the SLF certificate inspection process in Bali",
        credit: "Pavel Danilyuk / Pexels",
        sourceUrl: "https://www.pexels.com/photo/7937743/",
      },
    ],
    citations: [
      {
        label:
          "Indonesian Ministry of Public Works: SIMBG (Sistem Informasi Manajemen Bangunan Gedung) - official portal for PBG and SLF applications and permit verification (Tier 1)",
        url: "https://simbg.pu.go.id/",
      },
      {
        label:
          "BPK Law Database: PP No. 16 Tahun 2021 - Government Regulation implementing the Building Construction Approval (PBG) in place of the IMB (Tier 1)",
        url: "https://peraturan.bpk.go.id/Details/161846/pp-no-16-tahun-2021",
      },
      {
        label:
          "Tarubali (Bali Provincial Spatial Information System): PBG and SLF - importance in the construction permitting process (Tier 1)",
        url: "https://tarubali.baliprov.go.id/persetujuan-bangunan-gedung-pbg-dan-sertifikat-laik-fungsi-slf-pentingnya-dalam-proses-konstruksi-bangunan-gedung/",
      },
      {
        label:
          "Emerhub: PBG Building Permit in Bali - application process, required documents, cost, and timeline (Tier 2)",
        url: "https://emerhub.com/bali/building-permit-pbg/",
      },
      {
        label:
          "Seven Stones Real Estate: Securing Your Villa in Bali - PBG and SLF building permits explained for investors (Tier 2)",
        url: "https://realestate.sevenstonesindonesia.com/securing-your-villa-in-bali-essential-pbg-slf-building-permits-explained/",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "bali-nominee-arrangement-property-risks",
    title: "Bali Nominee Arrangements: What Foreign Buyers Must Know",
    category: "investment",
    imageUrl: null,
    sortOrder: 49,
    metaDescription:
      "Nominee arrangements are illegal in Bali under UUPA Art. 26(2) and Law 25/2007. Learn the risks foreign buyers face and the three legal alternatives.",
    body: `<p>A nominee arrangement is when an Indonesian citizen holds property title in their own name on behalf of a foreign buyer who provides the purchase funds. This structure is explicitly prohibited under Indonesian law, and courts will not protect a foreign buyer who loses out when a nominee acts against their interests.</p><p>The prohibition rests on two statutes. The Basic Agrarian Law (UUPA, Law No. 5 of 1960) reserves Hak Milik (freehold title) exclusively for Indonesian citizens. Article 26(2) states that any act intended, directly or indirectly, to transfer Hak Milik to a foreign national is null and void, and the land may revert to the state. The <a href="https://jdih-storage.bkpm.go.id/jdih/jdih/2007UUINVESTMENT25-ENGLISH-.pdf" data-external="true">Investment Law (Law No. 25 of 2007)</a> adds a second layer: Article 33 explicitly prohibits any agreement in which shares in an Indonesian company are held for and on behalf of another person. Both arrangements are declared void from the outset.</p><p>Because the arrangement is void, courts cannot award restitution. Indonesian Supreme Court Decision No. 3020 K/Pdt/2014 confirmed this directly. An Indonesian nominee sold a Bali plot to a third party without the foreign buyer's consent. The court found both parties had committed an unlawful act under Civil Code Article 1365, and the foreign buyer recovered nothing. Supreme Court Circular No. 10 of 2020 (SEMA 10/2020) reinforced this position by instructing all courts to treat the registered certificate holder as the legal owner, regardless of any private agreement about who provided the funds.</p><p>Two further risks compound the core problem. If the nominee dies, the property passes automatically to their statutory heirs under Indonesian succession law, and those heirs have no obligation to honor an unenforceable private arrangement. A nominee can also mortgage the land without the buyer's knowledge, because they hold the registered title and the private nominee agreement grants the buyer no rights that Indonesian courts will recognize.</p><p>Bali Province formalized criminal enforcement in 2026. On 24 February 2026, Governor Wayan Koster signed <a href="https://realestate.sevenstonesindonesia.com/bali-officially-bans-nominee-practice-for-land-ownership/" data-external="true">Bali Provincial Regulation No. 4 of 2026</a>, which criminalizes nominee land arrangements in Bali Province with penalties of up to five years imprisonment and a fine of one billion rupiah (approximately USD 60,000). Intermediaries, agents, and notaries who help structure a nominee arrangement share criminal exposure under the regulation.</p><p>Foreign buyers have legal alternatives that avoid all of these risks. A <a href="/blog/pt-pma-setup-bali-property">PT PMA company</a> can hold land under a renewable Hak Guna Bangunan (HGB) title for up to 80 years in total. Foreign residents with a valid Indonesian stay permit (KITAS, KITAP, or the Second Home Visa) can hold <a href="/blog/hak-pakai-bali-foreign-buyers">Hak Pakai</a> directly in their own name under Government Regulation No. 18 of 2021. A notarized leasehold (Hak Sewa, UUPA Article 44) is the most common structure for buyers who prefer not to set up a company. For a full comparison, see our <a href="/blog/freehold-vs-leasehold-bali">ownership structures guide</a>. This article is general information and is not legal advice.</p>`,
    venues: [],
    faq: [
      {
        question:
          "Is it legal for a foreigner to use an Indonesian nominee to buy property in Bali?",
        answer:
          "No. Nominee arrangements are prohibited under Article 26(2) of the Basic Agrarian Law (UUPA, Law No. 5 of 1960) and Article 33 of the Investment Law (Law No. 25 of 2007). Both laws declare such arrangements null and void from inception. Bali Province also imposed criminal penalties under Perda No. 4 of 2026, signed 24 February 2026, with exposure for the foreign buyer, the nominee, and any intermediary who facilitates the structure. The three legal ownership routes for foreigners are a PT PMA company, Hak Pakai for visa holders, and a notarized leasehold.",
      },
      {
        question: "What risks does a Bali property nominee arrangement create?",
        answer:
          "The core risk is that the arrangement is void, so Indonesian courts cannot award restitution if the nominee acts against the buyer's interests. Documented risks include the nominee selling or mortgaging the property without consent (confirmed in Supreme Court Decision No. 3020 K/Pdt/2014), the land reverting to the state under UUPA Article 26(2), and property passing to the nominee's heirs on death with no obligation to the foreign buyer. From 2026, Bali Perda No. 4 of 2026 adds criminal exposure of up to five years imprisonment and a fine of one billion rupiah.",
      },
      {
        question:
          "What happens if the nominee dies or disputes ownership of my Bali property?",
        answer:
          "If the Indonesian nominee dies, the property passes automatically to their statutory heirs under Indonesian inheritance law, regardless of any private agreement. Heirs can include a spouse, children, and parents, each with a legal share. The foreign buyer has no enforceable claim because the private nominee agreement is void. If the nominee disputes ownership while alive, Indonesian courts follow Supreme Court Circular No. 10 of 2020 (SEMA 10/2020), which instructs courts to recognize the registered certificate holder as the legal owner, not the undisclosed foreign beneficiary.",
      },
    ],
    publishedAt: "2026-07-30",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/nominee-property-contract-blueprints.webp",
    gallery: [
      {
        url: "/blog/nominee-handshake-agreement-documents.webp",
        alt: "Two people shaking hands across a table with legal documents visible between them, representing the informal trust-based nominee arrangement that Indonesian law prohibits for foreign property buyers",
        credit: "Ron Lach / Pexels",
        sourceUrl:
          "https://www.pexels.com/photo/unrecognizable-hands-handshaking-over-table-9870223/",
      },
      {
        url: "/blog/nominee-legal-consultation-property.webp",
        alt: "A lawyer seated across from two clients in a law office with a Lady Justice figurine on the desk, illustrating the legal consultation a foreign buyer should seek before structuring a Bali property purchase",
        credit: "Karola G / Pexels",
        sourceUrl:
          "https://www.pexels.com/photo/couple-in-lawyer-office-7876153/",
      },
    ],
    citations: [
      {
        label:
          "Indonesia Basic Agrarian Law (UUPA), Law No. 5 of 1960, Article 26(2): any direct or indirect transfer of Hak Milik to a foreign national is null and void by law; land may revert to the state (Tier 1)",
        url: "https://peraturan.go.id/peraturan/view.html?id=11e44c4ea27e84bfa3100000fb5a0c5a",
      },
      {
        label:
          "BKPM: Indonesia Investment Law No. 25 of 2007, Article 33 (English translation) - nominee agreements for company shares explicitly prohibited and declared null and void (Tier 1)",
        url: "https://jdih-storage.bkpm.go.id/jdih/jdih/2007UUINVESTMENT25-ENGLISH-.pdf",
      },
      {
        label:
          "Kompas Properti: Supreme Court Circular SEMA No. 10 of 2020 - courts to recognize the certificate holder as legal owner; nominee name-borrowing practice not recognized (Tier 1, as reported by Kompas Properti)",
        url: "https://properti.kompas.com/read/2020/02/18/195049521/ma-tak-akui-praktik-pinjam-nama-wna-atas-kepemilikan-tanah",
      },
      {
        label:
          "Seven Stones Indonesia Real Estate: Bali Perda No. 4 of 2026 - criminal ban on nominee land arrangements; penalties up to 5 years and IDR 1 billion (Tier 2)",
        url: "https://realestate.sevenstonesindonesia.com/bali-officially-bans-nominee-practice-for-land-ownership/",
      },
      {
        label:
          "University of Indonesia Law Journal (Jurnal Reformasi Hukum Vol. 28): analysis of Denpasar District Court nominee case No. 274/Pdt.G/2020/PN Dps; courts applied UUPA Articles 9(1), 21(1), and 26(2) to void nominee agreements (Tier 2 academic)",
        url: "https://ojs.uid.ac.id/index.php/jrh/article/view/1024",
      },
      {
        label:
          "BPK Law Database: Government Regulation PP No. 18 of 2021, Article 51 - Hak Pakai for foreign nationals with valid Indonesian stay permits; maximum term 30 + 20 + 30 years (Tier 1)",
        url: "https://peraturan.bpk.go.id/Details/163505/pp-no-18-tahun-2021",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "best-area-bali-property-investment-2026",
    title: "Best Area in Bali to Buy Property in 2026",
    category: "location",
    imageUrl: null,
    sortOrder: 50,
    metaDescription:
      "The best area in Bali to buy property in 2026 depends on your goal: Canggu for yield, Uluwatu for growth, or Tabanan for lowest entry and widest upside.",
    body: `<p>Bali's main investment areas fall into four distinct markets, each with a different risk-return profile. Canggu leads in transaction volume and proven rental demand; Uluwatu leads in land price appreciation; Seminyak is largely saturated; and the Tabanan corridor, running from Kaba Kaba to Kedungu, offers the widest upside from the lowest entry point.</p><p>Canggu, in Badung Regency, accounts for roughly a third of all Bali property transactions. Land here runs from IDR 1.5 billion to 3 billion per are, and prime pool villas produce gross rental yields in the range of 10 to 18 percent, according to <a href="https://www.exotiqproperty.com/blog/where-to-buy-real-estate-in-bali" data-external="true">Exotiq Property</a>. Short-term rental occupancy in well-managed villas averages 70 to 80 percent annually. The trade-off is high entry cost and limited remaining land.</p><p>Uluwatu and the southern Bukit peninsula draw buyers who want lower entry with faster appreciation. Land there runs roughly 40 percent below Canggu pricing, yet net rental yields are broadly similar because cliff-view villa nightly rates run high. Land values on the Bukit have grown 25 to 35 percent in recent years as luxury hotel groups expand into the area.</p><p>Seminyak, between Canggu and Kuta, is a mature market. Nearly all buildable land is developed, new supply is minimal, and price growth has been flat. It suits buyers seeking an established yield-producing asset rather than capital appreciation.</p><p>The Tabanan corridor, including Kaba Kaba, Kedungu, and Nyanyi, offers land at 50 to 60 percent below Badung pricing. The growth catalyst is <a href="/blog/what-is-nuanu-creative-city">Nuanu Creative City</a>, a 40-hectare mixed-use development reshaping the area's profile. One check to run before buying: Bali's provincial government restricted new tourism construction on productive agricultural land in Tabanan and five other districts, per <a href="https://www.thejakartapost.com/indonesia/2025/09/17/bali-to-issue-regulationbanning-villa-and-hotel-construction-on-agricultural-land.html" data-external="true">The Jakarta Post</a>. Any project with permits already in place is unaffected, but confirming this is a due diligence step, not a formality.</p><p>Ubud serves a different buyer profile, focused on wellness retreats and boutique villas rather than the coastal short-term rental market. For a head-to-head comparison of Canggu and Tabanan, see our <a href="/blog/canggu-vs-tabanan-property-investment">Canggu vs Tabanan guide</a>. All yield and price figures are indicative ranges from Bali property agencies active in 2026 and are not guarantees. This is general information, not financial advice.</p>`,
    venues: [
      {
        name: "Canggu (Batu Bolong Beach)",
        distance: "20-25 min",
        coords: "-8.6478,115.1385",
        url: "https://maps.google.com/?q=Canggu+Bali",
      },
      {
        name: "Kedungu Beach, Tabanan",
        distance: "5-10 min",
        coords: "-8.6742,115.0939",
        url: "https://maps.google.com/?q=Kedungu+Beach+Tabanan+Bali",
      },
      {
        name: "Uluwatu, Bukit Peninsula",
        distance: "50-60 min",
        coords: "-8.8291,115.0851",
        url: "https://maps.google.com/?q=Uluwatu+Bali",
      },
      {
        name: "Seminyak Beach",
        distance: "30-35 min",
        coords: "-8.6938,115.1618",
        url: "https://maps.google.com/?q=Seminyak+Bali",
      },
    ],
    faq: [
      {
        question:
          "Which Bali area has the highest rental yields: Canggu, Uluwatu, or Tabanan?",
        answer:
          "Canggu consistently achieves the highest gross rental yields for pool villas, typically 10 to 18 percent, driven by deep year-round demand from digital nomads and short-stay tourists. Uluwatu produces broadly similar net yields despite lower entry prices because cliff-view villa nightly rates run high. Tabanan yields are lower but growing as Nuanu Creative City and the Kedungu coastal strip attract operators. Yield figures are indicative ranges from Bali property agencies, not guarantees, and depend on management quality, villa design, and occupancy. This is not financial advice.",
      },
      {
        question:
          "Is Ubud or Seminyak better for a Bali investment villa?",
        answer:
          "These areas serve different guests and are difficult to compare on raw yield alone. Seminyak is a mature coastal market with established tourist infrastructure, minimal new land supply, and flat recent price growth. Ubud draws a wellness and cultural travel demographic with distinct nightly rates and occupancy patterns. Seminyak suits a buyer seeking a stable, established rental asset in a well-known location; Ubud suits one seeking a boutique lifestyle property with a niche occupancy profile. Neither currently matches Canggu or Uluwatu for transaction liquidity or land appreciation pace.",
      },
      {
        question:
          "What areas of Bali are seeing the fastest property price growth?",
        answer:
          "Uluwatu and the southern Bukit peninsula have seen the fastest recent land price growth, with appreciation of 25 to 35 percent in recent years according to Bali property agencies. The Tabanan corridor, including Kedungu and Kaba Kaba, is the emerging market with the widest potential upside from a lower current base, driven by the Nuanu Creative City development and the westward expansion of the Canggu corridor. Canggu itself has appreciated strongly over five years but is closer to its price ceiling as available land is largely built out. These figures are indicative estimates from market participants, not forecasts, and are not financial advice.",
      },
    ],
    publishedAt: "2026-07-31",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/bali-rocky-coastline-aerial.webp",
    gallery: [
      {
        url: "/blog/uluwatu-cliff-coastline-sunset.webp",
        alt: "Aerial view of Uluwatu's limestone cliff face dropping to the Indian Ocean at dusk, with waves breaking at the base and a small structure visible on the clifftop, representing one of Bali's fastest-appreciating property corridors",
        credit: "Saksham Vikram / Pexels",
        sourceUrl:
          "https://www.pexels.com/photo/stunning-cliffside-view-in-uluwatu-bali-at-sunset-30286799/",
      },
      {
        url: "/blog/bali-black-sand-beach-aerial.webp",
        alt: "Top-down aerial of a Bali black sand beach with white foam from breaking waves, characteristic of the volcanic coastline running through the Tabanan and west Badung corridor near Kedungu and Nyanyi",
        credit: "Agung Pandit Wiguna / Pexels",
        sourceUrl:
          "https://www.pexels.com/photo/aerial-view-of-a-brown-beach-17053179/",
      },
      {
        url: "/blog/bali-coastal-neighborhood-aerial.webp",
        alt: "Aerial view of a dense Bali coastal neighborhood with traditional terracotta-tiled rooftops and green gardens stretching toward a blue ocean horizon, illustrating the built-out character of established areas such as Seminyak and southern Canggu",
        credit: "Tom Fisk / Pexels",
        sourceUrl:
          "https://www.pexels.com/photo/aerial-view-of-bali-coastal-landscape-in-indonesia-34595065/",
      },
    ],
    citations: [
      {
        label:
          "Exotiq Property: Where to buy real estate in Bali - area guide covering Canggu, Uluwatu, Seminyak, and Tabanan with pricing and yield context (Tier 2)",
        url: "https://www.exotiqproperty.com/blog/where-to-buy-real-estate-in-bali",
      },
      {
        label:
          "Emerhub: Where to Invest in Bali - best areas for foreign investors including ownership structure and yield overview (Tier 2)",
        url: "https://emerhub.com/bali/best-areas-to-invest-bali/",
      },
      {
        label:
          "The Jakarta Post: Bali to issue regulation banning villa and hotel construction on agricultural land in six districts including Tabanan (Tier 1 news)",
        url: "https://www.thejakartapost.com/indonesia/2025/09/17/bali-to-issue-regulationbanning-villa-and-hotel-construction-on-agricultural-land.html",
      },
    ],
    showMap: true,
    mapCoords: "-8.700,115.120",
    layoutVariant: "map",
  },
  {
    slug: "bali-land-use-zoning-for-villa-investors",
    title: "Bali Land Use Zoning: Can You Build a Rental Villa There?",
    category: "investment",
    imageUrl: null,
    sortOrder: 51,
    metaDescription:
      "Not every Bali plot allows a rental villa. Learn Bali land use zones (pink, yellow, green), how to check before buying, and the 2025 agricultural land rules.",
    body: `<p>Not every Bali plot allows a rental villa. Bali's land use is governed by a provincial spatial plan (RTRW) established under <a href="https://peraturan.bpk.go.id/Details/262423/perda-prov-bali-no-2-tahun-2023" data-external="true">Perda No. 2 of 2023</a>, which divides all land in the province into zones with distinct building rights. Buying a parcel without confirming its zone first is the most common and most expensive mistake foreign buyers make.</p><p>The pink zone (kawasan pariwisata, tourist area) is where short-term rental villas legally belong. Hotels, resorts, and holiday accommodation are permitted here. The yellow zone (kawasan permukiman, residential area) allows housing and some long-stay villas, depending on the regency's detailed plan. The green zone (kawasan pertanian, agricultural area) is where problems arise. Commercial villa construction on agricultural land is prohibited under the RTRW, and enforcement has tightened sharply since 2024. Conservation zones carry the strictest rules and exclude all commercial development.</p><p>Enforcement hardened further in late 2025. Governor Wayan Koster issued Gubernatorial Decree No. 5 of 2025, prohibiting any conversion of Sustainable Food Crop Land (LP2B) and Standard Rice Field Area (LBS) for non-agricultural use. The decree became law on December 2, 2025. Bali's rice field coverage fell from 70,996 hectares in 2019 to approximately 64,474 hectares by early 2026, losing around 1,000 hectares a year. Developers who already held a valid building permit (PBG) before the decree are not affected. Any new permit application on protected agricultural land faces rejection. For more on building permits, see our <a href="/blog/bali-villa-building-permit-pbg-explained">guide to PBG permits</a>.</p><p>You can run a preliminary zone check using the national GISTARU portal at <a href="https://gistaru.atrbpn.go.id" data-external="true">gistaru.atrbpn.go.id</a>, operated by the Ministry of Agrarian Affairs (ATR/BPN). For a formal answer, request an SKRK (Surat Keterangan Rencana Kota, zoning certificate) from the local regency planning office, or ask your PPAT notary to obtain a KKPR (space utilization conformity document) through the OSS portal. One practical limit: Bali's detailed zoning layer (RDTR) covered only about 23 percent of the province as of mid-2024, so the online map may not resolve every parcel. For those areas, a direct inquiry to the regency planning office (BAPPEDA) gives the definitive answer.</p><p>Getting the zone wrong carries real consequences. Badung authorities demolished more than 40 villas in Bingin in 2024 for zone violations, and fines for unauthorized construction average around IDR 500 million (roughly USD 32,000). A 2023 Bali Provincial Government report identified 120 properties in Bingin and Uluwatu as breaching zone restrictions. Under the 2025 decree, converting LP2B land for a villa can now result in criminal prosecution rather than administrative penalties alone. Check the zone before you sign. For a full pre-purchase checklist, see <a href="/blog/bali-property-due-diligence-checklist">Bali off-plan due diligence</a>.</p>`,
    venues: [],
    faq: [
      {
        question:
          "What is the difference between green zone and tourist zone land in Bali?",
        answer:
          "The pink tourist zone (kawasan pariwisata) is for commercial hospitality, including rental villas, hotels, and resorts. A short-term rental permit (Pondok Wisata or hotel license) can only be issued on correctly zoned tourist land. The green zone (kawasan pertanian) is agricultural land where commercial villa construction is prohibited under Perda No. 2/2023. Buildings in green zones must serve farming or conservation purposes. Buying a green-zone plot expecting to build a rental villa is not legally workable.",
      },
      {
        question:
          "Can a foreign buyer check the zoning of a Bali plot before buying?",
        answer:
          "Yes. Start with the GISTARU interactive map at gistaru.atrbpn.go.id, run by the Ministry of Agrarian Affairs (ATR/BPN). The map shows colour-coded zones across Bali. Follow that with a formal SKRK zoning certificate from the local regency planning office, which confirms the zone, building coverage ratio, and permitted uses for the specific parcel. Your PPAT notary can also verify through the OSS portal (oss.go.id) using a KKPR application. Treat the online map as an initial screen, not a final answer, since Bali's detailed zoning layer (RDTR) covered only about 23 percent of the province as of mid-2024.",
      },
      {
        question:
          "What happens if a Bali villa is built on illegally zoned land?",
        answer:
          "Authorities can issue a demolition order, revoke the building permit (PBG), and impose fines. In 2024, Badung regency demolished more than 40 villas in Bingin for zone violations. Fines for unauthorized construction average around IDR 500 million (roughly USD 32,000). Under Bali Gubernatorial Decree No. 5 of 2025, converting LP2B protected rice field land for villa construction can also result in criminal prosecution, not just administrative penalties.",
      },
    ],
    publishedAt: "2026-08-01",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/bali-village-green-zone-aerial.webp",
    gallery: [
      {
        url: "/blog/bali-rice-fields-village-development-aerial.webp",
        alt: "Aerial view of rural Bali showing green rice paddies alongside village rooftops and agricultural land, illustrating the contrast between Bali's protected green zones and permissible development areas",
        credit: "Wayan Parmana / Pexels",
        sourceUrl: "https://www.pexels.com/photo/6801571/",
      },
      {
        url: "/blog/bali-agricultural-zone-rice-paddies-hut.webp",
        alt: "Drone view of lush green Balinese rice paddies with a solitary hut, representing the agricultural green zone land where commercial villa construction is prohibited under Bali's RTRW spatial plan",
        credit: "Tom Fisk / Pexels",
        sourceUrl: "https://www.pexels.com/photo/35669317/",
      },
    ],
    citations: [
      {
        label:
          "Peraturan Daerah Provinsi Bali No. 2 Tahun 2023 (RTRW Bali 2023-2043) - official provincial spatial plan regulation (Tier 1)",
        url: "https://peraturan.bpk.go.id/Details/262423/perda-prov-bali-no-2-tahun-2023",
      },
      {
        label:
          "Taru Bali (Bali Provincial Spatial Planning Information System) - RTRWP zone guidance and updates (Tier 1)",
        url: "https://tarubali.baliprov.go.id/rtrwp-bali/",
      },
      {
        label:
          "GISTARU (Ministry of Agrarian Affairs ATR/BPN) - national interactive zoning map portal (Tier 1)",
        url: "https://gistaru.atrbpn.go.id",
      },
      {
        label:
          "The Jakarta Post: Bali to issue regulation banning villa and hotel construction on agricultural land in six districts including Tabanan (Tier 1 news)",
        url: "https://www.thejakartapost.com/indonesia/2025/09/17/bali-to-issue-regulationbanning-villa-and-hotel-construction-on-agricultural-land.html",
      },
      {
        label:
          "Emerhub: Bali Criminalizes Rice Field Conversions - LP2B land protection and enforcement implications for villa buyers (Tier 2)",
        url: "https://emerhub.com/news/bali-criminalizes-rice-field-conversions/",
      },
    ],
    layoutVariant: "gallery",
  },
  {
    slug: "bali-leasehold-renewal-process-investors",
    title: "Bali Leasehold Renewal: What Investors Need to Negotiate",
    category: "investment",
    imageUrl: null,
    sortOrder: 52,
    metaDescription:
      "Bali leasehold renewal has no statutory right to renew. Learn how Hak Sewa and HGB extensions work, when to negotiate, and what clauses to demand upfront.",
    body: `<p>A Bali leasehold renewal is only as strong as the extension clause written into the original deed. Indonesian law gives foreign buyers no automatic right to renew a private lease (Hak Sewa), so every year of tenure beyond the initial term depends on language your notary drafted before you signed.</p><p>Most foreign buyers hold Bali property through a Hak Sewa, a private lease executed before a licensed Indonesian notary (PPAT). The term is whatever the parties negotiate; developers commonly offer 25 to 30 years as the initial period, with extension clauses that push the total effective term to 50 to 80 years. Because Hak Sewa is not registered at the National Land Agency (BPN), the notarized deed in Bahasa Indonesia is your entire legal protection. English translations carry no independent weight in an Indonesian court.</p><p>Buyers who purchase through a PT PMA company hold Hak Guna Bangunan (HGB), a BPN-registered title. Under Government Regulation PP 18 of 2021, HGB runs 30 years initially, extendable for 20 years, then renewable for another 30 years, for a maximum of 80 years. Renewal is an administrative application to the local land office (kantor pertanahan), not a private negotiation. File it at least 12 months before the title lapses, and keep land tax (PBB) payments current, since arrears can block the renewal.</p><p>On the Hak Sewa side, established Bali property consultancies agree: lock the extension terms in at signing, not later. Once your villa is built and earning rental income, the landowner's negotiating leverage grows substantially. The clause wording is what separates a meaningful protection from a formality. A jaminan perpanjangan (guarantee of extension) creates a binding contractual obligation; a prioritas perpanjangan (priority right) gives you only first refusal and is far weaker. For renewal pricing, a three-valuer appraisal by KJPP-certified Indonesian appraisers is the most commonly recommended balanced approach. Avoid any clause that sets the renewal price by "mutual agreement" with no independent valuation mechanism. Also confirm the clause explicitly binds the landowner's heirs and successors in title.</p><p>If a guarantee clause exists and the landowner refuses to honor it, you have grounds to pursue specific performance or damages in an Indonesian civil court under the Civil Code. In practice, proceedings move slowly and are conducted in Bahasa Indonesia, so enforcement is not guaranteed even with a strong clause. Where no extension clause exists at all, structures you built on the land revert to the freehold owner when the term ends. This is general information and not legal advice. For ownership structures available to US and UAE buyers, see our <a href="/blog/foreigners-buy-property-bali">guide for foreign buyers</a> and our <a href="/blog/freehold-vs-leasehold-bali">freehold vs leasehold comparison</a>. Confirm your specific position with a licensed Indonesian PPAT notary before committing.</p>`,
    venues: [],
    faq: [
      {
        question:
          "When should a Bali leasehold renewal be negotiated, at signing or later?",
        answer:
          "At the time of signing the original lease. Once a villa is built and generating rental income, the landowner's negotiating leverage increases significantly. Where an existing lease lacks a strong extension clause, industry guidance recommends approaching renewal talks 3 to 5 years before the term ends, while the property is still generating income and the buyer still holds some leverage. Inside 12 months of expiry, that leverage shifts almost entirely to the landowner.",
      },
      {
        question:
          "What happens if a Bali landowner refuses to renew a leasehold?",
        answer:
          "It depends on the contract language. If the deed contains a jaminan perpanjangan (guarantee of extension), the refusal is a breach of contract under the Indonesian Civil Code, giving you grounds to sue for specific performance or damages. If the deed has no extension clause, or only a prioritas perpanjangan (priority right), you have no statutory claim to renewal. Without a binding clause, all structures built on the land revert to the freehold owner at the end of the term, with no statutory compensation requirement.",
      },
      {
        question:
          "How is leasehold renewal price set for a Bali villa?",
        answer:
          "Three pricing mechanisms appear in market practice. A fixed price written in IDR into the original deed is the most protective for the buyer but rare, since landowners anticipating land appreciation are rarely willing to fix the price decades in advance. A three-valuer appraisal by KJPP-certified Indonesian licensed appraisers is the most balanced approach recommended by Bali property specialists. A third option is a formula linked to Statistics Indonesia (BPS) CPI inflation data. Avoid any clause that says the price will be set by mutual agreement with no independent valuation mechanism.",
      },
    ],
    publishedAt: "2026-08-02",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/leasehold-renewal-handshake-agreement.webp",
    gallery: [
      {
        url: "/blog/bali-villa-infinity-pool-sunset.webp",
        alt: "Bali-style villa with infinity pool reflecting a golden sunset sky and tropical greenery, representing the leasehold asset a foreign investor needs to protect through a well-drafted lease extension clause negotiated at signing",
        credit: "Kevin Yung / Pexels",
        sourceUrl: "https://www.pexels.com/photo/34790496/",
      },
      {
        url: "/blog/leasehold-contract-clause-review.webp",
        alt: "Two people reviewing and signing a property purchase document at a desk, illustrating the importance of negotiating leasehold extension clauses and renewal pricing mechanisms at the time of signing the original Bali lease deed",
        credit: "RDNE Stock Project / Pexels",
        sourceUrl: "https://www.pexels.com/photo/8292787/",
      },
    ],
    citations: [
      {
        label:
          "ILA Global Consulting: Leasing Property in Bali - Hak Sewa structure, notary requirements, and extension clause best practices (Tier 2)",
        url: "https://ilaglobalconsulting.com/leasing-property-bali/",
      },
      {
        label:
          "Emerhub: Leasehold Property in Bali for Foreign Investors - when and how to negotiate renewals (Tier 2)",
        url: "https://emerhub.com/bali/leasing-property/",
      },
      {
        label:
          "Exotiq Property: What is a Leasehold Title in Bali - term structure, extension clause types, and pricing mechanisms (Tier 2)",
        url: "https://www.exotiqproperty.com/blog/leasehold-title-bali",
      },
      {
        label:
          "ICLG: Indonesia Real Estate Laws and Regulations 2025 - HGB renewal process under PP 18/2021 (authoritative legal reference)",
        url: "https://iclg.com/practice-areas/real-estate-laws-and-regulations/indonesia",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "bali-villa-occupancy-rates-investors",
    title: "Bali Villa Occupancy Rates: What Investors Should Expect",
    category: "investment",
    imageUrl: null,
    sortOrder: 53,
    metaDescription:
      "What occupancy can a Bali rental villa realistically expect? BPS data shows 60 to 75 percent annually, with clear peaks in July to August and at Christmas.",
    body: `<p>A well-positioned Bali rental villa can realistically expect annual occupancy in the range of 60 to 75 percent, based on official accommodation data and short-term rental platform figures. Location, management quality, and the time of year each move that figure considerably.</p><p>The clearest benchmark comes from <a href="https://bali.bps.go.id/en/publication/2025/10/29/87025aedfe6f78db04bac3e5/room-occupancy-rate-accommodation-bali-province-2024.html" data-external="true">BPS Statistics Indonesia</a>, which publishes monthly Room Occupancy Rates (TPK) for Bali's classified hotels. The annual average for star-rated accommodation reached 62.36 percent in 2024. Monthly figures show the seasonal spread: January 2024 came in at 56.27 percent while August 2024 hit 70.16 percent. Privately managed villas on short-term rental platforms track a similar arc; <a href="https://airbtics.com/annual-airbnb-revenue-in-bali-indonesia/" data-external="true">Airbtics</a> reported a median occupancy of roughly 63 percent for Bali listings across the February 2025 to January 2026 period.</p><p>Seasonality is the factor that matters most for yield planning. Bali has two demand peaks. The dry-season peak (July through August and the Christmas to New Year window) pushes prime-zone properties toward 75 to 85 percent occupancy. The shoulder months of February through May see that drop to 45 to 55 percent. Bali's rainy season does not deliver the near-shutdown seen in parts of Thailand. International arrivals grew 19.4 percent in 2024 to 6.33 million visitors, and sustained long-haul demand from Australia, the US, and Europe keeps off-season occupancy from falling as steeply as it does in markets with narrower visitor bases.</p><p>Location amplifies the effect. Villas in Canggu, Seminyak, and Uluwatu carry deep booking-platform histories and proximity to surf and dining that keeps guests coming in quieter months. Emerging areas such as Tabanan and Kaba Kaba offer lower entry prices and growing demand driven partly by the <a href="/blog/what-is-nuanu-creative-city">Nuanu Creative City development</a>, though their occupancy track records are still short. Management quality runs a close second to location: professionally operated properties that handle dynamic pricing, photography, and guest communications typically outperform self-managed equivalents by 10 to 15 percentage points on annual occupancy.</p><p>One factor worth noting: active listings in Bali grew roughly 18 percent year-on-year through 2025, which puts downward pressure on average daily rates even while occupancy stays broadly stable. A villa with differentiated design or a distinct amenity set holds its bookings better as the market deepens. These figures are a guide for due diligence, not a guaranteed return. Actual performance depends on the specific property, the operator you appoint, and market conditions that can change. This is not financial advice; consult a qualified property adviser before committing capital.</p>`,
    venues: [],
    faq: [
      {
        question:
          "What is the average occupancy rate for Bali villas in peak and off season?",
        answer:
          "In peak season (July through August and the Christmas to New Year window), well-managed villas in prime zones commonly reach 75 to 85 percent occupancy. In the shoulder months of February through May, the same properties typically see 45 to 55 percent. BPS Statistics Indonesia data for star-rated accommodation in Bali shows an annual average of 62.36 percent for 2024, with August hitting 70.16 percent and January at 56.27 percent. Short-term rental platforms report a similar mid-year median for private villa listings.",
      },
      {
        question:
          "How does Bali villa occupancy compare to Phuket or Mykonos?",
        answer:
          "Direct comparison is difficult because reporting methods differ across markets. Bali's year-round visitor base, drawing both short-haul travellers from Australia and long-haul arrivals from the US and Europe, produces a more even occupancy curve than Phuket, where demand outside the November to April high season can fall sharply. Mykonos is intensely seasonal with very high occupancy from June to September but near-zero from October to May. Bali's annual average of roughly 62 to 63 percent across all classified accommodation is higher than many island leisure markets maintain across a full twelve months.",
      },
      {
        question:
          "What factors most affect Bali villa occupancy rates?",
        answer:
          "Location is the largest single factor; established short-stay zones in Canggu, Seminyak, and Uluwatu consistently outperform newer or off-track areas. Professional management that handles dynamic OTA pricing, high-quality photography, and prompt guest communications typically adds 10 to 15 percentage points to annual occupancy compared with self-management. Villa design quality and distinctiveness matter increasingly as the number of active listings grows. Finally, booking-window timing: demand for peak-season dates accelerates 6 to 8 weeks out, and operators who adjust minimum-stay rules and pricing at that point capture the highest average daily rates.",
      },
    ],
    publishedAt: "2026-08-03",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/bali-cliffside-resort-villa-aerial.webp",
    gallery: [
      {
        url: "/blog/tropical-resort-pool-guests-aerial.webp",
        alt: "Aerial view of a tropical resort showing guests in a large outdoor pool surrounded by palm trees and beach vegetation, illustrating the occupancy demand that drives Bali short-term rental yields",
        credit: "Danilo Lopes / Pexels",
        sourceUrl: "https://www.pexels.com/photo/tropical-resort-aerial-view-with-pools-and-palm-trees-33191057/",
      },
      {
        url: "/blog/bali-villa-garden-waterfeature.webp",
        alt: "Ground-level view of a Balinese villa garden with a reflective water feature, decorative stone bowls, and tropical palms, representing the style of property that attracts short-term rental guests to Bali",
        credit: "Kseniya Kobi / Pexels",
        sourceUrl: "https://www.pexels.com/photo/garden-resort-with-palm-trees-near-swimming-pool-8159777/",
      },
    ],
    citations: [
      {
        label:
          "BPS Statistics Indonesia Bali Province: Room Occupancy Rate Accommodation Bali Province 2024 - annual star hotel TPK 62.36 percent (Tier 1)",
        url: "https://bali.bps.go.id/en/publication/2025/10/29/87025aedfe6f78db04bac3e5/room-occupancy-rate-accommodation-bali-province-2024.html",
      },
      {
        label:
          "BPS Statistics Indonesia Bali Province: Tourism Overview August 2025 - monthly TPK data including August 2024 peak at 70.16 percent (Tier 1)",
        url: "https://bali.bps.go.id/en/pressrelease/2025/10/01/717985/tourism-overview-of-bali-province--august-2025.html",
      },
      {
        label:
          "BPS Statistics Indonesia Bali Province: Foreign Tourist Statistics of Bali Province 2024 - 6.33 million international arrivals, 19.4 percent annual growth (Tier 1)",
        url: "https://bali.bps.go.id/en/publication/2025/07/28/ebb7c3b73638d228089e6cea/foreign-tourist-statistics-of-bali-province-2024.html",
      },
      {
        label:
          "Airbtics: Bali Airbnb Data 2026 - median short-term rental occupancy approximately 63 percent for the February 2025 to January 2026 period (Tier 2 industry data)",
        url: "https://airbtics.com/annual-airbnb-revenue-in-bali-indonesia/",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "bali-vs-mauritius-property-investment",
    title: "Bali vs Mauritius Property for Foreign Investors",
    category: "investment",
    imageUrl: null,
    sortOrder: 54,
    metaDescription:
      "Bali vs Mauritius property for foreign investors: freehold in Mauritius versus leasehold in Bali, with rental yields, taxes, and residency compared.",
    body: `<p>Both Bali and Mauritius attract foreign property buyers with island settings and lifestyle appeal, but they sit at opposite ends of several key axes: Mauritius offers freehold title and an automatic residence permit above a price threshold; Bali delivers rental yields that are typically two to three times higher, with a larger tourism market and lower entry costs.</p><p>In Mauritius, foreigners must purchase within government-approved schemes administered by the <a href="https://edbmauritius.org/info_centre/property-development-scheme" data-external="true">Economic Development Board (EDB)</a>. The current framework is the Property Development Scheme (PDS), which replaced the older Integrated Resort Scheme (IRS) for new developments. Both give the buyer freehold ownership, with title registered in the buyer's name and no expiry date. A purchase above USD 375,000 in a qualifying development grants a permanent residence permit to the buyer, their spouse, and dependent children under 24, valid for the full period of ownership. From 1 July 2026, the registration duty on these non-citizen purchases rose from 5 percent to 10 percent of the transaction price under the <a href="https://mauritiusassembly.govmu.org/mauritiusassembly/wp-content/uploads/2025/08/18_THE-FINANCE-ACT-2025-.pdf" data-external="true">Mauritius Finance Act 2025</a>.</p><p>In Bali, foreigners cannot hold freehold land (Hak Milik). The practical routes are a long-term leasehold, typically structured as 25 to 30 years with an extension option negotiated at signing, or holding the property through a PT PMA, a foreign-owned Indonesian company that can hold Hak Guna Bangunan (HGB) title. Neither gives outright freehold. A PT PMA adds setup costs and annual compliance obligations but provides the stronger title security of the two. There is no minimum purchase price in Bali, and residency is not automatically linked to buying; the Indonesia Second Home Visa requires a separate application.</p><p>Rental yields diverge sharply. <a href="https://www.globalpropertyguide.com/africa/mauritius/rental-yields" data-external="true">Global Property Guide</a> reports average gross rental yields in Mauritius of approximately 3.07 to 3.22 percent across its residential market. Bali recorded 6.33 million international arrivals in 2024 per <a href="https://bali.bps.go.id/en/publication/2025/07/28/ebb7c3b73638d228089e6cea/foreign-tourist-statistics-of-bali-province-2024.html" data-external="true">BPS Statistics Indonesia</a>, supporting a much larger short-stay market; well-managed villas in established zones generate gross yields broadly in the 8 to 12 percent range. The Mauritius market drew 1,382,177 arrivals in 2024, per the <a href="https://tourism.govmu.org/Documents/Statistics/Handbook%20of%20Statistical%20Data%20on%20Tourism,%20Year%202024.pdf" data-external="true">Republic of Mauritius Handbook of Statistical Data on Tourism</a>.</p><p>Mauritius holds advantages on the tax side: no capital gains tax, no inheritance tax, and no annual property tax. Non-resident rental income is subject to a flat 15 percent withholding tax. In Bali, annual property tax (PBB) is modest at roughly 0.5 percent of assessed value; rental income withholding rates range from 10 to 20 percent depending on the owner's residency status (see our <a href="/blog/tax-for-foreign-property-owners-bali">Bali rental income tax guide</a> for details). On a sale, the Indonesian seller pays 2.5 percent PPh on the gross sale price, while Mauritius levies no capital gains tax on the vendor.</p><p>A US or UAE investor who wants freehold title, a residence permit, and a simplified tax environment will find Mauritius delivers on those criteria, at the cost of lower rental income potential and higher transaction costs from July 2026 onwards. An investor focused on rental yield from a high-volume tourism market, with a lower entry price and flexible ownership structure, will find Bali the stronger choice. These are indicative ranges based on available market data, not guaranteed returns. This is not financial advice; consult a qualified adviser before committing capital.</p>`,
    venues: [],
    faq: [
      {
        question:
          "Can foreigners own freehold property in Mauritius easier than in Bali?",
        answer:
          "Yes. In Mauritius, foreigners can buy freehold residential property within EDB-approved schemes such as the PDS and IRS, giving outright ownership of land and building with no expiry date and title registered in their name. In Bali, freehold land (Hak Milik) is not available to foreigners. The options are a long-term leasehold or holding property via a PT PMA, a foreign-owned Indonesian company. The Mauritius route offers clearer title security, though it requires buying within an approved scheme at a price that typically starts well above USD 200,000.",
      },
      {
        question: "How do Bali and Mauritius rental yields compare?",
        answer:
          "The gap is significant. Mauritius averages approximately 3 to 4 percent gross across its residential market according to Global Property Guide data. Bali, backed by over 6 million international arrivals per year, sees well-managed villas in established short-stay zones generating broadly 8 to 12 percent gross. The difference reflects the scale and nature of each market: Mauritius draws a smaller, higher-spend visitor base while Bali supports year-round, mass-market tourism demand that fills short-term rentals consistently.",
      },
      {
        question:
          "What visa does owning property in Mauritius give versus Bali?",
        answer:
          "In Mauritius, purchasing a qualifying PDS or IRS property above USD 375,000 automatically triggers a permanent residence permit for the buyer, their spouse, and dependent children under 24, valid as long as they hold the property. In Bali, property ownership does not trigger a visa directly. Foreign investors typically apply separately for the Indonesia Second Home Visa, which is based on financial criteria rather than a specific purchase price. The Indonesia Golden Visa property route requires a minimum apartment purchase of USD 1 million.",
      },
    ],
    publishedAt: "2026-08-04",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/mauritius-le-morne-peninsula-aerial.webp",
    gallery: [
      {
        url: "/blog/mauritius-aerial-coast.webp",
        alt: "High-altitude aerial view of Mauritius showing the Le Morne peninsula, turquoise lagoon, and coastline, representing the island setting that attracts foreign property investors",
        credit: "Vince (Vincent Rivaud) / Pexels",
        sourceUrl: "https://www.pexels.com/photo/34870508/",
      },
      {
        url: "/blog/mauritius-beach-resort-huts.webp",
        alt: "Mauritius beach resort with traditional thatched palm umbrellas and sunloungers beside calm turquoise water, representing the luxury resort setting of PDS and IRS scheme properties",
        credit: "Vince (Vincent Rivaud) / Pexels",
        sourceUrl: "https://www.pexels.com/photo/34732320/",
      },
    ],
    citations: [
      {
        label:
          "EDB Mauritius: Property Development Scheme - official scheme rules, USD 375,000 residence permit threshold, freehold ownership rights for non-citizens (Tier 1)",
        url: "https://edbmauritius.org/info_centre/property-development-scheme",
      },
      {
        label:
          "Mauritius Finance Act 2025 (Act No. 18 of 2025) - registration duty on non-citizen property acquisitions raised from 5% to 10% effective 1 July 2026 (Tier 1)",
        url: "https://mauritiusassembly.govmu.org/mauritiusassembly/wp-content/uploads/2025/08/18_THE-FINANCE-ACT-2025-.pdf",
      },
      {
        label:
          "Global Property Guide: Gross Rental Yields in Mauritius - approximately 3.07 to 3.22 percent in Q3 2025 to Q1 2026 (Tier 2)",
        url: "https://www.globalpropertyguide.com/africa/mauritius/rental-yields",
      },
      {
        label:
          "BPS Statistics Indonesia Bali Province: Foreign Tourist Statistics of Bali Province 2024 - 6.33 million international arrivals (Tier 1)",
        url: "https://bali.bps.go.id/en/publication/2025/07/28/ebb7c3b73638d228089e6cea/foreign-tourist-statistics-of-bali-province-2024.html",
      },
      {
        label:
          "Republic of Mauritius: Handbook of Statistical Data on Tourism 2024 - 1,382,177 total tourist arrivals, average length of stay 11.4 nights (Tier 1)",
        url: "https://tourism.govmu.org/Documents/Statistics/Handbook%20of%20Statistical%20Data%20on%20Tourism,%20Year%202024.pdf",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "bali-property-developer-vetting-guide",
    title: "How to Vet a Bali Property Developer Before You Buy",
    category: "investment",
    imageUrl: null,
    sortOrder: 55,
    metaDescription:
      "How to vet a Bali off-plan property developer: five checks covering NIB registration, land title, PBG permit, completed project track record, and PPJB terms.",
    body: `<p>Vetting a Bali off-plan developer means running five checks before any money moves: confirm the company is properly registered, verify clean land title, confirm the building permit is in hand, visit a completed project, and scrutinize the PPJB contract terms. Off-plan listings represent roughly 37 percent of Bali's residential supply, according to Colliers Indonesia's 2025 property market report, so the volume of projects is large and the quality of developer documentation varies considerably.</p><p>Start with company registration. Every Indonesian property developer must hold a NIB (Nomor Induk Berusaha) with a KBLI business classification that covers building construction. The code for residential villa development is KBLI 41011. You can look up a developer's NIB and its associated KBLI codes through the <a href="https://oss.go.id/en" data-external="true">OSS portal</a>, administered by BKPM (Indonesia's Investment Coordinating Board). A developer operating as a sole trader or CV rather than a PT or PT PMA lacks the legal structure to hold building rights. For medium and high-risk construction activity, the developer also needs an IUJK (Construction Business License) from the Ministry of Public Works. See our <a href="/blog/pt-pma-setup-bali-property">PT PMA guide</a> for background on the corporate structure that legally registered developers use.</p><p>Next, check the land. The certificate must be in the developer's PT or PT PMA name, held as HGB (Hak Guna Bangunan) title. A certificate in an individual Indonesian's name signals a nominee arrangement, which is legally void under Indonesian property law. Run a preliminary parcel check using the Ministry of ATR/BPN's <a href="https://bhumi.atrbpn.go.id" data-external="true">Bhumi portal</a>, which shows whether a plot is registered and its approximate ownership. To surface encumbrances such as bank mortgages on the land, your PPAT notary must request a certified title extract directly from the local BPN office. Confirm the land is in the correct zone for a rental villa before assuming one is viable there. See our <a href="/blog/bali-land-use-zoning-for-villa-investors">land use zoning guide</a> for details on tourist, residential, and agricultural zones.</p><p>Building permits come next. Under Government Regulation No. 16 of 2021, a developer must hold a PBG (Persetujuan Bangunan Gedung) before breaking ground. Permit applications and numbers are tracked on the government's <a href="https://simbg.pu.go.id" data-external="true">SIMBG portal</a>, run by the Ministry of Public Works. Ask the developer for their SIMBG permit reference and check it yourself. At handover, the developer must deliver an SLF (Sertifikat Laik Fungsi); without it the villa cannot hold a short-term rental license or be legally occupied. If prior completed projects lack an SLF, that is a clear warning sign. Our <a href="/blog/bali-villa-building-permit-pbg-explained">PBG permit guide</a> explains both documents in full.</p><p>Track record is the next check. Ask for the names and addresses of two or three completed projects, then visit them or have a trusted person on the ground confirm delivery dates, SLF status, and handover condition. A developer who cannot point to completed, occupied villas has not demonstrated they can deliver. New entities formed specifically for one project carry the highest completion risk, because there is no history against which to judge the team or the process.</p><p>Finally, scrutinize the <a href="/blog/ppjb-contract-bali-off-plan-explained">PPJB (binding sale agreement)</a>. Under Government Regulation No. 12 of 2021, a PPJB for an off-plan property must be a notarial deed, not a privately signed document. The contract must name a specific handover date, tie each payment to a named construction milestone, and include a financial penalty clause for late delivery. One structural difference US or Dubai buyers should understand: Indonesia has no statutory escrow requirement comparable to Dubai's RERA escrow law. A PPJB holder is a personal-rights creditor, not a secured owner, if a developer defaults. Milestone-linked payments and a penalty clause are your main contractual protections. Have an independent Indonesian property lawyer, not the developer's recommended notary, review the PPJB before you sign. See our <a href="/blog/bali-property-due-diligence-checklist">full due diligence checklist</a> for the broader set of documents to request. This is general information, not legal or financial advice; engage a qualified adviser before committing capital.</p>`,
    venues: [],
    faq: [
      {
        question:
          "What red flags should I look for in a Bali off-plan developer?",
        answer:
          "Key red flags include a land certificate held in an individual Indonesian's name rather than the developer's PT or PT PMA, a NIB with KBLI codes unrelated to construction, marketing before the PBG permit is confirmed in SIMBG, inability to produce SLF documents for prior completed projects, and a demand for a large upfront payment before construction milestones are tied to the contract. Resistance to including a financial penalty clause for late delivery in the PPJB is also a warning sign. A developer who cannot provide real addresses of completed projects they actually built and delivered should be treated with caution.",
      },
      {
        question:
          "How do I verify a Bali developer has the correct land and permits?",
        answer:
          "Check the land certificate number on the Ministry of ATR/BPN's Bhumi portal at bhumi.atrbpn.go.id, which shows whether a plot is registered and its approximate ownership. For a check that also surfaces encumbrances such as bank mortgages, your PPAT notary must request a certified title extract from the local BPN land office. Verify the building permit (PBG) reference on the Ministry of Public Works SIMBG portal at simbg.pu.go.id. Both portals are publicly accessible and free to use. Cross-reference the NIB and KBLI classification of the developer's company on the OSS portal at oss.go.id.",
      },
      {
        question:
          "What questions should I ask before signing a Bali off-plan contract?",
        answer:
          "Before signing a PPJB, ask for: the PBG permit number and its SIMBG reference, the land certificate number and BPN registration details, the NIB and KBLI classification of the developer's company, the addresses of two or three prior completed projects, and a draft PPJB that names a specific handover date, lists each construction milestone with the payment tied to it, and includes a delay penalty clause. The PPJB must be a notarial deed under Government Regulation No. 12 of 2021, not a private signed document. Ask your own Indonesian property lawyer to review the draft before you sign, separate from any notary the developer recommends.",
      },
    ],
    publishedAt: "2026-08-05",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/developer-site-visit-hardhat-review.webp",
    gallery: [
      {
        url: "/blog/construction-site-engineers-discussion.webp",
        alt: "Two engineers wearing hard hats and safety vests discuss construction progress at a large building site with yellow crane structures in the background, representing the site visit check a buyer should make when vetting a Bali off-plan developer",
        credit: "Mikael Blomkvist / Pexels",
        sourceUrl: "https://www.pexels.com/photo/8961065/",
      },
      {
        url: "/blog/developer-credential-document-review.webp",
        alt: "Real estate agent holding a clipboard with property listing documents, explaining the details to a client during a consultation, representing the document and credential review a buyer should conduct when vetting a Bali property developer",
        credit: "RDNE Stock project / Pexels",
        sourceUrl: "https://www.pexels.com/photo/8292784/",
      },
    ],
    citations: [
      {
        label:
          "OSS-RBA portal, BKPM (Ministry of Investment): NIB and KBLI business registration system for Indonesian companies, including property developers (Tier 1)",
        url: "https://oss.go.id/en",
      },
      {
        label:
          "Ministry of ATR/BPN BHUMI portal: digital land parcel ownership and registration status verification map (Tier 1)",
        url: "https://bhumi.atrbpn.go.id",
      },
      {
        label:
          "SIMBG portal, Ministry of Public Works: PBG building permit application and permit number lookup for Indonesian construction projects (Tier 1)",
        url: "https://simbg.pu.go.id",
      },
      {
        label:
          "Government Regulation No. 16 of 2021 (PP 16/2021): legal basis for the PBG building permit system, replacing the former IMB, requiring permit before construction commences (Tier 1)",
        url: "https://peraturan.bpk.go.id/Details/161846/pp-no-16-tahun-2021",
      },
      {
        label:
          "Colliers Indonesia Annual Property Market Report 2025 - Bali Apartment: off-plan listings represent approximately 37 percent of available residential supply in Bali (Tier 2)",
        url: "https://www.colliers.com/en-id/research/colliers-annual-property-market-report-2025-bali-apartment",
      },
      {
        label:
          "ICLG Indonesia Real Estate Laws and Regulations 2025: PPJB holders hold personal rights only and rank as concurrent creditors in developer insolvency, with no statutory escrow protection (Tier 2)",
        url: "https://iclg.com/practice-areas/real-estate-laws-and-regulations/indonesia",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "bali-vs-mexico-property-investment",
    title: "Bali vs Mexico Property for Foreign Investors",
    category: "investment",
    imageUrl: null,
    sortOrder: 56,
    metaDescription:
      "Bali vs Mexico for foreign investors: fideicomiso vs leasehold, rental income tax rates, purchase costs, and gross yields compared side by side.",
    body: `<p>Both Bali and Mexico attract US buyers looking for a tropical second home with short-term rental income, but their ownership structures work differently. In Mexico, most coastal destinations fall inside the Restricted Zone, defined as land within 50 kilometres of any coastline under Article 27 of the Mexican Constitution. Inside that zone, US nationals buy through a fideicomiso, a bank trust where a licensed Mexican bank holds title on your behalf for 50 years, renewable indefinitely. The trust gives you full beneficial rights to use, rent, renovate, sell, or leave the property to heirs, with annual maintenance fees of roughly USD 500 to 700. In Bali, foreigners hold through a leasehold, typically 25 years with a 25-year renewal option, or through a PT PMA foreign-owned company holding a Hak Guna Bangunan right. Our <a href="/blog/freehold-vs-leasehold-bali">ownership guide</a> covers each structure in detail.</p><p>Purchase closing costs are broadly comparable. Mexico buyers typically spend 5 to 9 percent of the purchase price, with the state acquisition tax (ISAI) running 2 to 5 percent depending on state. Quintana Roo, which covers Tulum and Playa del Carmen, charges 2 percent ISAI. In Indonesia, the buyer pays BPHTB at 5 percent of the taxable acquisition value. Both markets add notary and registration fees. Mexico also adds a fideicomiso setup fee of roughly USD 500 to 1,000 for properties inside the Restricted Zone.</p><p>Rental income tax favours Bali slightly for US owners. Mexico withholds 25 percent of gross rent from non-residents with no deductions permitted, per <a href="https://taxsummaries.pwc.com/mexico/individual/taxes-on-personal-income" data-external="true">PwC Mexico</a>. Indonesia withholds 20 percent under <a href="https://www.pajak.go.id/en/income-tax-article-26-income-tax-foreign-taxpayers" data-external="true">Article 26 of the income tax law</a>. A US-Mexico income tax treaty exists and allows US residents to credit Mexican withholding against their US tax liability, but it does not reduce the 25 percent statutory withholding rate. No US-Indonesia treaty exists; US nationals credit Indonesian withholding under standard domestic foreign tax credit rules.</p><p>Gross rental yields in the strongest tourist areas of both markets run roughly 8 to 15 percent gross for well-managed short-term rental villas, though net returns are substantially lower after costs. Tulum can reach that upper range in strong years; Playa del Carmen averages closer to 5 to 6 percent gross. Bali villas in Canggu and Uluwatu are cited in the same 8 to 15 percent gross range by agents and operators. Management fees in both markets typically consume 25 to 35 percent of rental revenue. These are general market estimates and not a guarantee of returns. This is not financial advice.</p><p>On exit, Bali is significantly cheaper for the seller: a final income tax (PPh) of 2.5 percent of the transaction price applies, as detailed in our <a href="/blog/bali-capital-gains-tax-foreign-seller">capital gains guide</a>. Mexico non-residents pay either 25 percent of the gross sale price or 35 percent of net profit, per the <a href="https://themexicohandbook.com/property-and-capital-gains-tax-in-mexico-a-guide-for-foreigners/" data-external="true">Mexico Handbook</a>. For comparisons with other markets, see our guides on <a href="/blog/bali-vs-thailand-property-investment">Bali vs Thailand</a> and <a href="/blog/bali-vs-portugal-property-investment">Bali vs Portugal</a>.</p>`,
    venues: [],
    faq: [
      {
        question:
          "Can foreigners own property more easily in Mexico than in Bali?",
        answer:
          "In Mexico's coastal Restricted Zone, US nationals buy through a fideicomiso bank trust that lasts 50 years and is renewable indefinitely. The trust is straightforward to set up, gives full beneficial ownership rights including the right to rent and sell, and is broadly recognized by Mexican courts. In Bali, a leasehold gives personal rights for a fixed term, and a PT PMA company gives ownership through a company structure with annual compliance requirements. Neither market allows foreigners to hold direct freehold title in their own name, and both structures can be made secure with proper legal advice. The fideicomiso is arguably simpler administratively than running a PT PMA, but it also involves ongoing annual fees to the trustee bank.",
      },
      {
        question:
          "Are Bali or Mexico rental yields higher for villa investors?",
        answer:
          "The strongest short-term rental corridors in both markets produce similar gross yield ranges, roughly 8 to 15 percent for well-managed villas. In Mexico, Tulum villas reach that upper range in strong demand periods; Playa del Carmen typically averages 5 to 6 percent gross; Los Cabos net yields commonly fall 3 to 5 percent after management and operating costs. In Bali, Canggu and Uluwatu villas are cited in the 8 to 15 percent gross range by established agents. Net yields in both markets are substantially lower after management fees of 25 to 35 percent of revenue, taxes, maintenance, and vacancy. Location, property standard, and management quality drive the actual result far more than the country itself. This is general market context, not financial advice.",
      },
      {
        question:
          "What are the tax differences when selling a Mexico villa vs a Bali villa as a foreigner?",
        answer:
          "Selling as a non-resident in Mexico means choosing between 25 percent of the gross sale price or 35 percent of the net profit, with no primary-residence exemption available to non-residents. In Bali, the seller pays a final income tax of 2.5 percent of the transaction value regardless of residency or holding period. The Bali exit tax is substantially lower. However, US nationals remain liable for US capital gains tax on worldwide income in both cases, crediting any foreign tax paid against the US liability. A cross-border tax adviser should review your position in either market before you sign a sale agreement.",
      },
    ],
    publishedAt: "2026-08-08",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/tulum-mayan-ruins-caribbean-aerial.webp",
    gallery: [
      {
        url: "/blog/cancun-hotel-zone-beachfront-aerial.webp",
        alt: "Aerial view of Cancun's Hotel Zone showing a dense strip of luxury beach resorts and hotels lining a turquoise Caribbean shoreline, illustrating Mexico's established coastal tourism market",
        credit: "Israel Torres / Pexels",
        sourceUrl: "https://www.pexels.com/photo/hotels-and-resorts-on-sea-coast-in-cancun-20210508/",
      },
      {
        url: "/blog/tulum-beach-turquoise-coast.webp",
        alt: "Ground-level coastal view from the Tulum ruins site showing a rocky clifftop with tropical vegetation overlooking a turquoise Caribbean sea, representing Mexico's Riviera Maya property market",
        credit: "Camilo Laverde / Pexels",
        sourceUrl: "https://www.pexels.com/photo/the-beach-and-ocean-in-tulum-mexico-27638882/",
      },
    ],
    citations: [
      {
        label:
          "PwC Mexico Tax Summaries: individual income taxes for non-residents, 25% withholding on gross rental income with no deductions permitted (Tier 2)",
        url: "https://taxsummaries.pwc.com/mexico/individual/taxes-on-personal-income",
      },
      {
        label:
          "Indonesia DGT (pajak.go.id): Article 26 income tax, 20% final withholding on gross Indonesian-source income paid to non-residents (Tier 1)",
        url: "https://www.pajak.go.id/en/income-tax-article-26-income-tax-foreign-taxpayers",
      },
      {
        label:
          "Mexico Handbook: property and capital gains tax guide for foreigners, ISAI purchase tax range and non-resident seller options of 25% gross or 35% net (Tier 2)",
        url: "https://themexicohandbook.com/property-and-capital-gains-tax-in-mexico-a-guide-for-foreigners/",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "pt-pma-profit-repatriation-bali",
    title: "How to Take Profits Out of a Bali PT PMA",
    category: "investment",
    imageUrl: null,
    sortOrder: 57,
    metaDescription:
      "Bali PT PMA profits: how to declare dividends, withholding tax rates for US and UAE shareholders, and how to wire money to a foreign bank account.",
    body: `<p>The legal route for taking profit out of a Bali PT PMA is a dividend declared at the annual General Meeting of Shareholders (GMS). Before that payment leaves Indonesia, the company withholds income tax under Article 26 of Indonesia's Income Tax Law, at either 20 percent or a lower rate under a Double Tax Agreement. The net dividend then transfers by wire to your US or UAE bank with no further legal restriction on the outbound payment.</p><p>Every dividend follows a fixed sequence. First, the company needs audited financial statements showing a positive profit balance. Any accumulated losses from prior years must be absorbed before a distribution can be declared. Indonesian company law also requires a statutory legal reserve equal to at least 20 percent of the company's paid-up capital, built up from annual profits before dividends are paid. Once both conditions are met, the annual GMS passes a resolution. Company law requires that meeting to be held within six months of the financial year end. The directors then calculate the withholding tax, pay it to the Directorate General of Taxation, and wire the net dividend to shareholders.</p><p>The default withholding rate is 20 percent of the gross dividend. US shareholders can apply the <a href="https://www.irs.gov/pub/irs-trty/indo.pdf" data-external="true">US-Indonesia Income Tax Convention</a>, which reduces the rate to 15 percent, or to 10 percent if the US shareholder holds at least 25 percent of the PT PMA's voting shares. UAE shareholders benefit from the Indonesia-UAE treaty that entered into force in January 2022, which sets the dividend withholding rate at 10 percent. A 2025 ministerial regulation (PMK 112/2025) added a new condition: the reduced treaty rate applies only if the qualifying ownership has been held continuously for at least 365 days before the dividend is paid. If that window has not been met, the full 20 percent domestic rate applies regardless of treaty.</p><p>Under Investment Law No. 25 of 2007, PT PMA companies have a statutory right to repatriate profits and dividends abroad, subject to tax compliance. Your bank will ask for the GMS resolution, audited accounts, and evidence of Article 26 withholding tax payment before processing the outbound wire. Large transfers may trigger Bank Indonesia reporting, though no cap applies to the transfer itself. Director salaries and related-party management fees are alternative extraction routes between GMS cycles, each with separate withholding implications and transfer pricing scrutiny. A local tax adviser should review your specific structure before any distribution. This is general context, not tax or financial advice.</p>`,
    venues: [],
    faq: [
      {
        question:
          "What withholding tax applies when a PT PMA pays a dividend to a foreign shareholder?",
        answer:
          "The default rate under Article 26 is 20 percent of the gross dividend. US shareholders can apply the US-Indonesia tax treaty to reduce this to 15 percent, or 10 percent if they hold at least 25 percent of the company's voting shares. UAE shareholders benefit from the Indonesia-UAE treaty at 10 percent. A 2025 regulation (PMK 112/2025) requires the qualifying stake to have been held for at least 365 consecutive days before the dividend date to access these reduced rates; if not, the full 20 percent applies.",
      },
      {
        question:
          "How do I transfer profits from my Bali PT PMA to a US or UAE bank account?",
        answer:
          "After the annual GMS passes a dividend resolution and the company pays the Article 26 withholding tax to the Indonesian tax office, the net amount is wired via SWIFT to your foreign bank. Investment Law No. 25 of 2007 guarantees PT PMA companies the right to repatriate profits without restriction. Your bank will typically request the GMS resolution, the audited financial statements, and the withholding tax payment receipt before releasing the outbound transfer.",
      },
      {
        question:
          "Is there a minimum retained earnings requirement before a PT PMA can pay a dividend?",
        answer:
          "Yes. A PT PMA can only declare dividends from a positive retained earnings balance shown in audited annual financial statements. Any accumulated losses from prior years must first be absorbed. Indonesian company law also requires a statutory reserve equal to at least 20 percent of paid-up capital to be built up before distributions. Both conditions must be satisfied before the GMS can lawfully vote a dividend.",
      },
    ],
    publishedAt: "2026-08-09",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/shareholders-meeting-boardroom-dividend.webp",
    gallery: [
      {
        url: "/blog/euro-usd-mixed-currency-dividend-transfer.webp",
        alt: "Aerial view of mixed Euro and US Dollar banknotes spread on a wooden surface, representing the international dividend repatriation process from a Bali PT PMA to a foreign bank account",
        credit: "Ibrahim Boran / Pexels",
        sourceUrl:
          "https://www.pexels.com/photo/aerial-view-of-mixed-euro-and-us-dollar-banknotes-on-wooden-floor-8193975/",
      },
      {
        url: "/blog/tax-document-professional-withholding.webp",
        alt: "A financial professional reviewing tax documents at a wooden desk, representing the Article 26 withholding tax calculation and payment required before a PT PMA dividend is wired abroad",
        credit: "Polina Tankilevitch / Pexels",
        sourceUrl:
          "https://www.pexels.com/photo/close-up-of-a-professional-examining-tax-documents-on-a-wooden-desk-indoors-6927546/",
      },
    ],
    citations: [
      {
        label:
          "Indonesia DGT (pajak.go.id): Article 26 income tax, 20% final withholding on dividends paid to non-resident foreign taxpayers (Tier 1)",
        url: "https://www.pajak.go.id/en/income-tax-article-26-income-tax-foreign-taxpayers",
      },
      {
        label:
          "US-Indonesia Income Tax Convention (IRS.gov): treaty text setting dividend withholding at 15% standard rate and 10% for shareholders with 25% or more of voting shares (Tier 1)",
        url: "https://www.irs.gov/pub/irs-trty/indo.pdf",
      },
      {
        label:
          "Katadata DInsights: Indonesia ratified the Indonesia-UAE tax treaty with a 10% dividend withholding rate, in force from January 2022 (Tier 2)",
        url: "https://dinsights.katadata.co.id/read/2021/06/18/indonesia-ratifies-tax-treaty-with-uae-here-are-the-rates",
      },
      {
        label:
          "ASEAN Briefing: profit repatriation in Indonesia, covering Investment Law No. 25 of 2007 guarantees for PT PMA companies to repatriate dividends and profits without restriction (Tier 2)",
        url: "https://www.aseanbriefing.com/doing-business-guide/indonesia/taxation-and-accounting/profit-tax-repatriation-indonesia",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "bali-property-investment-risks-2026",
    title: "Bali Property Investment Risks in 2026",
    category: "investment",
    imageUrl: null,
    sortOrder: 58,
    metaDescription:
      "The main risks of buying Bali property in 2026: nominee traps, zoning bans, permit enforcement, natural disaster exposure, and currency drag for foreign investors.",
    body: `<p>Buying Bali property in 2026 carries real risks for foreign investors, and most of them are legal rather than market-based. A buyer who understands the rules and picks the right structure can manage the majority before signing anything.</p><p><strong>Nominee and title risk</strong> is the highest-stakes failure point. Article 26(2) of <a href="https://peraturan.bpk.go.id/Details/38784/uu-no-5-tahun-1960" data-external="true">Indonesia's Basic Agrarian Law (UUPA 1960)</a> voids any arrangement designed to give a foreigner indirect freehold ownership through an Indonesian national. If the nominee dies, disputes the arrangement, or is pursued by creditors, you have no enforceable claim in any Indonesian court. The safe path is a registered leasehold or a PT PMA holding HGB title.</p><p><strong>Zoning risk</strong> sharpened after Bali's Governor issued Instruction No. 5 of 2025, prohibiting conversion of designated sustainable agricultural land (LP2B) to villa or tourism use. Violating that rule under <a href="https://peraturan.bpk.go.id/Details/38960/uu-no-41-tahun-2009" data-external="true">Law No. 41 of 2009</a> carries a penalty of up to five years in prison. Before committing to any parcel, obtain the zoning certificate and ask a licensed notary (PPAT) to confirm the land designation in writing.</p><p><strong>Permit and licensing risk</strong> is now commercially material. Permenpar No. 6/2025 required short-term rental operators to register with a valid NIB and operational permit by 31 March 2026. Major booking platforms started removing unlicensed listings during 2026. A villa without a current SLF and Pondok Wisata licence cannot lawfully generate rental income, which directly affects your yield.</p><p><strong>Natural disaster risk</strong> is real but insurable. Bali sits on the Ring of Fire and has three active volcanoes, including Mount Agung, which last erupted between 2017 and 2019. A Property All Risk (PAR) policy from a licensed Indonesian insurer can add earthquake, volcanic eruption and flood cover to a standard base policy. Check flood maps for any plot, choose higher ground where possible, and verify the build standard of the structure.</p><p><strong>Currency risk</strong> matters at the point of purchase and at repatriation. The <a href="https://www.bi.go.id/en/statistik/informasi-kurs/transaksi-bi/Default.aspx" data-external="true">Bank Indonesia JISDOR reference rate</a> moved from roughly IDR 15,700 to IDR 16,981 per USD over 2024 to 2025. On a USD 250,000 property, a further five percent rupiah move is roughly USD 12,500 of foreign exchange impact. Multi-year holds tend to smooth this, but short-term strategies carry more exposure. This is general context, not financial or legal advice. Seek professional guidance matched to your specific structure before proceeding.</p>`,
    venues: [],
    faq: [
      {
        question:
          "What legal risks exist for foreign buyers purchasing Bali property?",
        answer:
          "The main legal risks are nominee arrangements, title disputes and zoning violations. Article 26(2) of Indonesia's Basic Agrarian Law (UUPA 1960) voids any scheme that gives a foreigner indirect freehold ownership through an Indonesian national. A registered leasehold or a PT PMA holding HGB title are the recognised legal structures. Before purchasing, confirm the land title and zoning classification with a licensed notary (PPAT).",
      },
      {
        question:
          "How does natural disaster risk affect a Bali property investment?",
        answer:
          "Bali sits on the Ring of Fire and has three active volcanoes, including Mount Agung, which last erupted between 2017 and 2019. Seasonal floods affect low-lying plots, particularly those originally classified as rice fields. A Property All Risk (PAR) policy from a licensed Indonesian insurer can include earthquake, volcanic eruption and flood cover. Choosing higher ground, checking flood maps and verifying the build standard of the structure reduces exposure.",
      },
      {
        question:
          "What market risks should a US or UAE investor know before buying in Bali?",
        answer:
          "The primary market risks are localised oversupply in high-density corridors like central Canggu, yield compression on undifferentiated villas, and currency drag from rupiah moves. Properties that are well-located, managed by a professional operator and fully compliant with licensing rules show more stable occupancy than generic unlicensed units. Currency risk is manageable over a multi-year hold but matters at purchase and at repatriation given the rupiah's gradual drift versus the US dollar.",
      },
    ],
    publishedAt: "2026-08-10",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/bali-mount-agung-volcano-natural-risk.webp",
    gallery: [
      {
        url: "/blog/property-risk-inspection-hardhat-clipboard.webp",
        alt: "A property inspector in a white hardhat reviews notes on a clipboard inside a building under construction, representing the permit and compliance checks required for a Bali off-plan villa investment",
        credit: "Pavel Danilyuk / Pexels",
        sourceUrl: "https://www.pexels.com/photo/7937689",
      },
      {
        url: "/blog/home-insurance-policy-review-desk.webp",
        alt: "A person reviews a home insurance policy document on a clipboard at a wooden desk, representing the Property All Risk coverage foreign Bali villa owners should carry against earthquake, flood and volcanic eruption",
        credit: "Mikhail Nilov / Pexels",
        sourceUrl: "https://www.pexels.com/photo/7734569",
      },
    ],
    citations: [
      {
        label:
          "Indonesia Basic Agrarian Law (UUPA) No. 5 of 1960, Article 26(2): voids any transaction designed to give a foreign national indirect freehold (Hak Milik) ownership through a nominee (Tier 1)",
        url: "https://peraturan.bpk.go.id/Details/38784/uu-no-5-tahun-1960",
      },
      {
        label:
          "Law No. 41 of 2009 on Protection of Sustainable Agricultural Land: prohibits conversion of LP2B classified land; violations carry up to 5 years imprisonment (Tier 1)",
        url: "https://peraturan.bpk.go.id/Details/38960/uu-no-41-tahun-2009",
      },
      {
        label:
          "Bank Indonesia JISDOR reference rate: official USD/IDR transaction rate data showing the rupiah moved from roughly IDR 15,700 to IDR 16,981 per USD over 2024 to 2025 (Tier 1)",
        url: "https://www.bi.go.id/en/statistik/informasi-kurs/transaksi-bi/Default.aspx",
      },
      {
        label:
          "Bali Governor's Instruction No. 5 of 2025: prohibition on conversion of rice field and LP2B sustainable agricultural land to tourism and villa use, Bali Provincial Government (Tier 1)",
        url: "https://www.baliprov.go.id/",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "fractional-co-ownership-bali-villa",
    title: "Fractional Villa Co-Ownership in Bali for Foreigners",
    category: "investment",
    imageUrl: null,
    sortOrder: 59,
    metaDescription:
      "Foreigners can co-own a Bali villa through a PT PMA with 2+ shareholders. Here is how the legal structure works and what risks every co-investor must manage.",
    body: `<p>Yes, two or more foreigners can legally co-own a Bali villa. The standard vehicle is a PT PMA (Indonesian foreign-owned limited liability company). Each co-investor holds shares in the PT PMA; the PT PMA holds the land title directly, typically as Hak Guna Bangunan (HGB). <a href="https://www.indonesia-investments.com/business/foreign-investment/company-law-indonesia/item8311" data-external="true">Company Law No. 40 of 2007</a> requires a minimum of two shareholders and sets no upper limit on the total, so a villa shared by four or eight investors is structurally workable. In short-term villa rental sectors, up to 100% of shares may be held by foreign nationals; no Indonesian partner is required.</p><p>A leasehold (Hak Sewa) can also name multiple co-lessees in the notarial deed. Because Hak Sewa is a private contractual right rather than a registered land title, usage schedules, cost sharing, and exit terms must all be embedded in the lease agreement and a parallel co-ownership deed. At renewal, the landowner can renegotiate or decline to extend regardless of how many names appear on the original lease.</p><p>Commercial fractional platforms in Bali market PT PMA shares in individual villas at lower entry prices than whole-villa ownership, with each buyer receiving a proportional share of rental income and a set number of personal-use nights per year. Each property sits in its own ring-fenced PT PMA, which should survive a platform closure. There is no dedicated Indonesian fractional property law; Indonesia's financial regulator OJK published draft tokenization regulations in late 2025 but had not finalized them as of mid-2026. Dubai, by contrast, issues each fractional co-owner an individual DLD-registered title deed under Law No. 6 of 2019, making the legal standing for each co-owner clearer at the outset.</p><p>Governance deadlock is the most immediate operational risk: at a 50/50 share split, Indonesian company law provides no natural majority for ordinary shareholder votes, so a buy-sell or drag-along clause in the shareholders' agreement is essential. Exit is harder than it appears because there is no liquid secondary market for a single-villa PT PMA stake and selling requires finding a willing private buyer and completing a formal share transfer. Shares also pass through both Indonesian company law and the co-owner's home-country estate rules on death, so inheritance should be planned for in advance. Nominee arrangements that disguise foreign ownership remain explicitly illegal under <a href="https://peraturan.bpk.go.id/Details/38784/uu-no-5-tahun-1960" data-external="true">Article 26(2) of Indonesia's Agrarian Law (UUPA 1960)</a> and unenforceable in Indonesian courts. This is general context, not financial or legal advice; seek professional guidance before proceeding.</p>`,
    venues: [],
    faq: [
      {
        question:
          "Can two or more foreigners co-own a Bali villa through a PT PMA?",
        answer:
          "Yes. Indonesian Company Law No. 40 of 2007 requires a minimum of two shareholders for any PT and sets no upper limit. In sectors covering short-term villa rentals, 100% of shares may be held by foreign nationals; no Indonesian partner is required. The PT PMA holds the land title directly as HGB, and each co-owner holds shares proportional to their investment.",
      },
      {
        question:
          "How does fractional ownership of a Bali leasehold work legally?",
        answer:
          "A leasehold (Hak Sewa) is a private contractual right, not a registered land title. Multiple parties can be named as co-lessees in the notarial deed, but usage scheduling, cost sharing, and exit terms must all be written into the lease agreement or a parallel co-ownership deed. At the end of the term, the landowner can renegotiate conditions and is under no obligation to renew on the original terms.",
      },
      {
        question:
          "What are the main risks of jointly buying a Bali property with a partner or group?",
        answer:
          "Governance deadlock is common at a 50/50 share split because Indonesian company law provides no natural majority for ordinary shareholder votes; a buy-sell or drag-along clause in the shareholders' agreement resolves this. Exit is illiquid: there is no secondary market for a single-villa PT PMA stake, so selling means finding a private buyer and completing a formal share transfer. Shares also pass through both Indonesian and home-country estate law on death, making inheritance planning important from the outset.",
      },
    ],
    publishedAt: "2026-08-11",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/co-investors-villa-partnership-boardroom.webp",
    gallery: [
      {
        url: "/blog/bali-twin-villa-pool-top-view.webp",
        alt: "Top-down aerial view of a traditional Balinese twin-pavilion villa with private pool and tropical garden, showing the type of asset that multiple foreign co-investors can jointly hold through a PT PMA structure",
        credit: "Inci Cinaroglu / Pexels",
        sourceUrl: "https://www.pexels.com/photo/34054904",
      },
      {
        url: "/blog/shareholder-agreement-signing-co-ownership.webp",
        alt: "A person signing a multi-page legal agreement, representing the shareholders' agreement that co-investors must put in place when jointly owning a Bali villa through a PT PMA",
        credit: "Jakub Zerdzicki / Pexels",
        sourceUrl: "https://www.pexels.com/photo/34862508",
      },
    ],
    citations: [
      {
        label:
          "Indonesia Company Law No. 40 of 2007 on Limited Liability Companies: sets the minimum 2-shareholder requirement; all shareholders may be foreign nationals in sectors open to 100% FDI such as short-term villa rentals (Tier 2 analysis)",
        url: "https://www.indonesia-investments.com/business/foreign-investment/company-law-indonesia/item8311",
      },
      {
        label:
          "Indonesia Basic Agrarian Law (UUPA) No. 5 of 1960, Article 26(2): voids any arrangement designed to give a foreign national indirect freehold ownership through a nominee; explicitly illegal and unenforceable in Indonesian courts (Tier 1)",
        url: "https://peraturan.bpk.go.id/Details/38784/uu-no-5-tahun-1960",
      },
      {
        label:
          "Dubai Law No. 6 of 2019 on Jointly Owned Real Property: issues individual DLD-registered title deeds to each fractional co-owner, providing a regulated framework that contrasts with Indonesia's PT PMA share-based approach (Tier 1)",
        url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20(6)%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
      },
    ],
  },
  {
    slug: "bali-vs-cyprus-property-investment",
    title: "Bali vs Cyprus Property for Foreign Investors",
    category: "investment",
    imageUrl: null,
    sortOrder: 60,
    metaDescription:
      "Bali vs Cyprus property for foreign investors: compare ownership rules, rental yields, taxes, and entry prices before you choose.",
    body: `<p>The ownership structure is the first dividing line between these two markets. Cyprus allows non-EU nationals to acquire genuine freehold title through its Land Registry. Buyers must obtain a permit from the Council of Ministers, a step that is routinely approved, and individual buyers are typically capped at two properties; purchasing through a Cyprus-registered company removes that cap. Bali offers no freehold right to non-citizens. The two practical paths are a leasehold of 25 to 30 years (extendable by agreement in the original notarial deed) or a PT PMA company structure holding <a href="/blog/hak-guna-bangunan-bali-pt-pma">Hak Guna Bangunan title</a>.</p><p>Rental yields strongly favour Bali. The RICS/KPMG Cyprus Property Price Index for Q4 2025 put average apartment gross yields across the island at 5.45%, with Paphos tracking around 4% to 5% and Limassol near 6%. Short-term holiday lets in Cyprus resort zones can edge that up to 5% to 7% gross. In Bali, established agencies in Canggu report gross yields of 8% to 12% for well-managed short-term rental villas; emerging areas like Tabanan offer lower entry prices with broadly similar yield potential. Neither figure is a guarantee, and actual returns depend on occupancy, management quality, and season. This is not financial advice.</p><p>Entry prices are lower in Bali. A new-build apartment in <a href="https://www.leptosestates.com/blog/cyprus/property-market-trends/" data-external="true">Paphos</a> starts from roughly EUR 250,000 to EUR 350,000. Limassol averages around EUR 3,200 per square meter for residential stock, rising above EUR 6,000 for prime seafront units. Off-plan villas in Tabanan start from approximately USD 120,000 to USD 200,000 for a finished unit.</p><p>Cyprus abolished its annual immovable property tax in 2017, so there is no ongoing holding cost on that front. Rental income is subject to progressive income tax (0% on the first EUR 22,000 of taxable income, then 20% to 35% above that) plus a 2.65% healthcare levy on gross rent. When you sell, Cyprus charges 20% capital gains tax on the gain, with a EUR 30,000 lifetime exemption from 2026. Bali charges a simpler 10% flat withholding on gross rental income and 2.5% of the gross sale price on disposal.</p><p>Cyprus offers a path that Bali cannot match: a qualifying property purchase of EUR 300,000 or more can anchor a permanent residency application for the buyer and immediate family, with citizenship eligibility after eight years of legal residency. Cyprus is not a Schengen member yet, but the EU residency document carries real weight for US or UAE investors who want a second base. Bali's <a href="/blog/bali-visa-property-owner-investor">Second Home Visa</a> requires a USD 130,000 blocked deposit separate from the property purchase.</p>`,
    venues: [],
    faq: [
      {
        question:
          "Can foreigners own freehold property in Cyprus more easily than in Bali?",
        answer:
          "Yes. Cyprus allows non-EU nationals to purchase freehold residential property through the Land Registry after obtaining a permit from the Council of Ministers, which is routinely granted. Bali does not permit any form of direct foreign freehold. The practical alternatives in Bali are a leasehold of 25 to 30 years (extendable in the original deed) or a PT PMA company holding Hak Guna Bangunan title.",
      },
      {
        question:
          "Are Bali or Cyprus rental yields higher for investment properties?",
        answer:
          "Bali typically generates higher gross yields. Established agencies in Canggu report 8% to 12% gross for well-managed short-term rental villas; emerging areas like Tabanan offer lower entry prices with similar yield potential. Cyprus resort properties averaged 5.45% gross for apartments in Q4 2025 per the RICS/KPMG Property Price Index, with Paphos around 4% to 5% and Limassol near 6%. Holiday lets in tourist zones can push Cyprus yields to 5% to 7% gross. Actual returns depend on occupancy and management. This is not financial advice.",
      },
      {
        question:
          "How do taxes compare for foreign property owners in Cyprus vs Bali?",
        answer:
          "Cyprus has no annual property tax (abolished in 2017) and charges progressive income tax on rental income, starting at 0% on the first EUR 22,000 of taxable income, plus a 2.65% healthcare levy on gross rent. On sale, Cyprus capital gains tax is 20% of the gain, with a EUR 30,000 lifetime exemption from 2026. Bali charges 10% flat withholding on gross rental income and 2.5% of the gross sale price on disposal. The Bali sell-side rate is lower in most appreciation scenarios.",
      },
      {
        question:
          "Does buying property in Cyprus give you EU residency?",
        answer:
          "A qualifying investment of EUR 300,000 or more in Cyprus (which can be a residential or investment property) can form the basis of a permanent residency application under the Cyprus Golden Visa programme. The permit covers the investor and immediate family and requires at least one visit to Cyprus every two years. After eight years of legal residency, citizenship eligibility opens. Cyprus is not yet a Schengen zone member, so the permit does not grant free movement across all EU states.",
      },
    ],
    publishedAt: "2026-08-12",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/paphos-aphrodite-rock-coastline-aerial.webp",
    gallery: [
      {
        url: "/blog/paphos-cyprus-beachfront-resort-aerial.webp",
        alt: "Aerial view of a beachfront resort hotel in Paphos, Cyprus, with a pool, sandy beach, and the blue Mediterranean Sea, showing the type of tourism-driven coastal property market that attracts foreign investors",
        credit: "IMDA / Pexels",
        sourceUrl: "https://www.pexels.com/photo/12160204/",
      },
      {
        url: "/blog/limassol-cyprus-coast-sunset-aerial.webp",
        alt: "Aerial drone shot of Limassol, Cyprus at sunset, with the city's residential and hotel buildings along the Mediterranean coastline, illustrating one of the island's most active property investment markets",
        credit: "FreeStockPro / Pexels",
        sourceUrl: "https://www.pexels.com/photo/32056715/",
      },
    ],
    citations: [
      {
        label:
          "RICS/KPMG Cyprus Property Price Index Q4 2025: island-wide apartment gross yield 5.45%; Limassol annual price growth 9.90% (Tier 1 index published by RICS and KPMG Cyprus)",
        url: "https://www.globalinvestments.net/properties/guides/cyprus-rental-yields-and-returns",
      },
      {
        label:
          "Cyprus property ownership rules for non-EU nationals, Council of Ministers permit requirement, and two-property cap: Paraschou Law Firm Cyprus (Tier 2)",
        url: "https://paraschou.com.cy/understanding-real-estate-purchases-in-cyprus-for-non-eu-citizens/",
      },
      {
        label:
          "Capital Gains Tax in Cyprus 2026: 20% rate on property gains; EUR 30,000 lifetime exemption from 2026; annual immovable property tax abolished 2017 (Tier 2 tax advisory)",
        url: "https://taxrelocate.com/2026/07/09/capital-gains-tax-in-cyprus-2026-guide-rates-exemptions-how-its-calculated/",
      },
      {
        label:
          "Rental Income Tax in Cyprus 2026: progressive brackets, 2.65% GHS healthcare levy on gross rent, SDC abolished January 2026 (Tier 2 tax advisory)",
        url: "https://www.cyprustaxlife.com/learn/rental-income-cyprus",
      },
      {
        label:
          "Cyprus Golden Visa Programme 2026: EUR 300,000 qualifying investment, EUR 50,000/year income requirement, permanent residency, eight-year path to citizenship eligibility (Tier 2 immigration advisory)",
        url: "https://www.globalcitizensolutions.com/cyprus-golden-visa/",
      },
      {
        label:
          "Bali villa rental yields 2026: gross yields 8% to 12% in established short-term rental areas; entry prices in Tabanan area from USD 120,000 (Tier 2 Bali property agency)",
        url: "https://balivillarealty.com/blog/rental-property-for-rent/",
      },
    ],
  },
  {
    slug: "net-roi-bali-villa-calculation",
    title: "Calculating Net ROI on a Bali Investment Villa",
    category: "investment",
    imageUrl: null,
    sortOrder: 61,
    metaDescription:
      "How to calculate net ROI on a Bali villa: gross yields of 10 to 15 percent and what management fees, rental tax, and holding costs reduce them to.",
    body: `<p>Net ROI on a Bali investment villa typically lands between 4 and 7 percent on purchase price once management fees, rental income tax, and holding costs are subtracted from the gross figure. Established Bali agencies report gross short-term rental yields of 10 to 15 percent in prime areas such as Canggu and Uluwatu, a range consistent with the record short-term rental performance documented in <a href="https://www.colliers.com/en-id/research/colliers-quarterly-property-market-report-q4-2024-bali-hotel" data-external="true">Colliers' Q4 2024 Bali Hotel report</a>. The gap between gross and net is driven by three predictable cost lines.</p><p>First, villa management and booking platform fees: full-service operators charge 20 to 25 percent of gross revenue as a base fee, with Airbnb and Booking.com adding 15 to 17 percent on top; the combined channel cost before tax or operating expenses typically runs 30 to 35 percent of gross, per <a href="https://ownpropertyabroad.com/indonesia/bali/costs-of-property-management-bali/" data-external="true">OwnPropertyAbroad</a>. Second, rental income tax: a PT PMA holding the villa pays PPh Final at 10 percent of gross rental revenue under <a href="https://peraturan.go.id/id/pp-no-34-tahun-2017" data-external="true">Government Regulation 34 of 2017</a>, a final tax on the gross amount with no further deductions permitted. Third, annual holding costs covering PBB land tax, PT PMA compliance, PLN electricity, insurance, pool maintenance, and a capital expenditure reserve run USD 12,000 to 24,000 per year for a mid-range three-bedroom pool villa, as detailed in our <a href="/blog/annual-costs-owning-bali-villa">annual costs guide</a>.</p><p>A worked example puts the waterfall into numbers. A USD 300,000 off-plan villa generating USD 42,000 in gross annual rental revenue (a 14 percent gross yield) sees combined management and OTA fees of 30 percent consume USD 12,600, PPh Final at 10 percent of gross consume USD 4,200, and USD 13,000 in annual holding costs, leaving a net of USD 12,200 to the PT PMA before any dividend. That is a net yield of just over 4 percent on the purchase price. Drive gross revenue to USD 50,000 through stronger occupancy and the net rises to roughly USD 17,000, a net yield of about 5.7 percent. These are illustrative calculations, not projections. This is general information and not financial or legal advice; confirm your cost profile and tax position with a licensed Indonesian tax adviser before committing.</p><p>The variable that most shifts the outcome is gross revenue. Holding costs are largely fixed, so occupancy rate and nightly rate move the net yield far more than small differences in management fee percentages. For the full ownership and tax picture, see our <a href="/blog/foreigners-buy-property-bali">foreign buyers guide</a> and <a href="/blog/tax-for-foreign-property-owners-bali">rental income tax guide</a>.</p>`,
    venues: [],
    faq: [
      {
        question:
          "What costs reduce the gross rental yield to a net yield on a Bali villa?",
        answer:
          "Three main lines: combined villa management and OTA channel fees of 30 to 35 percent of gross revenue, PPh Final rental income tax at 10 percent of gross rental revenue under Government Regulation 34 of 2017, and annual holding costs of USD 12,000 to 24,000 for a mid-range three-bedroom pool villa covering PBB land tax, PT PMA compliance, electricity, insurance, and pool maintenance. Together these can consume 55 to 70 percent of gross revenue, leaving a net yield of 4 to 7 percent of purchase price for a well-managed villa.",
      },
      {
        question:
          "How do management fees, tax, and maintenance affect Bali villa ROI?",
        answer:
          "On a USD 300,000 villa generating USD 42,000 gross annual rental revenue (14 percent gross yield): combined management and OTA fees at 30 percent remove USD 12,600; PPh Final at 10 percent of gross removes USD 4,200; and USD 13,000 in annual holding costs reduce income further. Net to the PT PMA before dividend is roughly USD 12,200, a net yield of just over 4 percent. At USD 50,000 gross revenue the net rises to around USD 17,000, about 5.7 percent. Illustrative figures, not projections, and not financial advice.",
      },
      {
        question:
          "What is a realistic net yield for a well-managed Bali villa in Canggu or Tabanan?",
        answer:
          "For a well-managed villa in a high-demand area such as Canggu, a realistic net yield on purchase price falls in the 5 to 7 percent range after management fees, PPh Final rental tax, and annual holding costs. In a newer area such as Tabanan or Kaba Kaba where occupancy builds over two to three years, the net in the first year may sit in the 3 to 5 percent range before stabilizing. Market-based estimates, not guarantees. Not financial advice.",
      },
    ],
    publishedAt: "2026-08-13",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/villa-roi-return-on-investment-calculation.webp",
    gallery: [
      {
        url: "/blog/villa-pool-investment-property-aerial.webp",
        alt: "Aerial view of a stone villa with a curved kidney-shaped pool, sun loungers, and tropical gardens, representing a short-term rental investment property with pool",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/aerial-view-of-villa-with-pool-35069534/",
      },
      {
        url: "/blog/tropical-villa-pool-complex-southeast-asia.webp",
        alt: "Ground-level view of a large rectangular pool flanked by two tropical villa wings with dark timber roofs and palm trees under a blue sky, representing a Bali-style pool villa investment",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/pool-surrounded-by-tropical-villas-1134176/",
      },
    ],
    citations: [
      {
        label:
          "Colliers Indonesia Q4 2024 Bali Hotel Report: record 6.33 million international visitors, RevPAR up 14% year-on-year, villa short-term rental market context (Tier 1)",
        url: "https://www.colliers.com/en-id/research/colliers-quarterly-property-market-report-q4-2024-bali-hotel",
      },
      {
        label:
          "OwnPropertyAbroad: Costs of Property Management in Bali, base villa management fee 20 to 25 percent of gross revenue (Tier 2)",
        url: "https://ownpropertyabroad.com/indonesia/bali/costs-of-property-management-bali/",
      },
      {
        label:
          "Government Regulation No. 34 of 2017 (PP 34/2017): 10 percent PPh Final on gross rental income from land and buildings in Indonesia (Tier 1 official Indonesian government regulation)",
        url: "https://peraturan.go.id/id/pp-no-34-tahun-2017",
      },
      {
        label:
          "Indonesian Directorate General of Taxes: Article 26 income tax on non-resident foreign taxpayers (Tier 1 official)",
        url: "https://www.pajak.go.id/en/income-tax-article-26-income-tax-foreign-taxpayers",
      },
      {
        label:
          "PwC Indonesia Tax Summaries: Income determination including final withholding rates on rental income from land and buildings (Tier 1 global tax advisory reference)",
        url: "https://taxsummaries.pwc.com/indonesia/individual/income-determination",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "how-to-choose-bali-villa-management-company",
    title: "How to Choose a Villa Management Company in Bali",
    category: "investment",
    imageUrl: null,
    sortOrder: 62,
    metaDescription:
      "Choose a Bali villa management company based on fee structure, legal compliance, and track record. Full-service fees run 20 to 30 percent of gross revenue.",
    body: `<p>The two most important criteria when choosing a Bali villa management company are fee transparency and legal compliance with Indonesia's short-term rental licensing rules. Full-service operators in Bali typically charge 20 to 30 percent of gross rental revenue as a base management fee, per industry data on <a href="https://ownpropertyabroad.com/indonesia/bali/costs-of-property-management-bali/" data-external="true">Bali property management costs</a>. OTA platforms then take their own cut: Booking.com charges villa hosts approximately 15 percent per booking, and Airbnb charges a separate host service fee. A company that presents only its own percentage without explaining OTA charges may understate the combined cost to you.</p><p>Before reviewing any management proposal, confirm the company has practical experience with the legal requirements for operating a short-term rental. Your PT PMA company needs both the Villa accommodation license under business code KBLI 55193 and a valid business identification number issued through <a href="https://oss.go.id" data-external="true">Indonesia's OSS portal</a>. A management company unfamiliar with this licensing step, or that suggests operating without one, creates real risk for your PT PMA registration and your rental income. The short-term rental permit process is covered in our <a href="/blog/short-term-rental-permit-bali-villa">rental permit guide</a>.</p><p>Ask for three things in writing before signing a management contract. First, a full breakdown of what sits inside the management fee versus what is billed separately, including linen, consumables, repairs above an agreed maintenance threshold, and any initial setup or platform costs. Second, the maintenance authorization limit, meaning the repair amount the company can spend without your prior approval. Third, a list of current owner references willing to take a call, with specific questions you can ask about occupancy results and how quickly problems are resolved.</p><p>Read the exit clause carefully. Check the notice period needed to terminate the agreement, whether an exclusivity clause restricts you from direct OTA listings during the contract, and what triggers any penalty. Your Indonesian lawyer should review the management contract before you sign. This is general guidance and not legal or financial advice; confirm specific terms with a licensed Indonesian legal adviser.</p>`,
    venues: [],
    faq: [
      {
        question:
          "What should I look for when choosing a Bali villa management company?",
        answer:
          "The main factors are fee transparency, legal compliance, and a verifiable track record with comparable properties. Ask for a written breakdown of the full management fee including extras, confirm the company can handle PT PMA rental licensing under business code KBLI 55193 and OSS registration, and request two or three owner references you can contact directly. Companies offering dynamic pricing tools, a channel manager across multiple OTA platforms, and monthly owner reporting with a dashboard are generally better placed to maximize occupancy.",
      },
      {
        question:
          "How do Bali villa management fee structures differ between operators?",
        answer:
          "Most operators charge a percentage of gross rental revenue. Full-service companies that handle staff, OTA listings, guest communications, and reporting typically charge 20 to 30 percent of gross revenue. Management-only or booking-agent models charge less but exclude on-site staff supervision and often limit their scope to OTA channel management. OTA platforms such as Booking.com and Airbnb add their own host fees on top of the management fee. Always ask for a combined cost illustration before comparing quotes between operators.",
      },
      {
        question:
          "What questions should I ask a Bali villa manager before signing a contract?",
        answer:
          "Ask for a written breakdown of what is inside versus outside the management fee; the maintenance authorization limit, the maximum amount the company can spend on repairs without your approval; two or three current owner references with contact details; and a sample monthly owner statement showing the full income and expense reconciliation. Also ask about their process for handling the PT PMA accommodation license renewal, OTA dispute resolution, and their response-time commitment for maintenance issues.",
      },
    ],
    publishedAt: "2026-08-14",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/villa-management-review-documents.webp",
    gallery: [
      {
        url: "/blog/bali-villa-garden-pool-exterior.webp",
        alt: "Two-storey Balinese villa with traditional tiled roof, ornate wooden detailing, and a pool and manicured garden at the front, representing the type of investment property managed by a professional company",
        credit: "Harsh & Leena Bansal / Pexels",
        sourceUrl: "https://www.pexels.com/photo/34053607/",
      },
      {
        url: "/blog/villa-pool-maintenance-staff.webp",
        alt: "Pool maintenance worker cleaning a villa pool with a long pole, with palm trees and a tropical property visible behind, illustrating on-site villa management services",
        credit: "Chris Wade NTEZICIMPA / Pexels",
        sourceUrl: "https://www.pexels.com/photo/30546817/",
      },
    ],
    citations: [
      {
        label:
          "OwnPropertyAbroad: Costs of Property Management in Bali, full-service management fee 20 to 30 percent of gross revenue (Tier 2 industry source)",
        url: "https://ownpropertyabroad.com/indonesia/bali/costs-of-property-management-bali/",
      },
      {
        label:
          "Cekindo: 5 Tips to Choose a Property Manager in Bali, legal registration and selection criteria for Bali property management companies (Tier 2 company setup advisory)",
        url: "https://www.cekindo.com/blog/property-management-in-bali",
      },
      {
        label:
          "Indonesia OSS Portal: NIB and KBLI 55193 Villa accommodation license required for legal short-term rental operations (Tier 1 Indonesian government licensing portal)",
        url: "https://oss.go.id",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "bali-strata-title-apartment-foreigners",
    title: "Can Foreigners Buy Strata-Title Apartments in Bali?",
    category: "investment",
    imageUrl: null,
    sortOrder: 63,
    metaDescription:
      "Foreigners can buy strata-title apartments in Bali via HMSRS under GR 18/2021. KITAS required, IDR 2 billion minimum, 49% foreign ownership quota per building.",
    body: `<p>Foreigners can legally buy apartment units in Bali under a strata title called Hak Milik atas Satuan Rumah Susun (HMSRS), which gives you registered ownership of the unit itself. <a href="https://investmentpolicy.unctad.org/investment-policy-monitor/measures/3701/new-regulation-expands-strata-title-rights-for-foreign-citizens-and-legal-entities" data-external="true">Government Regulation No. 18 of 2021</a> opened this route to foreign nationals who hold a valid Indonesian stay permit (KITAS or KITAP). You own the apartment unit; the land the building sits on remains under a separate Hak Pakai or HGB title held by the developer or building management body.</p><p>Before GR 18/2021, foreigners had almost no direct route to registered apartment ownership in Indonesia. The regulation changed that by explicitly naming foreign nationals with residency permits as eligible HMSRS holders, provided the unit meets the provincial minimum purchase price. In Bali, that minimum is IDR 2 billion per unit (roughly USD 125,000 at current rates). These thresholds can change by ministerial decree, so confirm the current figure with a licensed notary before you commit.</p><p>Two further conditions apply. First, no more than 49% of a building's total floor area can be held by foreigners, a cap designed to keep most units accessible to Indonesian residents. Second, foreigners are generally limited to one unit per residential building. The HMSRS title follows the term of the underlying Hak Pakai land certificate: an initial 30 years, extendable by 20 years, with a further renewal of 30 years, for a maximum possible hold of 80 years.</p><p>The HMSRS route differs from a villa leasehold in one important way. A leasehold is a contractual right to use a plot and its building for a fixed term; it sits in your lease contract, not in a land registry. HMSRS is a registered title at the national land agency (ATR/BPN), meaning your ownership appears on the public record. That gives a stronger legal footing in a dispute. The tradeoff is the KITAS or KITAP residency requirement, which not every foreign buyer holds.</p><p>In practice, Bali's residential market is almost entirely standalone villas and low-rise developments. Strata-title apartment buildings aimed at foreign buyers are a small niche, mostly concentrated in Seminyak, Sanur, and parts of greater Denpasar. Areas such as Canggu, Tabanan, and Kaba Kaba are essentially villa markets. If your target is a villa rather than an apartment, a <a href="/blog/pt-pma-setup-bali-property">PT PMA company</a> holding HGB title, or a standard villa leasehold, remains the mainstream path for foreign buyers in Bali. This article is general information only and is not legal or financial advice.</p>`,
    venues: [],
    faq: [
      {
        question:
          "What is HMSRS and how does it let foreigners own an apartment in Bali?",
        answer:
          "HMSRS stands for Hak Milik atas Satuan Rumah Susun, which translates to right of ownership over a flat or apartment unit. Under Government Regulation No. 18 of 2021, foreign nationals who hold a valid Indonesian stay permit (KITAS or KITAP) can hold this title in Indonesia, including Bali. You own the individual unit with a registered certificate lodged at the national land agency; the land beneath the building stays under a separate Hak Pakai or HGB title. The unit must meet the minimum purchase price set for Bali province, currently IDR 2 billion, though that threshold is subject to change by ministerial decree.",
      },
      {
        question:
          "How does strata title differ from a villa leasehold in Bali?",
        answer:
          "A villa leasehold is a contractual right to occupy a specific plot and its building for a set term, typically 25 to 30 years with extension options. The right derives from your lease agreement, not from a registered title. HMSRS is a registered ownership certificate lodged with the national land agency (ATR/BPN), which puts your ownership on the public record. The main tradeoff is that HMSRS requires a valid KITAS or KITAP Indonesian residency permit, whereas a leasehold can be structured without one.",
      },
      {
        question:
          "What is the foreign ownership quota for apartment buildings in Bali?",
        answer:
          "Indonesian law caps foreign strata title ownership at 49% of the total floor area in any one building. This ensures a majority of units remain available to Indonesian nationals. Foreigners are also generally limited to one unit per residential building. The cap applies building by building, so larger developments with more total floor space can accommodate more foreign-owned units in absolute terms while still staying within the 49% limit.",
      },
      {
        question:
          "Are there strata-title apartment developments in Bali available to foreign buyers?",
        answer:
          "Yes, but the supply is small compared to Jakarta. Most eligible developments are concentrated in Seminyak, Sanur, and parts of greater Denpasar where multi-storey buildings are more common. Areas like Canggu, Tabanan, and Kaba Kaba are predominantly villa markets with almost no multi-storey apartment stock. If you want to invest in those areas, the usual foreign-ownership structures are a villa leasehold or a PT PMA company holding HGB title over the land.",
      },
    ],
    publishedAt: "2026-08-15",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/indonesia-highrise-apartment-aerial.webp",
    gallery: [
      {
        url: "/blog/condominium-unit-interior-city-view.webp",
        alt: "Spacious modern apartment unit interior with large floor-to-ceiling sliding windows and a view over a city roofscape, representing the type of unit a foreigner can own under HMSRS strata title in Indonesia",
        credit: "naimbic / Pexels",
        sourceUrl: "https://www.pexels.com/photo/2030037/",
      },
      {
        url: "/blog/luxury-apartment-complex-exterior.webp",
        alt: "Multi-storey luxury apartment complex with white facade, balconies, and large windows set among trees, representing a strata-title residential development eligible for foreign ownership",
        credit: "Nino Sanger / Pexels",
        sourceUrl: "https://www.pexels.com/photo/14998334/",
      },
    ],
    citations: [
      {
        label:
          "UNCTAD Investment Policy Monitor: Indonesia GR 18/2021 expands strata title (HMSRS) rights for foreign citizens, effective February 2021 (Tier 2 intergovernmental source)",
        url: "https://investmentpolicy.unctad.org/investment-policy-monitor/measures/3701/new-regulation-expands-strata-title-rights-for-foreign-citizens-and-legal-entities",
      },
      {
        label:
          "Emerhub: Guide to Buying Property in Indonesia as a Foreigner, HMSRS requirements and minimum purchase prices by province (Tier 2 company setup advisory)",
        url: "https://emerhub.com/indonesia/buying-property-in-indonesia/",
      },
      {
        label:
          "Budidjaja Law: Legal Alert on owning and developing apartments in Indonesia as foreigners, GR 18/2021 framework and practical considerations (Tier 2 Indonesian legal advisory)",
        url: "https://budidjaja.law/2024/07/legal-alert-owning-and-developing-apartments-in-indonesia-as-foreigners-legal-framework-and-practical-considerations/",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "bali-off-plan-deposit-protection",
    title: "Protecting Your Off-Plan Deposit in Bali",
    category: "investment",
    imageUrl: null,
    sortOrder: 64,
    metaDescription:
      "Bali has no mandatory escrow for off-plan property. Your deposit protection comes from PPJB contract clauses. Learn what to demand before you sign.",
    body: `<p>Indonesia has no statutory escrow requirement for off-plan residential property, so your deposit is protected by contract terms, not a government-mandated trust account. If a Bali developer fails mid-build, how much you recover depends almost entirely on what your <a href="/blog/ppjb-contract-bali-off-plan-explained">PPJB</a> says and how you structured your payments.</p><p>The contrast with Dubai makes the gap plain. <a href="https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(8)%20of%202007.html" data-external="true">Dubai's Law No. 8 of 2007</a> requires every off-plan developer to open a dedicated, RERA-supervised escrow account per project, with buyers' funds ring-fenced from the developer's other creditors. In Bali, no equivalent statute exists. <a href="https://regulasi.hukumproperti.com/peraturan-pemerintah-republik-indonesia-nomor-12-tahun-2021/" data-external="true">Government Regulation PP No. 12 of 2021</a> provides a floor: a developer cannot present a PPJB for signing until the land title is clear, the building permit (PBG) is issued, and construction has reached at least 20% completion. That rule protects you from signing on a rendering, but it does not control where your payments go after signing.</p><p>Your legal position in a developer default matters. A PPJB gives you a personal contractual claim, not a property title. If the developer is placed into bankruptcy under Indonesian Law No. 37 of 2004, you become an unsecured creditor rather than the property owner. Recovery is possible but partial and can be slow. The less money you have paid at the point of insolvency, the less you stand to lose.</p><p>That reality points directly to the clauses worth insisting on. Demand a milestone-linked payment schedule where each tranche releases only after an independent party confirms verified construction progress, not a calendar date. Add an explicit full-refund and penalty clause that triggers if the developer misses the delivery date or stops construction. Keep each payment tranche as small as the developer will accept, because your exposure at any one point is the cumulative amount already paid.</p><p>A voluntary private escrow arrangement is the closest equivalent to the Dubai model. Some Bali developers now agree to a tri-party bank or notary trust account where payments sit until the corresponding milestone is verified. This typically costs around 1 to 2% of the transaction value and is worth raising during negotiation. If a developer refuses any form of escrow, treat that unwillingness as a data point before committing funds.</p><p>This article is general information only and is not legal or financial advice. Engage an independent Indonesian property lawyer to review your PPJB and advise on payment protection before signing.</p>`,
    venues: [],
    faq: [
      {
        question:
          "Does Indonesia require off-plan deposits to be held in escrow like Dubai?",
        answer:
          "No. Indonesia has no statutory escrow requirement for off-plan residential property. Dubai's Law No. 8 of 2007 mandates dedicated project escrow accounts supervised by RERA, with developers required to pre-fund construction costs before launching sales. In Bali, buyer funds typically go directly to the developer after the PPJB is signed. Voluntary tri-party escrow arrangements are available but are negotiated contract by contract, not required by law.",
      },
      {
        question:
          "What happens to my deposit if a Bali off-plan developer goes bankrupt?",
        answer:
          "Under Indonesian bankruptcy law (Law No. 37 of 2004), a PPJB holder is treated as an unsecured creditor, not the property owner. That means you join a queue of creditors and may recover only part of what you paid, depending on the developer's remaining assets. How much is at risk depends on how much you had paid before insolvency, which is why milestone-based payments, rather than large lump-sum deposits, significantly reduce your exposure.",
      },
      {
        question:
          "What PPJB clauses protect a buyer's deposit if construction stops?",
        answer:
          "The key protection is a milestone-linked payment schedule where each tranche is released only after verified construction progress, not on a calendar date. Beyond that, insist on an explicit full-refund and penalty clause if the developer defaults or fails to deliver by the agreed date. Also specify a clear completion date with liquidated damages for delays. Have an independent Indonesian property lawyer review these clauses before you sign.",
      },
    ],
    publishedAt: "2026-08-16",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/bank-safe-deposit-boxes-escrow.webp",
    gallery: [
      {
        url: "/blog/tropical-construction-stalled-unfinished.webp",
        alt: "Partially constructed concrete building with exposed rebar and open doorframes surrounded by tropical palm trees, representing an unfinished off-plan development and the developer default risk Bali buyers face without mandatory escrow protection",
        credit: "Konstantin Mishchenko / Pexels",
        sourceUrl: "https://www.pexels.com/photo/9348136/",
      },
      {
        url: "/blog/ppjb-deposit-protection-contract-review.webp",
        alt: "Person holding and reviewing a formal contract document with highlighted terms, representing the careful review of PPJB clauses that protect an off-plan buyer's deposit in Bali if construction stops",
        credit: "RDNE Stock project / Pexels",
        sourceUrl: "https://www.pexels.com/photo/7841486/",
      },
    ],
    citations: [
      {
        label:
          "Indonesian Government Regulation PP No. 12 of 2021 on Housing: PPJB conditions including the 20% construction completion threshold (Tier 1 regulation implementing UU Cipta Kerja / Law No. 1 of 2011)",
        url: "https://regulasi.hukumproperti.com/peraturan-pemerintah-republik-indonesia-nomor-12-tahun-2021/",
      },
      {
        label:
          "Dubai Land Department: Law No. 8 of 2007 Concerning Escrow Accounts for Real Estate Development in the Emirate of Dubai (Tier 1 legislation)",
        url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(8)%20of%202007.html",
      },
      {
        label:
          "Destined for Bali: The Pros and Cons of Buying Off-Plan Properties in Bali, including deposit structure and developer default risks (Tier 2 market analysis)",
        url: "https://www.destinedforbali.com/p/the-pros-and-cons-of-buying-off-plan",
      },
    ],
    layoutVariant: "gallery",
  },
  {
    slug: "vat-ppn-new-bali-villa-purchase",
    title: "VAT on a New Bali Villa: What Buyers Pay and When",
    category: "investment",
    imageUrl: null,
    sortOrder: 65,
    metaDescription:
      "Buying a new Bali villa from a developer adds 11% PPN (VAT) to the price. Resale villas are exempt. Here is what every foreign buyer needs to know.",
    body: `<p>Buying a new villa directly from a developer in Bali adds an 11% Value Added Tax (PPN in Indonesian) on top of the agreed purchase price. If you negotiate a price of USD 300,000 with the developer, the final invoice will be roughly USD 333,000 once PPN is included. This applies to any first sale of new residential property by a <a href="https://pajak.go.id" data-external="true">VAT-registered developer (PKP)</a>; private resale transactions between individuals do not attract PPN, which means secondary-market buyers pay only BPHTB and PPh.</p><p>The developer must issue an official tax invoice (faktur pajak) for each payment tranche. On an off-plan purchase, you receive separate tax invoices aligned with each construction milestone payment. Keep all of them: they are evidence of the tax you paid and matter for future sale accounting and any PT PMA tax filings.</p><p>Most Bali investment villas fall below the level where a second tax applies. Under <a href="https://www.indonesia-investments.com/news/todays-headlines/property-in-indonesia-government-revises-luxury-goods-tax/item9148" data-external="true">PMK No. 86/PMK.010/2019</a>, properties priced at IDR 30 billion or above (roughly USD 2 million at mid-2026 exchange rates) also attract PPnBM, Indonesia's luxury goods sales tax, at 20% of the full sale value. The developer pays PPnBM and factors it into the listed price. For villas in the typical Canggu and Tabanan investment range, this threshold is rarely reached.</p><p>Buying through a PT PMA opens an option to recover the PPN. If your PT PMA is itself registered as a VAT taxable entity (PKP), the 11% PPN paid on acquisition is a creditable input against the PPN your company collects from rental guests. Over time, this can reduce the net cost of the acquisition tax to zero, provided the PT PMA files monthly PPN returns and maintains compliant faktur pajak records. This is one reason investors sometimes prefer the PT PMA route even for a single villa.</p><p>The Indonesian government has run periodic PPN DTP (government-borne VAT) incentives for residential property. Recent schemes have capped eligibility at properties valued at or below IDR 5 billion (about USD 333,000). Off-plan investment villas priced above that ceiling do not qualify. Check the current Minister of Finance Regulation (PMK) with a local tax adviser before assuming any incentive applies to your purchase.</p><p>Always confirm the developer holds valid PKP status with the <a href="https://pajak.go.id" data-external="true">Direktorat Jenderal Pajak (DJP)</a> before transferring funds, and request a copy of the faktur pajak after each payment. A developer who cannot produce valid tax invoices may not be compliant, which creates risk beyond the property itself.</p><p>This article is general information only and is not tax or legal advice. Consult a registered Indonesian tax adviser (Konsultan Pajak) for guidance specific to your transaction and structure.</p>`,
    venues: [],
    faq: [
      {
        question:
          "Does PPN apply to both off-plan and completed Bali villa purchases from a developer?",
        answer:
          "Yes. PPN applies to any first sale of new residential property by a VAT-registered developer (PKP), whether the property is off-plan or already completed. Each payment tranche on an off-plan purchase generates a separate official tax invoice (faktur pajak). PPN does not apply to secondary-market resales between private individuals; those transactions incur only BPHTB (buyer transfer tax at 5%) and PPh (seller income tax at 2.5%).",
      },
      {
        question:
          "At what price does the PPnBM luxury goods tax apply to a Bali villa?",
        answer:
          "PPnBM applies to properties valued at IDR 30 billion or above (approximately USD 2 million at mid-2026 exchange rates) under PMK No. 86/PMK.010/2019. The rate is 20% of the full sale value. The developer, not the buyer, is legally obligated to pay PPnBM, though developers typically account for it in the listing price. Most investment villas in Canggu, Tabanan, and Kaba Kaba sit below this threshold, so PPnBM is not a cost most foreign buyers will face.",
      },
      {
        question:
          "Can a PT PMA recover the 11% PPN paid when buying a Bali villa?",
        answer:
          "A PT PMA that is itself registered as a VAT taxable entity (PKP) can claim the 11% PPN paid on acquisition as input tax credit. This offsets against PPN collected from rental guests on short-term stays, effectively reducing the net cost of the acquisition PPN to zero over time. The PT PMA must file monthly PPN returns and maintain properly issued faktur pajak records. A PT PMA that is not registered as PKP cannot make this claim.",
      },
      {
        question:
          "Does the government's PPN DTP incentive apply to Bali investment villas?",
        answer:
          "The PPN DTP (government-borne VAT) incentive has been available periodically for eligible residential property in Indonesia, but it caps the property value at IDR 5 billion (about USD 333,000). Off-plan investment villas priced above that ceiling do not qualify. The incentive has also typically required properties to be ready-to-occupy and handed over within the incentive period. Check the current-year PMK regulation with a local tax adviser to confirm what, if anything, applies to your specific purchase.",
      },
    ],
    publishedAt: "2026-08-17",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/property-tax-stamp-document.webp",
    gallery: [
      {
        url: "/blog/new-apartment-building-palm-trees.webp",
        alt: "Modern multi-storey residential apartment buildings with palm trees against a clear blue sky, representing new developer property subject to 11% PPN VAT in Indonesia",
        credit: "Robert So / Pexels",
        sourceUrl: "https://www.pexels.com/photo/14601099/",
      },
      {
        url: "/blog/developer-agent-blueprints-couple.webp",
        alt: "Real estate agent presenting architectural blueprints to a couple indoors, representing the developer sales meeting where PPN is part of the new property purchase transaction in Bali",
        credit: "Ivan S / Pexels",
        sourceUrl: "https://www.pexels.com/photo/8962802/",
      },
    ],
    citations: [
      {
        label:
          "Direktorat Jenderal Pajak (DJP): PMK 131/2024 on PPN rates, confirming the 11% effective rate for most taxable supplies including new residential property sales (Tier 1 Indonesian government source)",
        url: "https://www.pajak.go.id/en/node/113453",
      },
      {
        label:
          "Indonesia Investments: Government Revises Luxury Goods Tax (PPnBM) - PMK No. 86/PMK.010/2019 raising the luxury property threshold to IDR 30 billion (Tier 2 investment news coverage of official regulation)",
        url: "https://www.indonesia-investments.com/news/todays-headlines/property-in-indonesia-government-revises-luxury-goods-tax/item9148",
      },
      {
        label:
          "Logiframe: VAT Incentives for Residential Property in Indonesia (2025 Update) - PPN DTP scheme eligibility, caps, and qualifying property types (Tier 2 Indonesian tax advisory firm)",
        url: "https://logiframe.com/logiframe-blog/vat-incentives-for-landed-houses-and-residential-units-in-indonesia-2025-update",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "foreign-company-buy-bali-property-without-pt-pma",
    title: "Can My US LLC Buy Bali Property Without a PT PMA?",
    category: "investment",
    imageUrl: null,
    sortOrder: 66,
    metaDescription:
      "A US LLC or any foreign company cannot hold a registered Bali land title. Indonesian law requires an Indonesian PT PMA. Here is how the structure works.",
    body: `<p>A US LLC, UK Ltd, or any other foreign-incorporated company cannot hold a registered land title in Bali. Indonesia's <a href="https://www.flevin.com/id/lgso/translations/Laws/Law%20No.%205%20of%201960%20on%20Basic%20Agrarian%20Principles%20(ETLJ).doc" data-external="true">Basic Agrarian Law (UU No. 5 of 1960)</a> restricts Hak Guna Bangunan (the right to build, or HGB) and other title types to entities established under Indonesian law and domiciled in Indonesia. A foreign-incorporated company does not meet that requirement, full stop.</p><p>A US LLC can appear as a named party on a private leasehold contract (Hak Sewa), since Hak Sewa is not registered at the National Land Agency (BPN). The leasehold title stays in the Indonesian landowner's name, and your contract gives you the right to use the land for the agreed period. The risk is a lack of official BPN registration. If a dispute arises, or if the land is mortgaged or sold to a third party, a foreign company's contractual claim is harder to enforce before Indonesian courts than the claim of an Indonesian legal entity would be. Indonesian lawyers will also flag the arrangement when you seek a rental permit, because operating licenses typically require an Indonesian legal person as the applicant.</p><p>Hak Pakai for residential property requires a foreign individual who holds a valid Indonesian stay permit, per <a href="https://www.makarim.com/news/foreigners-to-hold-property-in-indonesia" data-external="true">Government Regulation PP 103 of 2015</a>. It does not apply to any type of company. HGB is restricted to entities incorporated under Indonesian law. Neither title is accessible to an offshore structure registered abroad.</p><p>The practical solution is a PT PMA (Perseroan Terbatas Penanaman Modal Asing), a foreign-investment company incorporated in Indonesia through the <a href="https://oss.go.id" data-external="true">BKPM Online Single Submission (OSS) system</a>. Your US LLC can hold up to 99% of the PT PMA's shares, with a second shareholder holding the remaining 1%. The PT PMA, as an Indonesian legal entity, can then hold HGB title on a Bali villa and apply for the permits needed to operate a short-term rental. This is the structure used by most US and UAE investors in Bali.</p><p>Under current BKPM guidelines, a PT PMA requires a minimum paid-up capital of IDR 2.5 billion (roughly USD 150,000 at mid-2026 exchange rates) and a minimum investment plan of IDR 10 billion. Setup through a local legal firm typically takes 4 to 8 weeks and costs around USD 3,000 to 5,000. Annual compliance such as audit and corporate filings adds roughly USD 2,000 to 4,000 per year. These are ranges based on market-quoted figures and can vary by provider and complexity.</p><p>This article is general information only and is not legal advice. Consult a registered Indonesian lawyer for guidance specific to your situation and structure.</p>`,
    venues: [],
    faq: [
      {
        question:
          "Can a UK Ltd or US LLC hold a Bali leasehold directly without a PT PMA?",
        answer:
          "A US LLC or UK Ltd can be a named party on a private leasehold contract (Hak Sewa) in Bali, since Hak Sewa is not formally registered at BPN. However, this provides weaker legal protection than a properly registered title. For a registered title such as HGB, only an entity incorporated under Indonesian law qualifies. Most investors use a PT PMA to hold HGB and obtain rental operating licenses, rather than relying on an unregistered leasehold under a foreign company name.",
      },
      {
        question:
          "What are the risks of using an offshore company instead of a PT PMA to hold Bali property?",
        answer:
          "The main risks are limited enforceability, no BPN registration, and permit complications. An offshore company holding only a private leasehold has no entry in the national land registry. If the landowner disputes the contract or a third party claims the land, the foreign company's position is harder to defend in Indonesian courts. A rental operating permit (such as a Pondok Wisata license) also requires an Indonesian legal entity as the applicant, so operating commercially without a PT PMA is difficult.",
      },
      {
        question:
          "Does Indonesia recognize foreign company ownership of Bali property?",
        answer:
          "No registered land title in Indonesia can be held by a company incorporated outside Indonesia. The investment framework requires domestic incorporation through a PT PMA to access land rights such as HGB. Indonesia does not have a mechanism analogous to a US deed in a foreign company's name. The PT PMA structure, where the foreign company is the majority shareholder of the Indonesian entity, is the recognized route for foreign investors wanting legal certainty on a Bali property.",
      },
    ],
    publishedAt: "2026-08-18",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/us-llc-form-business-formation-laptop.webp",
    gallery: [
      {
        url: "/blog/indonesian-law-legal-stamp-document.webp",
        alt: "A wooden rubber stamp resting on an open legal document, representing the Indonesian regulatory requirement that only domestically incorporated entities can hold registered property titles in Bali",
        credit: "Markus Spiske / Pexels",
        sourceUrl: "https://www.pexels.com/photo/9858904/",
      },
      {
        url: "/blog/legal-adviser-certificate-office-desk.webp",
        alt: "A legal professional working at a desk with a framed certificate and justice statue, representing the specialist Indonesian legal advice needed when structuring a PT PMA for Bali property investment",
        credit: "Pavel Danilyuk / Pexels",
        sourceUrl: "https://www.pexels.com/photo/8112112/",
      },
    ],
    citations: [
      {
        label:
          "Indonesia Basic Agrarian Law UU No. 5 of 1960 - Article 36 restricts Hak Guna Bangunan to entities established under Indonesian law and domiciled in Indonesia (Tier 1 Indonesian legislation)",
        url: "https://www.flevin.com/id/lgso/translations/Laws/Law%20No.%205%20of%201960%20on%20Basic%20Agrarian%20Principles%20(ETLJ).doc",
      },
      {
        label:
          "Makarim and Taira S Law Firm: Foreigners to Hold Property in Indonesia - analysis of PP 103/2015 and the legal routes for foreign individuals and entities to hold Indonesian property rights (Tier 2 Indonesian law firm)",
        url: "https://www.makarim.com/news/foreigners-to-hold-property-in-indonesia",
      },
      {
        label:
          "BKPM Online Single Submission (OSS) System - official Indonesian investment portal for PT PMA registration, capital requirements, and business licensing (Tier 1 Indonesian government source)",
        url: "https://oss.go.id",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "ubud-vs-canggu-property-investment",
    title: "Ubud vs Canggu for Property Investment in Bali",
    category: "location",
    imageUrl: null,
    sortOrder: 67,
    metaDescription:
      "Ubud vs Canggu for Bali property investment: land prices, rental yields, airport access, and which suits your investor profile in 2026.",
    body: `<p>Canggu suits investors who want the highest short-term rental volumes; Ubud suits those who want a lower entry price and income driven by wellness and cultural tourism. The right choice depends on your price band, target guest, and tolerance for seasonal demand variation.</p><div class="table-wrap"><table><thead><tr><th>Item</th><th><a href="https://www.google.com/maps/place/Ubud,+Gianyar+Regency,+Bali" data-external="true">Ubud</a></th><th><a href="https://www.google.com/maps/place/Canggu,+Kuta+Utara,+Badung+Regency,+Bali" data-external="true">Canggu</a></th></tr></thead><tbody><tr><th>Land price per are (100 m2)</th><td>IDR 500 million to 1 billion</td><td>IDR 1.5 to 2 billion central, 3 to 5 billion premium</td></tr><tr><th>Gross villa rental yield</th><td>8 to 12 percent</td><td>12 to 18 percent</td></tr><tr><th>Distance from Ngurah Rai airport</th><td>36 to 40 km</td><td>14 to 20 km</td></tr><tr><th>Typical drive from airport</th><td>60 to 90 minutes</td><td>40 to 60 minutes</td></tr><tr><th>Core guest profile</th><td>Wellness retreats, cultural visitors, longer stays</td><td>Beach and surf visitors, remote workers, short breaks</td></tr><tr><th>Foreign ownership routes</th><td>Hak Sewa, Hak Pakai, PT PMA with HGB</td><td>Hak Sewa, Hak Pakai, PT PMA with HGB</td></tr></tbody><caption>Land price and yield figures are market-observed ranges from established Bali agencies and vary by plot, title type and management. Not financial advice.</caption></table></div><p>The land price gap is the headline. Ubud trades at roughly a 40 to 60 percent discount to comparable coastal plots, so a buyer on a fixed budget can usually take a larger footprint or a higher specification build for the same outlay. The yield gap runs the other way, because Canggu draws year-round short-stay demand while Ubud fills more nights at a lower rate.</p><aside class="callout warn"><b>Gross yield is not what you keep</b><p>The 8 to 18 percent figures above are gross. Management fees, Indonesian rental tax, and operating costs all come out before anything reaches you, and net yields in both areas land materially lower. Treat any single headline yield number with suspicion until you have seen the cost stack underneath it.</p></aside><p>The legal framework is identical in both areas. There is no freehold option for foreign nationals in either location. Bali welcomed 6.33 million international tourists in 2024, and star hotel occupancy reached 63.71 percent in December 2024, showing the demand base that rental villas compete in.</p><p>If you want high-volume short stays and strong resale liquidity, Canggu is the more established market. If you want a lower entry cost and a differentiated position in wellness and long-stay tourism, Ubud offers that at a meaningful price discount.</p>`,
    venues: [
      {
        name: "Ubud Town Centre",
        distance: "36-40 km from airport",
        coords: "-8.5069,115.2625",
        url: "https://www.google.com/maps/place/Ubud,+Gianyar+Regency,+Bali",
      },
      {
        name: "Canggu / Berawa",
        distance: "14-20 km from airport",
        coords: "-8.6478,115.1385",
        url: "https://www.google.com/maps/place/Canggu,+Kuta+Utara,+Badung+Regency,+Bali",
      },
    ],
    faq: [
      {
        question: "Are Ubud or Canggu rental yields higher for villas?",
        answer:
          "Canggu and Berawa villas typically produce the stronger gross yields, observed in the 12 to 18 percent range, on the back of high-volume short-stay demand from beach and surf visitors. Ubud runs roughly 8 to 12 percent gross, reflecting lower nightly rates offset partially by longer average stays from wellness and cultural tourists. Net yields in both areas are lower once management fees, taxes, and operating costs are deducted. These are market-observed ranges, not a guarantee of return.",
      },
      {
        question: "How do land prices in Ubud compare to Canggu?",
        answer:
          "Ubud land typically trades at a 40 to 60 percent discount to central Canggu on a per-are basis. Central Canggu and Berawa land runs around IDR 1.5 to 2 billion per are, with premium plots higher. Ubud ranges from around IDR 500 million to 1 billion per are. For a buyer on a fixed budget, Ubud generally allows a larger footprint or higher-specification build for the same capital outlay. Prices vary significantly by specific location, road access, and title type.",
      },
      {
        question: "Is Ubud or Canggu easier to access for international visitors?",
        answer:
          "Canggu is closer to Ngurah Rai International Airport at roughly 14 to 20 km, typically 40 to 60 minutes by car. Ubud is 36 to 40 km from the airport and takes 60 to 90 minutes under normal traffic, with peak-hour journeys running longer. Canggu has the clear accessibility advantage for guests arriving by international flight. Ubud guests tend to make the longer transfer because the area's cultural and wellness character is itself the reason they chose it.",
      },
      {
        question: "Can a foreign buyer purchase in both Ubud and Canggu using the same ownership structure?",
        answer:
          "Yes. The legal framework is the same across all of Bali. Foreign nationals can use a leasehold (Hak Sewa) or, for registered title, set up a PT PMA company to hold HGB. Hak Pakai is also available to foreign individuals who hold a valid Indonesian stay permit. None of these structures change based on whether the property is in Ubud, Canggu, or any other part of Bali. The same Indonesian lawyer can typically handle both.",
      },
    ],
    publishedAt: "2026-08-19",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/ubud-rice-terraces-tegalalang-aerial.webp",
    gallery: [
      {
        url: "/blog/canggu-echo-beach-sunset-surfers.webp",
        alt: "Crowds of people enjoying a golden sunset on Canggu Beach, Bali, capturing the lively beach character that drives strong short-term rental demand in the Canggu property market",
        credit: "Peggy Anke / Pexels",
        sourceUrl: "https://www.pexels.com/photo/5289209/",
      },
      {
        url: "/blog/ubud-traditional-village-forest-aerial.webp",
        alt: "Aerial view of a traditional Balinese village set among dense jungle and rice fields near Ubud, showing the green, low-density landscape that defines the Ubud property market and attracts wellness and cultural tourism",
        credit: "Tom Fisk / Pexels",
        sourceUrl: "https://www.pexels.com/photo/36947695/",
      },
    ],
    citations: [
      {
        label:
          "BPS-Statistics Indonesia Bali Province: Tourism Overview December 2024 - international tourist arrivals 6.33 million for 2024 and star hotel room occupancy 63.71% in December 2024 (Tier 1 official government statistical release)",
        url: "https://bali.bps.go.id/en/pressrelease/2025/02/03/717939/-tourism-overview-in-bali-province-december-2024.html",
      },
      {
        label:
          "Exotiq Property: Bali Land Price Trends - What Investors Need to Know (2025) - market-observed land price ranges for Canggu and Ubud, sourced from an established Tier 2 Bali property agency",
        url: "https://www.exotiqproperty.com/blog/bali-land-price-trends-what-investors-need-to-know",
      },
      {
        label:
          "Kibarer Property - established Bali real estate agency with transaction data covering Ubud and Canggu rental yield ranges (Tier 2 Bali property industry source)",
        url: "https://www.kibarerproperty.com/",
      },
    ],
    showMap: true,
    layoutVariant: "map",
  },
  {
    slug: "airbnb-vs-booking-bali-villa-owners",
    title: "Airbnb vs Booking.com for Bali Villa Owners",
    category: "investment",
    imageUrl: null,
    sortOrder: 68,
    metaDescription:
      "Airbnb vs Booking.com for Bali villa owners: commission rates, guest profiles, booking volume, and why most owners list on both OTA platforms.",
    body: `<p>Most Bali villa owners run both Airbnb and Booking.com rather than choosing one. The platforms attract different guests, charge different fee structures, and perform differently depending on your property's nightly rate and target market.</p><p><strong>Commission structure</strong></p><p>Airbnb moved to a host-only fee of 15.5 percent on the booking subtotal in late 2025. Guests see no additional service charge, which removes the surprise fees that previously put some bookers off completing a reservation. Booking.com charges the property owner a commission that typically starts at around 15 percent and can reach 20 to 25 percent when optional visibility programs such as Genius or Preferred Partner are active. A payment processing fee of roughly 1 to 3 percent applies on top of that.</p><p><strong>Guest profile and booking volume</strong></p><p>Airbnb draws a higher share of US, Australian, and UK guests who book directly and plan further in advance. These guests convert well for villas priced above USD 300 per night. Booking.com drives higher raw booking volume for Bali, particularly from European and Asia-Pacific markets, and its last-minute deal tools help fill gaps in the calendar near check-in dates.</p><p>Data from Bali-focused villa management companies suggests Booking.com accounts for roughly 40 to 55 percent of OTA bookings by volume, while Airbnb generates around 20 to 30 percent but at a higher average booking value in the luxury segment above USD 350 per night. These figures vary by villa location, price point, and how actively the listing is managed.</p><p><strong>Running both platforms</strong></p><p>A channel manager syncs availability and rates across both platforms automatically, preventing double bookings. Most professional Bali villa management companies set this up as standard. Self-managed owners can access channel manager software for roughly USD 50 to 100 per property per month, a cost that pays back quickly in avoided calendar conflicts.</p><p>For owners targeting both Western and Asian guests, the practical answer is to list on both platforms, price consistently, and review performance data monthly to see which source generates the strongest net income after fees.</p><p><em>This article is for general information only and is not financial advice.</em></p>`,
    venues: [],
    faq: [
      {
        question:
          "Which platform drives more bookings for Bali villas, Airbnb or Booking.com?",
        answer:
          "Booking.com typically drives higher booking volume for Bali villas, accounting for roughly 40 to 55 percent of OTA bookings by volume according to data from established Bali management companies. Airbnb generates a smaller share by volume but tends to produce higher average booking values, especially for luxury villas priced above USD 300 per night. The exact split depends on your villa's location, price point, and how well your listings are optimized on each platform.",
      },
      {
        question: "What commission does Airbnb charge for a Bali villa listing?",
        answer:
          "Since late 2025, Airbnb charges most hosts a single host-only service fee of 15.5 percent on the booking subtotal, which includes the nightly rate and any cleaning or extra guest fees set by the host. Guests see the total price without an additional Airbnb charge on top. This replaced the old split model where hosts paid around 3 percent and guests paid a separate 14 to 16 percent service fee. The exact fee terms are in your Airbnb host agreement.",
      },
      {
        question:
          "Should I list my Bali villa on multiple platforms or stick to one?",
        answer:
          "Listing on both Airbnb and Booking.com is the approach most professional Bali villa management companies recommend, because the two platforms reach different guest segments. A channel manager syncs your calendar and rates across both to prevent double bookings. Concentrating on a single platform risks missing the guest segments that platform does not reach well. A small number of owners choose one platform to reduce complexity, but that typically means accepting lower overall occupancy.",
      },
      {
        question:
          "How much does Booking.com charge a Bali villa owner in commission?",
        answer:
          "Booking.com's base commission for vacation rentals in Indonesia typically starts at around 15 percent of the booking value. Joining optional visibility programs such as Preferred Partner or Genius can raise the effective commission to 18 to 25 percent, but may increase booking frequency. Payment processing through Booking.com's payment service adds approximately 1 to 3 percent. Check your individual accommodation agreement with Booking.com for the exact rate applicable to your property.",
      },
    ],
    publishedAt: "2026-08-20",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/airbnb-booking-laptop-search-ota.webp",
    gallery: [
      {
        url: "/blog/villa-rental-revenue-analytics-laptop.webp",
        alt: "Property owner reviewing villa rental revenue analytics and booking data on a laptop, comparing OTA platform performance for a Bali short-term rental investment",
        credit: "RDNE Stock project / Pexels",
        sourceUrl: "https://www.pexels.com/photo/7948008/",
      },
      {
        url: "/blog/bali-villa-pool-modern-rental-listing.webp",
        alt: "Luxurious Bali villa with private pool, tropical plants, and modern minimalist architecture, the type of property listed on Airbnb and Booking.com as a short-term rental",
        credit: "yose antonius / Pexels",
        sourceUrl: "https://www.pexels.com/photo/33709939/",
      },
    ],
    citations: [
      {
        label:
          "Hostfully: Airbnb Host Fees - The 15.5% Host-Only Fee Explained (2026) - details Airbnb's shift from a split fee model to a single 15.5% host-only service fee applied to the booking subtotal (Tier 2 property management industry source)",
        url: "https://www.hostfully.com/blog/airbnb-host-fees/",
      },
      {
        label:
          "Guesty: How Much Does Booking.com Charge Hosts? - breakdown of Booking.com's 10 to 25 percent commission structure and optional visibility program fees for vacation rental hosts (Tier 2 property management industry source)",
        url: "https://www.guesty.com/blog/how-much-does-booking-com-charge-hosts/",
      },
      {
        label:
          "Solar Property Bali: Airbnb vs Booking.com for Bali Villas - OTA booking volume distribution and average booking value data from a Bali-focused villa management portfolio (Tier 2 Bali property industry source)",
        url: "https://solarpropertybali.com/blog/airbnb-vs-booking-bali-villas-guide-2026/",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "bali-villa-slf-certificate-handover",
    title: "What Is an SLF and Does Your Bali Villa Need One?",
    category: "investment",
    imageUrl: null,
    sortOrder: 69,
    metaDescription:
      "The SLF (Sertifikat Laik Fungsi) confirms a Bali villa is safe to occupy and legal to rent. Learn what the inspection covers, validity periods, and what off-plan buyers must require before handover.",
    body: `<p>The SLF (Sertifikat Laik Fungsi, or Certificate of Functional Worthiness) is a government certificate confirming that a finished building is safe, structurally sound, and fit for its intended use. Every Bali villa requires a current SLF before it can be legally handed over to a buyer, occupied, or listed as a short-term rental.</p><p>The SLF is distinct from the PBG (Persetujuan Bangunan Gedung), which is the building approval a developer must hold before construction begins. Think of the PBG as permission to build and the SLF as confirmation the finished building passes inspection. Both are required under Government Regulation No. 16 of 2021 (PP 16/2021), which replaced the old IMB building licence with this two-stage framework. For more on the PBG stage, see our <a href="/blog/bali-villa-building-permit-pbg-explained">PBG guide for buyers</a>.</p><p>A government inspector visits the site when the build reaches 90 to 100 percent completion. The inspector checks that the finished structure, electrical systems, plumbing, and fire safety provisions match the technical drawings approved under the PBG. Applications go through the Ministry of Public Works's <a href="https://simbg.pu.go.id" data-external="true">SIMBG portal</a>. For villas used as short-term rentals, the SLF is classified as a commercial building certificate and must be renewed every five years. A purely owner-occupied residential property can hold an SLF for 20 years before renewal.</p><p>Without a valid SLF, a Bali villa cannot legally be occupied, cannot hold a Pondok Wisata accommodation licence, and cannot operate on platforms such as Airbnb or Booking.com. Enforcement tightened considerably with Government Regulation No. 28 of 2025 and Ministry of Tourism Regulation No. 6 of 2025, which formally closed the grey area that had allowed many villas to run without a complete permit chain. Authorities demolished 48 structures at Bingin Beach in July 2025 after inspections revealed missing permits. Established Bali agencies now report that resale buyers discount SLF-absent properties by 40 to 50 percent.</p><p>For off-plan buyers, the key step is to include SLF delivery as an explicit developer obligation in your <a href="/blog/ppjb-contract-bali-off-plan-explained">PPJB</a>, not a best-efforts clause. Do not release the final payment tranche or accept handover until your lawyer has verified the SLF on the SIMBG portal and confirmed it covers the specific villa being transferred. If the developer cannot produce the SLF at handover, the building is not legally ready for occupancy, and you are entitled under your contract to withhold final payment until the certificate is issued.</p><p><em>This article is for general information only and is not financial or legal advice.</em></p>`,
    venues: [],
    faq: [
      {
        question:
          "What is the difference between a PBG building permit and an SLF in Indonesia?",
        answer:
          "The PBG (Persetujuan Bangunan Gedung) is issued before construction begins and approves the building design and location. The SLF (Sertifikat Laik Fungsi) is issued after construction is complete, following a government inspection confirming the finished building matches the approved PBG plans and meets safety standards. A developer needs the PBG to start work; the buyer needs the SLF to legally occupy or rent the property. Both are required under Government Regulation No. 16 of 2021 (PP 16/2021).",
      },
      {
        question: "Can a developer hand over a Bali villa before the SLF is issued?",
        answer:
          "Legally, no. The SLF must be in place before a villa can be occupied or operated as a short-term rental. Enforcement has strengthened under Government Regulation No. 28 of 2025, which removed the grey area that previously let many Bali villas operate without a full permit chain. In practice, some developers have handed over properties before the SLF was ready, but a buyer who accepts handover without the certificate takes on the risk that the villa cannot legally be rented out, and any short-term rental income could be at risk if authorities inspect. The PPJB should require the developer to deliver both a valid PBG and a current SLF at handover as a contractual obligation.",
      },
      {
        question:
          "What should an off-plan buyer do if the developer cannot produce an SLF?",
        answer:
          "Do not accept handover and do not release the final payment tranche. Ask your Indonesian lawyer to verify whether the SLF application has been lodged on the SIMBG portal and what stage it is at. If the application is pending, negotiate a clear deadline in writing with liquidated damages if the SLF is not issued by that date. If no application has been filed, treat this as a serious developer failure and consult a Bali property lawyer about your options under the PPJB before taking any further action.",
      },
    ],
    publishedAt: "2026-08-21",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/slf-building-inspection-safety-vest.webp",
    gallery: [
      {
        url: "/blog/slf-inspection-checklist-clipboard-compliance.webp",
        alt: "Close-up of a Home Inspection Checklist for Buyers on a clipboard, covering foundation, interior, electrical, plumbing, and roof items, representing the government SLF inspection scope for a completed Bali villa",
        credit: "RDNE Stock project / Pexels",
        sourceUrl: "https://www.pexels.com/photo/8293635/",
      },
      {
        url: "/blog/new-home-keys-handover-family.webp",
        alt: "Close-up of a family holding a set of house keys together, symbolising the legal handover of a property after the SLF Certificate of Functional Worthiness has been issued for a completed Bali villa",
        credit: "Alena Darmel / Pexels",
        sourceUrl: "https://www.pexels.com/photo/7642034/",
      },
    ],
    citations: [
      {
        label:
          "BPK Law Database: PP No. 16 Tahun 2021 - Government Regulation implementing the PBG and SLF two-stage building permit framework in Indonesia, replacing the old IMB (Tier 1 official regulation)",
        url: "https://peraturan.bpk.go.id/Details/161846/pp-no-16-tahun-2021",
      },
      {
        label:
          "Indonesian Ministry of Public Works: SIMBG portal - official platform for PBG and SLF applications and permit verification across Indonesia (Tier 1 government portal)",
        url: "https://simbg.pu.go.id/",
      },
      {
        label:
          "Emerhub: SLF Certificate in Bali - Sertifikat Laik Fungsi validity periods, inspection requirements, and renewal process for residential and commercial villas (Tier 2 established Indonesia business advisory firm)",
        url: "https://emerhub.com/bali/slf-certificate/",
      },
      {
        label:
          "Kingswood Bali: Navigating Bali's 2026 Construction Laws - guide to PBG and SLF enforcement, including PP No. 28 of 2025 and Permenpar No. 6 of 2025 closing the grey area for permit non-compliance (Tier 2 Bali villa developer)",
        url: "https://kingswoodbalivillas.com/navigating-balis-2026-construction-laws-a-guide-to-pbg-slf/",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "bali-villa-nightly-rate-pricing-strategy",
    title: "How to Set the Right Nightly Rate for a Bali Villa",
    category: "investment",
    imageUrl: null,
    sortOrder: 70,
    metaDescription:
      "Setting the right nightly rate for a Bali rental villa depends on location, bedroom count, amenities, and season. Learn how management companies use dynamic pricing to maximise revenue.",
    body: `<p>Setting the right nightly rate for a Bali rental villa comes down to five variables: location, bedroom count, amenity standard, listing quality, and time of year. A 2-bedroom pool villa in Canggu typically earns between USD 150 and USD 220 per night at a competitive base rate, while a comparable property in Tabanan or Kaba Kaba, where build costs are lower and competition is thinner, generally ranges from USD 100 to USD 160. Those figures widen significantly during peak season.</p><p>Bali runs two clear peak windows: July through August, when Australian, European, and Middle Eastern school holidays overlap, and late December through early January. Well-positioned villas commonly add 40 to 60 percent to their base rate during those periods. Shoulder months (April to May and September to November) see the inverse, with rates sitting roughly 20 to 25 percent below peak. The lowest demand window is typically February and March. <a href="https://www.airdna.co/vacation-rental-data/app/id/default/bali/seasonality" data-external="true">AirDNA</a>, which tracks more than 80,000 short-term rental listings across Bali, assigns the island a seasonality score of 85 out of 100, indicating relatively steady year-round demand compared with single-season beach markets, even though the peak premiums are real.</p><p>Most professional villa management companies use dynamic pricing tools such as PriceLabs, Beyond, or Wheelhouse. These systems read supply and demand signals from OTA platforms daily and adjust rates automatically across up to 365 days ahead. The key inputs are booking pace (how quickly nights are filling relative to the same period last year), competitor rates for similar bedroom counts in the same area, and local events or holidays that create demand spikes. Owners who set a fixed rate at the start of the year and leave it typically miss revenue on peak dates and undercut themselves during quiet weeks without realising it.</p><p>The common mistake for first-time owners is optimising for occupancy percentage rather than revenue per available night. A villa running at 90 percent occupancy at USD 100 per night earns less than one running at 70 percent at USD 150. In Canggu, top-performing listings in the upper ten percent of the market achieve average daily rates above USD 430 and monthly revenues of USD 6,800 or more, often at occupancy rates no higher than 75 to 80 percent. The right nightly rate is not the lowest price needed to fill the calendar. It is the rate that maximises total revenue across the full year.</p><p>Properties in newer, quieter areas like Kaba Kaba and Tabanan price below Canggu and Seminyak, but that gap can narrow once a listing builds strong reviews. Early movers in these areas benefit from lower competition among comparable listings, which makes it easier to anchor a rate that builds occupancy and review count before gradually lifting it as demand grows.</p><p><em>This article is for general information only and is not financial advice. Rental rates, occupancy, and income figures vary by property and market conditions.</em></p>`,
    venues: [],
    faq: [
      {
        question:
          "What is a typical nightly rate for a 2-bedroom villa in Canggu?",
        answer:
          "In 2025 and 2026, competitive 2-bedroom pool villas in Canggu typically range from USD 150 to USD 220 per night at a base rate. Top-performing listings command higher rates, and rates rise 40 to 60 percent above base during peak season in July, August, and late December. The median nightly rate across all Canggu short-term rentals is lower, reflecting a wide range of property quality and size.",
      },
      {
        question: "How much do rates increase in Bali's peak season?",
        answer:
          "During Bali's two main peak windows (July to August and late December to early January), nightly rates for well-positioned villas typically run 40 to 60 percent above the low-season base. Some high-demand dates, such as New Year's Eve and Galungan, see even larger premiums. Shoulder months (April to May and September to November) generally sit 20 to 25 percent below peak rates, while February and March are the softest months of the year.",
      },
      {
        question: "Should I use a dynamic pricing tool or set a fixed nightly rate?",
        answer:
          "Professional villa management companies almost universally use dynamic pricing tools such as PriceLabs, Beyond, or Wheelhouse, which adjust rates daily based on booking pace, competitor pricing, and local demand signals. Owners who manage their own listings and set a fixed rate often underperform on peak dates and fail to fill shoulder gaps with rate adjustments. For most owners, particularly those listed on multiple OTA platforms, dynamic pricing is the better approach and a standard expectation from reputable management companies.",
      },
      {
        question: "How does Tabanan pricing compare to Canggu for villa rentals?",
        answer:
          "Villa nightly rates in Tabanan and nearby areas like Kaba Kaba are typically 25 to 40 percent lower than comparable properties in established Canggu or Seminyak. A 2-bedroom pool villa that lists at USD 180 per night in Canggu might price at USD 110 to USD 140 in Tabanan. The gap reflects lower name recognition and fewer immediate amenities, but early movers with strong listing quality and growing review counts face less direct competition and can build occupancy faster than they would in a saturated market.",
      },
    ],
    publishedAt: "2026-08-22",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/villa-revenue-seasonal-chart-laptop.webp",
    gallery: [
      {
        url: "/blog/bali-villa-pool-sun-loungers-tropical.webp",
        alt: "Bali villa with private pool, sun loungers with green cushions, white beach umbrellas, thatched roof, and tropical plants, illustrating the amenity standard that commands competitive nightly rates",
        credit: "Pexels free license",
        sourceUrl: "https://www.pexels.com/photo/36956260/",
      },
      {
        url: "/blog/bali-thatched-villa-pool-tropical.webp",
        alt: "Tropical Bali villa with thatched joglo-style roof, infinity pool, white beach umbrellas, and palm tree against a clear blue sky, representing the amenities that command premium nightly rates",
        credit: "Pexels free license",
        sourceUrl: "https://www.pexels.com/photo/37526426/",
      },
    ],
    citations: [
      {
        label:
          "AirDNA Bali Seasonality Report - Bali short-term rental seasonality data and demand scoring across more than 80,000 active STR listings, with market-wide occupancy and average daily rate trends by month (Tier 2 STR data platform)",
        url: "https://www.airdna.co/vacation-rental-data/app/id/default/bali/seasonality",
      },
      {
        label:
          "AirROI Canggu Market Report 2026 - Canggu STR market benchmarks including average daily rate by performance percentile, monthly revenue targets for top-performing properties, and occupancy data (Tier 2 STR market analytics)",
        url: "https://www.airroi.com/airbnb-data/indonesia/bali/canggu",
      },
      {
        label:
          "Bali Management Villas: How to Set Competitive Dynamic Pricing for Villas in Bali - overview of dynamic pricing methodology, tools used by Bali villa managers (PriceLabs, Beyond, Wheelhouse), and rate-setting strategy for OTA platforms (Tier 2 Bali villa management industry source)",
        url: "https://balimanagement.villas/blogs/dynamic-pricing-bali-villa-rates/",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "bali-vs-maldives-property-investment",
    title: "Bali vs Maldives Property for Foreign Investors",
    category: "investment",
    imageUrl: null,
    sortOrder: 71,
    metaDescription:
      "Bali and the Maldives both restrict foreign freehold ownership. Compare the two markets on ownership structure, entry cost, rental yields, and residency paths for international buyers.",
    body: `<p>Bali and the Maldives share a surface appeal for foreign investors: tropical tourism, no freehold land for foreigners, and leasehold-based ownership. The practical difference between the two markets is significant, and the better choice depends on your budget, the product you want, and how involved you plan to be as an owner.</p><p><strong>Ownership structure.</strong> The Maldivian Constitution reserves freehold land for citizens. Foreigners access property through government-issued leasehold: up to 50 years on inhabited islands and up to 99 years on uninhabited resort islands, with government approval required for every transaction. In practice the market for foreign buyers is almost entirely resort strata units, meaning a leasehold interest inside an operator-managed resort development. You share the property calendar with the resort and rely on the operator to generate revenue. In Bali, foreigners use either a direct leasehold (Hak Sewa, typically 25 to 30 years initial term, extendable) or a PT PMA company holding <a href="/blog/hak-guna-bangunan-bali-pt-pma">Hak Guna Bangunan (HGB)</a> rights for up to 80 years effective tenure. The product is a standalone villa you manage or entrust to a management company of your choice, with an active secondary market if you want to sell.</p><p><strong>Entry cost.</strong> Bali is more accessible by price. Off-plan villas in emerging areas like Kaba Kaba and Tabanan start around USD 160,000 to USD 250,000; investor-grade 2 to 3-bedroom units in established tourist corridors range from USD 300,000 to USD 550,000. The Maldives investor visa, launched in July 2025 in partnership with <a href="https://www.imidaily.com/asia-pacific/maldives-to-launch-250000-investor-visa-program/" data-external="true">Henley and Partners</a>, requires a minimum USD 250,000 purchase in one of three government-approved residential developments near Male. Full resort development projects typically start at USD 1 million or more.</p><p><strong>Rental yields.</strong> Bali villa marketing commonly cites gross yields of 12 to 20 percent annually, though realistic net returns after management fees, tax, and maintenance sit closer to 6 to 10 percent depending on location and occupancy. Prime-area Bali villas ran at 70 to 85 percent occupancy in 2025, a year when Bali drew 6.95 million international visitors, up 9.7 percent year on year. Maldives resort units typically advertise gross yields of 5 to 8 percent; net returns are lower once the resort operator takes its share and ongoing maintenance costs (typically 2 to 3 percent of asset value annually) are accounted for.</p><p><strong>Residency paths.</strong> Indonesia's Second Home Visa gives 5 to 10 years of legal stay. It requires either a deposit of IDR 2 billion (roughly USD 130,000) in an Indonesian bank account or proof of qualifying Hak Pakai property. The Maldives investor visa grants a 5-year renewable residency with no minimum stay, but the minimum investment is USD 250,000 in a government-approved project.</p><p>For most foreign buyers in the USD 200,000 to USD 600,000 range, Bali offers more ownership flexibility, a lower entry cost, and a deeper resale market. The Maldives is a niche luxury play with a managed-resort model and a higher price of admission. Neither market guarantees rental income; treat any yield figure as a projection that depends on management quality, occupancy, and market conditions. <em>This article is for general information only and is not financial or legal advice.</em></p>`,
    venues: [],
    faq: [
      {
        question:
          "Can foreigners own property in the Maldives the same way as Bali?",
        answer:
          "No. Both markets restrict foreign freehold ownership, but the structures differ. In Bali, foreigners use a personal leasehold (Hak Sewa) or set up a PT PMA company to hold Hak Guna Bangunan rights, giving access to standalone villas across many locations. In the Maldives, the Constitution reserves freehold land for citizens; foreigners can only access resort strata leasehold units inside government-approved developments, with all transactions requiring government approval. The Maldives market for foreign buyers is largely limited to operator-managed resort units in a small number of approved locations.",
      },
      {
        question:
          "How do Bali and Maldives rental yields compare for resort villas?",
        answer:
          "Bali villa marketing cites gross yields of 12 to 20 percent, with realistic net returns closer to 6 to 10 percent after management fees, tax, and maintenance. Maldives resort units typically project gross yields of 5 to 8 percent in developer and operator materials, with net returns lower once the resort operator's share and annual maintenance costs of 2 to 3 percent of asset value are deducted. Bali has a broader base of comparable data and an active resale market; Maldives yield projections rely more heavily on operator estimates. Neither figure is a guarantee. Treat any projection as a range, not a promise.",
      },
      {
        question:
          "What residency does buying property in the Maldives give versus Bali?",
        answer:
          "The Maldives investor visa, launched in July 2025, grants a 5-year renewable residency with no minimum stay requirement. The minimum qualifying investment is USD 250,000 in a government-approved luxury residential project in one of three designated areas near Male. In Bali, Indonesia's Second Home Visa gives 5 to 10 years of legal stay. It requires either a deposit of IDR 2 billion (roughly USD 130,000) in an Indonesian bank account or proof of qualifying Hak Pakai property worth at least USD 1 million. The Bali visa is linked to financial proof, not necessarily to a property purchase, giving more flexibility on how you meet the requirement.",
      },
    ],
    publishedAt: "2026-08-23",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/maldives-overwater-villas-aerial.webp",
    gallery: [
      {
        url: "/blog/maldives-resort-island-aerial.webp",
        alt: "Aerial view of overwater villas on a Maldives resort island, connected by wooden jetties over a turquoise lagoon, illustrating the resort-managed strata leasehold product available to foreign property investors",
        credit: "Asad Photo Maldives / Pexels",
        sourceUrl: "https://www.pexels.com/photo/15923412/",
      },
      {
        url: "/blog/maldives-beach-resort-lagoon.webp",
        alt: "Wide aerial view of a Maldives atoll resort showing overwater bungalows on a curving jetty against deep blue ocean and turquoise lagoon, representing the luxury resort investment landscape in the Maldives",
        credit: "Asad Photo Maldives / Pexels",
        sourceUrl: "https://www.pexels.com/photo/9215862/",
      },
    ],
    citations: [
      {
        label:
          "IMI Daily: Maldives to Launch USD 250,000 Investor Visa Program - details of the July 2025 Maldives investor visa, minimum investment threshold, approved property types, and 5-year residency terms (Tier 2 investment migration news source)",
        url: "https://www.imidaily.com/asia-pacific/maldives-to-launch-250000-investor-visa-program/",
      },
      {
        label:
          "ARAB MLS: Can Foreigners Purchase Property in the Maldives - overview of the Maldives Constitution's restriction on foreign freehold ownership, leasehold terms under the Land Act (50 years inhabited islands, 99 years uninhabited resort islands), and government approval requirements (Tier 2 regional property platform)",
        url: "https://arabmls.org/can-foreigners-purchase-a-property-in-the-maldives/",
      },
      {
        label:
          "CPT Corporate: Second Home Visa Indonesia 2025 - IDR 2 billion deposit or qualifying Hak Pakai property requirement, 5-year renewable residency, and 90-day proof submission deadline (Tier 2 Indonesia visa and company-setup advisory firm)",
        url: "https://www.cptcorporate.com/second-home-visa-indonesia-2025-deposit-property-rules-and-who-qualifies-for-long-stay-residency",
      },
      {
        label:
          "Polarius Real Estate: Bali Real Estate Market Insights 2026 - Bali visitor arrivals of 6.95 million in 2025, year-on-year growth of 9.7 percent, prime-area occupancy of 70 to 85 percent, and villa price ranges by segment (Tier 2 Bali property market data)",
        url: "https://polariusrealestate.com/en/market/bali-real-estate-market-insights-2026",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "bali-real-estate-agent-fees-explained",
    title: "Bali Real Estate Agent Fees: Who Pays and How Much?",
    category: "investment",
    imageUrl: null,
    sortOrder: 72,
    metaDescription:
      "In Bali, the seller or developer pays the real estate agent commission, capped at 5% by AREBI. Learn the typical rates, who pays, and how to verify an agent.",
    body: `<p>In most Bali property transactions, the seller or developer pays the agent commission, which typically runs 2.5% to 5% of the sale price. As a buyer, you almost never write a separate cheque for the agent, but commission is baked into the asking price, so you are still bearing the cost indirectly.</p><p><strong>How commission is set.</strong> <a href="https://arebibali.com" data-external="true">AREBI</a> (Asosiasi Real Estate Broker Indonesia), the professional body that licenses property agents, sets a maximum commission of 5% of the sale price for purchase transactions and 10% of the annual rent for leasehold or rental listings. In practice, most resale commissions in Bali fall in the range of 2.5% to 5%, with the rate varying by property value and the terms agreed with the seller. On higher-value properties above USD 300,000, commissions of 2% to 3% are more common and negotiable.</p><p><strong>Off-plan and new developments.</strong> When you buy from a developer through their own sales agent, the developer pays a commission that can reach 5% to 8% of the sale price. That agent is commercially obligated to the developer, not to you. If you want independent representation on an off-plan purchase, hiring a separate buyer's agent is worth considering before you sign anything.</p><p><strong>Buyer's agents.</strong> A buyer's agent works exclusively for you and can help review listings, assess developer track records, and negotiate terms. Their fee is typically 1% to 2.5% of the purchase price and is paid by the buyer directly. For a foreign buyer purchasing remotely from the US or Dubai, a buyer's agent adds a layer of independent review that the developer's own agent cannot provide.</p><p><strong>Verifying an agent.</strong> Licensed agencies in Indonesia must hold a SIU-P4 operating permit and maintain AREBI membership. Ask any agency for their NIB business registration number and verify it against the <a href="https://oss.go.id" data-external="true">OSS business registry</a>. Agents who cannot or will not produce their NIB on request are a red flag in a market where a legitimate agency can demonstrate their credentials in minutes. Indonesia's risk-based licensing rules updated in 2025 make this check straightforward for buyers.</p><p><em>This article is for general information only and is not financial or legal advice. Commission terms vary by transaction and are negotiable.</em></p>`,
    venues: [],
    faq: [
      {
        question:
          "How much commission does a Bali property agent typically charge?",
        answer:
          "AREBI sets a maximum commission of 5% of the sale price for purchase transactions. In practice, resale commissions in Bali typically range from 2.5% to 5%, depending on the property value, location, and the terms agreed with the seller. On higher-value properties above USD 300,000 to USD 500,000, commissions of 2% to 3% are more common. When two agents co-broker a deal, they split the total commission 50:50 according to AREBI guidance, so the effective rate earned by each agent is lower.",
      },
      {
        question:
          "Is the buyer or seller responsible for paying agent fees in Bali?",
        answer:
          "In most Bali property transactions, the seller or developer pays the agent commission. Buyers rarely pay agent fees directly. The important nuance is that commission is typically priced into the asking price, so you are effectively funding it through the purchase price. When buying a new development through a developer's sales agent, the developer pays that agent, and the agent's obligation is to the developer, not to you as the buyer.",
      },
      {
        question:
          "Are Bali agent fees negotiable and when should I hire a buyer's agent?",
        answer:
          "Agent commissions in Bali are negotiable, particularly on higher-value properties and in co-brokered transactions. A buyer's agent, who works exclusively for you, typically charges 1% to 2.5% of the purchase price and is paid by the buyer. Hiring a buyer's agent makes the most sense when purchasing remotely, buying off-plan from a developer, or comparing multiple listings across different agencies. The developer's own sales agent cannot give you independent advice on competing properties or flag unfavorable contract terms.",
      },
    ],
    publishedAt: "2026-08-24",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/bali-property-agent-consultation-office.webp",
    gallery: [
      {
        url: "/blog/property-offer-document-calculator-desk.webp",
        alt: "An offer to purchase real estate document on a desk alongside a calculator and mobile phone, representing the commission and fee calculation in a Bali property transaction",
        credit: "RDNE Stock Project / Pexels",
        sourceUrl: "https://www.pexels.com/photo/8292842/",
      },
      {
        url: "/blog/realtor-agent-contract-review-clients.webp",
        alt: "A real estate agent in a pink blazer reviewing property sale documents with clients across a table, representing the agent and buyer consultation process when purchasing Bali property",
        credit: "Kampus Production / Pexels",
        sourceUrl: "https://www.pexels.com/photo/8729998/",
      },
    ],
    citations: [
      {
        label:
          "AREBI Bali (Asosiasi Real Estate Broker Indonesia) - Requirements and Procedures: official guidelines for Indonesian property broker licensing, SIU-P4 operating permit requirements, and maximum commission rates for sales (5%) and leases (10%) (Tier 1 professional regulatory body for Indonesian real estate brokers)",
        url: "https://arebibali.com/en/requirements-amp-procedures/",
      },
      {
        label:
          "ILA Global Consulting: How to Become a Real Estate Agent or Broker in Bali and Indonesia - overview of the SIU-P4 license, AREBI membership requirements, competency certificate framework, and restrictions on foreign nationals acting as individual brokers (Tier 2 Indonesia legal and company-setup advisory firm)",
        url: "https://ilaglobalconsulting.com/your-guide-to-become-a-real-estate-agent-or-broker-in-bali-and-indonesia/",
      },
      {
        label:
          "Seven Stones Indonesia: The End of Business as Usual for Bali Property Agents - overview of Indonesia's 2025 regulatory changes for property brokerage, risk-based licensing under the OSS framework, and what the new standards mean for buyers working with agents in Bali (Tier 2 established Bali real estate agency and market commentary)",
        url: "https://realestate.sevenstonesindonesia.com/the-end-of-business-as-usual-for-bali-property-agents/",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "convert-bali-leasehold-to-pt-pma",
    title: "Can You Convert a Bali Leasehold to a PT PMA After Purchase?",
    category: "investment",
    imageUrl: null,
    sortOrder: 74,
    metaDescription:
      "You can convert a Bali leasehold to a PT PMA after purchase, but it is a three-step process. Learn the costs, tax implications, and when to set up first.",
    body: `<p>Yes, you can restructure an existing Bali leasehold into a PT PMA company structure after you have already purchased, but there is no single registry step that converts the title. The process involves incorporating a PT PMA, getting the landowner's written agreement to end the personal lease, and executing a fresh leasehold deed in the company's name through a licensed PPAT (notary).</p><p>Most foreign buyers hold their Bali property under a personal Hak Sewa, a private contractual lease with the Indonesian landowner. Hak Sewa is not registered at BPN (the National Land Agency), so your legal protection rests entirely on the notarised contract. Operating a commercial villa rental under a personal Hak Sewa sits in a legal grey area. A PT PMA, by contrast, is a registered Indonesian company that can hold a leasehold or <a href="/blog/hak-guna-bangunan-bali-pt-pma">HGB title</a>, issue commercial invoices, deduct business expenses, and qualify its directors for an Investor KITAS residence permit. See our <a href="/blog/freehold-vs-leasehold-bali">freehold vs leasehold guide</a> for the full ownership landscape.</p><p>The restructuring has three stages. First, you incorporate the PT PMA. This takes roughly four to eight weeks through a licensed corporate services firm and typically costs USD 3,000 to 5,000 in professional fees. Under <a href="https://sasbali.com/bkpm-regulation-no-5-of-2025-new-pt-pma-capital-rules-explained/" data-external="true">BKPM Regulation No. 5/2025</a>, the minimum paid-up share capital was reduced from IDR 10 billion to IDR 2.5 billion (approximately USD 150,000), and that capital must remain in the company account for at least 12 months from incorporation. Second, you approach the landowner. The personal lease must be formally terminated and the landowner must agree to enter a new lease deed with the PT PMA. This requires goodwill from the landowner and ideally a clause in the original lease that permits assignment or novation. Third, the PPAT drafts the new lease deed in the company's name. The Indonesian landowner pays 10% final PPh (Income Tax Article 4(2)) on the lease income they receive when the new agreement is signed. PPAT fees typically run 1% to 2% of the lease value.</p><p>The most common question is whether to set up the PT PMA before or after buying. The answer is almost always before. The PT PMA must exist at the time the PPAT executes the lease deed. Restructuring afterward requires a second round of notarial fees and the landowner's active cooperation to modify the contract. If you are still at the letter-of-intent stage, incorporate the PT PMA first. Our <a href="/blog/pt-pma-setup-bali-property">PT PMA setup guide</a> covers the full incorporation steps.</p><p><em>This article is general information only, not legal or financial advice. Engage a licensed PPAT and an independent Indonesian property lawyer before restructuring any property holding.</em></p>`,
    venues: [],
    faq: [
      {
        question:
          "How do I transfer a Bali leasehold from personal ownership to a PT PMA?",
        answer:
          "There is no direct title transfer. The process involves three steps: incorporate the PT PMA (four to eight weeks, USD 3,000 to 5,000 in professional fees), negotiate with the landowner to formally terminate the personal Hak Sewa, then have a PPAT draft a new leasehold deed in the company's name. All three steps require the landowner's cooperation, so check your existing lease for an assignment or novation clause before proceeding.",
      },
      {
        question:
          "What are the tax implications of converting a personal leasehold to a PT PMA in Bali?",
        answer:
          "When the PT PMA signs the new lease with the Indonesian landowner, the landowner pays 10% final PPh (Income Tax Article 4(2)) on the lease income they receive. PPAT (notary) fees for drafting the new deed typically run 1% to 2% of the lease value. Under BKPM Regulation 5/2025, the PT PMA must also maintain IDR 2.5 billion (approximately USD 150,000) in paid-up capital locked in the company account for at least 12 months. Consult a licensed tax adviser on any additional implications specific to your structure.",
      },
      {
        question:
          "Is it better to set up a PT PMA before buying or after buying a Bali leasehold?",
        answer:
          "Before is almost always simpler. The PT PMA must legally exist at the time the PPAT executes the lease deed. Buying under a personal Hak Sewa first and restructuring later requires a second round of notarial costs and fresh leasehold deeds, and the landowner must actively agree to modify the existing contract. If you are still at the letter-of-intent or reservation stage, incorporate the PT PMA before signing any lease.",
      },
    ],
    publishedAt: "2026-08-27",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/leasehold-to-pt-pma-legal-consultation.webp",
    gallery: [
      {
        url: "/blog/pt-pma-company-registration-stamp-document.webp",
        alt: "Hands pressing an official red-ink stamp onto a white document on a wooden desk, representing the formal registration of a PT PMA company for a Bali property restructure",
        credit: "Ann Tarazevich / Pexels",
        sourceUrl: "https://www.pexels.com/photo/6358834/",
      },
      {
        url: "/blog/leasehold-restructure-new-lease-signing.webp",
        alt: "A man in a dark blue suit signing a formal document with an official seal visible, representing a new leasehold deed being executed in a PT PMA company's name after restructuring",
        credit: "Mikhail Nilov / Pexels",
        sourceUrl: "https://www.pexels.com/photo/8730998/",
      },
    ],
    citations: [
      {
        label:
          "BKPM Regulation No. 5 of 2025 (Ministerial Regulation 5/2025): reduced PT PMA minimum paid-up capital from IDR 10 billion to IDR 2.5 billion (~USD 150,000); introduced 12-month capital lock-up requirement for property companies (Tier 2 - Smart Advisory Solutions Bali overview of the regulation)",
        url: "https://sasbali.com/bkpm-regulation-no-5-of-2025-new-pt-pma-capital-rules-explained/",
      },
      {
        label:
          "Government Regulation No. 18 of 2021 (PP 18/2021): sets the HGB (Hak Guna Bangunan) tenure structure for PT PMA companies at 30+20+30 years on state-converted land, totalling up to 80 years (Tier 1 Indonesian government regulation)",
        url: "https://iglolaw.com/regulations/government-no-18-of-2021/",
      },
      {
        label:
          "Indonesia Income Tax Law (UU PPh) Article 4(2) and Government Regulation No. 34/2017: imposes 10% final income tax (PPh Final) on rental income from land and buildings received by Indonesian landowners, payable at the time rent is received (Tier 1 Indonesian tax law)",
        url: "https://www.pajak.go.id/en/income-tax-article-4-paragraph-2",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "shm-freehold-title-bali-foreigners",
    title: "SHM Freehold Title in Bali: Why Foreigners Cannot Hold It",
    category: "investment",
    imageUrl: null,
    sortOrder: 73,
    metaDescription:
      "SHM (Sertifikat Hak Milik) is Indonesia's freehold title, reserved for citizens. Learn the three legal structures foreign buyers use to access the same land.",
    body: `<p>SHM, or Sertifikat Hak Milik, is Indonesia's strongest land title and grants perpetual, unconditional ownership of the underlying plot. Under Article 21(1) of the Basic Agrarian Law (UUPA, Law No. 5/1960), only Indonesian citizens can register SHM in their name. A foreigner cannot hold it directly, so any listing that advertises 'freehold' to overseas buyers is describing one of three legal structures built on top of an SHM, not SHM itself.</p><p>The most common route is a private leasehold contract, called Hak Sewa. The foreign buyer signs a notarised agreement with the Indonesian SHM holder and secures use of the land for an agreed term. OMA Townhouse offers 25-year and 40-year lease structures. No KITAS or KITAP visa is required, and commercial short-term rental is permitted. The arrangement is not registered at the land registry (BPN), so enforcement rests entirely on the contract. See our guide to <a href="/blog/freehold-vs-leasehold-bali">freehold vs leasehold in Bali</a> for a full comparison.</p><p>Hak Pakai (Right of Use) is a BPN-registered title available to foreigners who hold a valid KITAS or KITAP. Governed by Government Regulation PP 103/2015, it runs for 30 years with two possible renewals of 20 and 30 years, giving a maximum of 80 years. In Bali the land must be valued at a minimum of IDR 2 billion, each person may hold only one Hak Pakai title, and it is limited to residential use, which rules out operating a villa rental business. See our <a href="/blog/hak-pakai-bali-foreign-buyers">Hak Pakai guide</a> and the <a href="https://www.atrbpn.go.id" data-external="true">BPN official site</a> for registration steps.</p><p>A PT PMA, Indonesia's foreign-owned company structure, can hold HGB (Hak Guna Bangunan, or Right to Build). Under PP 18/2021, HGB on state land runs for 30 years, renewable for 20 then 30 years. When a PT PMA purchases land already carrying SHM title, the BPN converts that title to HGB at registration. HGB can be mortgaged as Hak Tanggungan, which is useful for project financing. Our <a href="/blog/pt-pma-setup-bali-property">PT PMA setup guide</a> covers the incorporation steps.</p><p>Nominee arrangements, where an Indonesian citizen nominally holds an SHM on behalf of a foreign funder, are illegal under the UUPA and void in Indonesian courts. The Indonesian nominee legally holds the full title with no obligation to return it, and no court will enforce a side agreement that admits the arrangement. This structure offers no legal protection to the foreign party.</p><p><em>This article is general information only, not legal or financial advice. Confirm any land title decision with a licensed PPAT (Land Deed Official) and an independent property lawyer before signing.</em></p>`,
    venues: [],
    faq: [
      {
        question:
          "What is the difference between SHM and other land titles in Indonesia?",
        answer:
          "SHM (Sertifikat Hak Milik) is perpetual freehold reserved exclusively for Indonesian citizens. HGB (Hak Guna Bangunan) is a time-limited right to build, used by PT PMA companies, with a 30+20+30 year term. Hak Pakai is a registered right of use available to foreigners with a KITAS or KITAP, also capped at 80 years total. Hak Sewa is a private leasehold contract with the SHM holder and is the most common route for foreign buyers who do not hold a KITAS.",
      },
      {
        question:
          "How can a foreigner benefit from SHM land through a PT PMA structure?",
        answer:
          "A PT PMA purchases the SHM-titled land from the Indonesian owner. The BPN converts the title from SHM to HGB at registration in the company's name. The foreign investor holds shares in the PT PMA and benefits from the land through the company. HGB can be mortgaged, which makes it useful for development financing. The PT PMA route also allows commercial villa rental, unlike Hak Pakai.",
      },
      {
        question:
          "What happens if a foreigner nominally holds an SHM title in Bali?",
        answer:
          "A nominee arrangement, where an Indonesian citizen holds SHM title on behalf of a foreign funder, is illegal under the UUPA and unenforceable in Indonesian courts. The nominee is the full legal owner with no obligation to the foreign party. Indonesian courts will not enforce side agreements that acknowledge the illegal arrangement. The foreign funder has no legal recourse if the nominee sells, mortgages, or refuses to transfer the property.",
      },
    ],
    publishedAt: "2026-08-25",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/shm-title-freehold-stamp-document.webp",
    gallery: [
      {
        url: "/blog/property-title-foreign-legal-signing.webp",
        alt: "Two professionals reviewing and signing legal property title documents at a law office desk with a Lady Justice statue visible in the background, representing a foreign buyer completing a Bali land title transaction",
        credit: "Pavel Danilyuk / Pexels",
        sourceUrl: "https://www.pexels.com/photo/8152746/",
      },
    ],
    citations: [
      {
        label:
          "Indonesian Basic Agrarian Law (UUPA), Law No. 5 of 1960, Article 21(1): reserves Hak Milik (SHM freehold) exclusively for Indonesian citizens; no foreign individual or company may hold SHM directly (Tier 1)",
        url: "https://faolex.fao.org/docs/pdf/ins3920.pdf",
      },
      {
        label:
          "Government Regulation No. 103 of 2015 (PP 103/2015): governs foreign individual residential property ownership via Hak Pakai; sets 30+20+30 year term, KITAS/KITAP requirement, and IDR 2 billion minimum property value in Bali (Tier 1)",
        url: "https://peraturan.bpk.go.id/Details/5547/pp-no-103-tahun-2015",
      },
      {
        label:
          "Government Regulation No. 18 of 2021 (PP 18/2021): defines HGB tenure structure of 30+20+30 years on state land for PT PMA companies (Tier 1)",
        url: "https://iglolaw.com/regulations/government-no-18-of-2021/",
      },
      {
        label:
          "ILA Global Consulting: Land Ownership and Title Transfer in Bali and Lombok - SHM, HGB, Hak Pakai, PT PMA acquisition and nominee risks (Tier 2)",
        url: "https://ilaglobalconsulting.com/land-ownership-land-title-transfer-bali-lombok/",
      },
    ],
  },
  {
    slug: "bali-vs-vietnam-property-investment",
    title: "Bali vs Vietnam Property for Foreign Investors",
    category: "investment",
    imageUrl: null,
    sortOrder: 75,
    metaDescription:
      "Bali vs Vietnam property compared: 50-year leasehold rules, foreign ownership quotas, rental yields, taxes, and which market suits a US or UAE buyer in 2026.",
    body: `<p>Both Bali and Vietnam restrict foreign buyers to leasehold arrangements, but the terms and caps differ. Vietnam's Housing Law 2023 (effective August 2024) grants foreigners a 50-year ownership certificate for apartments or houses in projects specifically licensed for foreign ownership. That term is renewable once for another 50 years, giving a potential maximum of 100 years. Bali leaseholds typically run 25 years with a 25-year renewal option, reaching 50 years direct. Through a PT PMA foreign-owned company, a buyer can access HGB title in Bali for up to 80 years under Government Regulation PP 18/2021. Neither market offers foreigners freehold title in their own name. Our <a href="/blog/freehold-vs-leasehold-bali">ownership guide</a> explains each Bali structure in detail.</p><p>Vietnam imposes strict foreign ownership quotas: 30 percent of units in any apartment building and 250 landed houses per administrative ward. Bali sets no equivalent cap. Vietnam's licensed foreign-ownership developments are predominantly condominiums in cities such as Da Nang and resort areas such as Phu Quoc. Bali's established foreign investment format is the private villa with a pool, which typically commands higher nightly rates than a comparable apartment and feeds into an active short-term rental market on platforms like Airbnb and Booking.com.</p><p>The yield difference is meaningful. Da Nang apartments generated roughly 4.8 to 5.7 percent gross on long-term rental in recent market surveys; short-term resort properties in Phu Quoc can produce higher figures in peak periods. Bali villas in Canggu and Uluwatu are cited by established agencies at 8 to 15 percent gross for short-term rental. Net returns in both markets are considerably lower after management fees, taxes, maintenance, and vacancy. These are market-range estimates and not a guarantee of returns. This is not financial advice.</p><p>Vietnam's rental income tax is 5 percent VAT plus 5 percent personal income tax, totalling 10 percent of gross rent above the local annual threshold, under Vietnam's Law on Personal Income Tax. Bali charges non-resident landlords 20 percent final withholding under Article 26 of Indonesia's Income Tax Law. On exit the rates are close: Vietnam sellers pay 2 percent of the gross sale price, while Bali sellers pay 2.5 percent PPh final tax. See our <a href="/blog/bali-capital-gains-tax-foreign-seller">Bali capital gains guide</a> for the full seller's position.</p><p>Vietnam's Housing Law 2023 improved liquidity by permitting foreigner-to-foreigner resale for the first time; previously, resale required a Vietnamese citizen or overseas Vietnamese buyer, which limited exit options. Bali leasehold assignment to a new buyer has been standard practice for longer, and a PT PMA share transfer adds a second exit route. Neither country grants a residency permit from property ownership alone. A buyer in either market needs a separate visa to stay long term. For the Bali visa options open to property owners, see our <a href="/blog/bali-visa-property-owner-investor">visa guide</a>. For further market comparisons, see <a href="/blog/bali-vs-thailand-property-investment">Bali vs Thailand</a> and <a href="/blog/bali-vs-mexico-property-investment">Bali vs Mexico</a>.</p>`,
    venues: [],
    faq: [
      {
        question:
          "Can foreigners own property in Vietnam the same way as in Bali?",
        answer:
          "Both markets use leasehold structures for foreign buyers, but they differ in key ways. Vietnam's Housing Law 2023 offers a 50-year certificate renewable once for another 50 years (100-year maximum), but foreign ownership is capped at 30 percent of units per building and 250 landed houses per ward. Bali leaseholds typically run 25 plus 25 years for a direct lease, or up to 80 years through a PT PMA company structure. Bali has no foreign ownership quotas. Vietnam's licensed foreign developments are mainly apartments; Bali's primary foreign investment product is the private villa.",
      },
      {
        question:
          "Are Bali or Vietnam rental yields higher for villa investors?",
        answer:
          "Bali villas in established rental corridors such as Canggu and Uluwatu are cited at 8 to 15 percent gross for short-term rental by established agencies. Vietnam's market is predominantly apartment-based, with Da Nang long-term rental yields surveyed at roughly 4.8 to 5.7 percent gross. Short-term resort properties in Phu Quoc can produce higher figures in peak season. Net yields in both markets are materially lower after management fees of 25 to 35 percent of revenue, taxes, maintenance, and periods of vacancy. Comparing yields across different property formats and markets is a guide only, not a forecast. This is not financial advice.",
      },
      {
        question:
          "How does buying property in Vietnam differ from buying in Bali?",
        answer:
          "In Vietnam, a foreign buyer acquires an ownership certificate for a unit in a project licensed for foreign ownership; the land itself remains state-owned. In Bali, a foreign buyer signs a notarised leasehold contract directly with the Indonesian landowner, or sets up a PT PMA company to hold an HGB title. Vietnam caps the number of units foreigners can own per building at 30 percent; Bali has no quota. Vietnam's rental income tax is 10 percent combined (5 percent VAT plus 5 percent PIT); Bali charges non-residents 20 percent Article 26 withholding on gross rental income. Seller exit tax is 2 percent of sale price in Vietnam and 2.5 percent PPh in Bali.",
      },
    ],
    publishedAt: "2026-08-28",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/danang-city-skyscrapers-aerial.webp",
    gallery: [
      {
        url: "/blog/danang-skyline-han-river.webp",
        alt: "Da Nang city skyline viewed across the Han River at dusk, showing high-rise towers including the VNPT building and a Novotel hotel, with a small fishing boat in the foreground, representing Vietnam's emerging property market",
        credit: "Nghia Van / Pexels",
        sourceUrl: "https://www.pexels.com/photo/30234695/",
      },
      {
        url: "/blog/phuquoc-beach-palm-lined.webp",
        alt: "Elevated view of Phu Quoc island beach showing a dense line of coconut palms along a sandy shore with a fishing boat crossing the calm sea, representing Vietnam's southern island resort market",
        credit: "Van Trang Ho / Pexels",
        sourceUrl: "https://www.pexels.com/photo/4603354/",
      },
    ],
    citations: [
      {
        label:
          "KPMG Vietnam Legal Update (February 2024): Housing Law 2023 amendments for foreign ownership - 50-year ownership certificate renewable for 50 years, 30% quota per building, foreigner-to-foreigner resale now permitted (Tier 2)",
        url: "https://assets.kpmg.com/content/dam/kpmgsites/vn/pdf/Legal-Update/2024/02/law-on-housing-amended-en.pdf",
      },
      {
        label:
          "Vietnam Briefing: Tax obligations for rental property owners in Vietnam - 5% VAT plus 5% PIT on gross rental income above threshold; 2% final tax on gross sale price for property transfers (Tier 2)",
        url: "https://www.vietnam-briefing.com/news/rental-property-foreigners-tax-obligations-vietnam.html/",
      },
      {
        label:
          "Indonesia DGT (pajak.go.id): Article 26 income tax, 20% final withholding on gross Indonesian-source income paid to non-residents including rental income (Tier 1)",
        url: "https://www.pajak.go.id/en/income-tax-article-26-income-tax-foreign-taxpayers",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "bali-property-notary-closing-costs",
    title: "Notary and Closing Costs When Buying Bali Property",
    category: "investment",
    imageUrl: null,
    sortOrder: 76,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-08-29",
    metaDescription:
      "Buying a Bali villa? Budget 1-2% for a leasehold or around 6% for a freehold HGB transfer (1% PPAT plus 5% BPHTB). PT PMA buyers add company setup costs.",
    body: `<p>The closing costs you pay on top of a Bali villa price depend on how you hold title. A leasehold buyer typically budgets around 1% to 2% of the purchase price: mainly the PPAT (land deed official) fee plus independent legal counsel. A buyer acquiring a registered land title such as Hak Guna Bangunan, as a PT PMA company would hold, adds BPHTB acquisition duty at 5%, so total one-time buyer transaction costs run roughly 5% to 7% of the purchase price.</p><p>The PPAT fee is set at a maximum of 1% of the transaction value as recorded in the deed, under Government Regulation PP 37 of 1998 as amended by <a href="https://peraturan.bpk.go.id/Details/5745/pp-no-24-tahun-2016" data-external="true">PP 24 of 2016</a>. In practice most PPATs charge between 0.5% and 1% for villa-scale transactions. The fee is normally shared equally between buyer and seller by agreement, though that split is negotiable. The PPAT requires payment before they can execute the deed, so budget for this amount at signing.</p><p>BPHTB (Bea Perolehan Hak atas Tanah dan Bangunan) is the buyer's land and building acquisition duty, levied at 5% of the taxable value above the NPOPTKP tax-free floor. <a href="https://peraturan.bpk.go.id/Details/38763/uu-no-28-tahun-2009" data-external="true">Law No. 28 of 2009</a> sets the national minimum NPOPTKP at IDR 60 million; Bali regencies including Tabanan apply this floor. BPHTB applies to freehold, HGB, and Hak Pakai title transfers but not to a Hak Sewa leasehold, where no land title changes hands. On a villa priced at IDR 3 billion, BPHTB comes to approximately IDR 147 million. The PPAT calculates the amount, issues a payment slip, and you settle at a government-designated bank before the deed appointment. On broader transfer taxes, see our <a href="/blog/bali-property-transfer-taxes-bphtb">BPHTB and PPh guide</a>.</p><p>If you buy through a <a href="/blog/pt-pma-setup-bali-property">PT PMA company</a>, the property acquisition costs stay the same as above. The company also adds a one-time setup cost: professional and government fees for a standard PT PMA run approximately IDR 25 million to IDR 45 million (roughly USD 1,500 to USD 2,800 at current exchange rates). A PT PMA share transfer, where you buy the company rather than the underlying property, avoids BPHTB entirely because no land title changes hands, but requires thorough due diligence on the company's liabilities and corporate records before signing.</p><p>Beyond PPAT and BPHTB, allow for a BPN land certificate registration fee (a small administrative fee paid at the National Land Agency), independent legal counsel for a foreign buyer (industry guidance puts this at USD 1,000 to USD 5,000 depending on transaction complexity), and notarial deed translation costs if certified copies are needed in your home country. If buying a new villa directly from a developer, 11% VAT (PPN) may also apply, covered in our <a href="/blog/vat-ppn-new-bali-villa-purchase">VAT guide for new builds</a>. The seller, not the buyer, pays PPh Final at 2.5% of the gross sale price under Government Regulation PP No. 34 of 2016. Total one-time buyer costs run roughly 1% to 2% for a leasehold purchase and 5% to 7% for a direct HGB acquisition. Confirm exact amounts with your PPAT before signing any agreement. This is general information, not legal or financial advice.</p>`,
    venues: [],
    faq: [
      {
        question: "Who pays the notary (PPAT) fee in a Bali property transaction?",
        answer:
          "The PPAT fee, capped at 1% of the transaction value by Government Regulation PP 24 of 2016, is typically split equally between buyer and seller by agreement. That split is negotiable, so confirm the arrangement with your PPAT before signing. Both buyer and seller must also settle their respective taxes (BPHTB for the buyer, PPh Final for the seller) before the PPAT will execute the deed. Failing to clear either tax before the appointment delays the signing.",
      },
      {
        question: "How much should I budget for total closing costs on a Bali villa?",
        answer:
          "For a leasehold purchase (Hak Sewa), budget roughly 1% to 2% of the price: mainly the PPAT fee plus independent legal counsel. For a purchase with a registered land title such as HGB inside a PT PMA, budget 5% to 7%, made up of 5% BPHTB plus 1% PPAT. A PT PMA setup adds roughly IDR 25 million to IDR 45 million in professional and government fees. If you are buying a new villa from a developer, VAT of 11% may apply on top, depending on the property price and any government waivers in force at the time.",
      },
      {
        question: "Are notary fees different for a PT PMA purchase versus a personal leasehold?",
        answer:
          "The PPAT fee is the same in both cases: up to 1% of the transaction value, capped by PP 24 of 2016. The key difference is BPHTB. A leasehold (Hak Sewa) transfer does not trigger BPHTB because no land title changes hands. A PT PMA acquiring property under HGB title pays BPHTB at 5% of the acquisition value above the IDR 60 million NPOPTKP threshold. Buying the PT PMA shares rather than the property avoids BPHTB, but a thorough corporate due diligence of the company is then essential.",
      },
    ],
    heroImage: "/blog/property-notary-deed-stamp-professional.webp",
    gallery: [
      {
        url: "/blog/property-closing-costs-calculator-desk.webp",
        alt: "Real estate agent reviewing a Purchase Real Estate document and using a calculator at a table with two clients, representing the calculation of PPAT notary fees and BPHTB closing costs for a Bali villa",
        credit: "RDNE Stock project / Pexels",
        sourceUrl: "https://www.pexels.com/photo/8292839/",
      },
      {
        url: "/blog/property-purchase-deed-review-couple.webp",
        alt: "Couple sitting across from a lawyer at a formal desk reviewing a property deed, with a framed certificate visible beside the lawyer, representing a PPAT appointment for a Bali property purchase",
        credit: "Pavel Danilyuk / Pexels",
        sourceUrl: "https://www.pexels.com/photo/8112153/",
      },
    ],
    citations: [
      {
        label:
          "PP No. 24 Tahun 2016 - BPK RI JDIH: Government Regulation amending PP 37/1998 on Land Deed Official (PPAT) regulations, setting the 1% maximum fee cap on deed transactions (Tier 1)",
        url: "https://peraturan.bpk.go.id/Details/5745/pp-no-24-tahun-2016",
      },
      {
        label:
          "UU No. 28 Tahun 2009 - BPK RI JDIH: Law on Regional Taxes and Levies governing BPHTB at 5% of acquisition value above NPOPTKP, with national minimum NPOPTKP floor of IDR 60 million (Tier 1)",
        url: "https://peraturan.bpk.go.id/Details/38763/uu-no-28-tahun-2009",
      },
      {
        label:
          "Emerhub: Bali Property Investment Guide for Foreign Investors - practical breakdown of PPAT fees, BPHTB, and total closing costs for leasehold and PT PMA structures (Tier 2)",
        url: "https://emerhub.com/bali/property-investment-in-bali/",
      },
    ],
  },
  {
    slug: "long-term-vs-short-term-rental-bali-villa",
    title: "Long-Term vs Short-Term Villa Rental in Bali",
    category: "investment",
    imageUrl: null,
    sortOrder: 77,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-08-30",
    metaDescription:
      "Short-term Bali villa rental yields 8-15% gross; long-term 4-7%. Compare permits, net income, and tax to pick the right strategy as a foreign owner.",
    body: `<p>Short-term nightly rental through platforms such as Airbnb or Booking.com typically generates a higher gross yield than a fixed annual lease, but the gap narrows once you account for management fees and platform commissions. In established Bali tourism corridors such as Canggu and Seminyak, short-term rental can produce gross yields in the 8 to 15 percent range, while a long-term residential lease to an expatriate or working professional typically falls in the 4 to 7 percent range, based on market data from <a href="https://www.colliers.com/en-id/research/colliers-quarterly-property-market-report-q1-2026-bali-hotel" data-external="true">Colliers' Q1 2026 Bali Hotel and Villa Market Report</a> and established Bali property operators.</p><p>The cost structure is where the comparison gets real. A full-service short-term rental management company in Bali charges 20 to 30 percent of gross revenue, and Airbnb or Booking.com then takes a further 15 percent in platform commissions. On a villa earning IDR 400 million gross per year through nightly lets, combined fees can absorb IDR 140 to 180 million before taxes. A long-term lease has minimal ongoing costs by comparison: no OTA commissions, no daily housekeeping at scale, and no Pondok Wisata permit to maintain. The net yield gap between the two strategies is often closer than the headline gross figures suggest, and in quieter periods with lower occupancy, a steady monthly lease can outperform a half-occupied Airbnb listing on a net basis.</p><p>The permit requirements differ substantially. Short-term rental requires a Pondok Wisata accommodation license, a valid SLF building feasibility certificate, and a PT PMA company registered under KBLI code 55193 for villa accommodation. <a href="https://ilaglobalconsulting.com/foreigners-rent-out-property-bali/" data-external="true">ILA Global Consulting</a> and <a href="https://emerhub.com/bali/renting-out-villa-in-bali/" data-external="true">Emerhub</a> outline the full licensing process. Long-term residential rental to a tenant for six months or more avoids the Pondok Wisata requirement, though a valid lease agreement and the right ownership structure still apply. For the full short-term permit process, see our <a href="/blog/short-term-rental-permit-bali-villa">Pondok Wisata permit guide</a>. Zoning is also decisive: properties in tourist zones can run either strategy, while a villa on green or agricultural zoning is restricted to long-term residential use. See our <a href="/blog/bali-land-use-zoning-for-villa-investors">land use zoning guide</a> for how to check a plot before buying.</p><p>Tax treatment does not change based on strategy. A foreign owner who is not an Indonesian tax resident pays 20 percent Article 26 withholding on gross rental income, whether that income comes from nightly bookings or a fixed monthly lease, under UU No. 36 of 2008. A tax resident pays 10 percent final PPh under Article 4(2) as set by Government Regulation <a href="https://www.pajak.go.id/en/node/34297" data-external="true">PP 34/2017</a>, published by the Directorate General of Taxes. Through a PT PMA, all rental income feeds into the company's corporate income tax position at 22 percent of net profit.</p><p>Switching between the two strategies after purchase is possible but involves permit changes. Moving from short-term to long-term requires surrendering the Pondok Wisata license; moving the other way requires obtaining one from scratch, including the SLF certificate. Plan your strategy before signing the off-plan contract so the PT PMA KBLI code and permits are aligned from the start. This is general information and not financial or legal advice; consult a qualified Indonesian legal adviser before deciding on a rental strategy.</p>`,
    venues: [],
    faq: [
      {
        question: "What yield difference can I expect between a Bali long-term lease and Airbnb?",
        answer:
          "Short-term rental through platforms like Airbnb typically generates gross yields of 8 to 15 percent in Bali's established tourism corridors, while a long-term residential lease to an expatriate or professional typically yields 4 to 7 percent gross. However, short-term rental carries 20 to 30 percent management fees and 15 percent OTA platform commissions. After those costs and taxes, the net yield advantage of short-term over long-term can narrow to 2 to 4 percentage points, and in low-occupancy periods, a steady annual lease can match or exceed nightly rental on a net basis. These are market ranges, not guaranteed returns. This is not financial advice.",
      },
      {
        question: "What permit do I need for long-term residential rental of a Bali villa?",
        answer:
          "Long-term residential rental to a tenant for six months or more does not require a Pondok Wisata accommodation license. You still need a valid lease agreement and the right ownership structure, such as a leasehold or a PT PMA. Short-term nightly rental, by contrast, requires a Pondok Wisata license, an SLF certificate of building feasibility, and a PT PMA registered under KBLI code 55193. Your villa's zoning also determines which strategy is possible: tourist zone land can operate both; green or agricultural zone land is restricted to long-term residential rental only.",
      },
      {
        question: "Can I switch my Bali villa between short-term and long-term rental easily?",
        answer:
          "Switching is possible but not instant. Moving from short-term to long-term rental requires surrendering the Pondok Wisata license, and moving from long-term to short-term requires obtaining one from scratch, which includes an SLF building feasibility certificate and PT PMA registration under the correct KBLI code. The best approach is to decide your rental strategy before signing the off-plan agreement, so the company structure, KBLI code, and permits are correct from day one.",
      },
    ],
    heroImage: "/blog/villa-tropical-pool-gazebo.webp",
    gallery: [
      {
        url: "/blog/villa-rental-income-comparison-chart.webp",
        alt: "A revenue report bar chart with a magnifying glass, showing monthly income data from January through April, representing the income comparison between short-term and long-term villa rental strategies in Bali",
        credit: "Leeloo The First / Pexels",
        sourceUrl: "https://www.pexels.com/photo/7947759/",
      },
      {
        url: "/blog/villa-long-term-lease-signing.webp",
        alt: "A young man signs a lease agreement document while a woman in a red blazer witnesses, representing a long-term villa rental contract being executed in Bali",
        credit: "RDNE Stock project / Pexels",
        sourceUrl: "https://www.pexels.com/photo/8962684/",
      },
    ],
    citations: [
      {
        label:
          "Colliers Quarterly Property Market Report Q1 2026 Bali Hotel - villa and hotel market data including occupancy and yield context for Bali short-term rental (Tier 2)",
        url: "https://www.colliers.com/en-id/research/colliers-quarterly-property-market-report-q1-2026-bali-hotel",
      },
      {
        label:
          "ILA Global Consulting: How To Rent Out Property As A Foreign Investor In Bali - short-term vs long-term licensing requirements and Pondok Wisata process (Tier 2)",
        url: "https://ilaglobalconsulting.com/foreigners-rent-out-property-bali/",
      },
      {
        label:
          "Directorate General of Taxes: PPh Pasal 4 ayat 2 (rental of land and buildings) - final 10% tax on rental income for Indonesian tax residents under PP 34/2017 (Tier 1)",
        url: "https://www.pajak.go.id/en/node/34297",
      },
      {
        label:
          "Emerhub: A Guide to Renting out Villas in Bali as a Foreign Investor - PT PMA KBLI requirements and management cost benchmarks for Bali villa rental (Tier 2)",
        url: "https://emerhub.com/bali/renting-out-villa-in-bali/",
      },
    ],
  },
  {
    slug: "remote-work-bali-tax-residency-us-uae",
    title: "Working Remotely from Bali: Tax for US and UAE Citizens",
    category: "lifestyle",
    imageUrl: null,
    sortOrder: 78,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-09-02",
    metaDescription:
      "Staying over 183 days in Bali triggers Indonesian tax residency. Here is what US and UAE citizens working remotely from Bali must know about tax obligations.",
    body: `<p>Working remotely from Bali becomes a tax event when you cross the 183-day mark. Under Article 2 of Indonesia's Income Tax Law (Law No. 36 of 2008, as amended by the Omnibus Law in 2021), spending 183 days or more in Indonesia within any rolling 12-month period makes you an Indonesian tax resident. Cross that threshold and Indonesia taxes your worldwide income at progressive rates of 5 to 35 percent, not just what you earn locally.</p><p>The key protection for most digital nomads is the expert exemption introduced by the Omnibus Law and detailed in <a href="https://ilaglobalconsulting.com/digital-nomad-tax-bali/" data-external="true">Ministry of Finance Regulation PMK 18/PMK.03/2021</a>. If you meet the qualifying-expertise criteria, you pay Indonesian tax only on Indonesian-source income for your first four tax years as a resident. A remote worker paid by clients or an employer registered outside Indonesia typically has no Indonesian-source income, which can translate to a near-zero Indonesian income tax bill during that window.</p><p>The E33G Remote Worker Visa formalizes your stay for up to one year and requires at least $60,000 in annual income sourced from a company registered outside Indonesia. The visa does not itself change your tax position. The 183-day count runs regardless of the visa type you hold, and shorter trips that add up cumulatively count the same as a continuous stay.</p><p>For US citizens, filing a federal return each year is mandatory regardless of where you live. The Foreign Earned Income Exclusion (FEIE) on Form 2555 shelters up to $130,000 of foreign-earned income for the 2025 tax year (rising to $132,900 for 2026), provided you pass the physical presence test (330 full days outside the US in a 12-month period) or the bona fide residence test. A US-Indonesia income tax treaty has been in place since 1988, but its savings clause limits the benefits available to US citizens. The Foreign Tax Credit is usually the more practical tool for reducing double taxation. No US-Indonesia totalization agreement exists, so self-employed Americans still owe US self-employment tax even when they owe nothing to Indonesia.</p><p>For UAE residents, the UAE levies no personal income tax. Under PMK 18/2021, the first four years of Indonesian tax residency can be ring-fenced to Indonesian-source income only. A remote worker paid from abroad in that situation may owe minimal or zero income tax in both countries. A UAE-Indonesia double taxation agreement is in place and can further reduce withholding on any Indonesian-source income that does arise.</p><p>Tax rules here interact across multiple jurisdictions and change over time. Track your days carefully, and consult a qualified Indonesian tax adviser before you exceed the 183-day mark. This article is for general information only and is not tax or legal advice.</p>`,
    venues: [],
    faq: [
      {
        question:
          "Does staying in Bali for more than 183 days make me an Indonesian tax resident?",
        answer:
          "Yes. Under Article 2 of Indonesia's Income Tax Law (Law No. 36 of 2008), physical presence in Indonesia for 183 days or more within any rolling 12-month period triggers Indonesian tax residency. The days are cumulative, not consecutive, and the count runs regardless of the visa you hold. As a tax resident you are subject to Indonesian income tax on your worldwide income at progressive rates of 5 to 35 percent. The expert exemption in PMK 18/PMK.03/2021 can limit your exposure to Indonesian-source income only for the first four tax years if you meet the qualifying-expertise criteria.",
      },
      {
        question:
          "How does working remotely from Bali affect my US or UAE tax obligations?",
        answer:
          "US citizens must file a US federal return every year regardless of where they live. The Foreign Earned Income Exclusion (FEIE) shelters up to $130,000 of foreign-earned income for 2025 (rising to $132,900 for 2026) if you meet the physical presence or bona fide residence test. No US-Indonesia totalization agreement exists, so self-employed Americans still owe US self-employment tax. UAE residents face no UAE personal income tax. Under the PMK 18/2021 expert exemption, the first four years of Indonesian residency may only tax Indonesian-source income, which for a remote worker paid from abroad can mean near-zero liability in both jurisdictions.",
      },
      {
        question:
          "What is the Indonesia E33G digital nomad visa and does it change my tax status?",
        answer:
          "The E33G Remote Worker Visa lets digital nomads stay in Bali for up to one year while working for a company registered outside Indonesia. Requirements include at least $60,000 in annual income and documented employment or business activity outside Indonesia. The visa does not create or change your Indonesian tax status. Tax residency is determined separately by physical presence: 183 days or more in any rolling 12-month period triggers it. The E33G simply formalizes your legal right to stay.",
      },
    ],
    heroImage: "/blog/remote-work-laptop-professional-cafe.webp",
    gallery: [
      {
        url: "/blog/tax-deadline-calendar-planning.webp",
        alt: "A planner open to a monthly calendar with a sticky note reading Tax Deadline, alongside financial documents and glasses on a desk, representing the tax planning obligations for remote workers in Bali",
        credit: "Nataliya Vaitkevich / Pexels",
        sourceUrl: "https://www.pexels.com/photo/8962478/",
      },
      {
        url: "/blog/irs-tax-form-foreign-national.webp",
        alt: "An IRS W-7 form for Individual Taxpayer Identification Number displayed on a clipboard with a gold pen and calendar, representing US tax filing obligations for Americans working remotely from Bali",
        credit: "Nataliya Vaitkevich / Pexels",
        sourceUrl: "https://www.pexels.com/photo/6929025/",
      },
    ],
    citations: [
      {
        label:
          "Indonesia Directorate General of Taxes: Tax Return Reporting for Foreign Citizens in Indonesia - Article 2 residency threshold and worldwide income rules (Tier 1)",
        url: "https://www.pajak.go.id/en/artikel/tax-return-reporting-foreign-citizens-indonesia",
      },
      {
        label:
          "ILA Global Consulting: Do You Need to Pay Taxes as a Digital Nomad in Bali? - PMK 18/2021 expert exemption and digital nomad tax position (Tier 2)",
        url: "https://ilaglobalconsulting.com/digital-nomad-tax-bali/",
      },
      {
        label:
          "Emerhub: Do Digital Nomads Pay Tax in Bali? Residency, DTAs, and the Four-Year Exemption - Indonesia 183-day rule and Omnibus Law expert exemption (Tier 2)",
        url: "https://emerhub.com/bali/digital-nomad-tax-in-bali/",
      },
      {
        label:
          "Tricor Global: Indonesia Omnibus Law Individual Tax Subjects - changes to domestic tax subject rules and foreign expert exemption under the Job Creation Law (Tier 2)",
        url: "https://www.tricorglobal.com/blog/indonesias-omnibus-law-individual-tax-subjects",
      },
    ],
  },
  {
    slug: "bali-property-dispute-resolution-foreigners",
    title: "Property Disputes in Bali: Options for Foreign Owners",
    category: "investment",
    imageUrl: null,
    sortOrder: 79,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-09-03",
    metaDescription:
      "Foreign owners facing a Bali property dispute have four main routes: negotiation, mediation, BANI arbitration, and Indonesian civil courts. Here is how each works.",
    body: `<p>As a foreign owner with a Bali property dispute, you have four main routes: direct negotiation, mediation, arbitration through <a href="https://baniarbitration.org/" data-external="true">BANI</a> (the Indonesian National Arbitration Board), and litigation in Indonesian civil courts. Which route is fastest depends largely on what your contract says.</p><p>The first thing to establish is whether your dispute is contractual or about land title. A contractual claim, such as rent withheld, a developer missing construction milestones, or a leasehold term in dispute, can go to arbitration if the PPJB or lease contains a BANI clause. A claim over who legally owns the land itself must go through the Indonesian court system. Arbitration cannot establish land title against the world; only a court can do that.</p><p>BANI is the practical first stop for most commercial property disputes. Established in 1977 and governed by <a href="https://bphn.go.id/data/documents/arbitrationindonesia.pdf" data-external="true">Law No. 30 of 1999 on Arbitration and Alternative Dispute Resolution</a>, BANI has a default timeline of 180 days from tribunal constitution to close of proceedings. That is considerably faster than multi-year litigation in a Pengadilan Negeri (district court). To use BANI you must have an arbitration clause in your contract, or both parties must agree to it after the dispute arises. The registration fee starts at IDR 5 million and total cost scales with the value of the claim.</p><p>For matters that do go to court, you can file a civil claim in Denpasar District Court as a foreign national, but Indonesian law requires you to use a licensed Indonesian advocate (pengacara). Indonesian civil procedure also requires a mandatory mediation session before the substantive hearing begins. Simpler cases can reach a first-instance judgment in six to twelve months, but appeals extend timelines further.</p><p>Indonesia has been a signatory to the New York Convention since 1981, meaning BANI awards and foreign arbitral awards from recognized bodies such as SIAC or the ICC can be enforced through the Central Jakarta District Court via an exequatur order. For disputes specifically against the Indonesian government rather than a private counterparty, Article 32 of Indonesia's Investment Law (Law No. 25 of 2007) provides for international arbitration through ICSID or agreed international bodies.</p><p>The most effective protection is upstream: include a BANI arbitration clause in every PPJB and leasehold agreement, sign before a licensed PPAT notary, and verify land certificate status at ATR/BPN before committing funds. This article is general information only and is not legal advice.</p>`,
    venues: [],
    faq: [
      {
        question:
          "Can a foreigner take a Bali property dispute to an Indonesian court?",
        answer:
          "Yes. Foreign nationals can bring civil claims in Indonesian courts, including Denpasar District Court (Pengadilan Negeri Denpasar), which handles property matters in Bali. Indonesian law requires you to retain a licensed Indonesian advocate (pengacara or advokat) to represent you. Under Indonesian civil procedure, the court must also attempt a mandatory mediation session before the substantive hearing proceeds. Title disputes over who legally owns land must go through the court system, as arbitration cannot establish land title.",
      },
      {
        question:
          "What is BANI arbitration and is it faster than Indonesian courts for property disputes?",
        answer:
          "BANI (Badan Arbitrase Nasional Indonesia) is Indonesia's national arbitration board, established in 1977 and governed by Law No. 30 of 1999. It handles domestic and international commercial disputes, including property contractual claims. BANI's default procedural timeline runs 180 days from tribunal constitution to close of proceedings, which is substantially faster than first-instance court litigation and far faster than proceedings that run to appeal. To use BANI, your PPJB or leasehold agreement must include a BANI arbitration clause, or both parties must agree to arbitration after the dispute arises.",
      },
      {
        question:
          "What clauses in a Bali lease or PPJB protect against a landlord dispute?",
        answer:
          "The most important clause is a named dispute resolution clause that specifies BANI arbitration as the mechanism and the seat. Beyond that, the agreement should include clear construction or payment milestones with penalties for breach, a force majeure definition, and a governing law clause specifying Indonesian law. Any agreement involving a PT PMA should include a shareholder dispute resolution procedure as well. Have a licensed PPAT notary prepare or review the document, verify the land certificate at ATR/BPN before signing, and retain copies of all agreements and payment records.",
      },
    ],
    heroImage: "/blog/bali-property-dispute-scales-justice-lawyer.webp",
    gallery: [
      {
        url: "/blog/bali-property-dispute-legal-consultation.webp",
        alt: "Two professionals at a wooden desk with a laptop and documents during a legal consultation, representing a foreign investor meeting with an Indonesian advocate to discuss a Bali property dispute",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/5668858/",
      },
      {
        url: "/blog/bali-property-dispute-mediation-office.webp",
        alt: "Three people in a heated discussion with legal documents and a laptop in a law office, representing a mediation session for a Bali property dispute between a foreign owner and a local counterparty",
        credit: "Karola G / Pexels",
        sourceUrl: "https://www.pexels.com/photo/7876285/",
      },
    ],
    citations: [
      {
        label:
          "Indonesian Government BPHN: Law No. 30 of 1999 on Arbitration and Alternative Dispute Resolution - the governing statute for all arbitration proceedings seated in Indonesia (Tier 1)",
        url: "https://bphn.go.id/data/documents/arbitrationindonesia.pdf",
      },
      {
        label:
          "Chambers and Partners: International Arbitration 2025 - Indonesia - BANI timeline, institutional competence for cross-border disputes, and New York Convention enforcement (Tier 2)",
        url: "https://practiceguides.chambers.com/practice-guides/international-arbitration-2025/indonesia/trends-and-developments",
      },
      {
        label:
          "Reed Smith: Arbitration in Indonesia - Seat Choices, Enforcement and Evolving Trends - BANI 2025 rules, New York Convention enforcement path, and foreign investor options (Tier 2)",
        url: "https://www.reedsmith.com/en/perspectives/2025/08/arbitration-in-indonesia-seat-choices-enforcement-and-evolving-trends",
      },
    ],
  },
  {
    slug: "beaches-near-kaba-kaba-tabanan-bali",
    title: "Beaches Near Kaba Kaba, Tabanan: What to Expect",
    category: "location",
    imageUrl: null,
    sortOrder: 80,
    isInsight: false,
    author: "OMA Townhouse",
    publishedAt: "2026-09-04",
    metaDescription:
      "Kaba Kaba sits 10 to 15 minutes from Tabanan's black-sand coast. Tanah Lot, Kedungu surf beach, and Kelating are the closest options from the village.",
    body: `<p>Kaba Kaba sits about 10 to 15 minutes by road from the nearest beaches on Tabanan's black-sand southwest coast. The closest coastal landmark is <a href="https://lovebali.baliprov.go.id/destination/detail/327" data-external="true">Tanah Lot</a>, one of Bali's most recognisable sea temples, roughly 10 minutes south by motorbike or car. For an open surf and swimming beach, Kedungu is the first practical option, about 15 to 20 minutes away.</p><p>Tanah Lot sits on a small coral island that becomes accessible on foot at low tide. It is a functioning Hindu temple rather than a swim spot, and an entry fee applies for visitors. The surrounding area has food stalls and the coastal walk at low tide gives a clear sense of the raw Tabanan shoreline. Sunset is busy; early afternoon is noticeably quieter.</p><p>Kedungu Beach is the main surf and leisure beach in the area. It lies between Tanah Lot and Canggu and offers a beginner-friendly sand and rock beach break on a wide stretch of black volcanic sand. Board hire and surf lessons are available directly on the beach. The crowd is smaller than Echo Beach or Batu Bolong in Canggu, with fewer vendors and a more local atmosphere. Families with children who want to try a first surf lesson often come here rather than the busier Canggu breaks.</p><p>Kelating Beach, further north along the Tabanan coast, is quieter with fewer facilities. The flat foreshore is easy to walk, but rips and swell can run strong, so check conditions before entering the water. It suits a picnic or a long walk rather than a casual swim.</p><p>Getting between Kaba Kaba and any of these beaches is straightforward. A hired motorbike gives the most flexibility. Most approach roads are paved. Expect heavier traffic toward Tanah Lot around sunset, so morning or early afternoon visits tend to be less congested.</p>`,
    venues: [
      {
        name: "Tanah Lot Temple",
        distance: "10-15 min",
        coords: "-8.6215,115.0868",
        url: "https://lovebali.baliprov.go.id/destination/detail/327",
      },
      {
        name: "Kedungu Beach",
        distance: "15-20 min",
        coords: "-8.5981,115.1083",
        url: "https://www.tripadvisor.com/Attraction_Review-g608496-d13009711-Reviews-Kedungu_Beach-Tabanan_Bali.html",
      },
      {
        name: "Kelating Beach",
        distance: "20-25 min",
        coords: "-8.5476,115.0777",
        url: "https://visitbali.id/property/kelating-beach-natural-beauty-of-black-sand-beach",
      },
    ],
    faq: [
      {
        question: "How far is Kaba Kaba from the nearest beach?",
        answer:
          "The nearest beach access from Kaba Kaba is about 10 to 15 minutes by road along the Tabanan coast. Tanah Lot, the sea temple on a small coral island, is the closest coastal landmark. For an open surf and swimming beach, Kedungu is roughly 15 to 20 minutes away. All nearby beaches have black volcanic sand, typical of Bali's southwest coast.",
      },
      {
        question: "Is Tanah Lot near Kaba Kaba and can you surf there?",
        answer:
          "Tanah Lot is about 10 minutes from Kaba Kaba and easy to reach by motorbike or car. It is a functioning Hindu temple on a small coral island and is not a surf or swimming beach. For surfing, Kedungu Beach is the nearest practical option at roughly 15 to 20 minutes from Kaba Kaba. Kedungu has a beginner-friendly beach break with board hire and lessons available on site.",
      },
      {
        question: "Which Tabanan beach is best for families staying near Kaba Kaba?",
        answer:
          "Kedungu Beach works well for families. The main break is beginner-friendly when conditions are small, surf schools operate on the beach, and basic warungs are nearby. For a non-surfing outing, Tanah Lot is worth visiting in the morning before the sunset crowds arrive. Kelating Beach further north is undeveloped and good for a coastal walk, though there are no facilities and the water can be rough.",
      },
    ],
    heroImage: "/blog/tabanan-black-sand-beach-waves-aerial.webp",
    gallery: [
      {
        url: "/blog/tanah-lot-temple-rocky-shore-sunset.webp",
        alt: "Tanah Lot sea temple perched on a rocky coral island off the Tabanan coast at sunset, with visitors walking the shoreline and ocean waves below, about 10 to 15 minutes from Kaba Kaba",
        credit: "Patrick Gamelkoorn / Pexels",
        sourceUrl: "https://www.pexels.com/photo/tanah-lot-on-sea-shore-in-indonesia-18144498/",
      },
      {
        url: "/blog/bali-west-coast-surfers-waves.webp",
        alt: "Three surfers riding waves on Bali's west coast near Tabanan, representing the beginner-friendly surf conditions at Kedungu Beach about 15 to 20 minutes from Kaba Kaba",
        credit: "Lucien Schreiber / Pexels",
        sourceUrl: "https://www.pexels.com/photo/30067464/",
      },
    ],
    citations: [
      {
        label:
          "Bali Provincial Government Tourism (lovebali.baliprov.go.id): Soka Beach - official tourism listing for the Tabanan coast beaches (Tier 1)",
        url: "https://lovebali.baliprov.go.id/destination/detail/327/pantai-soka",
      },
      {
        label:
          "TripAdvisor: Kedungu Beach, Tabanan - visitor reviews documenting surf conditions, beginner suitability, and facilities at Kedungu (Tier 3)",
        url: "https://www.tripadvisor.com/Attraction_Review-g608496-d13009711-Reviews-Kedungu_Beach-Tabanan_Bali.html",
      },
      {
        label:
          "Visit Bali (visitbali.id): Kelating Beach - official Bali tourism site listing for Kelating Beach in Tabanan (Tier 1)",
        url: "https://visitbali.id/property/kelating-beach-natural-beauty-of-black-sand-beach",
      },
    ],
  },
  {
    slug: "bali-vs-canary-islands-property-investment",
    title: "Bali vs Canary Islands Property for Foreign Investors",
    category: "investment",
    imageUrl: null,
    sortOrder: 81,
    metaDescription:
      "Bali vs Canary Islands property for foreign investors in 2026: comparing freehold ownership, rental yields, taxes, and entry prices in both markets.",
    body: `<p>The Canary Islands let any foreign buyer, including US and UAE citizens, own property outright in their own name under full Spanish title. In Bali, foreigners cannot hold Sertifikat Hak Milik (freehold) directly and must use a leasehold of 25 to 30 years or a <a href="/blog/pt-pma-setup-bali-property">PT PMA company structure</a>. That ownership difference is the sharpest line between the two markets.</p><p>Entry prices reflect two very different cost tiers. Residential property on Tenerife averaged around EUR 3,845 per sqm in mid-2026, with Gran Canaria at roughly EUR 2,970 per sqm. Land in Bali's emerging Tabanan corridor sits below USD 250 per sqm, while prime Canggu runs USD 530 to 1,560 per sqm. A comparable villa build in Tabanan can come in well under a Canary Islands equivalent, which draws investors willing to navigate the leasehold or PT PMA route.</p><p>Rental yields tell a similar story. Long-term lets in the Canary Islands typically produce 4 to 7% gross yield. Short-term vacation rentals can reach 7% or higher, though <a href="https://www.boe.es/buscar/doc.php?id=BOC-a-2025-139-1044" data-external="true">Canary Law 6/2025</a> now requires a 60% community building vote before a tourist rental license is granted, and several municipalities have already suspended new licenses. Bali villas with professional management in well-positioned areas report gross yields of 8 to 15%, supported by a tourism market that recorded nearly 7 million foreign arrivals in 2025.</p><p>Tax treatment favors Bali for US and UAE buyers. Non-EU, non-EEA owners in the Canary Islands pay a flat 24% Spanish non-resident income tax on rental earnings. In Bali, the equivalent rate is 10% final withholding. The Canary Islands purchase transfer tax is 6.5% ITP on resale properties; Bali's buyer-side BPHTB is 5%. Capital gains on a Canary Islands sale are taxed at 19% for non-residents under Spanish IRNR rules.</p><p>The Canary Islands offer freehold security, Euro-denominated stability, and EU legal protections backed by Spanish courts. Bali offers higher potential yields, a lower entry price in emerging areas like Tabanan, and exposure to one of Asia's fastest-growing tourism markets. This is not financial advice; yield and return figures are indicative ranges that depend on location, management quality, and market conditions.</p>`,
    venues: [],
    faq: [
      {
        question:
          "Can foreigners own freehold property in the Canary Islands more easily than in Bali?",
        answer:
          "Yes. The Canary Islands are Spanish territory, so any foreigner, including US and UAE citizens, can buy and register a full freehold title deed with no restrictions. In Bali, foreigners cannot hold Sertifikat Hak Milik directly and must instead use a leasehold of 25 to 30 years or a PT PMA company structure to hold property.",
      },
      {
        question:
          "Are Bali or Canary Islands rental yields higher for holiday villas?",
        answer:
          "Bali villas with professional management in well-located areas report gross yields of 8 to 15%, higher than the typical 4 to 7% for long-term lets and up to 7% for short-term rentals in the Canary Islands. Canary Law 6/2025 has also made new short-term rental licenses significantly harder to obtain in many municipalities, adding regulatory risk to Canary Islands holiday-rental returns.",
      },
      {
        question:
          "How do taxes compare for foreign property owners in the Canary Islands vs Bali?",
        answer:
          "Non-EU buyers, including US and UAE citizens, pay 24% Spanish non-resident income tax on Canary Islands rental income. In Bali, the rate is 10% final withholding for non-residents. Purchase transfer taxes are 6.5% ITP in the Canary Islands and 5% BPHTB for the buyer in Bali. Capital gains on a Canary Islands property sale are taxed at 19% for non-residents under IRNR rules.",
      },
    ],
    publishedAt: "2026-09-05",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/tenerife-coastal-town-aerial.webp",
    gallery: [
      {
        url: "/blog/gran-canaria-valley-village-aerial.webp",
        alt: "Traditional white-walled village houses terraced on a steep hillside in Gran Canaria with layered mountain ridges behind, showing the Canary Islands residential landscape",
        credit: "Victor de Dompablo / Pexels",
        sourceUrl:
          "https://www.pexels.com/photo/aerial-view-of-houses-in-the-valley-on-gran-canaria-canary-islands-spain-20828519/",
      },
      {
        url: "/blog/tenerife-beach-resort-aerial.webp",
        alt: "Aerial view of a Tenerife beach resort strip showing hotels, apartment blocks, and a dark-sand beach lined with sun loungers and Atlantic Ocean in the foreground",
        credit: "Atlantic Ambience / Pexels",
        sourceUrl:
          "https://www.pexels.com/photo/aerial-view-of-tenerife-beach-canary-islands-29668129/",
      },
    ],
    citations: [
      {
        label:
          "ITP, IGIC and AJD taxes when buying property in the Canary Islands - Canary Inmobiliaria (Tier 2 property agency)",
        url: "https://canaryinmobiliaria.com/en/itp-igic-ajd-canary-islands-property-taxes/",
      },
      {
        label:
          "Non-resident rental income tax in Spain (19% EU, 24% non-EU) - EBF Consulting (Tier 2 tax adviser)",
        url: "https://www.ebfconsulting.com/non-residents-tax-on-rental-income/",
      },
      {
        label:
          "Tenerife real estate prices 2026 (EUR 3,845 per sqm) - Tenerife-real.estate (Tier 2 market data)",
        url: "https://tenerife-real.estate/en/tenerife-real-estate-prices",
      },
      {
        label:
          "Bali property prices 2026 by area (Tabanan below USD 250 per sqm, Canggu USD 530 to 1,560 per sqm) - Magnum Estate (Tier 2 Bali agency)",
        url: "https://magnumestate.com/blog/bali-property-prices-2026",
      },
    ],
  },
  {
    slug: "bali-villa-sinking-fund-shared-costs",
    title: "Sinking Funds and Shared Costs in Bali Villa Developments",
    category: "investment",
    imageUrl: null,
    sortOrder: 82,
    metaDescription:
      "What is a sinking fund in a Bali villa development and what shared costs do owners pay? Learn which costs are legally required, what the PPJB must say, and how to budget.",
    body: `<p>In a Bali villa development, a sinking fund is a maintenance reserve that owners contribute to each year, held to pay for major capital work on shared facilities: pool resurfacing, access road repairs, perimeter walls, and similar items that arise every few years rather than every month. Whether your development charges one, and how much each unit pays, depends entirely on what the purchase agreement says. Indonesian law mandates sinking funds only for registered strata-title buildings, not for the leasehold or <a href="/blog/pt-pma-setup-bali-property">PT PMA</a> villa compounds that most foreign off-plan buyers use.</p><p>Under Government Regulation No. 4 of 1988 on Condominiums (GR 4/1988), every owner in a strata building must pay a service charge to the owners association (PPPSRS), which typically includes a sinking fund component for future capital repairs. Villa compounds sit outside that framework. The developer sets the service charge and reserve terms in the sale and purchase agreement (<a href="/blog/ppjb-contract-bali-off-plan-explained">PPJB</a>) or a separate estate deed, and there is no central oversight body in Bali that audits or caps those charges. A well-structured off-plan development will include a clearly defined sinking fund; others do not, and the difference only becomes apparent when a major repair bill arrives.</p><p>Shared costs in a Bali villa compound typically cover common-area pool and garden maintenance, security and gatehouse staffing, access road and car park upkeep, shared utility bills for communal lighting, and the sinking fund reserve itself. These are split across owners, usually in proportion to unit size or by equal share. Costs linked to each unit's own private pool, garden, and staff are charged separately by the villa manager. In a compound of five to ten villas, the shared portion can meaningfully reduce per-unit running costs compared with a fully standalone property, because expenses like security and external landscaping are shared.</p><p>Before signing any off-plan contract, ask the developer to provide the projected monthly service charge, the sinking fund rate and who holds the reserve account, how both figures are calculated (per unit, by built-up area, or another basis), how the account is audited, what vote or approval is needed to draw on it, and what happens if an owner does not pay. US buyers will recognise this review as similar to reviewing an HOA disclosure document. Dubai buyers will notice that Bali lacks the RERA-style regulated service charge budgets mandated in the UAE. The PPJB is where your protection sits, so independent legal advice before signing is strongly recommended. Operating costs vary by development, exchange rate, and management model, so treat any developer estimate as a planning guide rather than a guarantee.`,
    venues: [],
    faq: [
      {
        question:
          "Do Bali off-plan developments legally require a sinking fund or maintenance reserve?",
        answer:
          "Not for villa compounds. Indonesian law (Government Regulation No. 4 of 1988) mandates service charges only for strata-title condominium buildings. For leasehold and PT PMA villa developments, the sinking fund and service charge are set by the developer in the PPJB or estate deed. A good off-plan contract will include a defined reserve fund with a clear rate and audit process. Checking this before signing is essential.",
      },
      {
        question:
          "What ongoing shared costs should I budget for in a Bali villa complex?",
        answer:
          "Shared costs in a Bali villa compound typically cover common-area pool and garden maintenance, security and gatehouse staffing, access road and car park upkeep, shared communal lighting and utility bills, estate administration, and a sinking fund contribution for future capital repairs. Individual villa pool, garden, and household staff costs are billed separately by the villa manager and are not part of the shared charge.",
      },
      {
        question:
          "How are shared facility costs handled in a Bali leasehold versus a PT PMA development?",
        answer:
          "The ownership structure does not change how shared costs work in practice. Both leasehold and PT PMA structures can sit within a villa compound that charges a service fee and sinking fund. What matters is the estate agreement or PPJB, which sets obligations regardless of how the underlying title is held. In a PT PMA structure the company bears the payment obligation rather than the individual shareholder, but the economic cost is the same.",
      },
    ],
    publishedAt: "2026-09-06",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/villa-complex-shared-pool.webp",
    gallery: [
      {
        url: "/blog/tropical-resort-pool-aerial.webp",
        alt: "Aerial view of a tropical villa development showing multiple villa units arranged around shared pools and lush communal gardens, illustrating how shared facility costs are divided across owners in a Bali compound",
        credit: "Cau Duong Viet Nam / Pexels",
        sourceUrl: "https://www.pexels.com/photo/33059531/",
      },
      {
        url: "/blog/resort-gardens-pools-aerial.webp",
        alt: "Top-down aerial view of a luxury villa resort complex with multiple shared pools, landscaped gardens, sun lounger areas, and communal walkways showing the shared infrastructure investors contribute to via service charges",
        credit: "Enes Celik / Pexels",
        sourceUrl: "https://www.pexels.com/photo/7748791/",
      },
    ],
    citations: [
      {
        label:
          "Government Regulation No. 4 of 1988 on Condominiums (GR 4/1988), Article 16 - mandates service charges for strata-title unit owners in Indonesia (Tier 1: Indonesian government regulation)",
        url: "https://indonesiarealestatelaw.com/obligations-of-paying-service-charge-by-the-owner-of-condominium-units/",
      },
      {
        label:
          "Law No. 16 of 1985 on Condominiums (Undang-Undang No. 16 Tahun 1985) - establishes the owners association (PPPSRS) and the legal framework for shared-cost management in Indonesian strata buildings (Tier 1)",
        url: "https://www.hbtlaw.com/insights/2019-01/indonesia-update-new-strata-title-regulation-diminishes-influence-developers-and",
      },
    ],
  },
  {
    slug: "bali-vs-philippines-property-investment",
    title: "Bali vs Philippines Property for Foreign Investors",
    category: "investment",
    imageUrl: null,
    sortOrder: 83,
    metaDescription:
      "Bali vs Philippines property for foreign investors: ownership rules, rental yields, tax rates, and visa options compared side by side for 2026 buyers.",
    body: `<p>The key structural difference between Bali and the Philippines for a foreign buyer comes down to title. In the Philippines, foreigners can hold a freehold Condominium Certificate of Title (CCT) with no expiry date under <a href="https://chanrobles.com/republicactno4726.html" data-external="true">Republic Act 4726</a>, provided the project's total foreign ownership does not exceed 40 percent. Land cannot be owned by foreigners directly under the 1987 Philippine Constitution. In Bali, the options are a leasehold (typically 25 years renewable for a further 25 years), Hak Pakai for holders of a valid KITAS (up to 75 years total), or a <a href="/blog/pt-pma-setup-bali-property">PT PMA company</a> holding Hak Guna Bangunan title (80 years, renewable). Neither market gives a foreign individual direct freehold land ownership.</p><p>On rental yield, the two markets are far apart. Metro Manila condos return roughly 4 to 7 percent gross depending on location, with Cebu's IT Park area reaching around 5 to 7 percent gross. Net yields, after management fees, vacancy, and local tax, typically come in 2 to 4 percentage points below the gross figure. Bali villas in active tourism corridors such as Canggu, Uluwatu, and the Tabanan coast return 8 to 15 percent gross, with net yields typically in the 6 to 10 percent range for a well-managed asset. These are ranges based on current market data, not guaranteed returns. Actual performance depends on location, occupancy, and management quality.</p><p>Tax treatment differs materially. The Philippines applies a 25 percent final withholding tax on gross rental income for non-resident aliens not engaged in trade or business in the country, under Section 25(A)(2) of the National Internal Revenue Code as amended by the TRAIN Law. Indonesia applies a 10 percent final income tax on gross rental income. On a sale, the Philippines charges 6 percent capital gains tax on the higher of the sale price or government zonal value. In Indonesia, a seller structured through a PT PMA pays 2.5 percent PPh on the gross sale value. Foreign individuals selling directly in either country face a different calculation and should take local tax advice before structuring an exit.</p><p>Entry prices overlap in some brackets. Philippine condos in secondary Metro Manila locations start from roughly USD 80,000 to 120,000. Off-plan villas in the Tabanan corridor, including the area around <a href="/blog/where-is-kaba-kaba-bali">Kaba Kaba</a>, start from approximately USD 120,000 to 200,000 for a one- or two-bedroom unit bought off-plan.</p><p>Both markets have pathways to longer stays. The Philippines Special Retiree Resident Visa (SRRV) requires a time deposit of USD 15,000 to 50,000 depending on age and pension status, and grants permanent multiple-entry residency. Bali's Second Home Visa gives a five-year stay permit but requires equivalent assets of around USD 130,000. Investors using a <a href="/blog/pt-pma-setup-bali-property">PT PMA structure</a> in Bali can also apply for a director KITAS, which is renewable annually. For a buyer who prioritises freehold title simplicity and a lower minimum ticket, the Philippines condo market is more accessible. For a buyer focused on rental yield and comfortable with a leasehold or PT PMA structure, Bali's returns are materially higher. This is for general information only and is not financial or legal advice.</p>`,
    venues: [],
    faq: [
      {
        question:
          "Can foreigners own property in the Philippines more easily than in Bali?",
        answer:
          "It depends on the property type. In the Philippines, foreigners can own a condominium unit outright through a freehold CCT under Republic Act 4726, as long as total foreign ownership in the project does not exceed 40 percent. Foreigners cannot own Philippine land directly. In Bali, the main legal routes are a leasehold (25 to 25 years renewable), Hak Pakai for KITAS holders, or a PT PMA company structure. The Philippines condominium market has simpler title mechanics, but Bali's villa market offers significantly higher rental yields.",
      },
      {
        question:
          "Are Bali or Philippines rental yields higher for foreign investors?",
        answer:
          "Bali yields are significantly higher. Manila condos return roughly 4 to 7 percent gross and Cebu's IT Park area 5 to 7 percent gross, with net yields typically 2 to 4 percentage points below those figures. Bali villas in active tourism areas generate 8 to 15 percent gross, with net yields typically in the 6 to 10 percent range for a well-managed property. The gap reflects the difference between a condo rental market and a premium short-term villa market driven by Bali's tourism demand. These are market ranges, not guaranteed returns.",
      },
      {
        question:
          "How does rental income tax for foreigners compare in Bali vs the Philippines?",
        answer:
          "The Philippines applies a 25 percent final withholding tax on gross rental income for non-resident aliens not engaged in trade or business in the country, under the National Internal Revenue Code. Indonesia applies a 10 percent final income tax on gross rental income. The Philippines rate is substantially higher and directly reduces the effective net yield for a non-resident foreign owner. Both rates are final taxes, meaning the income is not added again to an annual return once correctly withheld.",
      },
    ],
    publishedAt: "2026-09-07",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/manila-skyline-aerial-cityscape.webp",
    gallery: [
      {
        url: "/blog/palawan-island-turquoise-aerial.webp",
        alt: "Top-down aerial view of a tropical Philippine island in Palawan with white sand beach, traditional outrigger boats, beach loungers under palm trees, and vivid turquoise water, showing the Philippines short-term tourism and investment appeal",
        credit: "Ferdie Cayanga / Pexels",
        sourceUrl: "https://www.pexels.com/photo/3507996/",
      },
      {
        url: "/blog/manila-sunset-makati-cityscape.webp",
        alt: "Manila cityscape at sunset showing high-rise condominium towers against a vivid red and purple sky with Manila Bay in the background, representing the Philippines urban property market where foreigners can hold freehold condo title",
        credit: "Pixabay / Pexels",
        sourceUrl: "https://www.pexels.com/photo/210367/",
      },
    ],
    citations: [
      {
        label:
          "Republic Act No. 4726 (Condominium Act of the Philippines) - establishes foreign freehold condo ownership rights and the 40 percent foreign ownership cap per project (Tier 1: Philippine statute via Chan Robles Law Library)",
        url: "https://chanrobles.com/republicactno4726.html",
      },
      {
        label:
          "Philippines NIRC Section 25(A)(2) as amended by the TRAIN Law (RA 10963) - 25 percent final withholding tax on Philippine-source income of non-resident aliens not engaged in trade or business (Tier 1: Philippine tax code)",
        url: "https://www.respicio.ph/commentaries/rental-income-tax-in-the-philippines-who-pays-and-who-withholds",
      },
      {
        label:
          "Philippines residential rental yields by city 2026 (Manila 4-7% gross, Cebu IT Park 5-7% gross) - IQI Global Philippines market insights (Tier 2: international property consultancy)",
        url: "https://iqiglobal.com/in/global-market-insights/philippines",
      },
      {
        label:
          "Philippine Retirement Authority (PRA) - SRRV program requirements including USD 15,000 to 50,000 time deposit tiers for Special Retiree Resident Visa (Tier 1: official Philippine government agency)",
        url: "https://www.pra.gov.ph",
      },
    ],
  },
  {
    slug: "vat-ppn-new-bali-villa-purchase",
    title: "VAT on a New Bali Villa: What Buyers Pay and When",
    category: "investment",
    imageUrl: null,
    sortOrder: 84,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-09-08",
    metaDescription:
      "Buying a new Bali villa from a developer triggers PPN (VAT) at an effective 11%. Learn when it applies, how the PPnBM luxury tax works, and whether a PT PMA can recover it.",
    body: `<p>When you buy a new villa or off-plan unit directly from a registered developer in Bali, PPN (Indonesia's VAT, or Pajak Pertambahan Nilai) applies at an effective rate of 11 percent of the purchase price. Resale purchases from private individuals do not attract PPN.</p><p>The 11 percent effective rate comes from <a href="https://ortax.org/resmi-pmk-131-2024-atur-ppn-12-persen-hanya-untuk-barang-mewah" data-external="true">PMK 131/2024</a>, the Ministry of Finance regulation that set Indonesia's statutory VAT at 12 percent from January 2025. For most goods and services, including residential property, the rate applies to a reduced tax base known as DPP Nilai Lain, which is 11/12 of the selling price. The arithmetic produces an effective 11 percent. The full 12 percent applies only to items that qualify separately as luxury goods.</p><p>PPN is triggered only when the seller is a PKP, meaning a VAT-registered entrepreneur or company. Off-plan developers are typically PKP-registered businesses, so buying off-plan triggers PPN. Buying the same villa later from an individual owner in a secondary sale does not trigger PPN, though BPHTB (the buyer's acquisition duty, generally 5 percent of the transaction value) still applies in both cases. Always check your purchase agreement to confirm whether the developer's quoted price is inclusive or exclusive of PPN. Many developers list prices before PPN, meaning a IDR 5 billion villa may close at IDR 5.55 billion once VAT is added.</p><p>If the purchase price reaches IDR 30 billion or more (roughly USD 2 million at mid-2026 exchange rates), a separate luxury goods tax called PPnBM applies at 20 percent on top of PPN. Most Bali off-plan villas marketed to foreign buyers sit well below that threshold, so PPnBM is rarely relevant in practice.</p><p>A PT PMA that is registered as a PKP can credit the PPN paid at purchase as input tax against PPN it collects on rental income from guests. When the company issues VAT-compliant tax invoices (faktur pajak) for each guest stay, the PPN paid at acquisition offsets the ongoing output VAT liability, reducing the effective net cost of the levy over time. A PT PMA must register as PKP once annual gross revenue exceeds IDR 4.8 billion, but can register voluntarily before reaching that level. This input tax recovery is a meaningful advantage of the PT PMA structure over a personal leasehold, where no PPN offset is available. This article does not constitute financial or tax advice; consult a licensed Indonesian tax adviser for your specific situation.</p>`,
    venues: [],
    faq: [
      {
        question:
          "Does PPN apply to both off-plan and completed villa purchases from a developer?",
        answer:
          "Yes. PPN at an effective 11 percent applies to any new property sold by a PKP-registered developer, whether the villa is off-plan (bought during construction) or newly completed. The trigger is the developer's registration as a VAT entrepreneur (PKP), not the stage of construction. Resale purchases from private individuals do not attract PPN, though BPHTB still applies.",
      },
      {
        question:
          "At what price does the PPnBM luxury goods tax apply to a Bali villa?",
        answer:
          "PPnBM applies when the property purchase price reaches IDR 30 billion or more, roughly USD 2 million at current exchange rates. The PPnBM rate for qualifying luxury real estate is 20 percent, charged on top of PPN. Most Bali off-plan villas marketed to foreign investors fall well below this threshold, so PPnBM is not a practical concern for the majority of buyers.",
      },
      {
        question:
          "Can a PT PMA recover the 11 percent PPN paid when buying a Bali villa?",
        answer:
          "Yes, if the PT PMA is registered as a PKP (taxable entrepreneur), it can treat the PPN paid at purchase as creditable input tax. As the company issues VAT-compliant invoices for rental stays, the PPN paid on the villa acquisition offsets the PPN owed on those rental receipts, reducing the net VAT cost over time. PKP registration is mandatory once annual gross revenue exceeds IDR 4.8 billion, but voluntary registration is possible before that threshold, which is useful during the capital-intensive early phase before rental income begins.",
      },
    ],
    heroImage: "/blog/ppn-vat-property-tax-form-calculator.webp",
    gallery: [
      {
        url: "/blog/new-developer-villa-pool-complex.webp",
        alt: "New developer villa complex with white modern houses surrounding a large shared swimming pool under a blue sky, representing the type of newly built property from a developer where PPN VAT applies in Bali",
        credit: "Senfoni Real Estate / Pexels",
        sourceUrl: "https://www.pexels.com/photo/14548470/",
      },
      {
        url: "/blog/property-vat-invoice-paid-due-calculator.webp",
        alt: "White papers labeled Paid and Due alongside a black calculator and reading glasses on a clean desk, illustrating the property tax payment obligations including PPN VAT when completing a Bali villa purchase from a developer",
        credit: "Tara Winstead / Pexels",
        sourceUrl: "https://www.pexels.com/photo/7111490/",
      },
    ],
    citations: [
      {
        label:
          "PMK 131/2024 - Indonesian Ministry of Finance regulation setting the 12 percent statutory VAT rate and the DPP Nilai Lain (11/12 tax base) mechanism that produces the 11 percent effective rate on non-luxury goods and services from January 2025 (Tier 1: official DJP publication)",
        url: "https://ortax.org/resmi-pmk-131-2024-atur-ppn-12-persen-hanya-untuk-barang-mewah",
      },
      {
        label:
          "ILA Global Consulting: 2026 Guide to Property Tax in Indonesia - PPN applicability to developer sales, PPnBM luxury property threshold at IDR 30 billion, and BPHTB obligations for buyers (Tier 2: established Indonesian legal and company-setup advisory)",
        url: "https://ilaglobalconsulting.com/property-tax-in-indonesia/",
      },
      {
        label:
          "Emerhub: Indonesia VAT (PPN) Calculator and PKP registration guide - PKP threshold at IDR 4.8 billion annual revenue, voluntary registration, and input VAT credit mechanism for PT PMA villa operators (Tier 2: established Indonesia market-entry advisory)",
        url: "https://emerhub.com/indonesia/ppn-calculator/",
      },
    ],
  },
  {
    slug: "bali-natural-disaster-risk-property-investors",
    title: "Bali Natural Disaster Risks for Property Investors",
    category: "investment",
    imageUrl: null,
    sortOrder: 85,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-09-09",
    metaDescription:
      "Bali has 26 active fault lines, two active volcanoes, and seasonal flooding. Here is what foreign property investors need to assess and insure before buying.",
    body: `<p>Foreign property investors in Bali need to assess three overlapping risks before buying: seismic activity from the island's 26 active fault lines, volcanic exposure from Mount Agung and Mount Batur, and seasonal flooding in low-lying areas. All three are real, well-monitored, and insurable. Where you buy and what riders your policy carries matter as much as the headline risk level.</p><p>On seismic risk, <a href="https://www.bmkg.go.id/" data-external="true">BMKG</a>, Indonesia's national meteorology and geophysics agency, recorded 547 earthquakes in Bali Province in 2025. Only 10 of those were felt at the surface; the rest fell below magnitude 3 or occurred at depths greater than 60 km. The largest event that year reached magnitude 5.4. Bali sits above the Sunda subduction zone, and researchers regard a major megathrust earthquake as a long-term probability. Buildings constructed to Indonesia's SNI 1726 seismic standard carry meaningful structural resilience. Ask your developer for written confirmation that the structural design follows current SNI requirements before you sign.</p><p>On volcanic risk, Mount Agung (3,031 m) erupted in 2017 and 2018 after a 50-year dormancy. Mount Batur, in the north-central caldera, is also active. Kaba Kaba and the broader Tabanan regency sit roughly 50 km west of Agung, outside the primary pyroclastic and lava hazard zones mapped by Indonesia's volcanology authority, <a href="https://vsi.esdm.go.id/" data-external="true">PVMBG</a>. The main practical effect of a moderate Agung eruption on western Bali is ash fall and temporary airport disruption. Direct lava and pyroclastic risk is concentrated in villages on Agung's eastern and southern slopes.</p><p>On flood risk, Bali's wet season runs from November to April. Heavy rainfall causes periodic flooding in river flood plains, coastal lowlands, and poorly drained urban areas. Elevated inland plots in Kaba Kaba and much of Tabanan carry lower flood exposure than beachfront or river-adjacent sites. Check the plot elevation and the developer's site drainage plan before committing.</p><p>To insure all three hazard categories, add two riders to a standard Indonesian FLEXAS or Property All Risks base policy: EQVET, which covers earthquake, volcanic eruption, and tsunami, and FTSWD, which covers flood, storm, and wind damage. Annual base premiums run roughly 0.1 to 0.35 percent of the insured rebuild value before riders are added. This is not financial advice; consult a licensed Indonesian insurance broker to quote the full rider cost for your specific property. A villa that reaches handover without earthquake and flood cover has a gap in protection that no investor should accept.</p>`,
    venues: [],
    faq: [
      {
        question:
          "How does Bali's seismic and volcanic risk compare to other Southeast Asian property markets?",
        answer:
          "The Philippines faces more active volcanic systems and regular typhoons, giving it higher combined natural disaster exposure than Bali. Vietnam and Thailand have significant seasonal flood and tropical storm risk along their coastlines. Bali's seismic event count is high, but most recorded earthquakes are sub-felt microseismic activity. The key differentiator is that Bali's hazards are thoroughly documented, continuously monitored by BMKG and PVMBG, and fully insurable through standard Indonesian policy riders.",
      },
      {
        question: "Can I insure a Bali villa against earthquake and flood?",
        answer:
          "Yes. A standard Indonesian FLEXAS or PAR policy covers fire and related perils by default but excludes earthquake, tsunami, and flood. You add two riders: EQVET (earthquake, volcanic eruption, and tsunami) and FTSWD (flood, storm, wind, and damage). Annual base premiums run roughly 0.1 to 0.35 percent of the insured rebuild value before riders are priced in. Get a formal quote from a licensed Indonesian insurance broker, and confirm both riders are active before you accept handover from the developer.",
      },
      {
        question:
          "Which areas of Bali have the lowest natural disaster risk for property buyers?",
        answer:
          "Elevated inland locations in Tabanan and Gianyar tend to carry lower flood and tsunami exposure than low-lying coastal or river-adjacent plots. No part of Bali sits outside the island's seismic zone, but western and central Bali are well away from Mount Agung's primary lava and pyroclastic hazard zones. Coastal properties in south Bali face the greatest combined exposure to tsunami inundation, storm surge, and seasonal flooding.",
      },
    ],
    heroImage: "/blog/bali-mount-batur-volcano-sunset.webp",
    gallery: [
      {
        url: "/blog/tropical-flood-aerial-neighborhood.webp",
        alt: "Aerial drone view of a tropical Southeast Asian neighborhood with houses partially surrounded by floodwater during a wet season flood event, illustrating the type of seasonal flooding risk that property investors in low-lying Bali areas need to assess before buying",
        credit: "Pok Rie / Pexels",
        sourceUrl:
          "https://www.pexels.com/photo/aerial-view-of-houses-surrounded-by-water-14823614/",
      },
      {
        url: "/blog/indonesia-volcanic-landscape-bromo.webp",
        alt: "Aerial view of Mount Bromo volcanic crater in East Java surrounded by mist and clouds, illustrating Indonesia's active volcanic landscape and Ring of Fire geology that property investors need to factor into their natural disaster risk assessment for Bali",
        credit: "Bence Szemerey / Pexels",
        sourceUrl:
          "https://www.pexels.com/photo/clouds-over-volcanoes-10290196/",
      },
    ],
    citations: [
      {
        label:
          "BMKG (Indonesia Meteorology, Climatology and Geophysics Agency) - seismic monitoring data for Bali Province, including 547 earthquakes recorded in 2025 and continuous fault line hazard mapping (Tier 1: Indonesian government scientific agency)",
        url: "https://www.bmkg.go.id/",
      },
      {
        label:
          "PVMBG (Indonesian Center for Volcanology and Geological Hazard Mitigation) - Mount Agung and Mount Batur hazard zone mapping, eruption monitoring, and pyroclastic risk zones (Tier 1: Indonesian Ministry of Energy and Mineral Resources)",
        url: "https://vsi.esdm.go.id/",
      },
      {
        label:
          "Be Protected Indonesia - property insurance structure for foreign villa owners in Bali including FLEXAS base policy, EQVET rider (earthquake, volcanic eruption, tsunami), FTSWD rider (flood, storm, wind), and indicative premium ranges (Tier 2: licensed Indonesian insurance broker)",
        url: "https://www.beprotectedindonesia.com/property-insurance",
      },
    ],
  },
  {
    slug: "bali-off-plan-villa-payment-stages",
    title: "Off-Plan Villa Payment Stages in Bali: What to Expect",
    category: "investment",
    imageUrl: null,
    sortOrder: 86,
    isInsight: true,
    author: "OMA Townhouse",
    publishedAt: "2026-09-10",
    metaDescription:
      "Bali off-plan villa payments typically split across 5 to 6 construction milestones. Here is what each stage covers, what triggers it, and how it compares to Dubai escrow rules.",
    body: `<p>The payment plan for a Bali off-plan villa typically splits across five to six stages, from a small reservation fee to a final handover payment, each tied to a verified construction milestone rather than a calendar date. This structure lets you manage cash flow over a build period of 12 to 24 months instead of committing the full purchase price upfront.</p><p>The first stage is a reservation or booking fee, usually 5 to 10 percent of the purchase price, paid to take the unit off the market while you review the land certificate, building permit (PBG), and PPJB draft. Many developers also accept a fixed amount such as USD 5,000 at this stage. Once you sign the PPJB (Perjanjian Pengikatan Jual Beli, the binding pre-sale agreement), the first major tranche of 20 to 30 percent becomes due. This payment is what makes the deal legally documented under Indonesian civil law, so your lawyer should verify the agreement before funds transfer.</p><p>From there, payments track the build: typically 15 to 20 percent when foundations are poured and inspected, 15 to 20 percent when the structural frame and roof are in place, and 10 to 15 percent at finishing and fit-out (tiling, joinery, pool). The final 5 to 10 percent releases at handover, ideally conditional on the developer producing the Sertifikat Laik Fungsi (SLF), the building feasibility certificate that confirms the structure meets safety and zoning standards.</p><p>One important difference from markets like Dubai: <a href="https://dubailand.gov.ae/en/rera/" data-external="true">Dubai's Real Estate Regulatory Agency (RERA)</a> mandates that off-plan deposits go into a dedicated escrow account, released to the developer only as construction progresses. Indonesia has no equivalent law for residential villas. Your payments go directly to the developer's account. This makes the milestone triggers in your PPJB your primary protection. If each payment is conditional on a verifiable build event rather than a fixed date, you retain leverage if the developer falls behind.</p><p>Ask for a construction-linked plan rather than a time-based one. A time-based plan requires payment on fixed calendar dates regardless of how much work has been completed, which transfers the schedule risk to you. Also confirm whether the handover payment is tied to SLF issuance, and what penalty the PPJB specifies if the long-stop handover date slips. Delays of three to six months are common on Bali builds due to permit, labour, and material factors. This is not financial or legal advice; review every payment stage with an independent Indonesian property lawyer before signing.</p>`,
    venues: [],
    faq: [
      {
        question:
          "What is the typical payment structure for a Bali off-plan villa?",
        answer:
          "Most Bali off-plan developers use a 5 to 6 stage payment plan: roughly 5 to 10 percent reservation fee, 20 to 30 percent on PPJB signing, 15 to 20 percent at foundation, 15 to 20 percent at structure and roof, 10 to 15 percent at finishing and fit-out, and 5 to 10 percent at handover. The exact split varies by developer and is often negotiable, particularly the first and final tranches.",
      },
      {
        question:
          "What is the difference between a construction-linked and a time-based Bali payment plan?",
        answer:
          "A construction-linked plan releases each tranche when a named milestone is completed and verified, such as foundations poured or roof installed. A time-based plan requires payments on fixed calendar dates regardless of build progress. Construction-linked plans are safer for buyers because you are not funding work that has not yet happened and you retain more leverage if the build slips.",
      },
      {
        question:
          "Does Indonesia require Bali off-plan developers to use an escrow account?",
        answer:
          "No. Unlike Dubai, where RERA mandates a dedicated escrow account for off-plan deposits, Indonesia has no equivalent regulation for residential villas. Milestone payments in Bali typically go directly to the developer. This makes the milestone triggers in your PPJB, combined with a developer with a verified track record, the main protections available to you as a buyer.",
      },
      {
        question:
          "Can I negotiate the payment stages on a Bali off-plan villa?",
        answer:
          "Yes. Developers present a standard payment schedule but most will negotiate, especially for cash buyers or buyers committing to a larger upfront tranche. Cash buyers often receive an additional 5 to 10 percent discount in exchange for front-loading the payments. If you need a longer spread, discuss this before signing the PPJB rather than after, as amendments to an existing agreement are more complicated.",
      },
    ],
    heroImage: "/blog/off-plan-payment-schedule-blueprint-contract.webp",
    gallery: [
      {
        url: "/blog/tropical-construction-site-steel-frame-forest.webp",
        alt: "Construction workers building a steel-frame structure surrounded by tropical forest, showing the mid-construction stage that triggers a milestone payment in a Bali off-plan villa purchase",
        credit: "Amar Preciado / Pexels",
        sourceUrl: "https://www.pexels.com/photo/31688485/",
      },
      {
        url: "/blog/off-plan-milestone-inspection-professionals-blueprints.webp",
        alt: "Three professionals wearing hard hats reviewing architectural blueprints inside a newly constructed building, illustrating a buyer milestone inspection visit before releasing a payment tranche in a Bali off-plan purchase",
        credit: "Thirdman / Pexels",
        sourceUrl: "https://www.pexels.com/photo/8470039/",
      },
    ],
    citations: [
      {
        label:
          "Exotiq Property: Buying Off-Plan Property in Bali (2026) - overview of milestone-based payment schedules, construction-linked versus time-based plans, and buyer protections in PPJB agreements (Tier 2: established Bali real estate agency operating since 2005)",
        url: "https://www.exotiqproperty.com/blog/buying-off-plan-property-in-bali",
      },
      {
        label:
          "Seven Stones Indonesia: PPJB Indonesia - legal structure of the Perjanjian Pengikatan Jual Beli, milestone payment obligations, and the binding nature of pre-sale agreements under Indonesian civil law (Tier 2: established Indonesian legal and property advisory firm)",
        url: "https://sevenstonesindonesia.com/blog/ppjb-indonesia/",
      },
      {
        label:
          "Dubai Land Department / RERA: Off-Plan Property Escrow Account regulations - RERA mandatory escrow requirements for Dubai off-plan deposits, providing a contrast to Bali's unregulated direct-payment model for residential villas (Tier 1: official Dubai real estate regulatory authority)",
        url: "https://dubailand.gov.ae/en/rera/",
      },
    ],
  },
  {
    slug: "bali-villa-utilities-infrastructure-guide",
    title: "Bali Villa Utilities: Electricity, Water, and Internet",
    category: "lifestyle",
    imageUrl: null,
    sortOrder: 87,
    metaDescription:
      "What electricity, water, and internet can a Bali villa investor expect? PLN tariffs, PDAM vs bore well, IndiHome vs Starlink - a practical guide for US and UAE buyers.",
    body: `<p>A Bali villa owner in Kaba Kaba or Tabanan draws electricity from PLN (Perusahaan Listrik Negara), Indonesia's state grid, at roughly IDR 1,444 per kWh for the residential R-2 band (3,500 to 5,500 VA), the range most investment villas fall into. For a 2 to 3 bedroom rental with air conditioning running through the day and a pool pump, expect a monthly electricity bill of IDR 1,500,000 to IDR 4,000,000 (about USD 90 to USD 245 at current rates), rising further for larger properties with continuous AC use. PLN tariffs for non-subsidized customers are reviewed quarterly against macroeconomic benchmarks set by the Minister of Energy and Mineral Resources.</p><p>Grid reliability in established parts of south and southwest Bali is generally good, with short, infrequent outages rather than hours-long blackouts. Rural plots in Tabanan and the Kaba Kaba corridor can see longer outages during heavy rain, so many larger villa developments add a generator or a diesel backup for guest-facing units. Solar panels are becoming more common on investor villas: a rooftop array can offset 30 to 60 percent of daytime consumption, though any grid export arrangement still requires PLN approval.</p><p>Water supply depends on where the land sits. Properties within reach of PDAM Tirta Amertha Jati (the Tabanan regency water utility) pay metered rates of roughly IDR 4,000 to IDR 8,500 per cubic metre, giving a typical monthly bill of IDR 100,000 to IDR 250,000 for a household. Many rural villas outside the PDAM service area rely instead on a private bore well, 20 to 70 metres deep depending on the water table. The bore well incurs a one-time drilling cost and no ongoing water charge beyond the pump's electricity draw. Neither PDAM water nor bore well water is drinkable directly: villa guests and residents use refillable 19-litre galon bottles (brands such as Aqua and Club are available within 10 minutes of Kaba Kaba). Water filters or a UV purification unit are standard in any well-managed rental villa.</p><p>For internet, <a href="https://www.telkomsel.com/en/indihome/internet" data-external="true">Telkom IndiHome</a> fiber reaches Tabanan regency and covers most of the Kaba Kaba area. Basic fiber plans start around IDR 230,000 per month for 50 Mbps and scale to IDR 325,000 for 150 Mbps, though peak-hour speeds in rural nodes can drop below the advertised headline. Biznet, which offers more consistent real-world speeds, is available in parts of Tabanan but coverage is patchier the further you move from main roads - confirm availability at the specific plot before committing. <a href="https://bali.live/p/starlink-internet-in-bali-indonesia" data-external="true">Starlink</a> is a viable backup for properties where fiber has not yet arrived, though reported Indonesian download speeds have fallen from around 42 Mbps at launch to closer to 16 Mbps as subscriber numbers have grown. A well-run rental villa typically budgets USD 20 to USD 65 per month for a primary fiber connection, with a 4G mobile data SIM as a failover. When assessing an off-plan project, confirm with the developer what ISP infrastructure they plan to install and whether dedicated business-grade fiber is included in the common-area budget.</p>`,
    venues: [],
    faq: [
      {
        question:
          "Is the PLN electricity supply reliable in Kaba Kaba and Tabanan?",
        answer:
          "Reliability in the Kaba Kaba and Tabanan corridor is generally good for a rural area of Bali, with short outages during storms rather than extended cuts. Investment-grade villa developments typically install a backup generator for guest-facing units as a precaution. PLN service quality continues to improve across southwest Bali as tourist and residential demand grows.",
      },
      {
        question:
          "What is the difference between PDAM water and a bore well in a Bali villa?",
        answer:
          "PDAM is the state-run piped water utility. Where it reaches your plot, you pay a metered rate of roughly IDR 4,000 to IDR 8,500 per cubic metre. A bore well draws groundwater from 20 to 70 metres below the surface at a one-time drilling cost, with no ongoing water bill beyond pump electricity. Neither source is drinkable without filtration; 19-litre galon bottles or a UV filter are standard. In rural Tabanan, many villas use a bore well because PDAM pressure does not always reach outlying plots.",
      },
      {
        question: "What internet options are available near Kaba Kaba?",
        answer:
          "IndiHome fiber (Telkom) covers Tabanan regency including most of the Kaba Kaba area, with plans from around IDR 230,000 per month for 50 Mbps. Biznet is faster where available but has spottier rural coverage. Starlink is an option for plots not yet on fiber. Budget USD 20 to USD 65 per month for a primary connection and confirm ISP availability at the specific land plot before you sign. A 4G SIM as a failover is cheap insurance for rental guests.",
      },
      {
        question:
          "How much does electricity cost for a 2-bedroom Bali rental villa?",
        answer:
          "A 2-bedroom villa with daily air conditioning and a pool pump typically uses IDR 1,500,000 to IDR 3,000,000 per month in electricity (roughly USD 90 to USD 185 at current exchange rates). Larger 3 to 4 bedroom villas with continuous AC can reach IDR 4,000,000 to IDR 6,000,000 per month. PLN bills non-subsidized residential customers at around IDR 1,444 per kWh for connections in the 3,500 to 5,500 VA range, adjusted quarterly for macroeconomic changes.",
      },
    ],
    publishedAt: "2026-09-11",
    isInsight: false,
    author: "OMA Townhouse",
    heroImage: "/blog/bali-villa-solar-panel-roof-aerial.webp",
    gallery: [
      {
        url: "/blog/pln-electricity-meter-box-wall.webp",
        alt: "PLN electricity meter boxes mounted on a white wall, typical of Indonesian residential and villa properties",
        credit: "Shubham Prajapat via Pexels",
        sourceUrl: "https://www.pexels.com/photo/30144993/",
      },
      {
        url: "/blog/rooftop-water-tank-storage-villa.webp",
        alt: "White plastic water storage tanks on a rooftop, a common solution for water supply in Bali villas where PDAM pressure is low",
        credit: "Shubham Prajapat via Pexels",
        sourceUrl: "https://www.pexels.com/photo/27566315/",
      },
    ],
    citations: [
      {
        label:
          "PT PLN (Persero): Official Electricity Tariff Schedule December 2025 - non-subsidized residential tariffs R-1, R-2, R-3 per kWh, including the quarterly review mechanism under Minister of Energy Regulation No. 7 of 2024 (Tier 1: Indonesian state electricity utility)",
        url: "https://web.pln.co.id/cms/media/2025/12/tarif-listrik/",
      },
      {
        label:
          "GlobalPetrolPrices.com: Indonesia Electricity Prices December 2025 - IDR 1,444.70 per kWh residential rate confirmed for non-subsidized households (Tier 2: international energy price database with government-sourced data)",
        url: "https://www.globalpetrolprices.com/Indonesia/electricity_prices/",
      },
      {
        label:
          "Petromindo: Indonesian government keeps electricity tariffs unchanged for Q2 2026 - confirms PLN quarterly review mechanism and tariff stability into mid-2026 (Tier 2: Indonesian energy industry news source)",
        url: "https://www.petromindo.com/news/article/government-keeps-electricity-tariffs-unchanged-for-q2-2026",
      },
      {
        label:
          "Telkom IndiHome: Internet Plans and Pricing 2025 - fiber broadband packages for residential and villa connections across Bali including Tabanan regency (Tier 2: national telecommunications provider)",
        url: "https://www.telkomsel.com/en/indihome/internet",
      },
      {
        label:
          "Databoks/Katadata: Starlink Indonesia download speed drops after one year of operation - reported decline from 42 Mbps at launch to 15.8 Mbps in 2025 as subscriber base grew (Tier 2: Indonesian data journalism platform with cited telco data)",
        url: "https://databoks.katadata.co.id/en/technology-telecommunications/statistics/68f0ce68d7cee/starlink-internet-speed-drops-after-a-year-of-operation-in-indonesia",
      },
    ],
  },
  {
    slug: "bali-investor-kitas-visa-guide",
    title: "Bali Investor KITAS: Residency Through a PT PMA",
    category: "lifestyle",
    imageUrl: null,
    sortOrder: 88,
    metaDescription:
      "How does a foreign investor get an investor KITAS to live in Bali? PT PMA capital requirements, duration, renewal, and how it compares to the Second Home Visa.",
    body: `<p>The investor KITAS (Kartu Izin Tinggal Terbatas, or Temporary Stay Permit) is the main long-stay residency route for foreign nationals who hold a director, commissioner, or shareholder position in an Indonesian PT PMA company. It allows you to live in Indonesia for two years at a time, renewable without a fixed upper limit, and gives you the right to work within the sponsoring company.</p><p>To qualify, your PT PMA must meet the investor KITAS capital threshold. Under <a href="https://sasbali.com/bkpm-regulation-no-5-of-2025-new-pt-pma-capital-rules-explained/" data-external="true">BKPM Regulation No. 5 of 2025</a>, the minimum paid-up capital to incorporate a PT PMA dropped to IDR 2.5 billion, but the threshold to obtain an investor KITAS remained at IDR 10 billion, approximately USD 600,000 to USD 630,000 at current exchange rates. The company must also have a valid NIB (Nomor Induk Berusaha) issued through Indonesia's <a href="https://oss.go.id" data-external="true">OSS system</a>, plus proof of paid-up capital and a registered business address.</p><p>For most property investors who set up a PT PMA to hold a Bali villa in the USD 200,000 to USD 500,000 range, the IDR 10 billion capital bar is a real hurdle. Many of these structures are incorporated at or near the IDR 2.5 billion minimum, which is well short of what the investor KITAS requires.</p><p>A practical alternative is the <a href="/blog/bali-visa-property-owner-investor">Second Home Visa (E33)</a>. It gives five-year renewable residency and requires either a deposit of IDR 2 billion (roughly USD 130,000) held in your own name at an Indonesian state bank, or a qualifying Hak Pakai property valued at USD 1 million or more. No PT PMA, no business activity, and no minimum capital beyond the bank deposit or property threshold. For US and UAE investors whose main goal is long-stay access to Bali, this route is usually more accessible.</p><p>If your PT PMA does meet the IDR 10 billion paid-up capital requirement and you also need the right to work within the company, sign contracts, or draw a director's salary, the investor KITAS makes more sense. After holding it for a qualifying period and meeting a further IDR 15 billion capital threshold, you can apply for a KITAP, Indonesia's permanent stay permit.</p><p>Visa conditions and capital rules can change independently. Confirm current requirements with a licensed Indonesian immigration adviser such as <a href="https://emerhub.com/indonesia/visas/second-home-visa/" data-external="true">Emerhub</a> or <a href="https://ilaglobalconsulting.com/new-pt-pma-registration-rules/" data-external="true">ILA Global Consulting</a> before deciding. This article is for general information only and is not immigration or legal advice.</p>`,
    venues: [],
    faq: [
      {
        question:
          "What is the difference between an investor KITAS and the Bali Second Home Visa?",
        answer:
          "The investor KITAS ties your residency to a PT PMA directorship or shareholding and requires IDR 10 billion in paid-up share capital. It permits you to work inside the company. The Second Home Visa (E33) is a financial-threshold test only: you need IDR 2 billion held in your name at an Indonesian state bank, or a qualifying Hak Pakai property worth USD 1 million. It gives five-year renewable residency without requiring any company structure or active business.",
      },
      {
        question:
          "Does owning a Bali property through a PT PMA qualify me for an investor KITAS?",
        answer:
          "Not automatically. The PT PMA must have at least IDR 10 billion in paid-up share capital to sponsor an investor KITAS. PT PMA companies incorporated mainly to hold a single villa often have paid-up capital at the IDR 2.5 billion minimum, which is well below the KITAS threshold. If your capital falls short, the Second Home Visa is the more practical long-stay route.",
      },
      {
        question:
          "How long does the Bali investor KITAS last and can it be renewed?",
        answer:
          "The standard investor KITAS is issued for two years and can be renewed without a fixed limit. After holding an investor KITAS for a qualifying period and meeting a higher capital threshold of IDR 15 billion, you may apply for a KITAP, which is Indonesia's permanent stay permit for investors.",
      },
    ],
    publishedAt: "2026-09-12",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/investor-kitas-application-signing.webp",
    gallery: [
      {
        url: "/blog/investor-kitas-permit-document-review.webp",
        alt: "Professional investor in a grey suit reviewing official permit documents, representing the process of applying for an investor KITAS residency permit through a PT PMA company in Bali",
        credit: "A Darmel / Pexels",
        sourceUrl: "https://www.pexels.com/photo/7641840/",
      },
      {
        url: "/blog/bali-villa-jungle-pool-residency.webp",
        alt: "Tropical jungle infinity pool at a Bali villa surrounded by lush greenery, showing the lifestyle benefit of long-term investor residency through an investor KITAS permit",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/39472110/",
      },
    ],
    citations: [
      {
        label:
          "BKPM Regulation No. 5 of 2025 (via SAS Bali Advisory): reduced PT PMA minimum paid-up capital from IDR 10 billion to IDR 2.5 billion, while retaining the IDR 10 billion capital requirement for investor KITAS and IDR 15 billion for investor KITAP (Tier 1: Ministry of Investment / BKPM official regulation)",
        url: "https://sasbali.com/bkpm-regulation-no-5-of-2025-new-pt-pma-capital-rules-explained/",
      },
      {
        label:
          "Emerhub: Indonesia Second Home Visa (E33) 2026 - IDR 2 billion bank deposit or USD 1 million Hak Pakai property requirement, five-year duration, renewal to ten years (Tier 2: established Indonesia legal and company-setup advisory firm listed in SOURCES.md)",
        url: "https://emerhub.com/indonesia/visas/second-home-visa/",
      },
      {
        label:
          "ILA Global Consulting: New PT PMA Registration Rules 2025 Update - NIB via OSS, paid-up capital requirements, and investor KITAS eligibility criteria (Tier 2: Indonesian foreign investment advisory firm listed in SOURCES.md)",
        url: "https://ilaglobalconsulting.com/new-pt-pma-registration-rules/",
      },
      {
        label:
          "Permitindo: What is KITAS and Investor KITAS in Indonesia - explanation of the temporary stay permit framework, investor eligibility, and two-year renewable permit structure (Tier 2: established Indonesian business immigration consultancy)",
        url: "https://www.permitindo.com/news/what-is-kitas-and-investor-kitas-in-indonesia-business",
      },
    ],
  },
  {
    slug: "bali-property-resale-market-liquidity",
    title: "How Liquid Is the Bali Property Resale Market?",
    category: "investment",
    imageUrl: null,
    sortOrder: 89,
    metaDescription:
      "Bali property resale takes 3 to 6 months in active areas like Canggu. Learn what affects sale speed, how lease length drives price, and how Bali compares to Dubai.",
    body: `<p>Bali's property resale market is active, but selling takes longer than most investors expect. A leasehold villa in a high-demand area like Canggu or Berawa can attract a buyer in 3 to 6 months from listing. Allow an additional 4 to 8 weeks for the notarial deed of assignment and tax clearance, so planning a complete exit over 6 to 12 months is realistic.</p><p>Location drives how fast you sell. Canggu and Berawa hold the largest share of Bali villa transactions, attracting digital nomads and lifestyle buyers year-round. Seminyak commands strong prices in the luxury segment with a narrower buyer pool. Areas further from the established tourist corridor, including parts of Tabanan and the Kaba Kaba area, have been growing steadily but still carry a smaller universe of ready buyers, which can extend your timeline.</p><p>Remaining lease term is the single biggest lever on both speed and price. <a href="https://www.exotiqproperty.com/blog/leasehold-title-bali" data-external="true">Leasehold (Hak Sewa)</a> accounts for roughly 82% of supply on the island, and buyers comparison-shop carefully on this point. A villa with 15 years left is a difficult sale. The same property with 35 to 40 years remaining sells faster and at a better price. Legal advisers consistently recommend extending the lease before you list, not during buyer negotiations, to avoid the landowner using that moment to renegotiate renewal terms.</p><p>Sellers who hold through a <a href="/blog/pt-pma-setup-bali-property">PT PMA structure</a> have an alternative exit: transferring company shares to the buyer rather than assigning the lease directly. This sidesteps the landowner consent requirement that can introduce friction in a standard leasehold assignment, and the legal transfer is often quicker to execute when both parties are comfortable with the company structure.</p><p>Compared to Dubai, where the Dubai Land Department's digital title registry allows transfers to close in a matter of weeks, Bali moves more slowly. Documentation, landowner consent, and tax clearance all add time. This is a reasonable trade-off for a market that has seen strong capital growth in well-located corridors, but liquidity should factor into your exit plan from day one. This article provides general information and is not financial or legal advice.</p>`,
    venues: [],
    faq: [
      {
        question:
          "How do resale timelines for Bali villas compare to Dubai or Portugal?",
        answer:
          "Dubai's Dubai Land Department digital registry allows title transfers to complete in a matter of weeks once a buyer is found, making it one of the fastest property markets in the world. Portugal typically takes 3 to 9 months from listing to completion. Bali sits in a similar range to Portugal for marketing time, but the legal process, particularly obtaining landowner consent on a leasehold assignment and completing the notarial deed of assignment, adds weeks beyond a straightforward European transaction.",
      },
      {
        question:
          "What factors make a Bali leasehold easier or harder to resell?",
        answer:
          "Remaining lease term matters most. Properties with 30 or more years left sell faster and at stronger prices. Location is the second key factor: Canggu and Berawa have the deepest buyer pools on the island. Clean paperwork, including a valid PBG building permit, an SLF feasibility certificate, and a lease contract that explicitly includes an assignment clause, removes the kind of documentation friction that can stall a deal for months.",
      },
      {
        question:
          "Is the Bali off-plan resale market more active in certain price brackets?",
        answer:
          "The sub-USD 400,000 bracket moves fastest, matching the broadest pool of international buyers entering the Bali market for the first time. Villas priced above USD 800,000 attract a narrower buyer pool and can take 12 months or longer to find the right counterparty. Lease term and location still matter at every price point, but the asking price is the first filter for most buyers.",
      },
    ],
    publishedAt: "2026-09-14",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/property-market-liquidity-analysis-chart.webp",
    gallery: [
      {
        url: "/blog/bali-villa-for-sale-listing-signage.webp",
        alt: "A for sale sign posted in front of a property, representing a Bali villa listed on the resale market by a foreign investor",
        credit: "Kindel Media / Pexels",
        sourceUrl: "https://www.pexels.com/photo/for-sale-sign-in-front-of-a-house-7578855/",
      },
      {
        url: "/blog/bali-property-resale-deal-handshake-sold.webp",
        alt: "Two people shaking hands in front of a sold property sign, representing the completion of a Bali villa resale transaction between a foreign seller and a new buyer",
        credit: "Kindel Media / Pexels",
        sourceUrl: "https://www.pexels.com/photo/people-in-dress-shirt-shaking-hands-7578902/",
      },
    ],
    citations: [
      {
        label:
          "Exotiq Property: Leasehold Title in Bali 2026 Guide - structure of Hak Sewa leasehold, typical durations of 25 to 30 years, assignment clause requirements, and impact of remaining lease term on resale value (Tier 2: established Bali property agency listed in SOURCES.md)",
        url: "https://www.exotiqproperty.com/blog/leasehold-title-bali",
      },
      {
        label:
          "Colliers Indonesia: Quarterly Property Market Reports Bali 2025 - Bali villa transaction volumes, area-by-area market activity, and market trends through Q4 2025 (Tier 2: international property adviser with Indonesia coverage listed in SOURCES.md)",
        url: "https://www.colliers.com/en-id/research/colliers-quarterly-property-market-report-q4-2025-bali-hotel",
      },
      {
        label:
          "Invest Land Bali: Bali Real Estate Market 2026 - Canggu transaction share, median pricing, leasehold supply percentages, and exit window analysis for foreign investors (Tier 3: established Bali property market analysis platform)",
        url: "https://investlandbali.com/bali-real-estate-market",
      },
    ],
  },
  {
    slug: "bali-vs-zanzibar-property-investment",
    title: "Bali vs Zanzibar Property for Foreign Investors",
    category: "investment",
    imageUrl: null,
    sortOrder: 90,
    metaDescription: "Bali vs Zanzibar property for foreign investors: leasehold terms, rental yields, residency permits, and tax compared side by side for 2026.",
    body: `<p>Both Bali and Zanzibar restrict foreign buyers to leasehold, not freehold. In Zanzibar, the Land Tenure Act of 1992 vests all land in the state, and foreigners hold registered leases of up to 99 years through the <a href="https://www.zipa.go.tz/" data-external="true">Zanzibar Investment Promotion Authority (ZIPA)</a>. In Bali, the practical leasehold term runs 25 to 30 years, renewable, or foreigners can hold property via a <a href="/blog/pt-pma-setup-bali-property">PT PMA company</a> on a Hak Guna Bangunan title. The longer Zanzibar lease term is a genuine structural advantage; Bali's corporate ownership route and deeper resale market partially offset it.</p><p>Beachfront villas in Zanzibar's prime areas (Nungwi, Paje) carry published gross rental yields of 10 to 15%, with high-season occupancy above 90%. Zanzibar welcomed 917,000 international visitors in 2025, a 25% increase year on year. Bali's established corridors in Canggu and Seminyak show gross yields of 8 to 12%, backed by a larger, more liquid short-term rental market and a longer track record of management data. Both sets of figures are before management fees of 20 to 25% and ongoing running costs. This article is general information and not financial advice.</p><p>Purchasing in a ZIPA-approved project for USD 100,000 or more qualifies a buyer for Zanzibar's Residence Permit Class C-11, a two-year renewable card covering the buyer, a spouse, and up to four children. In Bali, the <a href="/blog/bali-visa-property-owner-investor">Second Home Visa</a> requires proof of funds of around USD 130,000; it does not require a property purchase. Foreign investors who own through a PT PMA can apply for a <a href="/blog/bali-investor-kitas-visa-guide">KITAS investor visa</a> tied to a director role in that company.</p><p>Tax treatment differs at two points. Zanzibar taxes non-resident rental income at 15% withholding on gross receipts; a foreign seller pays 10% on capital gains. Bali applies 10% final withholding on gross rental income for non-resident individuals; when you sell, the PPh final tax is 2.5% of the full transaction price regardless of actual profit. Neither regime typically reduces double-taxation exposure for US investors without cross-border tax advice.</p><p>Bali has more than two decades of verifiable short-term rental data and a licensed management infrastructure that Zanzibar is still building. Zanzibar's foreign-buyer market opened around 2010 and gained further legal clarity under the Zanzibar Investment Act of 2023 and updated 2025 regulations. Tanzania's removal from the FATF grey list in 2025 reduced compliance friction for international buyers. Both destinations suit a tropical leasehold investor, but they differ in market depth, legal track record, and resale liquidity.</p>`,
    venues: [],
    faq: [
      {
        question: "Can foreigners own property in Zanzibar the same way as Bali?",
        answer: "Both markets limit foreigners to leasehold, not freehold, but the structures differ. In Zanzibar, ZIPA approves leases of up to 99 years; foreigners can also hold condominium unit titles under the Condominium Act No. 10 of 2010. In Bali, leaseholds typically run 25 to 30 years and are held personally or through a PT PMA company, which can hold Hak Guna Bangunan (right to build) title. Neither country permits freehold land ownership by foreigners.",
      },
      {
        question: "How do Bali and Zanzibar rental yields compare for villa investors?",
        answer: "Zanzibar's published gross yields for beachfront villas in Nungwi and Paje run 10 to 15% annually. Bali's comparable areas in Canggu and Seminyak show 8 to 12% gross. Both figures are before management fees of 20 to 25% and running costs, which reduce net returns materially. Zanzibar's higher stated yields partly reflect a younger, faster-growing market with less historical data than Bali. Neither figure is a guaranteed return.",
      },
      {
        question: "What visa does buying property in Zanzibar give versus Bali?",
        answer: "In Zanzibar, investing at least USD 100,000 in a ZIPA-approved project qualifies you for Residence Permit Class C-11, renewable every two years and extendable as long as you hold the property; it covers a spouse and up to four children. In Bali, property ownership does not directly grant a visa, but you can apply for the Second Home Visa (requiring proof of funds, not a property purchase) or obtain a KITAS investor visa by directing a PT PMA company that holds your property.",
      },
    ],
    publishedAt: "2026-09-15",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/zanzibar-stone-town-coastline-aerial.webp",
    gallery: [
      {
        url: "/blog/zanzibar-aerial-turquoise-coast.webp",
        alt: "Aerial view of a Zanzibar beach showing turquoise Indian Ocean water, white sand, and a traditional wooden dhow boat anchored near the shore",
        credit: "Saila Holidays Zanzibar / Pexels",
        sourceUrl: "https://www.pexels.com/photo/25706804/",
      },
      {
        url: "/blog/zanzibar-nungwi-beach-resort-aerial.webp",
        alt: "Aerial view of Nungwi village on the northern tip of Zanzibar at sunset, showing beachfront resort buildings, turquoise water, and the busy beach below",
        credit: "Limonovdigital / Pexels",
        sourceUrl: "https://www.pexels.com/photo/8765693/",
      },
    ],
    citations: [
      {
        label: "Zanzibar Investment Promotion Authority (ZIPA) - official foreign investment gateway for Zanzibar; administers the 99-year leasehold registration process and the Residence Permit Class C-11 minimum investment threshold of USD 100,000 (Tier 1: Zanzibar government regulatory body)",
        url: "https://www.zipa.go.tz/",
      },
      {
        label: "RSM Tanzania Tax Guide 2025/26 - rental income withholding tax rate for non-residents (15%), capital gains tax on property sales by foreign sellers (10%), and Tanzania Revenue Authority framework for Zanzibar-based property income (Tier 2: RSM is one of the world's top 10 audit and tax networks)",
        url: "https://www.rsm.global/tanzania/sites/default/files/media/documents/RSMTZ_Tanzania%20Tax%20Guide%202025-26.pdf",
      },
      {
        label: "Vela Zanzibar: Zanzibar Property Investment Statistics 2025 - beachfront villa gross yields of 10 to 15%, high-season occupancy above 90%, and 917,000 international visitor arrivals in 2025 (25% year-on-year growth) (Tier 2 equivalent: established Zanzibar property agency with published market reports)",
        url: "https://www.vela-zanzibar.com/blog/zanzibar-property-investment-statistics",
      },
    ],
  },
  {
    slug: "bali-cost-of-living-vs-dubai-us",
    title: "Bali Cost of Living vs Dubai and US Cities",
    category: "lifestyle",
    imageUrl: null,
    sortOrder: 91,
    metaDescription: "How Bali compares to Dubai and Miami for monthly living costs in 2026: rent, food, transport, and healthcare for a single foreign resident.",
    body: `<p>Living in Bali is roughly 50 to 65% cheaper than living in Dubai, and around 60% cheaper than Miami when you add up rent, food, transport, and daily expenses. According to <a href="https://www.numbeo.com/cost-of-living/in/Bali" data-external="true">Numbeo's September 2026 data</a>, a single person's monthly costs in Bali run around USD 594 before rent, compared to USD 1,147 in Dubai and USD 1,449 in Miami. Once you factor in a mid-range rental, a comfortable single expat in Bali typically spends USD 1,500 to 2,500 per month all in.</p><p>Rent is where the gap is largest. Numbeo puts Bali rents around 74% below New York on average. A one-bedroom apartment or small villa in mid-range Bali areas such as Pererenan, Sanur, or Kaba Kaba runs USD 700 to 1,200 per month. In Dubai, a one-bedroom in a value suburb like Jumeirah Lake Towers costs USD 1,200 to 1,700, and in Downtown or Dubai Marina it runs USD 2,200 to 2,800. Miami's city-wide average for a one-bedroom apartment sits around USD 2,743 per month.</p><p>Food and transport widen the difference further. A meal at a local Balinese warung costs USD 2 to 4. Even at the mid-range cafes common in Canggu and Seminyak you pay USD 10 to 20. Groceries for a month run USD 200 to 350 if you mix local and imported goods. Scooter rental plus petrol comes to around USD 70 to 100 monthly, and most Bali residents rarely need a car. Dubai residents typically need one, which adds USD 1,000 to 1,500 per month for a loan, insurance, fuel, and tolls. Miami is similarly car-dependent, with transport often running USD 600 to 900 per month.</p><p>Healthcare costs are lower in Bali but the system works differently. A private clinic visit runs USD 20 to 40. Expat health insurance covering Bali, including regional medical evacuation, typically starts at USD 100 to 200 per month. Individual health coverage in Miami without employer support can run USD 500 to 800 or more per month.</p><p><a href="https://emerhub.com/bali/living-in-bali-as-a-digital-nomad/" data-external="true">Emerhub</a>, a business and relocation consultancy with offices in Jakarta and Bali, puts the overall Bali expat range at USD 800 to 3,000 per month depending on lifestyle. A single professional who rents a modern villa, eats out regularly, and uses a coworking space typically lands in the USD 2,000 to 2,500 range. The lower end, around USD 1,000 to 1,500, is realistic for those who rent in quieter areas like Kaba Kaba, eat mainly at local warungs, and commute by scooter. Families with international school fees generally budget from USD 4,500 upward.</p>`,
    venues: [],
    faq: [
      {
        question: "What does it cost per month to live comfortably in Bali as an expat?",
        answer: "A single expat with a mid-range villa or apartment, regular restaurant meals, a scooter, and a social lifestyle typically spends USD 1,500 to 2,500 per month. Couples on a similar lifestyle often budget USD 2,500 to 3,500. The lower end, around USD 1,000 to 1,500, is achievable by renting in quieter areas, eating mainly at local warungs, and avoiding imported groceries. Families with international school fees generally need USD 4,500 or more.",
      },
      {
        question: "How much cheaper is Bali than Dubai or Miami for a long-term stay?",
        answer: "On a like-for-like lifestyle, Bali is roughly 50 to 65% cheaper than Dubai and around 60% less expensive than Miami. The biggest saving is on rent: a mid-range one-bedroom in Bali runs USD 700 to 1,200 per month, versus USD 1,200 to 2,800 in Dubai and around USD 2,743 on average in Miami. Transport is the second major gap, as most Bali residents commute by scooter for USD 70 to 100 per month, while both Dubai and Miami typically require a car at USD 700 to 1,500 monthly.",
      },
      {
        question: "What are the main living costs in Bali: rent, food, transport, healthcare?",
        answer: "A comfortable one-bedroom or studio villa in Bali runs USD 700 to 1,200 per month in mid-range areas. Food is the most affordable line: warungs serve full meals for USD 2 to 4, and a month of mixed local and imported groceries costs USD 200 to 350. Transport by scooter is roughly USD 70 to 100 monthly. Expat health insurance covering Bali and regional evacuation starts at around USD 100 to 200 per month. Utilities including electricity, water, and internet add roughly USD 100 to 150.",
      },
    ],
    publishedAt: "2026-09-16",
    isInsight: false,
    author: "OMA Townhouse",
    heroImage: "/blog/expat-monthly-budget-cost-comparison.webp",
    gallery: [
      {
        url: "/blog/miami-beach-aerial-resort-coastline.webp",
        alt: "Aerial view of Miami Beach showing the white sand shoreline, turquoise Atlantic Ocean water, and beachfront resort buildings, representing US city living costs compared to Bali",
        credit: "mylokaye / Pexels",
        sourceUrl: "https://www.pexels.com/photo/11094897/",
      },
      {
        url: "/blog/bali-traditional-market-fresh-produce.webp",
        alt: "A Bali traditional market stall with fresh turmeric, ginger roots, limes, and dried fish on display, representing the affordable local food costs available to expats living in Bali",
        credit: "Stijn Dijkstra / Pexels",
        sourceUrl: "https://www.pexels.com/photo/38330312/",
      },
    ],
    citations: [
      {
        label: "Numbeo Cost of Living in Bali, September 2026 - monthly cost estimates for a single person excluding rent (USD 594), Bali rents approximately 74% below New York average, and Bali 65% less expensive than New York excluding rent (crowd-sourced cost-of-living database updated monthly, widely cited by media and expat platforms)",
        url: "https://www.numbeo.com/cost-of-living/in/Bali",
      },
      {
        label: "Emerhub: Living in Bali as a Digital Nomad - Cost of Living and Visa Options - Bali expat budget range of USD 800 to 3,000 per month and comfortable single professional budget of USD 2,000 to 2,500 (Tier 2: Emerhub is a Jakarta-based business and relocation consultancy listed in SOURCES.md)",
        url: "https://emerhub.com/bali/living-in-bali-as-a-digital-nomad/",
      },
      {
        label: "Numbeo Cost of Living in Dubai, September 2026 - monthly costs for a single person excluding rent (USD 1,147 / AED 4,212), providing the Dubai baseline for cost comparison with Bali and Miami (crowd-sourced database updated monthly)",
        url: "https://www.numbeo.com/cost-of-living/in/Dubai",
      },
    ],
  },
  {
    slug: "bali-vs-costa-rica-property-investment",
    title: "Bali vs Costa Rica Property for Foreign Investors",
    category: "investment",
    imageUrl: null,
    sortOrder: 92,
    metaDescription: "Bali vs Costa Rica property for foreign investors: ownership rules, freehold vs leasehold, rental yields, taxes, and residency options compared.",
    body: `<p>Costa Rica lets foreigners own property outright with freehold title registered in their own name, while Bali requires either a leasehold or a company structure. That single difference shapes almost everything else in the comparison.</p><p>Outside Costa Rica's maritime zone, any foreigner can register property in the <a href="https://www.registronacional.go.cr" data-external="true">Registro Nacional</a> with no minimum purchase and no residency requirement, holding the same rights as a citizen. The coastal maritime zone is the main exception: the seaward 50 meters is public land, and the next 150 meters can only be held via a municipal concession. Under Ley 6043, foreigners must have resided in Costa Rica for at least five years before holding a concession share, so beachfront titles near tourist towns are often leasehold-style arrangements rather than freehold. In Bali, foreigners cannot hold freehold (SHM title) under any circumstances. Options are a personal leasehold of 25 to 30 years, extendable, or a Hak Guna Bangunan title via a PT PMA company structure.</p><p>On rental yields, both markets reward investors in tourist zones, but Bali can run higher. Gross rental yields in Costa Rica average 7.63% nationally and reach 8 to 12% in beach destinations like Guanacaste and Tamarindo (Global Property Guide, Q2 2026). Short-term occupancy in Guanacaste beach towns averages 45 to 55% annually. Bali short-term rentals in Canggu, Seminyak, and the Tabanan corridor target 8 to 15% gross in well-managed properties. Neither figure is guaranteed; actual returns depend on location, management quality, and seasonality. This is not financial advice.</p><p>Transaction and holding costs differ meaningfully. In Costa Rica, buyer-side purchase costs run roughly 3 to 5%, covering transfer stamps, registration, and notary fees, with an annual property tax of 0.25% of assessed value. Non-resident rental income is taxed at 15% of gross receipts under the simplified capital income regime. In Bali, all-in purchase costs typically reach 10 to 12%: BPHTB acquisition duty of 5%, the seller's PPh income tax of 2.5% (often absorbed into the asking price), and legal or notary fees. Indonesian rental income tax for foreign-owned property is a 10% final withholding on gross rental receipts.</p><p>Residency options also differ. Costa Rica's Inversionista visa lets any foreigner who invests USD 200,000 or more in property registered personally apply for legal residency; maintaining status requires just one day per year in-country. Indonesia offers a Second Home Visa backed by a USD 130,000 deposit in an Indonesian state bank, or an investor KITAS through a PT PMA directorship. For US-based investors, Costa Rica also has the geography advantage: Guanacaste is 5 to 6 hours from the US East Coast by direct flight, compared to 21 hours or more for Bali via a connection.</p><p>For a US investor who wants freehold title, straightforward legal ownership, a lower purchase tax burden, and close proximity to home, Costa Rica is a strong comparison point. Bali suits investors who are comfortable with a leasehold or company structure and are targeting higher gross yields in a Southeast Asian market driven by global tourism and digital nomad demand.</p>`,
    venues: [],
    faq: [
      {
        question: "Can I own beachfront property in Costa Rica outright as a foreigner?",
        answer: "Beachfront land within the 200-meter maritime zone is not available for freehold ownership. The seaward 50 meters is public land. The next 150 meters can be held under a municipal concession, but foreigners must have lived in Costa Rica for at least five years to hold a concession share under Ley 6043. Property outside the maritime zone can be held in full freehold by any foreigner with no residency requirement.",
      },
      {
        question: "Which has higher rental yields, Bali or Costa Rica?",
        answer: "Both markets can deliver competitive yields in tourist zones. Costa Rica beach towns average 8 to 12% gross, with the national average around 7.63% (Global Property Guide, Q2 2026). Bali prime areas like Canggu and Tabanan target 8 to 15% gross for well-managed short-term rentals. Net yields depend on occupancy, management fees, and local taxes. Returns are not guaranteed and this is not financial advice.",
      },
      {
        question: "What residency can I get by buying property in Costa Rica vs Bali?",
        answer: "In Costa Rica, a USD 200,000 property registered in your personal name qualifies you for the Inversionista residency visa, with a minimum one day per year in-country to maintain status. In Bali, buying property does not directly trigger a visa. Options include Indonesia's Second Home Visa (backed by a USD 130,000 deposit in an Indonesian state bank, not a property purchase) or an investor KITAS by directing a PT PMA company.",
      },
      {
        question: "How do transaction costs compare when buying in Costa Rica vs Bali?",
        answer: "In Costa Rica, buyer-side costs run roughly 3 to 5% of the purchase price, covering transfer stamps, registration, and notary fees. In Bali, all-in purchase costs typically reach 10 to 12% when adding BPHTB acquisition duty of 5%, the seller's PPh of 2.5%, and legal or notary fees. Annual property tax in Costa Rica is 0.25% of assessed value; in Bali, the equivalent PBB tax is typically 0.1 to 0.5% of the government-assessed value (NJOP).",
      },
    ],
    publishedAt: "2026-09-24",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/costa-rica-guanacaste-coast-aerial.webp",
    gallery: [
      {
        url: "/blog/costa-rica-manuel-antonio-coast-aerial.webp",
        alt: "Aerial view of Manuel Antonio National Park in Costa Rica showing forested peninsulas, white sand beaches, and vivid blue Pacific Ocean waters, representing the Costa Rica coastal property market",
        credit: "Costa Rica Drone Tours / Pexels",
        sourceUrl: "https://www.pexels.com/photo/13501101/",
      },
      {
        url: "/blog/costa-rica-la-fortuna-rainforest.webp",
        alt: "Aerial view of La Fortuna Waterfall plunging through dense Costa Rica rainforest canopy, representing the tropical natural environment that makes Costa Rica an attractive property investment destination",
        credit: "Edgar Arroyo / Pexels",
        sourceUrl: "https://www.pexels.com/photo/16863800/",
      },
    ],
    citations: [
      {
        label: "Global Property Guide: Gross Rental Yields in Costa Rica - national average 7.63% in Q2 2026, tourist zone beach towns 8-12% (Guanacaste, Tamarindo, Jaco); occupancy in beach towns averages 45-55% annually (Tier 2 cross-country yield database widely cited by international property media)",
        url: "https://www.globalpropertyguide.com/latin-america/costa-rica/rental-yields",
      },
      {
        label: "Global Property Guide: Property Taxes, Fees and Costs in Costa Rica - buyer-side transaction costs roughly 3-5%, annual municipal property tax 0.25% of assessed value, non-resident rental income taxed at 15% of gross (simplified capital income regime)",
        url: "https://www.globalpropertyguide.com/latin-america/costa-rica/taxes-and-costs",
      },
      {
        label: "Farmstead Collection / Pacific Properties: Costa Rica Investor Residency - Inversionista visa minimum investment reverted to USD 200,000 for applications after July 14 2026; property must be registered in applicant's personal name in the Registro Nacional (Tier 3 - corroborated by multiple Costa Rica real estate sources)",
        url: "https://farmsteadcollection.com/costa-rica-investor-residency-real-estate/",
      },
      {
        label: "Ley 6043 / Zona Maritimo Terrestre: Costa Rica Maritime Zone Law - seaward 50m public zone inalienable, next 150m available only by municipal concession; foreigners without 5 years residency cannot hold concession shares under Article 47 (Tier 1: Costa Rican legislation)",
        url: "https://osalandoffice.com/costa-rica-property-laws-guide-2026/",
      },
    ],
  },
  {
    slug: "us-tax-reporting-bali-rental-income",
    title: "Reporting Bali Rental Income on Your US Tax Return",
    category: "investment",
    imageUrl: null,
    sortOrder: 93,
    metaDescription: "US citizens with Bali rental income report it on Schedule E of Form 1040, claim a foreign tax credit on Form 1116, and may need to file an FBAR. Here is what to report.",
    body: `<p>If you are a US citizen or green card holder with rental income from a Bali property, you report it on Schedule E of Form 1040 every year, regardless of whether the money stays in Indonesia. The IRS taxes worldwide income, and foreign rental property is no exception.</p><p>Rental receipts and deductible expenses go on Schedule E in US dollars, converted using the IRS-approved annual average exchange rate or the spot rate on each payment date. Allowable deductions include property management fees, insurance, and repairs. One difference from US property: the IRS requires foreign residential rental property to be depreciated over 30 years rather than the 27.5 years that applies to US rentals.</p><p>Indonesia withholds a final tax on rental income: 20% of gross receipts for non-resident individuals under Article 26 of the Income Tax Law (PPh), and 10% of gross receipts for property held through a <a href="/blog/pt-pma-setup-bali-property">PT PMA company</a>. Under the 1988 US-Indonesia income tax treaty, that Indonesian tax is creditable. You claim it on Form 1116, which reduces your US liability dollar for dollar up to the credit limit. In practice this prevents most dual-resident investors from paying full tax twice on the same income.</p><p>Beyond the 1040, there are two disclosure forms you should know. If the combined balance of your Indonesian bank accounts or PT PMA accounts exceeded $10,000 at any point during the calendar year, you must file FinCEN Form 114 (the FBAR) by April 15, with an automatic extension to October 15. If specified foreign financial assets exceeded $50,000 at year-end or $75,000 at any point during the year (thresholds double for married couples filing jointly), you also attach Form 8938 to your 1040 under FATCA.</p><p>A US person who owns 50% or more of a PT PMA's shares may additionally be dealing with a Controlled Foreign Corporation under Subpart F. That triggers a Form 5471 filing requirement and may require you to include certain passive income in gross income each year before any dividend is paid. The interaction between Indonesian and US tax rules at this level is genuinely complex, and the cost of a CPA who specializes in international tax compliance is usually worth it. This article is general information only and is not financial or tax advice.</p>`,
    venues: [],
    faq: [
      {
        question: "Do I need to file an FBAR for my Bali PT PMA bank account?",
        answer: "Yes, if the combined balance of your Bali PT PMA account and any other foreign financial accounts exceeded $10,000 at any single point during the calendar year, you must file FinCEN Form 114 (the FBAR) by April 15, with an automatic extension to October 15. An Indonesian PT PMA corporate bank account counts as a foreign financial account under Bank Secrecy Act rules. Penalties for non-filing can reach $16,536 per violation (2025 IRS figure) for non-willful failures.",
      },
      {
        question: "Can I claim a US foreign tax credit for Indonesian withholding tax on my Bali rental income?",
        answer: "Yes. Under the 1988 US-Indonesia income tax treaty, Indonesian withholding tax paid on Bali rental income is creditable against your US tax liability. You claim it on Form 1116 of your 1040. The credit is limited to the lower of the foreign tax paid or the US tax otherwise due on that income, so it reduces but may not fully eliminate US tax if your US rate is higher. Keep records of the Indonesian PPh withheld each year as evidence for Form 1116.",
      },
      {
        question: "How do I report income from a Bali PT PMA on my US tax return?",
        answer: "A US person who owns 50% or more of a PT PMA is likely a US shareholder of a Controlled Foreign Corporation. That requires filing Form 5471 with your annual 1040 and may require you to include Subpart F passive income (such as rental income earned by the company) in your gross income each year, even before the PT PMA pays a dividend. A PT PMA that primarily earns rental income will often generate Subpart F passive income. Seek advice from a CPA experienced in international tax before finalizing your ownership structure.",
      },
    ],
    publishedAt: "2026-09-26",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/us-tax-1040-form-filing-bali-rental.webp",
    gallery: [
      {
        url: "/blog/us-tax-schedule-e-foreign-rental-income.webp",
        alt: "Two copies of IRS Form 1040 US Individual Income Tax Return laid on a green surface with pencils and paperclips, representing the Schedule E foreign rental income reporting requirement for Bali property owners",
        credit: "Nataliya Vaitkevich / Pexels",
        sourceUrl: "https://www.pexels.com/photo/tax-documents-on-the-table-6863190/",
      },
      {
        url: "/blog/us-expat-tax-reporting-income-documents.webp",
        alt: "Accountant reviewing US dollar banknotes and financial report spreadsheets with a calculator and laptop, representing the process of calculating and reporting foreign rental income on a US tax return",
        credit: "Tima Miroshnichenko / Pexels",
        sourceUrl: "https://www.pexels.com/photo/an-accountant-s-workspace-6694492/",
      },
    ],
    citations: [
      {
        label: "IRS 2025 Instructions for Schedule E (Form 1040) - foreign rental property reported on Schedule E in USD; 30-year MACRS depreciation for foreign residential rental property; deductible expenses include management fees, insurance, and repairs (Tier 1)",
        url: "https://www.irs.gov/instructions/i1040se",
      },
      {
        label: "IRS Form 8938 (FATCA) - Statement of Specified Foreign Financial Assets; filing thresholds $50,000 at year-end / $75,000 at any time for single filers, doubled for married filing jointly; attached to annual 1040 (Tier 1)",
        url: "https://www.irs.gov/forms-pubs/about-form-8938",
      },
      {
        label: "FinCEN / IRS - Foreign Bank Account Report (FBAR, FinCEN Form 114): file if foreign accounts exceeded $10,000 aggregate at any point during the calendar year; due April 15 with automatic extension to October 15 (Tier 1)",
        url: "https://www.irs.gov/newsroom/details-on-reporting-foreign-bank-and-financial-accounts",
      },
      {
        label: "Greenback Tax Services - Reporting Rental Income from Foreign Property: IRS worldwide income requirement, Schedule E filing, Form 1116 foreign tax credit for taxes paid to Indonesia, 30-year depreciation for foreign property (Tier 2 established expat tax firm)",
        url: "https://www.greenbacktaxservices.com/knowledge-center/report-rental-income-foreign-property/",
      },
      {
        label: "US-Indonesia Income Tax Treaty (1988, as amended) - Article on foreign tax credit and relief from double taxation for US citizens earning Indonesian-source income including rental income (Tier 1: IRS treaty documents)",
        url: "https://www.irs.gov/businesses/international-businesses/indonesia-tax-treaty-documents",
      },
    ],
  },
  {
    slug: "bali-vs-cambodia-property-investment",
    title: "Bali vs Cambodia Property for Foreign Investors",
    category: "investment",
    imageUrl: null,
    sortOrder: 94,
    metaDescription: "Bali vs Cambodia property for foreigners: Cambodia offers strata-title condo ownership; Bali offers higher villa yields via leasehold or PT PMA. Here is how they compare.",
    body: `<p>Bali and Cambodia both attract foreign buyers, but the ownership structures and market dynamics are quite different. In Cambodia, foreigners can hold a strata title to a condominium unit outright under the 2010 Foreign Ownership Law, buying a unit above the ground floor in a building where foreigners collectively own no more than 70 percent of units. In Bali, direct freehold ownership is not available to foreigners. The standard routes are a registered leasehold or holding property through a <a href="/blog/pt-pma-setup-bali-property" >PT PMA</a> (foreign-owned company).</p><p>On yield, Bali's established villa market in areas like <a href="/blog/canggu-vs-tabanan-property-investment" >Canggu and Tabanan</a> has delivered gross rental yields in the 8 to 12 percent range for well-managed properties, though outcomes vary and past performance is not a guarantee of future returns. In Cambodia, <a href="https://ips-cambodia.com/cambodia-real-estate-investment-for-foreign-buyers-2026/" data-external="true">IPS Cambodia</a> reports gross yields in Phnom Penh's prime BKK1 district running 7 to 8 percent for modern condominiums, with Siem Reap averaging 5 to 7 percent and subject to sharp seasonal swings tied to Angkor Wat tourism. This article is general information, not financial advice.</p><p>Purchase costs differ too. Cambodia charges a 4 percent stamp duty on the transaction value, with no foreigner surcharge. From January 2026, Cambodia also applies a flat 20 percent capital gains tax on real estate sale gains, a rule introduced by Sub-Decree No. 72 (2021) and fully extended to residential property in 2026. Bali buyers face a 5 percent transfer tax (BPHTB) on the purchase side and a 2.5 percent final income tax on the seller's gross proceeds. There is currently no separate capital gains tax for foreigners selling a leasehold assignment in Indonesia.</p><p>Cambodia's market has a more frontier character. Phnom Penh's condominium sector has matured, but the coastal city of Sihanoukville experienced a severe boom-bust cycle between 2017 and 2020 tied to casino investment that collapsed, wiping out many foreign buyers. The Siem Reap market depends almost entirely on Angkor Wat tourism, which has not fully recovered to its 2019 peak of 2.2 million international arrivals. Bali's tourism base is more diversified across luxury travel, wellness, surf, and cultural tourism, and international visitor numbers recovered strongly after 2022.</p><p>For a US or UAE investor who wants a short-term rental villa with established management, Bali's market is more liquid and the infrastructure is more tested. Cambodia suits a buyer who wants simpler outright condo ownership, is comfortable with a frontier market, and targets Phnom Penh's expatriate rental pool rather than leisure tourism income. Legal advice from a licensed Indonesian or Cambodian lawyer is essential before committing to either market.</p>`,
    venues: [],
    faq: [
      {
        question: "Can foreigners own property in Cambodia the same way as in Bali?",
        answer: "Not exactly. In Cambodia, foreigners can hold a strata title to a condominium unit outright on the first floor or above, as long as foreigners collectively own no more than 70 percent of the units in that building. This is a form of direct ownership that is not available in Bali, where foreigners must use a leasehold or a PT PMA company structure. In both countries, foreigners cannot own freehold land directly.",
      },
      {
        question: "Are Bali or Cambodia rental yields higher for villa investors?",
        answer: "Bali's established villa market has delivered gross yields in the 8 to 12 percent range in well-located areas like Canggu and Tabanan, though results vary widely by property and management quality. Cambodia's Phnom Penh condo market runs roughly 7 to 8 percent gross in prime districts. Siem Reap yields are lower at 5 to 7 percent and seasonal. Neither market guarantees returns. This is general information, not financial advice.",
      },
      {
        question: "How does buying property in Cambodia differ from buying in Bali?",
        answer: "The main difference is the ownership vehicle. In Cambodia, you can buy a condominium unit with a strata title in your own name, paying a 4 percent stamp duty with no foreigner surcharge. A 20 percent capital gains tax on sale applies from January 2026. In Bali, foreigners typically sign a leasehold or set up a PT PMA to hold the property, paying a 5 percent transfer tax as buyer. Bali's resale market is dominated by villas rather than condominiums, and the tourism market is more established.",
      },
    ],
    publishedAt: "2026-09-27",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/phnom-penh-skyline-aerial.webp",
    gallery: [
      {
        url: "/blog/angkor-wat-siem-reap-cambodia.webp",
        alt: "Angkor Wat temple complex in Siem Reap, Cambodia, the country's main tourism draw and the primary driver of rental demand in the Siem Reap property market",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/angkor-wat-temple-under-clear-blue-sky-37251709/",
      },
      {
        url: "/blog/phnom-penh-independence-monument-night.webp",
        alt: "Aerial night view of Phnom Penh, Cambodia, showing the illuminated Independence Monument, the Tonle Sap and Mekong rivers, and modern high-rise development including The Peak tower, illustrating the city's growing real estate market",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/aerial-view-of-phnom-penh-cambodia-at-twilight-19063351/",
      },
    ],
    citations: [
      {
        label: "Cambodia Law on Foreign Property Ownership (2010) - foreigners may hold strata title to condominium units on floors above ground level, with foreigners capped at 70% of units per building (Tier 1: Cambodian legislation explained via realestate.com.kh)",
        url: "https://www.realestate.com.kh/investment-guide/foreign-property-ownership-mechanisms/",
      },
      {
        label: "IPS Cambodia Real Estate Investment Guide 2026 - Phnom Penh gross rental yields 7-8% in prime districts; Cambodia average gross yield approximately 7.68% (Q3 2025) (Tier 2: established Cambodia real estate agency)",
        url: "https://ips-cambodia.com/cambodia-real-estate-investment-for-foreign-buyers-2026/",
      },
      {
        label: "Khmer Times - Cambodia Property Taxes 2025: 4% stamp duty on property transfers, no foreigner surcharge; capital gains tax of 20% extended to real estate transactions from January 2026 (Tier 3: corroborated by PWC Cambodia tax summaries)",
        url: "https://www.khmertimeskh.com/501645163/cambodian-property-taxes-in-2025-what-you-need-to-know-when-buying/",
      },
      {
        label: "PwC Worldwide Tax Summaries - Cambodia: capital gains tax rate 20% flat; real estate transactions included from January 2026 under Sub-Decree No. 72 (Tier 1: major professional services firm Cambodia tax reference)",
        url: "https://taxsummaries.pwc.com/cambodia/corporate/other-taxes",
      },
    ],
  },
  {
    slug: "negotiate-off-plan-bali-villa-price",
    title: "How to Negotiate an Off-Plan Bali Villa Price",
    category: "investment",
    imageUrl: null,
    sortOrder: 95,
    metaDescription: "Off-plan Bali villas launch at 10 to 25% below completed value. Learn how foreign buyers negotiate price, payment terms, and key contract clauses to get the best deal.",
    body: `<p>Off-plan Bali villas are typically priced 10 to 25 percent below their expected completed-market value, and that gap is largest at launch when the developer needs early buyers to fund construction. Buying in Phase 1, before unit prices step up at each sales milestone, is the single highest-leverage move available to a foreign buyer.</p><p>Beyond timing, a cash offer creates meaningful room to negotiate. A buyer who confirms full payment at contract signing, rather than spreading payments across a milestone schedule, can typically unlock an additional 4 to 9 percent off the installment-tier price. If you are buying two or more units in the same project, you can often apply the cash-tier discount across all units, because developers favour bundles for the revenue certainty they deliver.</p><p>Price is not the only thing worth negotiating. The PPJB (the binding sale agreement) is usually drafted to protect the developer, so have a licensed Indonesian property lawyer review and strengthen it before you sign. Key clauses to push for: milestone-linked payments tied to verified construction progress rather than calendar dates; a completion date with a late-delivery penalty (a 3 to 6 month grace period before penalties accrue is the professional-market baseline); a defect liability period post-handover; and a 5 to 10 percent retention withheld at handover until the developer resolves any issues found on inspection.</p><p>Foreign buyers sometimes attract higher asking prices because agents assume a larger budget or less local knowledge. Before approaching a developer, compare current listings from established agencies such as <a href="https://www.exotiqproperty.com/off-plan-property-for-sale/bali" data-external="true">Exotiq Property</a> or <a href="https://www.thebalihomes.com/buy-off-plan-villa-in-bali" data-external="true">The Bali Homes</a> to anchor your expectations. Arriving with independent research makes you a harder buyer to test on price.</p><p>A buyer's agent who specialises in Bali off-plan can run the competitive comparison and handle negotiation on your behalf, which is useful if you are buying remotely. Whichever route you take, get the agreed price, payment schedule, and all contractual protections in writing before any funds move. Outcomes vary by project, location, and market timing. Nothing in this article is financial advice.</p>`,
    venues: [],
    faq: [
      {
        question: "How much discount can you negotiate on an off-plan Bali villa at launch?",
        answer: "Off-plan Bali villas typically launch at 10 to 25 percent below their expected completed-market value. Early Phase 1 buyers capture the largest discount, as developers raise prices at each sales milestone to reflect construction progress. A cash buyer can negotiate a further 4 to 9 percent off the installment-tier price. Results vary by project, developer, and market timing, so compare current listings before making an offer.",
      },
      {
        question: "What is the best time to buy off-plan in Bali for the lowest price?",
        answer: "The best time is at or before the official launch of Phase 1, when the developer prices units below expected completion value to attract early buyers who help fund construction. In some cases a pre-launch preview offers an additional discount before units are publicly listed. Prices typically step up at each sales milestone, so buyers who wait for later phases pay progressively more.",
      },
      {
        question: "What negotiating tactics work with Bali property developers?",
        answer: "Offering cash upfront rather than a milestone-linked installment plan is one of the strongest tactics, because developers value the revenue certainty and typically offer a cash-tier discount of 4 to 9 percent. Buying two or more units in the same project can also unlock better pricing. Do independent market research before negotiating. Ask a licensed Indonesian property lawyer to review the PPJB and push for stronger buyer protections on delivery timelines and defect liability.",
      },
    ],
    publishedAt: "2026-09-29",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/bali-off-plan-construction-site-aerial-developer.webp",
    gallery: [
      {
        url: "/blog/off-plan-developer-agents-site-review.webp",
        alt: "Two real estate agents in hard hats reviewing architectural plans outside a modern building under construction, representing the developer site evaluation process for an off-plan Bali villa purchase",
        credit: "Pavel Danilyuk / Pexels",
        sourceUrl: "https://www.pexels.com/photo/people-sitting-at-the-table-7937743/",
      },
      {
        url: "/blog/off-plan-negotiation-blueprints-contract-review.webp",
        alt: "Overhead view of architectural blueprints laid out alongside a property contract and pen on grass, representing the negotiation of an off-plan Bali villa agreement including price, payment milestones, and delivery terms",
        credit: "Thirdman / Pexels",
        sourceUrl: "https://www.pexels.com/photo/contract-on-clipboard-and-blueprints-8470830/",
      },
    ],
    citations: [
      {
        label: "Exotiq Property - Buying Off-Plan Property in Bali 2026: typical off-plan launch discounts, payment plan structures, contract protections, and developer selection guidance (Tier 2: established Bali real estate agency)",
        url: "https://www.exotiqproperty.com/blog/buying-off-plan-property-in-bali",
      },
      {
        label: "InvestLandBali - Off-Plan Properties in Bali 2026: off-plan pricing typically 10 to 30% below completed market value, milestone-linked payment schedules, and early-bird buyer advantages (Tier 2: established Bali property agency)",
        url: "https://investlandbali.com/off-plan-properties-in-bali/",
      },
      {
        label: "Anteyac - Cash vs Financed Bali Buyer: Who Gets the Discount: cash buyers save 4 to 9% off installment-tier pricing; multi-unit bundling and peer-referral discounts; payment plan structures from booking deposit to handover (Tier 2: Bali property buyer advisory)",
        url: "https://anteyac.com/en/blog/bali-villa-cash-vs-financed-buyer-discount-leverage-foreign-buyers",
      },
      {
        label: "The Bali Homes - Buy Off-Plan Villa in Bali: off-plan acquisitions priced 10 to 30% below market value; construction-linked payment plans; due diligence on developer track record and land title (Tier 2: established Bali property agency)",
        url: "https://www.thebalihomes.com/buy-off-plan-villa-in-bali",
      },
    ],
  },
  {
    slug: "nusa-penida-vs-bali-mainland-property",
    title: "Nusa Penida vs Bali Mainland Property: Worth Buying?",
    category: "location",
    imageUrl: null,
    sortOrder: 96,
    metaDescription: "Nusa Penida land costs 30 to 40% less than Canggu with gross villa yields of 8 to 14%. What US and UAE buyers need to know before choosing the island.",
    body: `<p>Nusa Penida follows the same foreign ownership rules as Bali mainland: foreigners hold property through leasehold or a PT PMA company, and Hak Milik freehold stays off-limits to non-Indonesians. The island falls under Klungkung Regency, so the same Indonesian land law applies as in Canggu or Tabanan, including the requirement to engage a licensed notary (PPAT) for any title transfer.</p><p>Entry prices are the headline advantage. Land on Nusa Penida runs roughly $8,000 to $30,000 per 100 m2 depending on location and sea view, against $53,000 to $80,000 per 100 m2 in Canggu. Gross rental yields for well-managed villas are quoted at 8 to 14% by agencies active on the island, ahead of the 6 to 10% typical in Canggu and Seminyak. International visitor demand for Kelingking Beach, Crystal Bay, and Broken Beach drives occupancy for on-island stays, not just day trips from the mainland. Net returns after management fees, Indonesian income tax withholding, and maintenance will be lower than gross figures suggest. Nothing in this article is financial advice.</p><p>The crossing to the mainland is a 30-minute fast-boat ride from <a href="https://www.nowbali.co.id/new-sanur-harbour-2022/" data-external="true">Sanur port</a>, which opened a purpose-built pier and air-conditioned terminal in November 2022. Multiple operators run year-round daily services. Nusa Penida has no commercial airport and no road link to Bali, so all building materials, appliances, and furnishings cross by boat. That typically pushes construction costs 15 to 25% above an equivalent mainland build, narrowing the land-price saving.</p><p>Zoning and due diligence require more care than on the mainland. The island falls within a marine protected area, with coastal setback rules restricting permanent structures within 30 to 100 meters of the high-tide line. Enforcement tightened in 2025, when a development at Kelingking was ordered demolished after environmental and zoning violations. Land boundaries are also less well-mapped than in Badung or Tabanan, and local legal and agency infrastructure is thinner. The lower entry price is genuine, but so is the added complexity. For most US or Dubai-based buyers, Nusa Penida makes more sense after gaining experience with a mainland Indonesian property transaction and building a trusted local legal team first.</p>`,
    venues: [],
    faq: [
      {
        question: "Can foreigners buy property on Nusa Penida the same way as Bali?",
        answer: "Yes. Nusa Penida falls under Klungkung Regency and is subject to the same Indonesian land law as the rest of Bali. Foreigners hold property through a leasehold title or via a PT PMA company with Hak Guna Bangunan. Freehold (Hak Milik) is reserved for Indonesian citizens, the same as on the mainland. The same due diligence steps apply: verify the land certificate, confirm zoning, and engage a licensed PPAT notary.",
      },
      {
        question: "Are Nusa Penida rental yields higher than Bali mainland areas?",
        answer: "Agencies active on the island quote gross yields of 8 to 14% for well-managed villas, ahead of the 6 to 10% typical in Canggu and Seminyak. The premium reflects strong international visitor demand for Kelingking Beach, Crystal Bay, and Broken Beach. Net returns after management fees, Indonesian income tax withholding, and maintenance will be considerably lower. Yields vary by property, location, and management quality. Nothing here is financial advice.",
      },
      {
        question: "What infrastructure and access challenges exist for Nusa Penida property?",
        answer: "Nusa Penida has no road connection to Bali and no commercial airport. All access is by fast boat, a 30-minute crossing from Sanur with multiple daily departures. Building materials, appliances, and furnishings all travel by boat, which typically adds 15 to 25% to construction and renovation costs versus equivalent mainland projects. Healthcare, international schools, and large retail are limited on the island, making it more suitable as a rental investment than as a primary family residence.",
      },
    ],
    publishedAt: "2026-10-01",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/nusa-penida-kelingking-beach-aerial.webp",
    gallery: [
      {
        url: "/blog/nusa-penida-island-cliffs-turquoise-water.webp",
        alt: "Aerial view of the iconic T-rex shaped Kelingking Beach peninsula on Nusa Penida showing dramatic limestone cliffs dropping into turquoise ocean waters, one of Indonesia's most photographed coastal formations and a key driver of short-term rental demand on the island",
        credit: "Kai / Pexels",
        sourceUrl: "https://www.pexels.com/photo/stunning-aerial-view-of-nusa-penida-island-coast-29215600/",
      },
      {
        url: "/blog/nusa-penida-natural-arch-ocean.webp",
        alt: "Natural rock arch at Broken Beach on Nusa Penida framed by dry coastal vegetation and calm ocean water, illustrating the island's distinctive geological formations that attract international visitors and support villa rental occupancy year-round",
        credit: "Max Ravier / Pexels",
        sourceUrl: "https://www.pexels.com/photo/nusa-penida-island-2253813/",
      },
    ],
    citations: [
      {
        label: "ILA Global Consulting - How to Invest in Nusa Penida (2025 Legal Guide): foreign ownership via leasehold or PT PMA; same Indonesian land law under Klungkung Regency; zoning and title due diligence requirements (Tier 2: established Bali legal and company-setup firm)",
        url: "https://ilaglobalconsulting.com/how-to-invest-in-nusa-penida/",
      },
      {
        label: "Magnum Estate - Bali Property Prices 2026: Canggu land IDR 9 to 14 million per m2 (~$53,000 to $80,000 per 100 m2); Nusa Penida land 30 to 40% lower than Canggu and Seminyak; island gross yields 8 to 14% (Tier 2: established Bali property agency)",
        url: "https://magnumestate.com/blog/bali-property-prices-2026",
      },
      {
        label: "NOW! Bali - New Sanur Harbour November 2022: purpose-built pier and air-conditioned terminal improving fast-boat access to Nusa Penida; 30-minute crossing from Sanur (Tier 3: major Bali lifestyle publication)",
        url: "https://www.nowbali.co.id/new-sanur-harbour-2022/",
      },
      {
        label: "Villa Bali Sale - Nusa Penida Glass Elevator Cancelled 2026: 2025 zoning enforcement at Kelingking Beach; coastal setback and environmental violation orders; tightening regulations for island developments (Tier 3: Bali real estate publication)",
        url: "https://www.villabalisale.com/blog/nusa-penida-glass-elevator-cancelled-2026",
      },
    ],
  },
  {
    slug: "bali-leasehold-landowner-dies-what-happens",
    title: "What Happens to Your Bali Leasehold if the Landowner Dies?",
    category: "investment",
    imageUrl: null,
    sortOrder: 97,
    metaDescription: "Your Bali leasehold survives the landowner's death, but only if the contract includes a succession clause binding heirs. Here is what foreign buyers must know.",
    body: `<p>Your Bali leasehold survives the death of the Indonesian landowner. Under <a href="https://www.bkpm.go.id/en/regulation/detail/akta/3" data-external="true">UUPA No. 5/1960</a> (Indonesia's Agrarian Law), the landowner's heirs inherit both the land and all existing contractual obligations, including the lease. The critical point is that Hak Sewa (leasehold right) is a private contractual agreement, not a registered title at the BPN land registry, so the quality of your contract determines how easily that right is enforced against heirs who may not share the original owner's goodwill.</p><p>The most common failure point is a lease that says nothing about succession. If the landowner dies and leaves multiple heirs, each inherits a fractional claim on the land under Indonesian inheritance law. A well-drafted lease prevents that situation from becoming your problem. The contract must include an explicit clause binding the landowner's ahli waris (heirs) and any successor-in-title, stating that the lease terms continue unchanged regardless of ownership transfer through death or sale. Without that language, enforcing the lease against reluctant heirs may require a civil court process, which is slow and uncertain in Indonesia.</p><p>Notarization strengthens that protection significantly. A lease authenticated before a licensed PPAT notary is a binding civil instrument under the Indonesian Civil Code (KUHPerdata). A private handshake agreement is still contractually valid, but much easier for heirs to dispute or ignore in practice. If the landowner is elderly or the land is held by a family group, ask your Indonesian lawyer to identify the likely heirs now and obtain their written acknowledgment of the lease before you sign. That step costs little and eliminates the negotiation problem at the source.</p><p>For US and UAE investors accustomed to registered title systems, the distinction matters. In the US and in Dubai, a buyer's registered interest survives ownership changes at the government land registry level. A Bali Hak Sewa rests on contract law alone. Two alternatives offer more registered protection: <a href="/blog/hak-pakai-bali-foreign-buyers">Hak Pakai</a>, which is registered at BPN and binds successors through the land registry rather than just through a private contract (though it requires a KITAS or KITAP visa), or a <a href="/blog/pt-pma-setup-bali-property">PT PMA structure</a>, where the company holds the land and continuity depends on corporate law rather than the landowner's lifespan.</p><p>Returns on Bali property vary by location, management, and market conditions. Nothing in this article is financial or legal advice. Engage a licensed Indonesian property lawyer and a PPAT notary to review any lease before signing.</p>`,
    venues: [],
    faq: [
      {
        question: "Does a Bali leasehold survive the death of the landowner?",
        answer: "Yes. Under UUPA No. 5/1960, the landowner's heirs inherit both the land and all contractual obligations attached to it, including an existing lease. The lease does not end automatically when the owner dies. However, enforcement depends on the quality of the contract: a properly notarized lease with an explicit succession clause binding the heirs is far easier to enforce than an informal written agreement that says nothing about what happens on death.",
      },
      {
        question: "How should a Bali leasehold contract be worded to protect a buyer if the landowner dies?",
        answer: "The lease should include a clause stating that all terms are binding on the landowner's ahli waris (heirs) and any successor-in-title, whether ownership transfers through death or sale. It should also state that heirs cannot terminate the lease early or demand renegotiation of terms. Where possible, ask the landowner's likely heirs to sign a written acknowledgment of the lease at the time of the original agreement. This pre-emptive step is far simpler than pursuing enforcement through an Indonesian civil court after the fact.",
      },
      {
        question: "Can a Bali landowner's heirs cancel a leasehold early?",
        answer: "Not legally, provided the contract is properly structured. A notarized lease with a succession clause binds heirs to honor the remaining term. They cannot unilaterally cancel it or raise the rent. In practice, a dispute may arise if multiple heirs disagree among themselves or if the contract is poorly documented. A legitimate heir who refuses to honor a valid notarized lease can be sued for damages under Indonesian civil law, but litigation is slow. The far better approach is prevention: get a well-drafted contract and, where practical, written heir acknowledgment before you sign.",
      },
      {
        question: "Is there a safer alternative to leasehold if I am worried about the landowner's death?",
        answer: "Two alternatives offer stronger title continuity. Hak Pakai (Right to Use) is registered at the BPN land registry and binds successors through the government record rather than a private contract, though foreigners need a KITAS or KITAP residence permit to hold it. A PT PMA company structure is the other route: the company holds a Hak Guna Bangunan title and ownership of the company, rather than the underlying land title, is what changes hands. Neither route eliminates all risk, but both provide protections that a simple leasehold agreement does not.",
      },
    ],
    publishedAt: "2026-10-02",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/leasehold-succession-contract-signing-notary.webp",
    gallery: [
      {
        url: "/blog/law-firm-justice-scales-lease-legal.webp",
        alt: "Lady Justice bronze statue on a lawyer's desk alongside property lease documents and legal files, representing the Indonesian civil law framework that governs leasehold obligations when a Bali landowner dies",
        credit: "Sora Shimazaki / Pexels",
        sourceUrl: "https://www.pexels.com/photo/lady-justice-on-table-7876093/",
      },
      {
        url: "/blog/lease-legal-consultation-clause-review.webp",
        alt: "Property lawyer pointing to a specific clause in a leasehold contract document during a consultation with a client at a formal boardroom table, illustrating the review of succession clauses that bind a Bali landowner's heirs to honor the lease term",
        credit: "August de Richelieu / Pexels",
        sourceUrl: "https://www.pexels.com/photo/man-in-gray-jacket-reviewing-document-8729814/",
      },
    ],
    citations: [
      {
        label: "UUPA No. 5/1960 (Indonesian Agrarian Law) Articles 44-45: legal foundation for Hak Sewa (leasehold right); who may hold leasehold; that the right is contractual, not a registered BPN title (Tier 1: Indonesian government primary legislation)",
        url: "https://www.bkpm.go.id/en/regulation/detail/akta/3",
      },
      {
        label: "ILA Global Consulting - How to Buy Property in Bali (2025 Legal Guide): leasehold notarization requirements; succession clause best practice for foreign buyers; PPAT role in authenticating lease agreements binding on heirs (Tier 2: established Bali legal and company-setup firm)",
        url: "https://ilaglobalconsulting.com/how-to-buy-property-in-bali/",
      },
      {
        label: "Emerhub - Comprehensive Guide to Building a Leasehold Villa in Bali: PPAT notarization of leasehold contracts; contractual obligations binding on landowner's heirs; Hak Pakai as a registered-title alternative for long-term foreign residents (Tier 2: established Indonesia company-setup and legal advisory firm)",
        url: "https://emerhub.com/bali/comprehensive-guide-to-building-a-leasehold-villa-in-bali/",
      },
    ],
  },
  {
    slug: "bali-property-vs-reit-passive-income",
    title: "Bali Property vs REITs: Which Builds More Passive Income?",
    category: "investment",
    imageUrl: null,
    sortOrder: 98,
    metaDescription: "Bali rental villas can yield 6 to 11 percent gross versus roughly 4 percent for US REIT ETFs, but the tax and liquidity gap matters. Here is how to compare.",
    body: `<p>For a US investor comparing passive income options, a Bali rental villa and a US REIT ETF differ on yield, tax, and liquidity. Bali villas in managed rental programs currently post gross yields of 6 to 11 percent depending on location and operator, while the <a href="https://www.reit.com" data-external="true">FTSE Nareit All Equity REITs index</a> delivered a 10-year annualized total return of roughly 6.5 percent through mid-2026, income and price appreciation combined.</p><p>The tax gap is often the bigger story. US REIT dividends are taxed as ordinary income at up to 37 to 39.6 percent at the federal level (the Section 199A deduction can reduce the effective top rate to about 29.6 percent, plus a potential 3.8 percent net investment income surtax). Indonesian rental income paid to a foreign non-resident owner carries a flat 10 percent final withholding tax. US investors owe US tax on global income but can generally claim a foreign tax credit for the Indonesian tax already paid, reducing the combined burden. UAE-based investors pay no personal income tax in the UAE on top of the Indonesian withholding.</p><p>Liquidity is where REITs win clearly. You can sell a REIT ETF on any trading day within seconds. Selling a Bali leasehold or <a href="/blog/pt-pma-setup-bali-property">PT PMA structure</a> typically takes 6 to 18 months, involves a 2.5 percent PPh Final seller tax on the gross transaction value, and requires coordinating with a local Indonesian notary and legal team. Annual villa management fees run roughly 20 to 30 percent of rental revenue for professionally managed properties in Canggu or Tabanan.</p><p>Capital appreciation can tilt the comparison. Bali land prices in active corridors have risen at roughly 7 to 15 percent per year on average in recent years, with emerging areas near Tabanan and Seseh showing around 10 to 20 percent gains since 2022. US REITs averaged around 6.5 percent annualized total returns over the past decade. A well-located, well-managed Bali villa can deliver combined income and capital return that exceeds a broad REIT index, but the range is wide and outcomes depend heavily on management quality, lease structure, and local market timing.</p><p>Neither route guarantees the figures cited here. This is not financial or legal advice. Consult a qualified adviser before making any investment decision.</p>`,
    venues: [],
    faq: [
      {
        question: "How do Bali villa yields compare to US REIT dividend yields?",
        answer: "US equity REITs averaged a dividend yield of roughly 4 percent in 2026 according to NAREIT data, with popular ETFs like Vanguard VNQ yielding around 3.5 to 3.7 percent. Bali rental villas in managed programs post gross yields of 6 to 11 percent, with net yields after management fees, Indonesian income tax, and vacancy typically landing between 5 and 8 percent in Canggu and 4 to 7 percent in emerging areas like Tabanan. These are ranges from current market reports, not guarantees.",
      },
      {
        question: "What tax does a US investor pay on Bali rental income versus REIT dividends?",
        answer: "Indonesian rental income paid to a foreign non-resident is subject to a flat 10 percent final withholding tax at source. US investors must also report the income on their US federal return but can claim a foreign tax credit for the Indonesian tax already paid. By contrast, US REIT dividends are taxed as ordinary income at up to 37 to 39.6 percent federally, though the Section 199A deduction can reduce the effective top rate to roughly 29.6 percent. UAE-based investors pay no personal income tax in the UAE on top of the Indonesian withholding.",
      },
      {
        question: "How liquid is a Bali property investment versus a US REIT?",
        answer: "A REIT ETF trades on US exchanges and can be sold within seconds on any market day. A Bali villa or leasehold typically takes 6 to 18 months to sell, requires a licensed PPAT notary and local legal team, and the seller pays a 2.5 percent PPh Final tax on the gross transaction value. For investors who may need capital within a short window, that illiquidity is a material risk to factor in.",
      },
      {
        question: "Is Bali property a better inflation hedge than a US REIT?",
        answer: "Bali land prices in active corridors have risen at roughly 7 to 15 percent annually in recent years, potentially ahead of both US inflation and REIT total returns over the same period. However, Bali property values are shaped by local factors including Indonesian tourism demand, regulatory changes, and USD/IDR exchange rate movements, which can differ substantially from US inflation trends. US REITs also hold real assets and historically have kept pace with inflation over long time horizons, with the added benefit of instant liquidity. Neither is a guaranteed inflation hedge.",
      },
    ],
    publishedAt: "2026-10-03",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/reit-stock-market-trading-screen.webp",
    gallery: [
      {
        url: "/blog/passive-income-investment-planning-book.webp",
        alt: "Flat lay of a book titled 'Passive Income' on a white surface with a coffee cup, representing the passive income comparison between Bali rental villas and US REIT investments for foreign investors",
        credit: "Kaderdygnn / Pexels",
        sourceUrl: "https://www.pexels.com/photo/aesthetic-flat-lay-of-a-coffee-cup-on-a-book-8345644/",
      },
      {
        url: "/blog/reit-market-analytics-candlestick-screen.webp",
        alt: "Close-up of a digital trading screen showing candlestick chart bars in teal and pink with moving average trend lines, representing the market analytics data behind US REIT index total returns",
        credit: "Tima Miroshnichenko / Pexels",
        sourceUrl: "https://www.pexels.com/photo/close-up-of-a-digital-stock-market-chart-7567223/",
      },
      {
        url: "/blog/bali-jungle-villa-pool-tropical.webp",
        alt: "Private plunge pool at a Bali villa surrounded by dense tropical jungle with tall palms and colourful foliage, illustrating the type of rental property that can generate 6 to 11 percent gross yields for foreign investors in Bali",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/a-serene-jungle-view-from-a-luxury-pool-in-bali-indonesia-lush-greenery-surrounds-39472110/",
      },
    ],
    citations: [
      {
        label: "NAREIT FTSE U.S. Real Estate Index Returns (May 2026): FTSE Nareit All Equity REITs 10-year annualized total return 6.53%; US equity REIT average dividend yield approximately 3.97 to 3.98% as of April 2026 (Tier 2: NAREIT, the US REIT industry association)",
        url: "https://www.reit.com/sites/default/files/returns/DomesticReturns.pdf",
      },
      {
        label: "Business Hub Asia - Tax in Indonesia for Foreigners Real Estate (2026): flat 10% final withholding tax on Indonesian-source rental income for non-resident foreign individuals; 2.5% PPh Final seller tax on gross property transaction value; Article 26 withholding for non-resident corporate income (Tier 2: established Indonesia business and tax advisory firm)",
        url: "https://businesshubasia.com/tax-in-indonesia-for-foreigners-real-estate/",
      },
      {
        label: "Exotiq Property Bali - Land Price Trends: What Investors Need to Know (2025): Bali prime corridor land prices 7 to 15% annual growth on average; Canggu land appreciation approximately 40 to 60% since 2020; emerging Tabanan and Seseh corridor 10 to 20% annual growth 2022 to 2025 (Tier 2: established Bali property agency with published market analysis)",
        url: "https://www.exotiqproperty.com/blog/bali-land-price-trends-what-investors-need-to-know",
      },
      {
        label: "Villa Bali Sale - How Much Can You Earn Renting a Villa in Bali (2025): Canggu gross rental yields 9 to 11%; net yields after management fees, Indonesian income tax and vacancy 6 to 8%; Tabanan/Seseh corridor gross yields 6 to 9%, net 5 to 7% (Tier 2: established Bali villa agency with published rental yield data)",
        url: "https://www.villabalisale.com/blog/bali-villa-rental-2025-how-much-can-you-earn-from-renting-a-villa-in-bali",
      },
    ],
  },
  {
    slug: "bali-vs-oman-property-investment",
    title: "Bali vs Oman Property for Foreign Investors",
    category: "investment",
    imageUrl: null,
    sortOrder: 99,
    metaDescription: "Oman offers ITC freehold with zero rental tax; Bali offers leasehold or PT PMA with tourism-driven yields. How yields, taxes, and residency compare.",
    body: `<p>Oman and Bali both allow foreign investors to buy residential property, but the ownership structures are fundamentally different. Oman offers genuine freehold title inside government-approved <a href="https://www.omanpropertyinvestment.com/en/buy-to-let-oman" data-external="true">Integrated Tourism Complexes (ITCs)</a>, meaning you own the property outright with no expiry date. Bali offers a registered leasehold of 25 to 30 years, extendable, or building rights held through a <a href="/blog/pt-pma-setup-bali-property">PT PMA foreign-owned company</a>. Individual foreigners cannot hold freehold land in Bali under any structure.</p><p>In Oman, Royal Decree 12/2006 gives non-Omani nationals the right to buy freehold or long-term usufruct (up to 99 years in some zones) within approved ITCs such as Al Mouj Muscat, Muscat Bay, Jebel Sifah, and Hawana Salalah. These are planned communities combining residences with hotels, marinas, and managed facilities. Outside ITCs, foreign purchase is not permitted. Foreign real estate activity in Oman rose 19.4 percent in 2024 versus 2023, and total real estate transactions reached OMR 3.38 billion, a 29.5 percent year-on-year increase, according to National Centre for Statistics and Information data cited by Arab News.</p><p>Entry-level ITC apartments in Oman start from roughly OMR 45,000 to 55,000 (approximately USD 117,000 to 143,000) in areas like Jebel Sifah. Savills' Q1 2026 Oman market report puts gross yields at 5.6 to 8.3 percent, with Al Mouj two-bedroom apartments averaging OMR 710 per month. Bali villa and townhouse leases in Tabanan and the emerging Canggu corridor start from roughly USD 80,000 to 200,000 depending on size and spec. Published Bali agency data shows gross yields of 6 to 11 percent in Canggu and 6 to 9 percent in Tabanan. On a gross basis the two markets look similar.</p><p>The tax gap changes the net picture. Oman charges no income tax on rental profits, no capital gains tax, and no annual property tax. Indonesia withholds 10 percent as a flat final tax on rental income paid to a non-resident foreign individual, and a seller pays a 2.5 percent PPh Final tax on the gross transaction value when disposing of a Bali property. US investors can generally claim a foreign tax credit for Indonesian withholding against their US federal tax liability. UAE-based investors pay no personal income tax on top of the Indonesian withholding, narrowing the gap.</p><p>Residency works differently in each market. Oman's 2025 Golden Visa update grants the buyer and immediate family a 10-year renewable residency permit on a qualifying property investment of OMR 200,000 (approximately USD 520,000). Bali's Second Home Visa requires a USD 130,000 deposit in a designated Indonesian bank rather than a property purchase, so a leasehold villa does not automatically deliver long-term residency. Foreign directors of a PT PMA can apply for a KITAS investor visa, renewable annually while the company is active.</p><p>Oman suits investors who want permanent freehold, zero tax drag, and stable corporate or diplomatic rental demand. Bali suits those comfortable with leasehold or PT PMA structures and who want tourism-driven short-term rental yields from one of the world's most visited islands at a lower cost of entry in many sub-markets. These are ranges drawn from current market data, not guarantees, and this is not financial or legal advice.</p>`,
    venues: [],
    faq: [
      {
        question: "Can foreigners own freehold property in Oman through an Integrated Tourism Complex?",
        answer: "Yes. Under Royal Decree 12/2006, non-Omani nationals can buy freehold or up to 99-year usufruct rights within government-approved ITCs such as Al Mouj Muscat, Muscat Bay, Jebel Sifah, Hawana Salalah, and AIDA/Yiti. Outside these zones, foreigners cannot register or hold Omani real estate. In Bali, no individual foreign ownership route gives freehold; the options are leasehold (25 to 30 years extendable) or a PT PMA company holding HGB building rights.",
      },
      {
        question: "How do Bali and Oman rental yields compare for villas?",
        answer: "On a gross basis the ranges overlap. Savills' Q1 2026 Oman market report puts gross residential yields at 5.6 to 8.3 percent, with villa segments toward the lower end and apartments toward the higher end. Bali agencies report gross yields of 6 to 11 percent in Canggu and 6 to 9 percent in Tabanan for short-term tourist rental villas. The key difference is tax treatment: Oman's rental income is entirely tax-free, while Indonesia withholds 10 percent on rental income paid to non-resident foreign owners, which reduces the net yield accordingly. Neither figure is a guarantee.",
      },
      {
        question: "What residency does buying property in Oman give versus Bali?",
        answer: "Oman's 2025 Golden Visa grants a 10-year renewable residency permit to buyers who invest OMR 200,000 (approximately USD 520,000) or more in qualifying Omani real estate, covering the buyer and their immediate family. Buying a Bali property does not automatically give long-term residency. Bali's Second Home Visa is a separate product that requires a USD 130,000 bank deposit, while foreign directors of a Bali PT PMA company can apply for a KITAS investor visa renewable annually.",
      },
    ],
    publishedAt: "2026-10-04",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/muscat-coastline-waterfront-sunset.webp",
    gallery: [
      {
        url: "/blog/muscat-city-palm-trees-mountains.webp",
        alt: "Panoramic view of Muscat, Oman with rows of white low-rise buildings, tall date palms in the foreground, and the Hajar Mountains rising behind the city under a clear blue sky",
        credit: "Sirokad / Pexels",
        sourceUrl: "https://www.pexels.com/photo/scenic-cityscape-with-mountains-and-palm-trees-38014529/",
      },
      {
        url: "/blog/oman-fort-wall-coastal-bay.webp",
        alt: "View across the turquoise bay at Sur, Oman, with the Al Ayjah lighthouse, a traditional suspension bridge, and fishing boats in the foreground, representing the coastal character of Omani towns near ITC investment zones",
        credit: "Dani A M / Pexels",
        sourceUrl: "https://www.pexels.com/photo/stunning-coastal-view-with-fort-wall-in-oman-28739750/",
      },
    ],
    citations: [
      {
        label: "Savills Oman Market Report Q1 2026: gross residential yields 5.6 to 8.3 percent; Al Mouj 2BR average monthly rent OMR 710 (+3%); Al Mouj 4BR villa average monthly rent OMR 1,770 (+2%); GCC buy-to-let investors drawn by tax-free income and 5 to 8 percent gross yields (Tier 2: Savills, established international property adviser with Oman office)",
        url: "https://pdf.euro.savills.co.uk/oman/oman-market-report-q1-2026.pdf",
      },
      {
        label: "Arab News / NCSI - Oman's property market expands 29.5% as foreign investment grows (2024): total Oman real estate transactions reached OMR 3.38 billion in 2024, up 29.5% YoY; foreign investment contributed 70% of total sector investments through September 2024; foreign real estate trading grew 19.4% versus 2023 (Tier 1: National Centre for Statistics and Information, Oman Ministry of Housing and Urban Planning)",
        url: "https://www.arabnews.com/node/2589216/business-economy",
      },
      {
        label: "Oman Investment Authority / OCIPED - Royal Decree 12/2006 enabling foreign freehold ownership in Integrated Tourism Complexes; updated by Royal Decree 38/2025 expanding qualifying development categories; freehold and up to 99-year usufruct rights for non-Omani nationals (Tier 1: Oman government investment regulator)",
        url: "https://investoman.gov.om/",
      },
      {
        label: "Veles Club - Oman Golden Visa 2025: OMR 200,000 qualifying real estate investment for 10-year renewable residency permit; covers investor and immediate family; property must be in approved ITC or qualifying development (Tier 2: established residency advisory firm with Oman coverage)",
        url: "https://veles-club.com/blog/oman-residency-2025-golden-visa-10-year-requirements-benefits",
      },
    ],
  },
  {
    slug: "bali-off-plan-resale-before-completion",
    title: "Can You Sell a Bali Off-Plan Villa Before Completion?",
    category: "investment",
    imageUrl: null,
    sortOrder: 100,
    metaDescription: "You can sell a Bali off-plan villa before handover by assigning your PPJB contract. Here is how it works, what tax you pay, and what to check first.",
    body: `<p>Yes, you can sell a Bali off-plan villa before it is built and handed over. The mechanism is an assignment of your preliminary sale and purchase agreement, known as a PPJB, to a new buyer. You transfer your contractual position to a third party, the developer signs off on the change, and the new buyer steps into your shoes. You do not need to wait for the completed property or the final title deed (AJB) to be signed.</p><p>The assignment requires a notary-drafted addendum, often called a cessie or pengalihan hak under Indonesian contract law. Most PPJBs require the developer's written consent before you can transfer your rights to someone else, so the first step is to check your contract and approach the developer directly. Developers may charge a transfer or administration fee for the assignment; the amount and process should be set out in your PPJB. Once the developer agrees, a notary prepares the assignment deed and the new buyer takes over your payment obligations from that point.</p><p>Tax applies to both sides of the transaction. Under <a href="https://jdih.kemenkeu.go.id/fulltext/2016/34TAHUN2016PP.htm" data-external="true">Government Regulation No. 34 of 2016</a>, the original buyer (the assignor) pays a 2.5 percent final income tax (PPh Final) on the gross assignment price. This is the same rate that applies to any direct property transfer in Indonesia; it is calculated on the full transaction value, not on your profit margin. When the new buyer eventually receives the completed villa and signs the AJB deed at handover, they pay <a href="https://taxsummaries.pwc.com/indonesia/corporate/other-taxes" data-external="true">BPHTB (land and building acquisition duty)</a> at 5 percent of the acquisition value above the non-taxable threshold set by the local regional government.</p><p>There is a secondary market for pre-completion PPJB rights in Bali, particularly in active corridors like Canggu, Pererenan, and parts of Tabanan. Buyers who purchased at early-stage or launch pricing sometimes list their PPJB position at a premium before handover, banking on price growth during the construction period. <a href="https://balivillarealty.com/blog/benefits-of-buying-off-plan-property-in-bali/" data-external="true">Bali off-plan listings represented about 37 percent of the total Bali property market in early 2025</a>, which indicates a large pool of early-stage buyers and potential assignors. That said, Bali entered 2025 with rising inventory in some price bands, so the size of any paper gain depends on the specific development, its location, and how the market moved while you held the PPJB.</p><p>Bali has no equivalent to Dubai's RERA framework, which requires off-plan resales to go through a formal registry and deposits to be held in escrow. In Bali, a pre-completion assignment depends entirely on what your PPJB says and whether the developer will cooperate. Before you sign any off-plan contract, ask the developer explicitly whether assignment is permitted and under what conditions, and make sure the transfer rights are written into the PPJB. These are informational ranges drawn from current market practice and Indonesian tax regulations, not financial or legal advice.</p>`,
    venues: [],
    faq: [
      {
        question: "How does a pre-completion assignment of a Bali off-plan contract work legally?",
        answer: "You, the developer, and the new buyer sign a notary-drafted addendum that replaces you as the buyer. The new buyer inherits your PPJB rights and takes over the remaining payment schedule. Developer written consent is required under most PPJBs. A notary (PPAT) prepares the assignment deed. The assignment does not transfer title; that still happens at the AJB deed stage when the villa is completed.",
      },
      {
        question: "What tax applies when you resell a Bali off-plan contract before handover?",
        answer: "Under Government Regulation No. 34 of 2016, the original buyer (the assignor) pays a 2.5 percent final income tax (PPh Final) on the gross assignment price. This applies to the full value, not just the gain. The new buyer will later pay BPHTB (land and building acquisition duty) at 5 percent of the acquisition value above the non-taxable threshold set by the regional government when the AJB deed is signed at handover.",
      },
      {
        question: "Is there a market for pre-completion Bali off-plan resales?",
        answer: "Yes, particularly in high-demand corridors like Canggu, Pererenan, and parts of Tabanan. Buyers who purchased at launch pricing sometimes sell their PPJB rights at a premium before handover. Off-plan listings accounted for roughly 37 percent of the total Bali property market in early 2025 according to REID data, which means the pool of potential assignors is large. The market is active but not liquid; finding a qualified buyer can take time, and outcomes depend on how much the broader market moved during construction.",
      },
      {
        question: "How does selling a Bali off-plan contract before completion compare to Dubai?",
        answer: "Dubai's off-plan market is regulated by RERA, which requires deposits to be held in approved escrow accounts and any pre-completion resale (via a No Objection Certificate) to be registered through the Dubai Land Department. Bali has no equivalent regulatory body or escrow requirement for off-plan. Pre-completion assignment in Bali depends entirely on what the PPJB says and the developer's willingness to cooperate, which makes it more dependent on due diligence before you sign the original contract.",
      },
    ],
    publishedAt: "2026-10-11",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/off-plan-sold-sign-blueprints-hardhat.webp",
    gallery: [
      {
        url: "/blog/villa-construction-bamboo-scaffolding-tropical.webp",
        alt: "A villa under construction with bamboo scaffolding against a clear blue sky, with tropical foliage and frangipani in the foreground, showing mid-construction progress on an off-plan property",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/34629416/",
      },
      {
        url: "/blog/off-plan-contract-assignment-signing.webp",
        alt: "Person signing an offer to purchase real estate document at a table with two other people present, representing the contract assignment process in a Bali off-plan pre-completion resale",
        credit: "RDNE Stock Project / Pexels",
        sourceUrl: "https://www.pexels.com/photo/8292838/",
      },
    ],
    citations: [
      {
        label: "Government Regulation No. 34 of 2016 (PP 34/2016) on Final Income Tax from Transfer of Land and Building Rights and Conditional Sale and Purchase Agreements: 2.5% final PPh on gross transfer value for standard properties; applies to PPJB signings and amendments including assignments (Tier 1: Indonesian Ministry of Finance / State Gazette)",
        url: "https://jdih.kemenkeu.go.id/fulltext/2016/34TAHUN2016PP.htm",
      },
      {
        label: "DDTC Tax News - KJS for PPJB Final Income Tax Amended, Ends Overbooking for Developers: amendment to payment code for PPh final on PPJB; 2.5% rate confirmed for PPJB and addenda including assignment deeds; paid under the assignor's tax ID (Tier 2: DDTC, established Indonesian tax analysis and advisory firm)",
        url: "https://news.ddtc.co.id/en/news/1821560/kjs-for-ppjb-final-income-tax-amended-ends-overbooking-for-developers",
      },
      {
        label: "PwC Indonesia Tax Summaries - Other Taxes: BPHTB (land and building acquisition duty) at 5% of the acquisition value above the non-taxable threshold; paid by the buyer on acquisition of land or building rights including through PPJB and AJB deeds (Tier 2: PwC, international professional services firm with Indonesia practice)",
        url: "https://taxsummaries.pwc.com/indonesia/corporate/other-taxes",
      },
      {
        label: "Bali Villa Realty - Investing in Off-Plan Villas Bali 2026: off-plan listings reached approximately 37% of Bali's total property market, up 180% year-on-year; early-bird buyers may achieve capital appreciation before handover (Tier 2/3: established Bali property agency with published market data)",
        url: "https://balivillarealty.com/blog/benefits-of-buying-off-plan-property-in-bali/",
      },
    ],
  },
  {
    slug: "bali-vs-bahrain-property-investment",
    title: "Bali vs Bahrain Property for Foreign Investors",
    category: "investment",
    imageUrl: null,
    sortOrder: 101,
    metaDescription: "Bali vs Bahrain for foreign investors: freehold ownership rules, tax, Golden Residency, and rental yields compared side by side. Not financial advice.",
    body: `<p>For a US or UAE investor weighing a tropical-lifestyle market against a Gulf financial hub, Bali and Bahrain offer very different value propositions. Bahrain lets foreign nationals hold freehold title in designated zones and charges no personal income tax on rental receipts. Bali is a leasehold-first market with higher published gross rental yields and strong lifestyle demand, but it requires more legal structure to own correctly.</p><p>In Bahrain, non-GCC nationals can buy freehold property in government-designated areas including <a href="https://www.trowers.com/insights/2026/april/foreign-real-estate-ownership-in-bahrain-and-saudi-arabia-2026-reforms-explained" data-external="true">Amwaj Islands, Juffair, Reef Island, Bahrain Bay, and Durrat Al Bahrain</a>, under a framework established by Legislative Decree No. 43 of 2003 and subsequently amended. No local partner or residency is required before purchase. In Bali, foreigners cannot hold Hak Milik freehold title. The two standard routes are a leasehold (typically 25 to 30 years, extendable by agreement) or a PT PMA foreign-owned company that holds Hak Guna Bangunan title. Each adds legal and annual compliance costs that Bahrain freehold does not carry.</p><p>On tax, the gap between the two markets is significant. Bahrain has no personal income tax and no capital gains tax, so rental income flows to the individual owner with minimal local deduction. A registration fee of roughly 1.7 to 2 percent applies at purchase. In Bali, a foreign owner operating through a PT PMA pays 10 percent final withholding tax on gross rental revenue, plus annual PBB land and building tax (typically below 0.5 percent of assessed value). The buyer also covers BPHTB acquisition duty at 5 percent of the transaction value above the regional exemption threshold.</p><p>On residency, Bahrain's Golden Residency programme was expanded in November 2025: the minimum qualifying real estate investment was cut from BHD 200,000 to <a href="https://tools.prnewswire.com/en-us/live/20813/release/20251126EN33899" data-external="true">BHD 130,000, roughly USD 345,000</a>, granting a renewable 10-year permit for the buyer and their immediate family with no employer sponsorship required. Bali's Second Home Visa requires a deposit of IDR 2 billion (around USD 130,000) in an Indonesian state bank and covers up to five years, renewable. The Bali route has a lower financial entry point but ties up liquid capital in a bank deposit rather than an owned asset.</p><p>On yield, the two markets diverge sharply. <a href="https://www.cbre.bh/insights/figures/bahrain-real-estate-market-review-h2-2025" data-external="true">CBRE's H2 2025 Bahrain review</a> reported quoted apartment rents declined 1.4 percent year-on-year and villa rents declined 4.1 percent, reflecting an oversupplied market. Indicative gross yields in Juffair and Seef run 5 to 7 percent. Bali villa gross yields in corridors such as Canggu and Tabanan typically run 8 to 15 percent, though net yield after management fees, tax, and holding costs is materially lower. Neither range is a guarantee, and actual returns depend on occupancy, management quality, and location. This is not financial advice.</p><p>Bahrain suits investors who want freehold title, a familiar GCC regulatory environment, tax transparency, and a USD-pegged currency with no exchange-rate exposure. Bali suits those who want high rental demand from tourism and digital nomads, personal-use flexibility, and access to an off-plan market that still offers launch-price discounts. For a UAE-based buyer already comfortable with Gulf property norms, Bahrain is the lower-friction choice. Bali is a fundamentally different asset category.</p>`,
    venues: [],
    faq: [
      {
        question: "Can foreigners own freehold property in Bahrain?",
        answer: "Yes, in government-designated zones including Amwaj Islands, Juffair, Reef Island, Bahrain Bay, and Durrat Al Bahrain. The legal basis is Legislative Decree No. 43 of 2003 as amended, most recently by Edict No. 38 of 2023. No local partner and no prior Bahrain residency is required. Outside these zones, freehold ownership is not available to non-GCC nationals.",
      },
      {
        question: "What is the minimum investment for Bahrain's Golden Residency?",
        answer: "From November 2025, the minimum qualifying real estate investment is BHD 130,000, roughly USD 345,000, down from BHD 200,000. The permit is renewable every 10 years, covers the buyer and immediate family, and requires no employer sponsorship. The announcement came from Bahrain's Nationality, Passports and Residence Affairs (NPRA) at the Ministry of Interior.",
      },
      {
        question: "How do Bali and Bahrain rental yields compare?",
        answer: "Indicative gross yields in Bahrain's Juffair and Seef districts run 5 to 7 percent, though CBRE's H2 2025 data showed rents declining year-on-year. Bali villa gross yields in Canggu and Tabanan typically run 8 to 15 percent. Net yields on both sides are lower after costs: tax, management, and annual compliance in Bali; registration and service charges in Bahrain. Neither range is a guarantee. Not financial advice.",
      },
      {
        question: "Do foreigners pay income tax on Bahrain rental income vs Bali?",
        answer: "In Bahrain, there is no personal income tax, so rental income received by an individual foreign owner is not taxed locally. In Bali, a foreign owner operating through a PT PMA pays a 10 percent final withholding tax on gross rental revenue, collected at source before the income is remitted. The tax difference is one of the most significant cost-of-ownership factors when comparing the two markets.",
      },
    ],
    publishedAt: "2026-10-13",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/manama-skyline-sunset-bahrain.webp",
    gallery: [
      {
        url: "/blog/bahrain-wtc-night-reflection.webp",
        alt: "Bahrain World Trade Center twin towers illuminated at night, reflected in the still waters of Manama Lagoon, with surrounding city lights visible",
        credit: "Abdullah Jaafar / Pexels",
        sourceUrl: "https://www.pexels.com/photo/6188071/",
      },
      {
        url: "/blog/bahrain-central-bank-wtc-manama.webp",
        alt: "The Bahrain Central Bank building towers above waterfront gardens in Manama with the Bahrain World Trade Center visible in the background against a cloudy sky",
        credit: "Yousif / Pexels",
        sourceUrl: "https://www.pexels.com/photo/11647421/",
      },
    ],
    citations: [
      {
        label: "Trowers and Hamlins - Foreign Real Estate Ownership in Bahrain and Saudi Arabia, 2026 Reforms Explained: designated zones for non-GCC freehold ownership confirmed; legislative framework Legislative Decree No. 43/2003 as amended by Edict No. 67/2006 and Edict No. 38/2023; no local partner required in eligible zones (Tier 2: international law firm with active Bahrain practice)",
        url: "https://www.trowers.com/insights/2026/april/foreign-real-estate-ownership-in-bahrain-and-saudi-arabia-2026-reforms-explained",
      },
      {
        label: "PR Newswire / Bahrain NPRA - Bahrain Lowers Minimum Real Estate Investment for Golden Residency to USD 345,000 (November 2025): minimum reduced from BHD 200,000 to BHD 130,000; 10-year renewable permit; no employer sponsorship required; covers buyer and immediate family (Tier 1: official government press release via NPRA Ministry of Interior)",
        url: "https://tools.prnewswire.com/en-us/live/20813/release/20251126EN33899",
      },
      {
        label: "CBRE Bahrain - Real Estate Market Review H2 2025: quoted apartment rents declined 1.4% year-on-year; villa rents declined 4.1% year-on-year; total registered transactions reached 29,777 in 2025, up 19.8% versus 2024 (Tier 2: CBRE, international real estate adviser with Bahrain market coverage)",
        url: "https://www.cbre.bh/insights/figures/bahrain-real-estate-market-review-h2-2025",
      },
      {
        label: "PropertFinder Bahrain - Guide to Buying Property in Bahrain: registration fee approximately 1.7% within 60 days of contract or 2% after; freehold and leasehold options in designated investment zones; mortgage available for expatriates at 60 to 70% LTV (Tier 2: established regional property portal with Bahrain coverage)",
        url: "https://www.propertyfinder.bh/blog/guide-buying-property-in-bahrain/",
      },
    ],
  },
  {
    slug: "best-time-to-buy-bali-property",
    title: "When Is the Best Time to Buy Bali Property?",
    category: "investment",
    imageUrl: null,
    sortOrder: 102,
    metaDescription: "Find out when is the best time to buy Bali property: off-plan launch pricing, market cycle timing, and exchange rate factors for US and UAE investors.",
    body: `<p>The clearest price advantage in Bali property comes not from a season or a month, but from when in a project's life cycle you buy. Buying at the launch phase of an off-plan development typically costs 10 to 30 percent less than the completed villa in the same area, because developers price early units to fund construction and attract anchor buyers. Each subsequent phase is priced higher, so the earliest buyers capture the widest discount.</p><p>Beyond the off-plan window, the broader market cycle matters. <a href="https://www.bi.go.id/en/publikasi/laporan/Documents/Residential-Property-Survey-Quarter-1-2026.pdf" data-external="true">Bank Indonesia's Residential Property Price Survey for Q1 2026</a> recorded the slowest annual price growth since records began in 2003: the national residential index rose just 0.62 percent year-on-year and primary-market sales contracted by about 26 percent. That combination of flat prices and falling volume shifts negotiating leverage toward buyers. Q2 2026 data showed a modest recovery, with annual growth edging to 0.69 percent and sales contracting by a shallower 2.36 percent.</p><p>Bali does not have strong seasonal price swings like a US spring-summer selling season. Transaction volumes fluctuate with the tourism calendar to some degree, but not enough to give a short-term buyer a clear monthly edge. The more durable seasonal factor is rental demand: high season runs roughly from July to August and from December to January, so properties with proven yield during those months may carry a slight price premium from sellers who know their occupancy story.</p><p>For a USD or AED buyer, the exchange rate adds another variable. A period of rupiah weakness improves purchasing power in dollar terms: the same USD amount buys more square meters. USD/IDR traded at historically weak rupiah levels through 2025 and into 2026. The caveat is that rupiah weakness also reduces rental income when you convert it back, so the currency effect cuts both ways.</p><p>The practical answer: buy when the deal is structurally sound, the title is clean, the developer has a verified track record, and the price reflects local market conditions. Time in the market consistently outperforms attempts to time the market. That said, entering at a project launch in an area that still has capital inflows puts you in the strongest structural position. This is not financial advice.</p>`,
    venues: [],
    faq: [
      {
        question: "Do Bali property prices change by season or market cycle?",
        answer: "Bali does not follow strong seasonal price patterns the way US or European markets do. Prices move more with the economic cycle. Bank Indonesia data for Q1 2026 showed national residential price growth of just 0.62 percent year-on-year, the slowest since records began in 2003, and sales contracted by about 26 percent. A soft patch like that creates negotiating leverage for buyers across the island, which is more meaningful than any month-by-month variation.",
      },
      {
        question: "Is it cheaper to buy early in a Bali off-plan project launch?",
        answer: "Yes, consistently. Developers release units in stages and price each phase higher as construction progresses and risk reduces. Buying at launch typically puts you 10 to 30 percent below what the same villa will cost at completion, according to established Bali property agencies. The trade-off is construction risk and a wait of roughly 12 to 18 months for handover. Verify the developer's track record and check that the PPJB ties payments to real construction milestones before committing.",
      },
      {
        question: "How do global interest rate cycles affect Bali property buying windows?",
        answer: "Most foreign buyers in Bali buy without Indonesian bank financing, so local rates have less direct impact than they would in a US mortgage market. The indirect effect is on the rupiah. When Bank Indonesia raises rates to defend the currency, the IDR can stabilize and the USD purchasing-power benefit narrows. Falling global rates can weaken the rupiah and boost dollar-denominated buying power, while also pushing investors toward higher-yield assets like Bali villas. Watch the USD/IDR rate alongside interest rate moves.",
      },
      {
        question: "What is the best month to buy Bali property?",
        answer: "There is no reliably best month. The more useful frame is: buy during the early phase of a project launch when the developer is still offering launch pricing; buy when the market cycle is soft, as Bank Indonesia data showed for 2025 to 2026; and buy when the USD/IDR rate offers purchasing power. Getting those three factors aligned matters far more than picking a specific calendar month.",
      },
    ],
    publishedAt: "2026-10-14",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/property-market-analysis-houses-chart.webp",
    gallery: [
      {
        url: "/blog/property-selection-decision-choose.webp",
        alt: "A hand picks a bright pink miniature house from a row of identical dark grey models, representing a buyer selecting a property at the right point in the market cycle",
        credit: "jakubzerdzicki / Pexels",
        sourceUrl: "https://www.pexels.com/photo/28053206/",
      },
      {
        url: "/blog/off-plan-development-coastal-site-aerial.webp",
        alt: "Aerial view of a coastal off-plan villa development site showing cleared plots, one completed show villa, and active construction equipment with sea and islands visible in the background",
        credit: "Kim Hort / Pexels",
        sourceUrl: "https://www.pexels.com/photo/27026916/",
      },
    ],
    citations: [
      {
        label: "Bank Indonesia - Residential Property Price Survey Q1 2026 (SHPR Tw I 2026): national residential price index grew 0.62% yoy in Q1 2026, the slowest since the survey began in 2003; primary-market sales contracted 25.67% yoy; quarterly growth 0.04% (Tier 1: Bank Indonesia official quarterly survey)",
        url: "https://www.bi.go.id/en/publikasi/laporan/Documents/Residential-Property-Survey-Quarter-1-2026.pdf",
      },
      {
        label: "Bank Indonesia - Residential Property Price Survey Q2 2026 (SHPR Tw II 2026): national residential price index grew 0.69% yoy in Q2 2026, a slight recovery; primary-market sales contracted 2.36% yoy, shallower than Q1 2026 (Tier 1: Bank Indonesia official quarterly survey)",
        url: "https://www.bi.go.id/en/publikasi/laporan/Documents/SHPR_Tw_II_2026-EN.pdf",
      },
      {
        label: "Bali Home Immo - Investing in Off-Plan Property in Bali: developers offer an initial discount at project launch to attract early buyers and fund construction; each subsequent phase is priced higher as build risk reduces; off-plan properties typically 10 to 30 percent below completed villas (Tier 2/3: established Bali property agency with active listings and market commentary)",
        url: "https://bali-home-immo.com/blog/bali-villa/investment-in-bali-investing-in-off-plan-property",
      },
    ],
  },
  {
    slug: "uluwatu-vs-seminyak-property-investment",
    title: "Uluwatu vs Seminyak for Property Investment in Bali",
    category: "location",
    imageUrl: null,
    sortOrder: 103,
    metaDescription: "Uluwatu vs Seminyak for Bali property investment: compare land prices, rental yields, airport access, and which market suits a foreign buyer in 2026.",
    body: `<p>Uluwatu costs less to enter and quotes higher rental yields than Seminyak; Seminyak offers more established infrastructure, better airport access, and stronger resale liquidity. Both are on the west coast of Bali but serve different investor profiles, and the right choice depends on your budget, target guest, and holding horizon.</p><p>Standard land in Seminyak runs roughly $900 to $1,900 per square metre, the most expensive on the island. Uluwatu land typically falls in the $310 to $940 per square metre range for non-cliff-front plots, based on 2026 agency survey data. That lower entry price is a key driver of the yield gap: agents quote 12 to 17 percent gross for Uluwatu versus 8 to 12 percent gross for <a href="https://www.seminyak.bali.com" data-external="true">Seminyak</a> (IQI Global, February 2026). Net yields, after management fees, maintenance, and Indonesian income tax, land considerably lower than gross. Treat any quoted gross figure as a ceiling rather than a probable outcome. This is general information, not financial advice.</p><p>Price growth has favoured Uluwatu. Real Estate 3.0's analysis of REID transaction data in Q1 2025 described Uluwatu as "breaking out" while the broader island market was maturing. <a href="https://www.colliers.com/en-id/research/colliers-annual-property-market-report-2025-bali-apartment" data-external="true">Colliers Indonesia's Annual Property Market Report 2025</a> named Canggu and Uluwatu as Bali's primary residential development clusters. Seminyak, by contrast, faces villa oversupply pressure that has compressed occupancy rates and forced more aggressive pricing across its existing stock.</p><p>Access differs in a way that affects short-stay rental income. Seminyak sits about 10 to 12 km from <a href="https://www.baliairport.com" data-external="true">Ngurah Rai International Airport</a>, a 15 to 25 minute drive off-peak. Uluwatu is 20 to 25 km out and takes 40 to 60 minutes off-peak, rising above 90 minutes during afternoon peak when traffic through Jimbaran backs up. For guests arriving on long-haul flights, the extra transit time is a real factor in booking decisions.</p><p>Seminyak draws older, affluent repeat visitors who prioritise fine dining, boutique shopping, and established beach clubs. Uluwatu attracts surfers, honeymooners, and a growing luxury wellness market. Neither profile guarantees a specific yield. Foreign buyers in both areas must use a leasehold structure (typically 25 to 50 years, renewable) or a PT PMA company holding HGB title. Unlike Dubai, where designated zones allow outright freehold for foreigners, or US markets with no nationality restrictions on ownership, Bali requires additional legal setup that adds both upfront cost and ongoing compliance obligations.</p>`,
    venues: [
      {
        name: "Uluwatu Temple",
        distance: "45-60 min from Seminyak",
        coords: "-8.8292,115.0849",
        url: "https://www.uluwatu.co.id",
      },
      {
        name: "Seminyak Beach",
        distance: "15-25 min from airport",
        coords: "-8.6923,115.1566",
        url: "https://www.seminyak.bali.com",
      },
    ],
    faq: [
      {
        question: "Are Uluwatu or Seminyak rental yields higher for villas?",
        answer: "Uluwatu is currently quoted at 12 to 17 percent gross by major agency sources versus 8 to 12 percent for Seminyak. The lower land entry price in Uluwatu drives the higher return on capital. Net yields island-wide typically fall in the 4 to 9 percent range after management fees, maintenance, and Indonesian income tax are deducted. These are ranges, not guarantees.",
      },
      {
        question: "How do land prices in Uluwatu compare to Seminyak?",
        answer: "Standard Uluwatu plots run roughly $310 to $940 per square metre for non-cliff-front land. Seminyak is the most expensive area on the island at $900 to $1,900 per square metre. A comparable plot in Seminyak can cost two to four times more than in Uluwatu.",
      },
      {
        question: "Which area is seeing faster property price growth: Uluwatu or Seminyak?",
        answer: "Uluwatu. REID market data from 2024 and Q1 2025, analysed by Real Estate 3.0, identifies Uluwatu and the Bukit Peninsula as Bali's fastest-growing sub-market. Seminyak is at a mature stage and faces villa oversupply pressure weighing on both yield growth and price appreciation.",
      },
    ],
    publishedAt: "2026-10-15",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/seminyak-beach-sunset-bali.webp",
    gallery: [
      {
        url: "/blog/uluwatu-cliffs-aerial-bali.webp",
        alt: "Aerial view of Uluwatu's limestone cliffs covered in green vegetation with the Indian Ocean below and visitors gathering at the cliff edge at sunset, Bali Indonesia",
        credit: "Tom Fisk / Pexels",
        sourceUrl: "https://www.pexels.com/photo/aerial-view-of-uluwatu-cliffs-in-bali-indonesia-36407456/",
      },
      {
        url: "/blog/seminyak-beach-aerial-bali.webp",
        alt: "Aerial view of Seminyak beach at sunset showing densely packed beach chairs and colourful umbrellas stretching along Bali's west coast tourist corridor",
        credit: "Tom Fisk / Pexels",
        sourceUrl: "https://www.pexels.com/photo/aerial-view-of-vibrant-beach-in-bali-indonesia-36284645/",
      },
    ],
    citations: [
      {
        label: "IQI Global - Bali Property Market Report February 2026: gross rental yields by area, Uluwatu/Bingin/Bukit 12 to 17 percent, Seminyak/Petitenget 8 to 12 percent (Tier 2: international real estate advisory with Indonesia operations and active Bali transaction data)",
        url: "https://iqiglobal.com/blog/bali-property-market-feb-2026",
      },
      {
        label: "Real Estate 3.0 / REID Q1 2025 Bali Report - 'The Market is Maturing and Uluwatu is Breaking Out': median villa prices, transaction volumes, and Uluwatu identified as fastest-growing sub-market (Tier 2: analysis of REID transaction dataset, the most comprehensive villa sales registry in Bali)",
        url: "https://realestate3-0.beehiiv.com/p/bali-real-estate-q1-2025-report-the-market-is-maturing-and-uluwatu-is-breaking-out-3ce1",
      },
      {
        label: "Colliers Indonesia Annual Property Market Report 2025 - Bali Apartment: Canggu and Uluwatu named as Bali's primary residential development clusters with dynamic lifestyle appeal and robust tourism activity (Tier 1: Colliers International is a globally recognised property consultancy)",
        url: "https://www.colliers.com/en-id/research/colliers-annual-property-market-report-2025-bali-apartment",
      },
      {
        label: "Bali Home Immo / REID H1 2026 Bali Villa Market Report: 4,220 villa sales recorded, median price IDR 5.27 billion, year-on-year price growth 3.1 percent, transaction volume down 21 percent year-on-year (Tier 2: established Bali agency citing REID dataset)",
        url: "https://bali-home-immo.com/blog/bali-property-market-h1-2026",
      },
    ],
  },
  {
    slug: "bali-off-plan-townhouse-vs-standalone-villa",
    title: "Townhouse vs Standalone Villa for Off-Plan Bali Investment",
    category: "investment",
    imageUrl: null,
    sortOrder: 104,
    metaDescription: "Townhouse vs standalone villa for Bali off-plan investment: compare entry prices, maintenance costs, rental yields, and which product suits your budget.",
    body: `<p>A townhouse in a multi-unit Bali development costs less to enter and carries lower ongoing maintenance than a standalone villa; a standalone villa commands higher nightly rates and gives guests full privacy with their own pool. The right choice depends on your budget, target guest, and appetite for running costs. Neither product is categorically better for all investors.</p><p>Off-plan properties in Bali are typically priced 10 to 30 percent below comparable completed units, according to <a href="https://bali-home-immo.com/blog/bali-villa/investment-in-bali-investing-in-off-plan-property" data-external="true">Bali Home Immo's off-plan investment guide</a>. Within that bracket, townhouses sit at the lower end because land cost and shared facilities are split across multiple units. One Bali agency comparison put a smaller off-plan villa at around USD 140,000 against USD 220,000 for a completed equivalent. Townhouses in developing areas outside Seminyak and Canggu can open below USD 150,000. These are illustrative agency figures, not transaction data, so treat them as a starting range rather than a guarantee.</p><p>The running cost gap matters more over a 25-year holding period. A standalone villa puts the full bill for pool maintenance, garden upkeep, pest control, security, and structural repairs on the owner alone. A townhouse development spreads those costs across all units through a service charge, which reduces the per-unit monthly burden but removes your control over standards, contractors, and timing. Read the service charge agreement carefully before you sign, and check whether the rate can be revised at the developer's discretion.</p><p>On the rental side, standalone villas earn a premium because guests pay for exclusivity. A private pool and no shared spaces produce the kind of photos that drive bookings on luxury short-stay platforms. Townhouses attract a different profile: couples, smaller groups, and longer-stay guests who want resort-style access at a more accessible nightly rate. Both segments are active in Bali. The trade-off is a higher nightly rate for standalone villas versus potentially more consistent occupancy for well-located townhouses.</p><p>Net rental yields in Bali, after management fees (typically 25 to 40 percent of gross revenue), Indonesian income tax, and maintenance, run in the 4 to 7 percent range for well-managed properties in established areas, according to <a href="https://rumavi.com/en/property-guides/bali-villa-roi-in-2025-what-foreign-investors-should-expect-from-indonesias-property-market" data-external="true">Rumavi's conservative analysis</a>. Management quality and location drive yield far more than product label. For ownership structure, there is no legal difference between the two formats: a townhouse and a standalone villa can both be held via leasehold (typically 25 to 50 years, renewable by agreement) or through a PT PMA company holding HGB title. Foreign buyers cannot hold SHM freehold land directly in either case. This is general information, not financial or legal advice.</p>`,
    venues: [],
    faq: [
      {
        question: "Are townhouses or standalone villas easier to rent out in Bali?",
        answer: "Both rent well, but to different guests. A standalone villa with a private pool attracts premium short-stay guests who pay higher nightly rates for exclusivity. A townhouse in a managed complex appeals to couples, smaller groups, and monthly-stay guests who want resort-style amenities at a lower price point. Location and management quality matter more than the product type.",
      },
      {
        question: "How do off-plan townhouse prices compare to standalone villas in Bali?",
        answer: "Townhouses in multi-unit off-plan developments typically enter at a lower price than comparable standalone villas in the same area. Off-plan prices across both categories run roughly 10 to 30 percent below completed equivalents, based on established Bali agency data. In practice, townhouses outside core tourist corridors can open below USD 150,000, while off-plan standalone villas typically start from USD 140,000 to USD 200,000 and rise quickly for larger builds.",
      },
      {
        question: "What are the maintenance cost differences between a townhouse and a villa in Bali?",
        answer: "A standalone villa places the full cost of pool, garden, pest control, security, and structural maintenance on the individual owner. A townhouse development spreads those costs across multiple owners through a service charge, reducing the per-unit burden. The trade-off is reduced control over standards and timing. Check what the service charge covers and whether the rate can change before signing any development agreement.",
      },
    ],
    publishedAt: "2026-10-17",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/bali-townhouse-shared-pool-aerial-resort.webp",
    gallery: [
      {
        url: "/blog/bali-balinese-villa-aerial-garden-pool.webp",
        alt: "Aerial view of a Balinese villa with traditional pitched tiled roof, surrounded by tropical garden, with a compact private pool set between two wing structures, illustrating the standalone villa format in Bali",
        credit: "i Nci Cinaroglu / Pexels",
        sourceUrl: "https://www.pexels.com/photo/aerial-view-of-balinese-villas-34054904/",
      },
      {
        url: "/blog/bali-standalone-villa-pool-palms-aerial.webp",
        alt: "Aerial view of a standalone Bali villa with a small private pool surrounded by palm trees, sun loungers and a large white umbrella, set among traditional Balinese rooftops in a compact residential plot",
        credit: "Betch Tyblades / Pexels",
        sourceUrl: "https://www.pexels.com/photo/tropical-villa-with-private-pool-and-gardens-2480608/",
      },
    ],
    citations: [
      {
        label: "Bali Home Immo - Investing in Off-Plan Property in Bali: developers offer an initial discount at project launch; each subsequent phase is priced higher as build risk reduces; off-plan properties typically 10 to 30 percent below completed villas (Tier 2/3: established Bali property agency with active listings and market commentary)",
        url: "https://bali-home-immo.com/blog/bali-villa/investment-in-bali-investing-in-off-plan-property",
      },
      {
        label: "Bali Villa Realty - Off-Plan vs Turnkey Bali Villa Investment: agency example puts off-plan villa at USD 140,000 against USD 220,000 for a completed equivalent, build period approximately 18 months (Tier 2/3: established Bali sales agency with active off-plan listings)",
        url: "https://balivillarealty.com/blog/built-vs-off-plan-investment/",
      },
      {
        label: "Rumavi - Bali Villa ROI: net returns after management fees, tax and maintenance average 4 to 6 percent; management fees 25 to 40 percent of gross revenue; gross yield advertising overstates realised returns (Tier 2/3: Bali property advisory with conservative, cost-adjusted yield methodology)",
        url: "https://rumavi.com/en/property-guides/bali-villa-roi-in-2025-what-foreign-investors-should-expect-from-indonesias-property-market",
      },
    ],
  },
  {
    slug: "bali-property-market-outlook-2027",
    title: "Bali Property Market Outlook for 2027",
    category: "investment",
    imageUrl: null,
    sortOrder: 105,
    metaDescription: "Bali property market outlook for 2027: tourism growth, price trends, oversupply risks, and the North Bali airport catalyst. What foreign investors need to know.",
    body: `<p>Heading into 2027, the Bali property market shows continued growth in supply-constrained areas alongside rising visitor numbers, while oversupplied villa segments face rate pressure. <a href="https://bali.bps.go.id/en/pressrelease/2026/08/03/718054/perkembangan-pariwisata-provinsi-bali-juni-2026.html" data-external="true">BPS Bali</a> recorded 3.2 million foreign tourist arrivals in the first half of 2026, and star-rated hotel occupancy stood at 61.16 percent in May 2026, both pointing to a tourism base that continues to expand.</p><p>Prices in established areas such as Canggu and Seminyak grew at roughly 5 to 8 percent through 2026 for prime, well-managed units. The overall REID transaction-level figure came in at 3.1 percent year-on-year across 4,220 villa sales in H1 2026, per data cited by <a href="https://bali-home-immo.com/blog/bali-property-market-h1-2026" data-external="true">Bali Home Immo</a>. The Mengwi corridor has been the fastest-moving sub-market by transaction volume. Generic or poorly located stock held flat or gave back ground as completions piled up.</p><p>The single largest structural catalyst for 2027 is the North Bali International Airport (BIBU), which the Indonesian government approved and included in the 2025 to 2029 national infrastructure plan. Construction is targeted to start in 2027, with partial operations aimed at around 2028. The project, sited in Kubutambahan, Buleleng, will give northern Bali its first direct-access international gateway and is likely to lift land values across that regency.</p><p>The main risk heading into 2027 is continued oversupply. Around 38 percent of active Bali listings are off-plan, and completions are expected to keep coming through 2027. Well-managed villas in supply-constrained areas with a valid Pondok Wisata short-term rental permit are most likely to hold occupancy and nightly rates. Generic units in saturated corridors face vacancy risk and downward rate pressure. Yield figures quoted by developers, often 10 to 15 percent gross, need to be reduced by management fees (typically 25 to 40 percent of revenue), Indonesian income tax, and maintenance costs before comparing with alternatives. This is not financial advice.</p><p>The legal framework for foreign buyers has not changed. Leasehold (typically 25 to 50 years, renewable) and a PT PMA company holding HGB title remain the two main routes into the Bali market. Hak Pakai is available to holders of a valid KITAS. A qualified Indonesian notary (PPAT) should review any purchase documents before you commit.</p>`,
    venues: [],
    faq: [
      {
        question: "Will Bali property prices keep rising in 2027?",
        answer: "The most likely scenario for 2027 is continued modest growth of 3 to 8 percent in prime, supply-constrained areas such as Canggu, Seminyak, and Uluwatu, based on 2026 transaction data from the REID dataset. Oversupplied segments, particularly newer villa corridors with heavy off-plan completion pipelines, may see flat or negative price movement. No source can guarantee future appreciation, and this is not financial advice.",
      },
      {
        question: "What macro factors will drive or slow Bali real estate growth in 2027?",
        answer: "Key tailwinds are continued growth in international arrivals (3.2 million in H1 2026 alone per BPS Bali), the North Bali Airport groundbreaking targeted for 2027, and Indonesia's expanding digital nomad visa program. Key risks are a global demand slowdown that cuts tourism, ongoing oversupply from off-plan completions, and any tightening of foreign ownership or rental permit rules.",
      },
      {
        question: "Which Bali areas are best positioned for price growth in 2027?",
        answer: "Supply-constrained corridors where land for new development is largely exhausted, such as central Seminyak, tend to hold values well. The Mengwi corridor has been the fastest-growing sub-market by transaction volume. Tabanan and the Kaba Kaba area sit at a lower price-per-are entry point and are drawing buyer interest as Canggu prices push investors further west. Northern Bali around Buleleng could see above-average appreciation if the airport project breaks ground as planned.",
      },
    ],
    publishedAt: "2026-10-18",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/bali-property-market-forecast-keys-analytics.webp",
    gallery: [
      {
        url: "/blog/bali-coastline-construction-development-aerial.webp",
        alt: "Aerial drone view of Bali's scenic coastline showing active construction of a new development next to a beachfront plot, illustrating the pace of property development along the island's southern shore",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/12715984/",
      },
      {
        url: "/blog/bali-seminyak-kuta-beachfront-aerial-property.webp",
        alt: "Aerial view of the Seminyak and Kuta beachfront strip in Bali, showing a dense mix of hotels, resort villas, and residential rooftops running alongside a wide sandy beach and the Indian Ocean",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/10472242/",
      },
    ],
    citations: [
      {
        label: "BPS Bali Province - Tourism Overview June 2026: 3.2 million foreign tourist arrivals in H1 2026; star-rated hotel occupancy 61.16 percent in May 2026 (Tier 1: Statistics Indonesia official provincial data)",
        url: "https://bali.bps.go.id/en/pressrelease/2026/08/03/718054/perkembangan-pariwisata-provinsi-bali-juni-2026.html",
      },
      {
        label: "Bali Home Immo / REID H1 2026 Bali Villa Market Report: 4,220 villa sales recorded, median price IDR 5.27 billion, year-on-year price growth 3.1 percent (Tier 2: established Bali agency citing REID transaction dataset, the most comprehensive villa sales registry in Bali)",
        url: "https://bali-home-immo.com/blog/bali-property-market-h1-2026",
      },
      {
        label: "PwC Indonesia Infrastructure News - North Bali Airport: Indonesian government included BIBU in 2025-2029 national development plan; construction targeted to begin 2027, partial operations aimed at 2028 (Tier 2: PwC Indonesia infrastructure advisory)",
        url: "https://pwc.com/id/en/media-centre/infrastructure-news/november-2024/transportation-infrastructure--north-bali-airport-remains-an-opt.html",
      },
    ],
  },
  {
    slug: "bali-digital-nomad-villa-rental-demand",
    title: "How Digital Nomads Are Reshaping Bali Villa Rental Demand",
    category: "investment",
    imageUrl: null,
    sortOrder: 106,
    metaDescription:
      "How digital nomads are reshaping Bali villa rental demand and nightly rates in 2026. What monthly-stay trends mean for foreign villa investors.",
    body: `<p>Digital nomads have significantly lifted demand for monthly and extended villa stays across Bali since 2022, but a parallel surge in listing supply has kept nightly rate growth in check. <a href="https://bali.bps.go.id/en/pressrelease/2026/08/03/718054/perkembangan-pariwisata-provinsi-bali-juni-2026.html" data-external="true">BPS Bali</a> recorded 3.2 million foreign arrivals in H1 2026 alone, with remote workers accounting for a growing share of longer-stay guests. For villa owners, the result is a market with strong top-line demand and intensifying supply competition at the same time.</p><p>Airbnb listing inventory on the island grew 162 percent from 2022 to 2025, according to a <a href="https://www.villa-finder.com/magazine/rental-tips/market-study/" data-external="true">Villa Finder market study</a> citing Airbtics data. Bali-wide median occupancy has held around 65 percent for well-managed short-stay listings, with an average daily rate near USD 97. Canggu, the main hub for nomads, saw its median occupancy fall from above 65 percent in 2022 to around 50 percent by 2023 as new listings multiplied, and a 2026 update from the same source pointed to a 10 percent island-wide drop in both occupancy and average daily rates year-on-year.</p><p>Remote workers typically prefer stays of two to six weeks rather than a long weekend, and they expect reliable fiber internet and a dedicated workspace. Monthly packages are generally priced 30 to 50 percent below the equivalent per-night total, giving renters a discount for calendar certainty and giving owners a more predictable occupancy base. However, a <a href="https://www.bukitvista.com/blog/bali-rental-market-decline-2025" data-external="true">Bukit Vista</a> analysis from April 2025 found that the active nomad pool is narrowing as major corporations roll out return-to-office policies in the US and Europe, and that digital nomads are becoming more price-sensitive.</p><p>The areas that capture nomad demand most reliably are Canggu, Berawa, Pererenan, Seminyak, and Ubud, each with established coworking infrastructure and fast internet close to most villas. Tabanan and the Kaba Kaba corridor sit roughly 20 to 30 minutes from Canggu and attract buyers looking for lower land prices while staying within reach of the nomad community. Properties with private workspace and fiber connectivity tend to hold occupancy better than generic vacation villas in oversupplied corridors. Well-managed villas in supply-constrained parts of Canggu and Seminyak see gross yields typically quoted in the 8 to 12 percent range before deductions; management fees, Indonesian income tax, and maintenance bring net returns considerably lower. This is market context only and not financial advice. Outcomes depend on location, management quality, and market conditions at the time of purchase.</p>`,
    venues: [],
    faq: [
      {
        question: "Do digital nomads prefer short-term or monthly stays in Bali?",
        answer:
          "Most digital nomads in Bali book stays of two to six weeks rather than weekend breaks, with monthly packages a common choice. Monthly bookings are typically priced 30 to 50 percent below the equivalent nightly total, giving renters a discount for calendar certainty and giving owners a reliable occupancy base. The most popular setup is a private villa with a dedicated workspace and fiber internet.",
      },
      {
        question: "How has the remote work trend changed occupancy for Bali villas since 2022?",
        answer:
          "Remote work drove a surge in listing supply as well as in demand. Bali Airbnb inventory grew 162 percent from 2022 to 2025 per Villa Finder citing Airbtics data. In Canggu, which absorbed the largest share of new listings, median occupancy fell from above 65 percent in 2022 to around 50 percent by 2023. A 2026 update noted a 10 percent island-wide drop in both occupancy and average daily rates year-on-year, reflecting oversupply pressure in popular corridors.",
      },
      {
        question: "Which Bali areas benefit most from digital nomad demand for villa rentals?",
        answer:
          "Canggu, Berawa, Pererenan, Seminyak, and Ubud capture the most nomad demand because each has dense coworking infrastructure and fast internet. Tabanan and the Kaba Kaba area attract buyers seeking lower land prices while remaining 20 to 30 minutes from the Canggu nomad hub. Within all these areas, properties with private workspace and fiber connectivity hold occupancy more consistently than standard vacation villas.",
      },
    ],
    publishedAt: "2026-10-19",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/digital-nomad-bali-garden-laptop.webp",
    gallery: [
      {
        url: "/blog/villa-pool-remote-work-laptop.webp",
        alt: "A woman with curly hair works on a laptop while sitting by the edge of a sunlit villa pool, illustrating how remote workers book Bali villas for extended stays with workspace access",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/4458357/",
      },
      {
        url: "/blog/bali-villa-guests-infinity-pool.webp",
        alt: "Two guests stand at the edge of a Balinese infinity pool in front of a traditional wooden villa, looking out over ocean views, representing the villa rental demand driven by longer-stay visitors",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/34519516/",
      },
    ],
    citations: [
      {
        label: "BPS Bali Province - Tourism Overview June 2026: 3.2 million foreign tourist arrivals in H1 2026 (Tier 1: Statistics Indonesia official provincial data)",
        url: "https://bali.bps.go.id/en/pressrelease/2026/08/03/718054/perkembangan-pariwisata-provinsi-bali-juni-2026.html",
      },
      {
        label: "Villa Finder Bali Market Study citing Airbtics 2024 data: 38,998 active Airbnb listings, median occupancy 65%, average daily rate USD 97; 162% inventory growth 2022-2025; 10% YoY drop in occupancy and ADR in 2026 (Tier 2: established Bali villa portal citing Airbtics transaction data)",
        url: "https://www.villa-finder.com/magazine/rental-tips/market-study/",
      },
      {
        label: "Bukit Vista - Long-Term Rental Market Analysis April 2025: digital nomad demand narrowing as corporate return-to-office policies reduce the remote-worker tenant pool; nomads becoming more price-sensitive (Tier 2: established Bali property management operator with direct booking data)",
        url: "https://www.bukitvista.com/blog/bali-rental-market-decline-2025",
      },
    ],
  },
  {
    slug: "bali-off-plan-villa-handover-inspection-guide",
    title: "Bali Off-Plan Villa Handover: Inspection and Defect Guide",
    category: "investment",
    imageUrl: null,
    sortOrder: 107,
    metaDescription:
      "How to inspect a Bali off-plan villa at handover, what defects to look for, and your rights under Indonesian law if the developer will not fix them.",
    body: `<p>At Bali villa handover, do not sign the handover document before you have worked through the property room by room with a written snagging list. The most common defects in newly built Bali villas are moisture intrusion through walls or rooflines, ungrounded electrical sockets, and gaps around window and door frames.</p><p>Waterproofing is the most important single item to check in a tropical climate. Indonesia's wet season puts every roof, balcony, and window frame under sustained pressure. Signs of inadequate waterproofing include damp patches at ceiling corners, water marks on concrete slab undersides, seepage where window frames meet the render, and any smell of mold on arrival. If handover falls in the dry season, a moisture-meter check can reveal hidden damp before the first rains confirm it. Run all taps, showers, and toilet flushes. Test each electrical socket and the residual current device in the fuse panel. Switch every light fitting and air conditioning unit on and off. Check that tiles are flat, grouted cleanly, and hollow-free by tapping them. Open and close every door and window to confirm frames are true and latches seat correctly.</p><p>A thorough handover inspection of a three to four bedroom villa typically takes two to four hours. Bringing an independent inspector rather than relying on the developer's walkthrough gives you a dated, photographed report that can be sent back to the developer as a formal defect notice. Many Bali buyers negotiate to hold back five to ten percent of the total purchase price until the developer has rectified the defects recorded at handover. Any developer who resists this arrangement warrants extra scrutiny before you sign.</p><p>Indonesian law gives you more leverage than many buyers realise. If a developer fails to deliver a property that matches the agreed specifications, Articles 1266 and 1267 of the Indonesian Civil Code entitle the buyer to demand performance, contract termination, or compensation. The Consumer Protection Law (Law No. 8 of 1999) places the burden on the developer to remedy defects in goods and services supplied, and the Housing Law (Law No. 1 of 2011) sets construction quality obligations for residential property sales. Before signing the handover form, make sure any agreed defect remediation timeline is written down and countersigned. Once you sign an unconditional handover document, enforcing repairs becomes significantly harder.</p>`,
    venues: [],
    faq: [
      {
        question: "What is a snagging list and do Bali developers accept one at handover?",
        answer:
          "A snagging list is a written record of defects, incomplete work, and items that do not match the agreed specification, compiled during the handover walkthrough. Reputable Bali developers will accept a formal snagging list and agree a timeline to fix each item before or shortly after handover. Photograph every defect, date the report, and ask the developer to countersign it. Avoid signing an unconditional handover form until the most significant defects are resolved or a written fix schedule is in place.",
      },
      {
        question: "What are the most common defects found in newly built Bali villas?",
        answer:
          "Moisture intrusion is the most common and most costly defect in Bali's tropical climate, showing up as damp patches, roof leaks, or window seepage. Electrical issues include ungrounded sockets and incorrectly wired panels. Other frequent findings are poorly laid or hollow tiles, misaligned door and window frames, inadequate drainage grading on terraces and balconies, and incomplete grouting or render. A post-rain walkthrough or a moisture-meter test during a dry-season handover is the most reliable way to surface water problems before they cause damage.",
      },
      {
        question: "What happens if a Bali developer refuses to fix defects found at handover?",
        answer:
          "Under Articles 1266 and 1267 of the Indonesian Civil Code, a buyer can demand that the developer perform its contractual obligations, seek contract termination, or claim compensation for losses caused by the defects. The Consumer Protection Law (Law No. 8 of 1999) also places a duty on the developer to remedy defects in goods or services supplied. In practice, the strongest leverage is a PPJB that ties a portion of the purchase price to satisfactory defect resolution. Arbitration through BANI (the Indonesian Arbitration Board) is faster than the Indonesian court system for most defect claims.",
      },
    ],
    publishedAt: "2026-10-20",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/villa-handover-inspection-hardhat-clipboard.webp",
    gallery: [
      {
        url: "/blog/villa-snagging-checklist-inspector.webp",
        alt: "A building inspector in a high-visibility vest holds a detailed home inspection checklist on a clipboard, representing the snagging process at a new Bali villa handover",
        credit: "Pexels / RDNE Stock project",
        sourceUrl: "https://www.pexels.com/photo/8293680/",
      },
      {
        url: "/blog/buyers-agent-inspect-unfinished-property.webp",
        alt: "A couple and their agent walk through the bare concrete interior of an unfinished off-plan property, reviewing the space before accepting handover",
        credit: "Pexels / Pavel Danilyuk",
        sourceUrl: "https://www.pexels.com/photo/7937362/",
      },
    ],
    citations: [
      {
        label: "Bali Home Inspector - common villa defect types including moisture intrusion, ungrounded sockets, and exterior wall gaps; inspection duration two to four hours (Tier 2: established Bali building inspection service)",
        url: "https://balihomeinspector.com/",
      },
      {
        label: "Bukit Vista - Bali Villa Construction Issues 2025: inadequate waterproofing as leading defect category in tropical climate; signs include roof and balcony leaks and window seepage (Tier 2: established Bali property management operator with direct build experience)",
        url: "https://www.bukitvista.com/?p=111576",
      },
      {
        label: "Indonesian Civil Code (KUHPerdata) Articles 1266-1267: buyer rights to demand performance, seek contract termination, or claim compensation when a developer fails to deliver per specification (Tier 1: Indonesian statute)",
        url: "https://peraturan.bpk.go.id/Details/33739",
      },
      {
        label: "Indonesia Consumer Protection Law No. 8 of 1999 (UU Perlindungan Konsumen): developer obligation to remedy defects in goods and services supplied to consumers (Tier 1: Indonesian statute)",
        url: "https://peraturan.bpk.go.id/Details/44558",
      },
    ],
  },
  {
    slug: "bali-property-personal-use-vs-rental-investment",
    title: "Bali Property: Personal Use vs Rental Investment",
    category: "investment",
    imageUrl: null,
    sortOrder: 108,
    metaDescription:
      "Buying Bali property for personal use vs rental income changes your permit, ownership structure, and tax position. Here is what every foreign buyer needs to know.",
    body: `<p>The key difference is legal structure and tax. If you buy a Bali villa purely for personal stays, a leasehold in your own name is enough and no rental permit is required. The moment you charge guests for any night's stay, you need a rental operating license and, as a foreign buyer, a PT PMA company to hold that license legally.</p><p>Under Indonesian law, the Pondok Wisata license that covers small-scale short-term villa rentals can only be held by Indonesian citizens. A foreign buyer cannot obtain one directly. To operate a rental legally, a foreigner must use a <a href="https://emerhub.com/bali/pt-pma-setup/" data-external="true">PT PMA</a> (foreign-owned limited liability company) with the appropriate tourism business registration. The villa is then held under Hak Guna Bangunan (HGB) title in the PT PMA's name. Minimum paid-up capital for a PT PMA operating a villa is generally IDR 2.5 billion, and the structure carries ongoing annual compliance costs of roughly USD 2,000 to 5,000.</p><p>The tax treatment also changes depending on use. A villa you hold personally and occupy yourself does not generate taxable rental income. Once you start receiving rent, Indonesian final income tax (PPh Final Article 4(2)) applies at 10 percent of gross rental receipts for a PT PMA or Indonesian tax resident. If you are a non-resident individual receiving rent without a local corporate structure, PPh Article 26 withholds 20 percent at source. The US and Indonesia do not have a comprehensive income tax treaty, so US investors cannot use a treaty rate to reduce that withholding below the standard level. UAE investors face similar treatment, as Indonesia's treaty with the UAE covers limited categories of income.</p><p>Hybrid use, owning the villa for personal enjoyment part of the year and renting it for the rest, is legal and common among Bali investors. The rental permit and PT PMA structure must already be in place before any commercial booking is accepted. Only the periods during which the villa generates rental income trigger tax obligations. Weeks you spend at the property as the owner do not count as taxable rental income.</p><p>If there is any chance you will ever earn rental income from the property, setting up the PT PMA and obtaining the rental license before purchase is the smarter sequence. Converting a personal leasehold to a PT PMA structure after the fact is possible but involves additional notary fees, a new leasehold agreement, and fresh transfer costs. Getting the structure right from day one costs less overall. This is not financial or legal advice; confirm the right structure with an Indonesian tax consultant and a licensed notary before committing.</p>`,
    venues: [],
    faq: [
      {
        question:
          "Do I need a different permit to rent my Bali villa out versus using it personally?",
        answer:
          "Yes. For personal use only, no rental permit is required. For any commercial rental, foreigners must operate through a PT PMA with a tourism business license. The Pondok Wisata license that covers small-scale short-term rentals in Bali is restricted to Indonesian citizens and cannot be obtained directly by a foreign buyer or a foreign-owned company.",
      },
      {
        question:
          "How does intended use (personal vs rental) affect the PT PMA structure in Bali?",
        answer:
          "If you plan to use the villa purely for personal stays, a leasehold in your own name is sufficient, and you avoid the PT PMA setup costs (roughly USD 2,000 to 5,000) and annual compliance fees. If any rental income is planned, the PT PMA is necessary: it holds the property under HGB title, employs villa staff legally, holds the rental license, and acts as the tax entity that pays the 10 percent PPh Final on gross rental receipts.",
      },
      {
        question:
          "Can I use my Bali villa part of the year personally and rent it the rest?",
        answer:
          "Yes, hybrid use is common and legal. The rental structure and permit must be in place before accepting any paid booking. Indonesian tax applies only to the rental periods. Weeks you occupy the villa yourself do not generate rental income tax obligations. The PT PMA's annual accounts reflect both rental income and owner-use periods, which a local accountant will track for you.",
      },
    ],
    publishedAt: "2026-10-21",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/bali-traditional-villa-pool-personal-use.webp",
    gallery: [
      {
        url: "/blog/villa-aerial-view-private-pool-owner.webp",
        alt: "Aerial drone view of a private villa with a small pool set within tropical greenery, with the owner floating in the water, illustrating personal use of a vacation property",
        credit: "Pexels / IslandHopper X",
        sourceUrl: "https://www.pexels.com/photo/15214460/",
      },
      {
        url: "/blog/villa-pool-sun-loungers-tropical-rental.webp",
        alt: "A modern tropical villa with a pool, sun loungers, and outdoor seating arranged for guests, representing a short-term rental setup",
        credit: "Pexels / Alef Morais",
        sourceUrl: "https://www.pexels.com/photo/34277699/",
      },
    ],
    citations: [
      {
        label:
          "Emerhub - Pondok Wisata license in Bali: restricted to Indonesian citizens; foreigners cannot hold one directly and must use a PT PMA with a tourism business registration to operate short-term rentals (Tier 2: established Indonesia company-setup consultancy)",
        url: "https://emerhub.com/bali/pondok-wisata-license/",
      },
      {
        label:
          "Emerhub - Renting out a villa in Bali as a foreigner: PT PMA required with appropriate KBLI tourism code; villa held under HGB title; minimum paid-up capital IDR 2.5 billion (Tier 2: established Indonesia company-setup consultancy)",
        url: "https://emerhub.com/bali/renting-out-villa-in-bali/",
      },
      {
        label:
          "Pajak.com - PPh Final Article 4(2) rental income tax: 10 percent of gross rent on land and buildings, paid by the 10th of the following month; final tax, not included in annual return (Tier 2: Indonesian tax news and guidance site with DJP-aligned guidance)",
        url: "https://www.pajak.com/pajak/sewakan-tanah-atau-bangunan-kena-pph-final-ini-tarif-dan-contoh-penghitungannya/",
      },
      {
        label:
          "Indonesian Directorate General of Taxes (DJP) - PPh Article 26: 20 percent withholding on Indonesian-source income paid to non-resident foreign taxpayers without a domestic corporate structure (Tier 1: Indonesian tax authority)",
        url: "https://www.pajak.go.id/id/pph-pasal-26",
      },
    ],
  },
  {
    slug: "eco-sustainable-villa-bali-investment-value",
    title: "Are Eco-Friendly Bali Villas a Better Investment?",
    category: "investment",
    imageUrl: null,
    sortOrder: 109,
    metaDescription:
      "Eco-friendly Bali villas attract sustainability-minded guests and cut running costs. Here is what the investment case actually looks like for a foreign buyer.",
    body: `<p>Eco-friendly villas in Bali attract a growing segment of guests who actively seek sustainable accommodation, and demand for those stays is real. Whether that demand translates into consistently higher returns than a conventional villa is less certain. The investment case rests on a potential rate premium, lower running costs, and differentiated appeal in a crowded market.</p><p>Sustainable features in a Bali villa typically include bamboo or reclaimed-timber framing, rooftop solar panels, rainwater harvesting, greywater recycling, and natural ventilation that reduces air conditioning load. A 2023 <a href="https://www.greenkey.global/stories-news-1/2023/05-rising-popularity-of-eco-accomodations-bookingsustainabletravelreport-5zfs" data-external="true">Booking.com Sustainable Travel Report</a> found that 43 percent of travelers worldwide said they would pay more for accommodation with a sustainability certification. That is a meaningful signal, but stated intent and actual booking behavior are not the same thing.</p><p>Indonesia has its own green building rating system, <a href="https://gbci.or.id" data-external="true">GREENSHIP</a>, run by the Green Building Council Indonesia. Certification is voluntary for private villas and uptake in Bali remains low. A 2024 study of villa development in Badung Regency found green building implementation averaging around 64 percent, with solar and energy efficiency as the main gaps. Unclear certification criteria were identified as the primary obstacle to broader adoption.</p><p>On running costs, rooftop solar systems can offset a material share of PLN grid electricity, which is billed at commercial tariffs for short-term rental properties. Reducing that ongoing bill improves net yield. The payback period depends on system size, panel quality, and occupancy, but solar is now common in new Bali developments rather than a premium add-on. Rainwater capture and greywater recycling similarly reduce monthly utility costs in areas where PDAM water supply is intermittent.</p><p>The resale case is harder to verify. Bali agency sources cite premiums of 10 to 15 percent for eco-positioned properties, but those figures are not confirmed by independent market data. Eco-positioned villas do tend to attract longer average stays and repeat bookings from sustainability-minded travelers, a guest segment growing faster than leisure-only visitors.</p><p>Location and professional management still drive the majority of returns. An eco villa in a weak rental corridor will not outperform a well-managed conventional villa near Canggu or Tabanan. Treat green features as a differentiator that supports marketing and reduces operating costs, not as a standalone investment thesis. This is not financial advice; returns depend on property specifics, location, and management quality.</p>`,
    venues: [],
    faq: [
      {
        question:
          "Do eco villas command higher nightly rates in Bali than conventional villas?",
        answer:
          "Demand for sustainable stays is growing: a 2023 Booking.com survey found 43 percent of travelers would pay more for eco-certified accommodation. In practice, the rate premium for a Bali eco villa depends on marketing and management. Agency sources suggest 10 to 15 percent above comparable conventional villas, but that figure is not confirmed by independent market data.",
      },
      {
        question:
          "What makes a Bali villa count as sustainable and does it affect resale value?",
        answer:
          "Common features include bamboo or reclaimed-timber construction, rooftop solar panels, rainwater harvesting, greywater recycling, and passive cooling design. Indonesia has a voluntary green building certification called GREENSHIP, run by the Green Building Council Indonesia, though private villa uptake in Bali is low. A resale premium for eco features is claimed by agency sources but is not independently verified.",
      },
      {
        question:
          "What are the upfront and ongoing cost differences for a green-built Bali villa?",
        answer:
          "Green features add to the initial build cost through solar panel systems, sustainable materials, and water management infrastructure. The offsetting benefit is lower ongoing utility costs: rooftop solar reduces reliance on PLN commercial electricity tariffs. Bamboo structure requires specific maintenance to prevent moisture damage, so budget for annual treatment costs alongside the utility savings.",
      },
    ],
    publishedAt: "2026-10-22",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/bali-bamboo-villa-stream-natural.webp",
    gallery: [
      {
        url: "/blog/tropical-villa-solar-panels-pool-aerial.webp",
        alt: "Aerial view of a tropical resort villa with an extensive rooftop solar panel array and a large swimming pool surrounded by lush tropical trees, showing green energy in a villa rental investment",
        credit: "Angel Ojeda Perez via Pexels",
        sourceUrl: "https://www.pexels.com/photo/19065333/",
      },
      {
        url: "/blog/indonesia-villa-solar-panels-garden-aerial.webp",
        alt: "Top-down aerial view of a large Indonesian villa rooftop covered with solar panels, with a manicured garden below, showing renewable energy adoption in Indonesian property",
        credit: "Tomfisk via Pexels",
        sourceUrl: "https://www.pexels.com/photo/7086834/",
      },
    ],
    citations: [
      {
        label:
          "Booking.com Sustainable Travel Report 2023 via Green Key Global: 43 percent of travelers worldwide would pay more for accommodation with a sustainability certification; 65 percent feel better about staying somewhere with a green label (Tier 2: industry sustainability certification body citing Booking.com annual survey of 30,000 plus travelers)",
        url: "https://www.greenkey.global/stories-news-1/2023/05-rising-popularity-of-eco-accomodations-bookingsustainabletravelreport-5zfs",
      },
      {
        label:
          "Green Building Council Indonesia (GBCI) - GREENSHIP: Indonesia's national voluntary green building rating system; applicable to residential and commercial buildings; private villa certification uptake in Bali remains low as of 2024 (Tier 1: Indonesian industry standards body aligned with government green building policy)",
        url: "https://gbci.or.id",
      },
      {
        label:
          "Jurnal Permukiman (Indonesian Ministry of PUPR settlement research journal) - Green Building Assessment of Villas in Badung Regency, Bali (2024): study of villa projects found average green building implementation rate of 64.24 percent; main obstacles were unclear certification criteria and limited government outreach on energy savings and eco materials (Tier 2: peer-reviewed government settlement research journal)",
        url: "https://jurnalpermukiman.pu.go.id/index.php/JP/article/view/522",
      },
    ],
  },
  {
    slug: "bali-vs-abu-dhabi-property-investment",
    title: "Bali vs Abu Dhabi Property for Foreign Investors",
    category: "investment",
    imageUrl: null,
    sortOrder: 110,
    metaDescription:
      "Bali vs Abu Dhabi property: freehold rules, rental yields, entry prices, Golden Visa vs Second Home Visa, and tax. A plain comparison for foreign investors.",
    body: `<p>Both Bali and Abu Dhabi let foreign nationals buy property, but the legal structures, entry prices and yield profiles differ markedly. Abu Dhabi offers freehold title inside designated investment zones, while Bali restricts foreigners to leasehold or a company-based structure. Which market makes more sense for you depends on your budget, tax position and intended use of the asset.</p><p>In Abu Dhabi, foreigners can hold freehold title inside designated investment zones established under <a href="https://www.modon.com/real-estate/blog/a-complete-guide-to-buying-property-in-abu-dhabi" data-external="true">Law No. 13 of 2019</a>, administered by the Abu Dhabi Real Estate Centre (ADREC). The main zones include Saadiyat Island, Yas Island, Reem Island, Al Maryah Island, Al Reef, Raha Beach and Hudayriyat Island. Outside these zones, ownership remains restricted to UAE and GCC nationals. The registration fee is 2% of the purchase price. In Bali, foreigners cannot hold freehold (Hak Milik) title directly. The two main routes are a personal leasehold (typically 25 plus 25 years, extendable) or buying through a foreign-owned company (PT PMA), which can hold land under a Hak Guna Bangunan title. See our <a href="/blog/freehold-vs-leasehold-bali">guide to freehold vs leasehold in Bali</a> for a full breakdown.</p><p>Abu Dhabi's gross rental yields average roughly 5 to 8% across the city, with apartments outperforming villas. <a href="https://www.globalpropertyguide.com/middle-east/united-arab-emirates/rental-yields" data-external="true">Global Property Guide</a> put the UAE average at around 4.9% in mid-2026. Bali gross yields vary more widely: established agencies cite 8 to 15% for well-located short-term rental villas in prime corridors, though net yields after management fees, tax and maintenance are lower. The entry price gap is significant. Saadiyat Island apartments traded at roughly AED 33,000 per sqm (around USD 9,000 per sqm) in early 2025, according to portal data. Bali off-plan villas and townhouses in emerging corridors such as Tabanan and Kaba Kaba start from around USD 150,000 to USD 250,000.</p><p>Buying property in Abu Dhabi worth AED 2 million or more (approximately USD 545,000 at the current peg) qualifies for the <a href="https://adro.gov.ae/Visas/Types-of-Visas/Abu-Dhabi-Golden-Visa/Investors" data-external="true">UAE Golden Visa</a>, a 10-year renewable residency. Bali's Second Home Visa requires a minimum deposit of USD 130,000 in an Indonesian bank account and gives a stay of up to 10 years; it is not tied to property title. On tax, the UAE levies no personal income tax on rental earnings. In Indonesia, foreign individual landlords typically pay 10% withholding tax on gross rental income. See our <a href="/blog/tax-for-foreign-property-owners-bali">Bali rental income tax guide</a> for details.</p><p>Currency is a further consideration. The UAE dirham is pegged to the US dollar at AED 3.67, removing exchange-rate risk for USD-based investors. Bali property deals are often USD-denominated at the sales stage, but rental income and operating costs flow in Indonesian rupiah, so exchange-rate movement affects net returns. Abu Dhabi suits buyers who want freehold title, a larger capital commitment, the Golden Visa and a liquid, dollar-pegged market. Bali suits buyers seeking higher gross yields, a lower entry cost and a lifestyle-driven asset with strong short-term rental demand. This is not financial advice; returns depend on location, management and individual tax circumstances.</p>`,
    venues: [],
    faq: [
      {
        question:
          "Can foreigners own freehold property in Abu Dhabi more easily than in Bali?",
        answer:
          "Yes, within limits. Abu Dhabi allows foreign nationals to hold freehold title inside designated investment zones (Law No. 13 of 2019, ADREC). Key zones include Saadiyat Island, Yas Island and Reem Island. Outside those zones, ownership is restricted to UAE and GCC nationals. In Bali, foreigners cannot hold freehold (Hak Milik) title under any structure. The options are a personal leasehold or a PT PMA company holding HGB title.",
      },
      {
        question:
          "How do Bali and Abu Dhabi rental yields compare for residential investors?",
        answer:
          "Abu Dhabi gross yields average roughly 5 to 8% city-wide, with apartments typically outperforming villas. Global Property Guide put the UAE average at around 4.9% in mid-2026. Bali gross yields for well-managed short-term rental villas in prime areas are cited at 8 to 15% by established agencies, though net yields after management fees, tax and maintenance are materially lower. Neither figure is a guarantee; results depend on location, management and occupancy.",
      },
      {
        question:
          "What visa does buying property in Abu Dhabi give versus Bali?",
        answer:
          "Buying property in Abu Dhabi worth AED 2 million or more (roughly USD 545,000) qualifies for the UAE Golden Visa, a 10-year renewable residency that covers spouses and children. In Bali, the Second Home Visa is not linked to property title: it requires a USD 130,000 minimum deposit held in an Indonesian bank account and gives up to a 10-year stay. Investors holding a PT PMA company in Indonesia can qualify for a KITAS investor visa through that company instead.",
      },
    ],
    publishedAt: "2026-10-23",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/abu-dhabi-skyline-gulf-waterfront.webp",
    gallery: [
      {
        url: "/blog/abu-dhabi-etihad-towers-glass-facade.webp",
        alt: "Close-up of the Etihad Towers in Abu Dhabi, showing the distinctive curved glass and steel facade of one of the emirate's most recognizable luxury residential and commercial towers",
        credit: "Lucas P. Carlini via Pexels",
        sourceUrl: "https://www.pexels.com/photo/2883603/",
      },
      {
        url: "/blog/abu-dhabi-etihad-towers-city-dusk.webp",
        alt: "Abu Dhabi street scene at dusk with the Etihad Towers and other high-rise buildings lit up against a golden sunset sky, with palm trees and traffic on the foreground boulevard",
        credit: "m7kk via Pexels",
        sourceUrl: "https://www.pexels.com/photo/5045851/",
      },
    ],
    citations: [
      {
        label:
          "Abu Dhabi Real Estate Centre (ADREC) - Law No. 13 of 2019: foreign freehold ownership inside designated investment zones (Saadiyat, Yas, Reem, Al Maryah, Al Reef, Raha Beach, Hudayriyat, Al Ghadeer); 2% registration fee on purchase; administered by ADREC (Tier 1: Abu Dhabi government framework; cited via Modon Real Estate comprehensive 2025 guide)",
        url: "https://www.modon.com/real-estate/blog/a-complete-guide-to-buying-property-in-abu-dhabi",
      },
      {
        label:
          "Abu Dhabi Real Estate Investor Visa (Golden Visa) - Abu Dhabi Residents Office (ADRO): property valued at AED 2,000,000 or more qualifies for a 10-year renewable residency; covers spouses and children; off-plan requires evidence of at least AED 2,000,000 in payments made to the developer (Tier 1: official Abu Dhabi government residency portal)",
        url: "https://adro.gov.ae/Visas/Types-of-Visas/Abu-Dhabi-Golden-Visa/Investors",
      },
      {
        label:
          "Global Property Guide - UAE Rental Yields: UAE city average gross residential yield approximately 4.94% as of Q2 2026; methodology based on advertised rent versus sales price comparisons across Abu Dhabi and Dubai (Tier 2: established international residential property yield data portal)",
        url: "https://www.globalpropertyguide.com/middle-east/united-arab-emirates/rental-yields",
      },
      {
        label:
          "Engel and Volkers Abu Dhabi Property Investment Guide 2026: average rental yields across Abu Dhabi typically range from 5 to 8% gross; apartments outperform villas; Saadiyat and Yas Island classified as premium with highest capital appreciation (Tier 2: established international real estate agency with Abu Dhabi office and market reports)",
        url: "https://www.engelvoelkers.com/ae/en/resources/abu-dhabi-property-investment",
      },
      {
        label:
          "Economy Middle East citing Savills Q1 2025 Abu Dhabi data: average sales price AED 16,200 per sqm, up 13.4% year-on-year; Saadiyat apartment prices approximately AED 3,081 per sq ft (around AED 33,200 per sqm) per Dubizzle annual market report 2025 (Tier 2: Savills international consultancy data cited in regional business press)",
        url: "https://economymiddleeast.com/news/abu-dhabi-real-estate-property-prices-surge-13-4-percent-amid-supply-constraints-in-q1-2025",
      },
    ],
  },
  {
    slug: "bali-vs-sri-lanka-property-investment",
    title: "Bali vs Sri Lanka Property for Foreign Investors",
    category: "investment",
    imageUrl: null,
    sortOrder: 111,
    metaDescription:
      "Bali vs Sri Lanka property for foreign investors: ownership structures, rental yields, entry prices and economic risk. A plain comparison for US and UAE buyers.",
    body: `<p>Both Bali and Sri Lanka bar foreigners from holding freehold land directly, so the ownership structure question comes first. Bali offers a cleaner company route than Sri Lanka, a deeper short-term rental market and a more stable macro backdrop. Those three differences explain why most yield-focused buyers choose Bali over Colombo or Galle, even though Sri Lanka is a genuine recovery play for buyers comfortable with frontier-market volatility.</p><p>Sri Lanka's <a href="https://lankalaw.net/wp-content/uploads/2025/03/Land-Restrictions-on-Alienation-Consolidated-2024.pdf" data-external="true">Land Restrictions on Alienation Act (No. 38 of 2014, operative from January 1, 2013)</a> bans freehold transfers to foreigners and to companies with more than 50% foreign ownership. The two practical routes are a long-term land lease or purchasing through a locally incorporated company where the foreign shareholder holds no more than 49%. A 2018 amendment also permits foreigners to buy condominium units at any floor, provided the full purchase price is paid in foreign currency. In Bali, the same freehold ban applies under Indonesian law (Hak Milik is restricted to Indonesian nationals), but Bali's PT PMA structure allows 100% foreign ownership of the operating entity. That removes the need for a local majority shareholder and gives the investor full control and a cleaner exit path. See our guide to <a href="/blog/pt-pma-setup-bali-property">setting up a PT PMA to buy Bali property</a> for the steps involved.</p><p>Sri Lanka's property market suffered a sharp correction in 2022 when the country defaulted on external debt for the first time in its history and entered an IMF rescue program. Recovery is real: land values in the Western Province rose roughly 12% year-on-year in 2025, with some Colombo suburban areas up closer to 20%. Coastal beachfront plots in the south are attracting foreign interest again. However, no local bank financing is available to foreign buyers, so purchases must be funded entirely from abroad. Bali off-plan villas and townhouses in corridors like Kaba Kaba and Tabanan start from around USD 150,000 to USD 250,000. Sri Lanka entry prices range widely by location and product type.</p><p>Published residential yields for Colombo sit at roughly 3 to 6% gross for long-term lets, with limited published data on coastal short-term villa returns. Bali gross yields for well-managed short-term rental villas in prime locations are typically quoted at 8 to 15% by established agencies, with net yields lower after management fees, tax and maintenance. Indonesia levies a 10% withholding tax on gross rental income for individual foreign landlords. Sri Lanka also taxes nonresident rental income; rates have shifted with recent fiscal reforms, so consult a Sri Lanka Inland Revenue-registered tax adviser for current figures before proceeding. Neither yield figure is a guarantee. This is not financial advice; outcomes depend on location, management quality and your individual tax position.</p>`,
    venues: [],
    faq: [
      {
        question: "Can foreigners own property in Sri Lanka more easily than in Bali?",
        answer:
          "Neither market allows foreigners to hold freehold land directly. Sri Lanka's Land Restrictions on Alienation Act (No. 38 of 2014) bans freehold transfers to foreigners and to companies with more than 50% foreign ownership, so the company route caps foreign shareholding at 49%. Condominiums at any floor are available to foreigners since a 2018 amendment, paid entirely in foreign currency. In Bali, foreigners also cannot hold freehold (Hak Milik), but the PT PMA company structure allows 100% foreign ownership, giving an investor full control without a local majority partner.",
      },
      {
        question: "How do Bali and Sri Lanka rental yields compare for villa investors?",
        answer:
          "Published long-term residential yields in Colombo are roughly 3 to 6% gross. Bali gross yields for well-managed short-term rental villas in prime locations are typically quoted at 8 to 15% by established agencies, though net yields after management fees, tax and maintenance are materially lower. Coastal short-term villa data for Sri Lanka is limited and hard to benchmark. Neither figure is a guarantee; results depend on occupancy, location and management.",
      },
      {
        question: "What risks should a US or UAE investor know before buying in Sri Lanka vs Bali?",
        answer:
          "Sri Lanka experienced a sovereign debt default and severe economic crisis in 2022, with the rupee losing roughly 45% of its value against the USD. The IMF program and falling interest rates have stabilised the market, but currency and political risk remain higher than in Bali. Bali's investment environment is more established, with a mature short-term rental ecosystem and property deals commonly denominated in USD. Both markets require local legal advice; Sri Lanka additionally requires a careful look at the 49% foreign ownership cap on company structures before committing.",
      },
    ],
    publishedAt: "2026-10-24",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/sri-lanka-palm-beach-aerial.webp",
    gallery: [
      {
        url: "/blog/colombo-skyline-lotus-tower.webp",
        alt: "Aerial daytime view of Colombo city skyline with the iconic Lotus Tower rising above the urban landscape, Beira Lake in the foreground, representing Sri Lanka's commercial capital and its property market",
        credit: "Sofiia Asmi via Pexels",
        sourceUrl: "https://www.pexels.com/photo/33511789/",
      },
      {
        url: "/blog/sri-lanka-tropical-coastline-aerial.webp",
        alt: "Aerial view of a Sri Lankan southern coastal town with turquoise sea, sandy beach, and lush palm tree-covered land showing the beachfront property landscape that attracts foreign investors",
        credit: "Hilmy Naz via Pexels",
        sourceUrl: "https://www.pexels.com/photo/18072131/",
      },
    ],
    citations: [
      {
        label:
          "Land Restrictions on Alienation Act No. 38 of 2014 (Sri Lanka), consolidated 2024 edition: prohibits freehold transfers to foreigners, foreign companies, and Sri Lankan companies with more than 50% foreign shareholding; operative from January 1, 2013; 2018 amendment removed the fourth-floor restriction on condominium purchases by foreigners (Tier 1: Sri Lanka statute published on LankaLaw.net legal database)",
        url: "https://lankalaw.net/wp-content/uploads/2025/03/Land-Restrictions-on-Alienation-Consolidated-2024.pdf",
      },
      {
        label:
          "LankaPropertyWeb / Biz English Ada Derana - Real Estate Market Outlook 2025: Western Province land prices up approximately 12% year-on-year; Colombo suburban areas (Piliyandala, Athurugiriya, Homagama) up 14 to 16%; some areas up ~20%; roughly 25 new residential developments and 2,500 units launched in the prior year; beachfront land in southern coastal areas in demand from foreign buyers (Tier 2: established Sri Lankan property listing platform annual market report)",
        url: "https://bizenglish.adaderana.lk/land-prices-surge-up-to-20-as-real-estate-market-responds-to-lower-rates-and-economic-stability",
      },
      {
        label:
          "Global Property Guide - Sri Lanka residential overview: country does not publish official house price statistics; long-term residential yields in Colombo historically in the 3 to 6% gross range; no local bank mortgage financing available to foreign buyers; purchases must be funded entirely from abroad (Tier 2: established international residential property data portal)",
        url: "https://www.globalpropertyguide.com/Asia/Sri-Lanka",
      },
    ],
  },
  {
    slug: "bali-vs-turkey-property-investment",
    title: "Bali vs Turkey Property for Foreign Investors",
    category: "investment",
    imageUrl: null,
    sortOrder: 112,
    metaDescription:
      "Bali vs Turkey property for foreign investors: freehold ownership, citizenship by investment, rental yields and closing costs compared for US and UAE buyers.",
    body: `<p>Turkey lets foreigners hold freehold title (Tapu Senedi) directly in their own name, without a company structure. Indonesian law does not permit this for Bali property. That structural difference is the most practical starting point for comparing the two markets.</p><p>Under Turkey's Land Registry and Cadastre rules, foreign individuals can buy, register and hold Turkish real estate in their name. The main restrictions are a ban on purchases in military or security zones, a 30-hectare nationwide cap per person, and a rule that foreigners cannot collectively own more than 10% of private land in any district. In Bali, foreigners cannot hold Hak Milik (SHM freehold) under Indonesian law. The practical routes are a long-term leasehold or acquiring property through a <a href="/blog/pt-pma-setup-bali-property">PT PMA</a>, a 100% foreign-owned Indonesian company that adds around $2,000 to $5,000 to set up and roughly $1,000 to $1,500 per year to maintain in compliance costs.</p><p>Turkey's citizenship-by-investment program is a significant differentiator. A minimum property investment of $400,000 held for at least three years qualifies the buyer and their immediate family for Turkish citizenship. Bali offers no equivalent citizenship pathway. The best long-term options for property owners in Bali are Indonesia's <a href="/blog/bali-visa-property-owner-investor">Second Home Visa</a> (five years, renewable) and an investor KITAS through PT PMA directorship.</p><p><a href="https://www.globalpropertyguide.com/europe/turkey/rental-yields" data-external="true">Global Property Guide</a> data for Q3 2026 puts average gross residential yields in Turkey at 7.86% nationally, with Istanbul apartments averaging 9.92% gross. Bali gross yields for well-managed short-term rental villas in prime locations are typically quoted at 8 to 15% by established agencies, with net yields materially lower after management fees, tax and maintenance. Turkey's lira inflation has pushed nominal yields higher, but USD-denominated returns depend on how the lira holds against the dollar. Bali transactions are widely priced in USD, which reduces currency drag for US and UAE buyers.</p><p>Turkey's title deed transfer tax (tapu devir ucreti) runs 4% of the declared transaction value, typically split equally between buyer and seller, though by local convention the buyer often pays the full 4%. Bali buyers pay BPHTB at 5% of the purchase price minus a land value exemption; sellers pay income tax (PPh) at 2.5% of the gross sale price. These are not guarantees of outcome. This is not financial advice; consult a qualified Turkish or Indonesian lawyer before committing to either market.</p>`,
    venues: [],
    faq: [
      {
        question: "Can foreigners own freehold property in Turkey more easily than in Bali?",
        answer:
          "Yes. Turkish law allows foreign individuals to register real estate (Tapu Senedi) directly in their own name, without a company structure. The main limits are a ban on military zones, a 30-hectare per-person nationwide cap, and a 10% district cap on total foreign land holdings. In Bali, foreigners cannot hold SHM freehold under Indonesian law. The legal routes are a long-term leasehold or acquiring through a PT PMA company, which requires ongoing annual compliance costs.",
      },
      {
        question: "How do Bali and Turkey rental yields compare for villa investors?",
        answer:
          "Global Property Guide data for Q3 2026 puts average gross residential yields in Turkey at 7.86% nationally, with Istanbul apartments averaging 9.92% gross. Bali gross yields for well-managed short-term rental villas in prime locations are typically quoted at 8 to 15% by established agencies, with net yields materially lower after management fees, tax and maintenance. Turkey yields are partly inflated by lira depreciation; USD-based returns are lower than lira-denominated figures suggest. Neither figure is a guarantee.",
      },
      {
        question: "Does buying property in Turkey give citizenship while Bali gives only residency?",
        answer:
          "Yes. Turkey's citizenship-by-investment program requires a minimum $400,000 property purchase held for at least three years, after which the buyer and their immediate family can apply for Turkish citizenship. Bali has no citizenship-by-investment program. Foreign property owners in Bali can obtain the Indonesia Second Home Visa (five years, renewable) or, through a PT PMA directorship, an investor KITAS residency permit. Neither visa leads to Indonesian citizenship.",
      },
    ],
    publishedAt: "2026-10-25",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/istanbul-bosphorus-bridge-skyline.webp",
    gallery: [
      {
        url: "/blog/bodrum-castle-marina-aegean.webp",
        alt: "View from Bodrum Castle over the marina and turquoise Aegean Sea, with traditional sailing boats anchored in the harbour and white hillside buildings of the Turkish coastal town beyond",
        credit: "Lensloji via Pexels",
        sourceUrl: "https://www.pexels.com/photo/28406858/",
      },
      {
        url: "/blog/istanbul-residential-aerial-bosphorus.webp",
        alt: "Aerial drone view of Istanbul's Uskudar residential district with densely packed apartment buildings and the Bosphorus waterfront visible along the right edge, showing Turkey's property market landscape",
        credit: "Julien Goettelmann via Pexels",
        sourceUrl: "https://www.pexels.com/photo/19797677/",
      },
    ],
    citations: [
      {
        label:
          "Global Property Guide - Turkey Rental Yields (Q3 2026): average gross residential yield 7.86% nationally; Istanbul 1-bedroom apartments average 9.92% gross; net yields typically 1.5 to 2 percentage points lower after tax, management and maintenance (Tier 2: established international residential property yield data portal)",
        url: "https://www.globalpropertyguide.com/europe/turkey/rental-yields",
      },
      {
        label:
          "Global Property Guide - Turkey Buying Guide 2026: foreigners may hold freehold title (Tapu Senedi) directly; 30-hectare per-person nationwide cap; 10% district foreign-ownership cap; 4% title deed transfer tax on declared value; mandatory valuation report for foreign-involved sales since 2019 (Tier 2: established international residential property data portal)",
        url: "https://www.globalpropertyguide.com/europe/turkey/buying-guide",
      },
      {
        label:
          "Deal-TR - Turkish Citizenship by Real Estate Investment 2025: minimum $400,000 property investment with a 3-year no-sale annotation on the Tapu title deed; buyer and immediate family qualify for Turkish citizenship; eligible properties restricted to buildings and apartments per December 2023 amendments (Tier 2: established Turkish real estate investment advisory)",
        url: "https://www.deal-tr.com/en/blog/how-can-i-obtain-turkish-citizenship-through-investment",
      },
      {
        label:
          "Ongur Partners - Understanding Turkish Real Estate Law 2025: foreign buyers may register property in their own name without a local company; restrictions include military zone exclusions, 30-hectare national cap, 10% district cap on foreign land holdings; 4% tapu transfer tax standard; mandatory valuation report required for all foreign-involved transactions (Tier 2: Turkish law firm practitioner guide)",
        url: "https://www.ongurpartners.com/understanding-turkish-real-estate-law-a-legal-guide-for-2025.html",
      },
    ],
  },
  {
    slug: "indonesia-us-tax-treaty-bali-property-investors",
    title: "Indonesia-US Tax Treaty and Your Bali Property Investment",
    category: "investment",
    imageUrl: "/blog/international-tax-planning-financial-documents.webp",
    sortOrder: 113,
    metaDescription:
      "US-Indonesia tax treaty: what American Bali property investors need to know about rental income tax, capital gains, and the Form 1116 Foreign Tax Credit.",
    body: `<p>The Indonesia-US tax treaty, signed in 1988 and in force since January 1, 1990, does not reduce the Indonesian taxes on Bali rental income or property sales for American investors. What it does is prevent double taxation: the Indonesian taxes you pay can be credited dollar for dollar against your US federal liability through the <a href="https://www.irs.gov/credits-deductions/individuals/foreign-tax-credit" data-external="true">Foreign Tax Credit on Form 1116</a>.</p><p>Under Article 6 of the <a href="https://www.irs.gov/pub/irs-trty/indo.pdf" data-external="true">US-Indonesia treaty</a>, Indonesia retains the right to tax income from property situated within its borders, including Bali villa rent, regardless of whether you have a permanent establishment there. The default rate for non-residents is a 20% final withholding under PPh Article 26, applied to gross rental receipts. To elect taxation on net income instead, you must present a valid Certificate of Domicile to the Indonesian tax authority; without one, the 20% gross withholding applies automatically.</p><p>When you sell a Bali property, Indonesia levies a final income tax of 2.5% of the transaction value under the seller's PPh obligation. Article 14 of the treaty confirms that Indonesia may tax gains arising from Indonesian real property. That 2.5% is generally creditable on Form 1116, offsetting the US federal tax owed on the same gain.</p><p>The treaty includes a savings clause: the US retains the right to tax its citizens on worldwide income regardless of any treaty provision. Rental income and gains from your Bali investment must still be reported on your US return, on Schedule E for rent and Schedule D for property sales. If you hold Indonesian assets above certain reporting thresholds, you may also need to file an FBAR (FinCEN 114) and Form 8938 under FATCA rules.</p><p>In practice, you pay Indonesia first and claim the credit in the US. The 2.5% PPh on a property sale is a flat, predictable cost. The rental income position is more nuanced: if your operating costs run high relative to gross rent, an adviser familiar with both US and Indonesian tax rules can help you decide between the 20% gross withholding and the net-income election. This article is for information only and does not constitute tax advice.</p>`,
    venues: [],
    faq: [
      {
        question:
          "Does the US-Indonesia tax treaty reduce withholding on Bali rental income for Americans?",
        answer:
          "No. The treaty preserves Indonesia's right to tax rental income from property within its borders. The default rate for non-residents is 20% of gross receipts under PPh Article 26. The main treaty benefit for American investors is the Foreign Tax Credit on Form 1116, which offsets those Indonesian taxes against your US federal bill.",
      },
      {
        question:
          "Can a US investor claim a foreign tax credit for Indonesian taxes on their federal return?",
        answer:
          "Yes. Indonesian income taxes, including the PPh withholding on rental income, can be credited on Form 1116 against your US federal tax liability. Transaction levies such as the BPHTB acquisition duty are generally not creditable because they are not income taxes, only income taxes qualify for the credit.",
      },
      {
        question:
          "How does the US-Indonesia treaty handle capital gains when selling a Bali property?",
        answer:
          "Article 14 of the treaty confirms Indonesia may tax gains from Indonesian real property. Sellers pay a final PPh of 2.5% of the transaction value. The US also taxes the same gain as part of worldwide income, but the Foreign Tax Credit on Form 1116 offsets the Indonesian tax already paid, preventing double taxation in most cases.",
      },
    ],
    publishedAt: "2026-10-26",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/international-tax-planning-financial-documents.webp",
    gallery: [
      {
        url: "/blog/us-passport-visa-stamps-investor.webp",
        alt: "US passport with visa documents and US dollar bills, representing an American investor with international cross-border assets",
        credit: "DAVE GARCIA via Pexels",
        sourceUrl: "https://www.pexels.com/photo/39356213/",
      },
      {
        url: "/blog/tax-calculation-coins-calculator-notebook.webp",
        alt: "Calculator, gold coins and notebook on a green background with TAXES spelled out in letter tiles, illustrating property tax calculations",
        credit: "Karolina Grabowska via Pexels",
        sourceUrl: "https://www.pexels.com/photo/6863180/",
      },
    ],
    citations: [
      {
        label:
          "IRS - US-Indonesia Tax Treaty (1988, in force 1990): Article 6 preserves Indonesia's right to tax income from immovable property; Article 14 preserves Indonesia's right to tax gains from Indonesian real property; savings clause retains US right to tax citizens on worldwide income (Tier 1: official IRS treaty publication)",
        url: "https://www.irs.gov/pub/irs-trty/indo.pdf",
      },
      {
        label:
          "PwC Tax Summaries - Indonesia Withholding Taxes: non-resident rental income from Indonesian land and buildings subject to PPh Article 26 at 20% of gross; Certificate of Domicile required to access treaty rates; without CoD, 20% gross withholding applies by default (Tier 2: Big 4 accounting firm country tax guide)",
        url: "https://taxsummaries.pwc.com/indonesia/corporate/withholding-taxes",
      },
      {
        label:
          "Global Property Guide - Indonesia Taxes and Costs: seller pays income tax (PPh) at 2.5% of gross transaction value on sale of land and buildings; BPHTB acquisition duty at 5% payable by buyer (Tier 2: established international residential property data portal)",
        url: "https://www.globalpropertyguide.com/asia/indonesia/taxes-and-costs",
      },
      {
        label:
          "IRS - Foreign Tax Credit (Form 1116): US citizens may credit foreign income taxes paid to reduce US federal tax on the same income; passive income (including rental income) uses a separate limitation basket; transaction taxes that are not income taxes do not qualify (Tier 1: official IRS guidance)",
        url: "https://www.irs.gov/credits-deductions/individuals/foreign-tax-credit",
      },
    ],
  },
  {
    slug: "bali-villa-furnishing-setup-cost",
    title: "How Much Does It Cost to Furnish a Bali Rental Villa?",
    category: "investment",
    imageUrl: "/blog/bali-villa-living-room-furnished-interior.webp",
    sortOrder: 114,
    metaDescription:
      "Budget $5,000 to $23,000+ to furnish a Bali rental villa. Learn what local vs imported furniture costs, which items drive guest reviews, and how to plan your setup.",
    body: `<p>Budget roughly $5,000 to $10,000 for a basic setup, $13,000 to $23,000 for a mid-range furnishing package, and $32,000 or more for a luxury fitout on a typical two-bedroom Bali villa. Furnishing is always a separate line item from the build cost; your builder's per-square-metre rate covers the shell and finishes, not the furniture.</p><p>Bali villa manager <a href="https://www.bukitvista.com/blog/furniture-in-bali-that-attract-guests" data-external="true">Bukit Vista</a> breaks the cost into three tiers. The basic tier, roughly IDR 75 to 150 million (about $5,000 to $10,000 at mid-2025 rates), covers functional essentials: beds, sofas, a dining set, and basic kitchen appliances. The mid-range tier, IDR 200 to 350 million (about $13,000 to $23,000), adds stylish furniture, modern appliances, and curated decor. A luxury fitout runs IDR 500 million or more (over $32,000) and includes designer pieces and custom millwork.</p><p>What you spend directly shapes what you earn. Well-furnished villas command stronger occupancy and support higher nightly rates. For short-term rental, the items that most influence guest reviews are quality mattresses and bedding, reliable air conditioning in every bedroom, a fully equipped kitchen, and comfortable outdoor seating near the pool. Guests call these out by name in reviews; weak AC or a thin mattress shows up in low ratings that drag down your listing on Airbnb and Booking.com.</p><p>Bali has a mature furniture-making industry. Craftsmen in Gianyar, Tabanan, and the Denpasar furniture belt produce rattan, teak, and bamboo pieces that suit the tropical climate and cost far less than imported alternatives. A local interior consultant can source a complete mid-range package from these suppliers. Start the furniture order before handover, once the floor plan is confirmed, to cut the gap between keys and first booking.</p><p>These figures are indicative planning ranges and are not a guaranteed cost or return. Prices vary by location, specification, and exchange rates. This article is for information only and does not constitute financial or investment advice.</p>`,
    venues: [],
    faq: [
      {
        question:
          "What is a typical furnishing budget for a 2-bedroom Bali rental villa?",
        answer:
          "A mid-range furnishing package for a 2-bedroom Bali villa runs IDR 200 to 350 million, roughly $13,000 to $23,000 at mid-2025 exchange rates. A basic setup with functional essentials costs IDR 75 to 150 million ($5,000 to $10,000), and a luxury package with designer pieces costs IDR 500 million or more (over $32,000). These figures are separate from construction costs.",
      },
      {
        question:
          "Is local or imported furniture better for a Bali rental villa?",
        answer:
          "Local Bali furniture made from rattan, teak, and bamboo is generally the better choice for a rental villa. It is significantly cheaper than imported equivalents, holds up well in tropical humidity, and fits the aesthetic that short-term rental guests expect. Furniture workshops in Gianyar and Tabanan supply much of the Bali villa market.",
      },
      {
        question:
          "How long does it take to go from villa handover to a live rental listing?",
        answer:
          "The timeline depends on how much furniture is custom-made versus off-the-shelf. Budget several weeks after handover for furniture delivery, installation, professional photography, and listing setup on platforms like Airbnb and Booking.com. Placing the furniture order before handover, once the floor plan is confirmed, reduces this waiting period significantly.",
      },
    ],
    publishedAt: "2026-10-27",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/bali-villa-living-room-furnished-interior.webp",
    gallery: [
      {
        url: "/blog/bali-villa-bedroom-rental-ready.webp",
        alt: "Elegantly furnished Bali villa bedroom with wooden flooring, white linen bedding, and bamboo ceiling panels, showing a rental-ready interior",
        credit: "Beautiful Bali Villas via Pexels",
        sourceUrl: "https://www.pexels.com/photo/5649731/",
      },
      {
        url: "/blog/bali-villa-outdoor-wooden-sofa-garden.webp",
        alt: "Outdoor wooden sofa with linen cushions in a Bali villa garden, showing the teak outdoor furniture common in short-term rental villa setups",
        credit: "Didi Lecatompessy via Pexels",
        sourceUrl: "https://www.pexels.com/photo/30766942/",
      },
    ],
    citations: [
      {
        label:
          "Bukit Vista - Furnishing a Rental Property in Bali: three cost tiers for furnishing a Bali villa; basic IDR 75-150 million ($5,000-$10,000), mid-range IDR 200-350 million ($13,000-$23,000), luxury IDR 500 million+ ($32,000+); well-furnished villas support higher occupancy and nightly rates; furnishing is separate from construction cost (Tier 2: established Bali villa management company)",
        url: "https://www.bukitvista.com/blog/furniture-in-bali-that-attract-guests",
      },
      {
        label:
          "Bukit Vista - Villa Construction Costs 2026: furniture and fit-out listed separately from the per-sqm build rate; confirms furnishing is not included in the standard construction budget quoted by Bali builders (Tier 2: established Bali villa management company)",
        url: "https://www.bukitvista.com/blog/villa-construction-costs-2026",
      },
      {
        label:
          "Own Property Abroad - Furniture Costs in Bali: per-item price ranges for common villa furniture (bed frames $91-$915, sofas $85-$1,220); notes that prices vary by design, material, and supplier; recommends verifying with local stores (Tier 2: established international property advisory portal)",
        url: "https://ownpropertyabroad.com/indonesia/bali/buy-furniture-in-bali-costs",
      },
    ],
  },
  {
    slug: "pt-pma-wind-down-bali-property-exit",
    title: "How to Wind Down a Bali PT PMA and Extract Your Assets",
    category: "investment",
    imageUrl: null,
    sortOrder: 115,
    metaDescription:
      "Foreign investor guide to closing a Bali PT PMA: share transfer vs formal dissolution, timelines from 3 to 24 months, costs, and the taxes that apply on exit.",
    body: `<p>To wind down a Bali PT PMA that holds a property, you have two main routes: sell the company shares to a new buyer, or formally dissolve the PT PMA and sell the underlying asset. Choosing the right path depends on how quickly you need to exit, the company's liability history, and the tax you are prepared to absorb.</p><p>A share transfer is typically the faster exit. The buyer acquires your PT PMA shares and the company's Hak Guna Bangunan (HGB) title stays in place, so no property title transfer is required and BPHTB acquisition duty is not triggered at the property level. The deal can close in a matter of weeks. The trade-off is that the buyer takes on all of the company's historical liabilities, so any buyer will require thorough due diligence on the PT PMA's financial records, tax filings, and <a href="https://www.bkpm.go.id/" data-external="true">BKPM</a> LKPM reporting compliance before agreeing to the transfer.</p><p>A formal dissolution follows a set sequence under Law No. 40 of 2007 on Limited Liability Companies. Shareholders representing at least three-quarters of issued shares must vote in favour of dissolution at a notarized meeting. A liquidator is then appointed, a public notice opens a 60-day creditor claim window, and the company applies to the Directorate General of Taxes for tax clearance. Tax clearance commonly triggers a formal audit, which is often the longest stage. Once cleared, the company deregisters with the Ministry of Law and Human Rights, the OSS licensing system, and the tax office. According to <a href="https://ilaglobalconsulting.com/closing-a-pt-pma-in-indonesia/" data-external="true">ILA Global Consulting</a>, the process takes 3 to 12 months in a straightforward case and 12 to 24 months when a tax audit occurs.</p><p>Professional fees for the dissolution itself, covering the notary, liquidation report, and required newspaper announcements, run roughly IDR 15 million to IDR 35 million, or about USD 900 to USD 2,100 at current exchange rates. Tax penalties or accounting arrears uncovered in the audit add to that cost unpredictably.</p><p>On the tax side, when the PT PMA sells the Bali villa as part of its wind-down, a 2.5% PPh Final applies to the gross sale price under Government Regulation PP 34/2016. The buyer pays 5% BPHTB on the transaction value. Any profit at the company level is also subject to Indonesia's 22% corporate income tax. This makes dissolution more tax-heavy than a share transfer for most sellers, though a share transfer may attract capital gains obligations in your home jurisdiction. Always consult an Indonesian tax adviser and your home-country accountant before choosing a route; this is not financial advice.</p><p>One point to keep in mind: a dormant PT PMA that has simply stopped trading still carries full obligations, including quarterly LKPM investment reporting and annual tax filings. As <a href="https://www.cekindo.com/blog/pt-pma-dissolution" data-external="true">Cekindo</a> notes, a company left dormant without a formal wind-down continues to accrue penalties until it is properly closed.</p>`,
    venues: [],
    faq: [
      {
        question:
          "What is the process and cost to dissolve a PT PMA that holds a Bali property?",
        answer:
          "Dissolution requires a notarized shareholder resolution with at least three-quarters approval, appointment of a liquidator, a 60-day public creditor notice, tax clearance from the Directorate General of Taxes, and deregistration with the Ministry of Law and Human Rights and OSS. Professional fees for the process typically run IDR 15 million to IDR 35 million (roughly USD 900 to USD 2,100). A tax audit during clearance can push the total timeline to 12 to 24 months and significantly increase costs.",
      },
      {
        question:
          "Can I transfer a PT PMA's Bali property to a new owner without winding down the company?",
        answer:
          "Yes. A share transfer lets the buyer acquire your PT PMA shares rather than the property itself. The company's HGB title stays in place, so no property title transfer is required and the buyer does not pay BPHTB at the property level. The process can close in weeks rather than months. The buyer must conduct full due diligence on the company's liability and compliance history before agreeing.",
      },
      {
        question:
          "What tax applies when a PT PMA is dissolved and its Bali villa is sold?",
        answer:
          "When the PT PMA sells the villa as part of liquidation, a 2.5% PPh Final (PP 34/2016) applies to the gross sale price, and the buyer pays 5% BPHTB on the transaction value. Any gain at the company level is also subject to Indonesia's 22% corporate income tax. A share transfer generally avoids these property-level taxes but may trigger capital gains obligations in your home country. This is not financial advice; consult a qualified adviser for your situation.",
      },
    ],
    publishedAt: "2026-10-28",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/pt-pma-company-dissolution-documents-signing.webp",
    gallery: [
      {
        url: "/blog/corporate-share-transfer-handshake-documents.webp",
        alt: "Business handshake over corporate financial documents representing a PT PMA share transfer",
        credit: "Tiger Lily",
        sourceUrl: "https://www.pexels.com/photo/7109292/",
      },
      {
        url: "/blog/bali-villa-exterior-investment-property.webp",
        alt: "Traditional Balinese thatched-roof villa exterior surrounded by tropical garden, representing the underlying asset in a PT PMA wind-down",
        credit: "ksu-eli-studio",
        sourceUrl: "https://www.pexels.com/photo/8680960/",
      },
    ],
    citations: [
      {
        label:
          "ILA Global Consulting - Closing a PT PMA in Indonesia: formal dissolution steps (shareholder resolution, liquidator, 60-day creditor notice, tax clearance, Kemenkumham deregistration); typical timeline 3 to 12 months, or 12 to 24 months when a DJP tax audit is triggered (Tier 2: specialist Indonesian legal and company advisory firm)",
        url: "https://ilaglobalconsulting.com/closing-a-pt-pma-in-indonesia/",
      },
      {
        label:
          "Cekindo - PT PMA Dissolution: legal basis in Law No. 40/2007 on Limited Liability Companies; 3/4 shareholder vote required; dormant PT PMAs continue to accrue penalties until formally closed; tax clearance commonly the longest stage (Tier 2: established Indonesian business services firm)",
        url: "https://www.cekindo.com/blog/pt-pma-dissolution",
      },
      {
        label:
          "Bali Property Rules - Exit Strategies for Foreign Investors: share transfer vs asset sale comparison; share transfer avoids BPHTB at property level and can close in weeks; asset sale triggers 2.5% PPh Final (PP 34/2016) and 5% BPHTB for buyer; dissolution exposes gains to 22% corporate income tax (Tier 2: established Bali real estate advisory resource)",
        url: "https://balipropertyrules.com/guides/bali-property-exit-strategies-foreigners/",
      },
    ],
  },
  {
    slug: "gili-islands-vs-bali-property-investment",
    title: "Gili Islands vs Bali for Property Investment",
    category: "location",
    imageUrl: "/blog/gili-islands-aerial-beach-west-nusa-tenggara.webp",
    sortOrder: 116,
    metaDescription:
      "Gili Islands vs Bali for foreign property investors: ownership structures, access logistics, visitor volumes, and resale liquidity compared for US and UAE buyers.",
    body: `<p>The Gili Islands appeal to a very different buyer than Bali does, and the investment case reflects that. Bali has stronger legal infrastructure, a far larger resale pool, and roughly eight times the visitor volume. The Gilis offer a car-free island setting that draws divers, couples, and short-stay guests, but come with access logistics and legal risks that a Bali purchase does not.</p>
<p>Gili Trawangan, Gili Air, and Gili Meno sit in North Lombok Regency, West Nusa Tenggara (NTB) province. They are not part of Bali. The same national Indonesian property law applies everywhere: foreigners cannot hold freehold (SHM) title, so the structures available are leasehold (Hak Sewa), Hak Pakai with a valid residency permit, or a PT PMA company holding HGB title. The practical difference is the legal ecosystem around these deals. Fewer Indonesian notaries and lawyers specialize in Gili Island transactions, and leasehold agreements here are often not registered at the National Land Agency (BPN). An unregistered lease carries more counterparty risk than a notarized, BPN-registered Bali lease.</p>
<p>Access is a more tangible constraint. No cars or motorbikes operate on any of the three islands. Reaching Trawangan from Bali takes about two hours by fast boat from Padang Bai or Serangan, or 20 to 30 minutes by boat from Senggigi on Lombok. Every furniture delivery, building supply run, and maintenance call follows the same route. Construction and fit-out costs per square metre run higher than on the Bali mainland for this reason alone.</p>
<p>On visitor volume, a 2024 study by hotel consultancy <a href="https://c9hotelworks.com/news/lomboks-gili-island-rising-as-tourism-alternative-to-bali/" data-external="true">C9 Hotelworks</a> found the three Gili Islands received 773,148 visitors in 2024, up 26 percent on 2019, with Gili Trawangan drawing 541,199 of those. Bali recorded roughly 6.3 million international arrivals in the same year. Gili demand is concentrated in the peak dive months of July to August and December to January, with a steeper low-season trough than most Bali zones.</p>
<p>No established agency or official body publishes verified yield data for the Gilis. Beachfront land on Trawangan is offered at roughly IDR 350 million to IDR 550 million per are (100 square metres) in listings from <a href="https://harcourtspurbabali.com/property/9000-sqm-of-prime-beachfront-land-gili-trawangan/" data-external="true">Harcourts Purba Bali</a>, broadly in the Canggu midrange price band, but with a smaller buyer pool and longer resale timelines. Any return projection you see from a local Gili agent is an estimate, not a guarantee. This is not financial advice.</p>`,
    venues: [],
    faq: [
      {
        question:
          "Can foreigners own property on the Gili Islands the same way as in Bali?",
        answer:
          "Yes, the same national Indonesian property law applies. Foreigners cannot hold freehold (SHM) title anywhere in Indonesia, so the options are leasehold, Hak Pakai with a residency permit, or a PT PMA company holding HGB title. The key difference is that the Gili Islands fall under North Lombok Regency in West Nusa Tenggara province, not Bali province. That means a different pool of local notaries, lawyers, and government offices handles the transaction, and leasehold contracts here are often not registered at the BPN land registry, which increases counterparty risk.",
      },
      {
        question:
          "Are Gili Islands rental yields higher than Bali for short-term villa rentals?",
        answer:
          "No verified yield data from an established agency or official Indonesian source exists for the Gili Islands. Demand is more seasonal and narrower than in Canggu or Seminyak, driven mainly by dive tourism. Bali attracts roughly eight times more international visitors per year, giving it a deeper and more year-round rental base. Any yield figure cited by a local Gili seller should be treated as a projection, not a guarantee.",
      },
      {
        question:
          "What infrastructure and access risks does the Gili Islands present for property investors?",
        answer:
          "No motorized vehicles operate on any of the three Gili Islands, so every item from furniture to building materials arrives by boat. That raises construction and maintenance costs compared to a Bali villa with road access. Fast boat services from Bali take roughly two hours each way, meaning every owner visit and contractor call requires more planning. Electricity supply on the smaller islands has historically relied on generators in some locations, adding further operational complexity for a rental property.",
      },
    ],
    publishedAt: "2026-10-29",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/gili-islands-aerial-beach-west-nusa-tenggara.webp",
    gallery: [
      {
        url: "/blog/gili-air-crystal-clear-turquoise-waters.webp",
        alt: "Crystal clear turquoise water at Gili Air with a traditional wooden boat moored offshore and the Lombok mountains visible in the distance",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/36956255/",
      },
      {
        url: "/blog/fast-boat-gili-islands-aerial-blue-sea.webp",
        alt: "Aerial view of a fast passenger boat crossing deep blue water near a small Indonesian island, representing the boat-only access route to the Gili Islands",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/29810523/",
      },
    ],
    citations: [
      {
        label:
          "C9 Hotelworks - Gili Islands Rising as Tourism Alternative to Bali: total visitor count 773,148 in 2024 (up 26% vs 2019); Gili Trawangan share 541,199 visitors. Tier 2: established hotel and tourism consultancy with Southeast Asia coverage.",
        url: "https://c9hotelworks.com/news/lomboks-gili-island-rising-as-tourism-alternative-to-bali/",
      },
      {
        label:
          "Harcourts Purba Bali - 9,000 sqm Gili Trawangan Beachfront Land Listing: asking price data indicating beachfront land at approximately IDR 350M to IDR 550M per are range. Tier 2: established Indonesian real estate agency with Bali and Lombok coverage.",
        url: "https://harcourtspurbabali.com/property/9000-sqm-of-prime-beachfront-land-gili-trawangan/",
      },
    ],
  },
  {
    slug: "bali-second-airport-property-values-impact",
    title: "Bali's Second Airport and Its Impact on Property Values",
    category: "investment",
    imageUrl: "/blog/north-bali-buleleng-coast-aerial.webp",
    sortOrder: 117,
    metaDescription:
      "Bali's second international airport in North Bali: project status, timeline risks, and what the airport means for property values in Buleleng and Tabanan.",
    body: `<p>The proposed second Bali airport sits in Kubutambahan district, Buleleng Regency, in the north of the island, roughly two hours by road from Denpasar. That geography matters for investors: property near the planned site is in North Bali, not in Tabanan, which lies on the southwest coast and operates on a different demand cycle.</p>
<p>The project carries National Strategic Project (PSN) status under <a href="https://jdih.setneg.go.id/viewpdfperaturan/P23082021120613" data-external="true">Presidential Decree No. 109 of 2020</a>. In July 2025 President Prabowo Subianto approved construction, and project developer PT BIBU Panji Sakti has signed an agreement with Chinese firm ChangYe Construction Group for an investment of approximately Rp 50 trillion (roughly US$3 billion), <a href="https://www.thestar.com.my/business/business-news/2024/11/27/bali-airport-developer-signs-agreement-with-chinese-company" data-external="true">as reported by The Star Malaysia</a>. State-Owned Enterprises Minister Erick Thohir said in November 2024 that construction is expected to begin in 2027.</p>
<p>For North Bali property, the practical question is: what stage of the cycle is this? Presidential approval has been granted, but actual groundbreaking has not yet occurred. The airport has appeared on planning lists since at least 2016, and earlier projected completion dates have passed without a sod being turned. That history means the current land-price discount in Buleleng reflects real execution risk, not just undiscovery. North Bali is quieter on rental demand than the south coast because the visitor infrastructure, the roads, the co-working spaces, and the management companies are still sparse. A bet on the airport is a land-banking play with a potentially long and uncertain hold period, not a short-term yield strategy.</p>
<p>For Tabanan, the strongest drivers right now are the southward overflow from Canggu and the growing footprint of <a href="/blog/what-is-nuanu-creative-city">Nuanu Creative City</a> near Kaba Kaba. The second airport, if built, could over time reduce road congestion from Ngurah Rai and lift sentiment across the island, but Tabanan's proximity to south Bali means that effect is indirect. Any projected price uplift tied specifically to a North Bali airport should be treated as speculative until groundbreaking is confirmed and a delivery date is realistic. This is not financial advice.</p>`,
    venues: [],
    showMap: true,
    mapCoords: "-8.10,115.16",
    faq: [
      {
        question:
          "Where is the proposed second Bali airport and when is it expected to open?",
        answer:
          "The airport is planned for Kubutambahan district in Buleleng Regency, on Bali's north coast, about two hours by road from Denpasar. It carries National Strategic Project status under Presidential Decree No. 109 of 2020, and President Prabowo approved construction in July 2025. The SOE Minister stated in November 2024 that construction is targeted to begin in 2027. Earlier projections put completion at 2025, a date that passed without groundbreaking, so the timeline carries execution risk.",
      },
      {
        question:
          "Which Bali areas will benefit most from the second airport in terms of property prices?",
        answer:
          "North Bali, specifically Buleleng Regency around the Kubutambahan site, stands to benefit most if the airport is built. Tabanan, on the southwest coast, is not in the direct catchment area. That said, a new international gateway serving the whole island would reduce pressure on Ngurah Rai and could support broader Bali sentiment over the long term. No verified, independent data yet shows a measurable price increase in Buleleng linked to the airport announcement.",
      },
      {
        question:
          "Has the Bali second airport already driven land price increases in North Bali?",
        answer:
          "No established agency has published verified data showing a price uplift specifically linked to the airport announcement. North Bali land prices remain significantly below south coast equivalents, reflecting thin rental demand, limited infrastructure, and the project's long history of delays. The discount is partly an opportunity and partly a risk premium. A confirmed construction start and a credible delivery date would be the events most likely to move prices in Buleleng.",
      },
    ],
    publishedAt: "2026-10-30",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/north-bali-buleleng-coast-aerial.webp",
    gallery: [
      {
        url: "/blog/bali-airport-traditional-gate-plane.webp",
        alt: "Traditional Balinese split gate (candi bentar) at Ngurah Rai International Airport with an Emirates aircraft visible on the apron behind it, illustrating Bali's existing gateway and the context for a proposed second airport",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/4208212/",
      },
      {
        url: "/blog/maldives-coastal-airport-aerial-sunset.webp",
        alt: "Aerial view at sunset of Male city in the Maldives with a runway extending into turquoise coastal water, illustrating the concept of a tropical island international airport",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/12858465/",
      },
    ],
    citations: [
      {
        label:
          "Indonesian Government - Presidential Regulation No. 109 of 2020 on National Strategic Projects (Proyek Strategis Nasional): designates the North Bali International Airport in Kubutambahan, Buleleng as a PSN. Tier 1: official Indonesian government regulation (Setneg JDIH).",
        url: "https://jdih.setneg.go.id/viewpdfperaturan/P23082021120613",
      },
      {
        label:
          "The Star Malaysia - Bali airport developer signs agreement with Chinese company (November 2024): PT BIBU Panji Sakti MoU with ChangYe Construction Group; Rp 50 trillion investment figure; SOE Minister Erick Thohir statement on 2027 construction start. Tier 2: established regional business newspaper.",
        url: "https://www.thestar.com.my/business/business-news/2024/11/27/bali-airport-developer-signs-agreement-with-chinese-company",
      },
    ],
  },
  {
    slug: "bali-property-portfolio-diversification-us-uae",
    title: "Bali Property as a Portfolio Diversifier",
    category: "investment",
    imageUrl: null,
    sortOrder: 118,
    metaDescription:
      "Should US or UAE investors add Bali property to their portfolio? Here is what to know about yields, ownership structures, and liquidity before committing.",
    body: `<p>Bali property can serve as a small alternative allocation within a diversified portfolio, offering rental income potential and a different demand cycle from US equities or Dubai real estate. Before sizing any position, you need to understand three things: the ownership structure you will use, the gap between gross and net yield, and how illiquid the exit can be. This is general information, not financial advice.</p>
<p>Bali's rental income runs on international leisure tourism, not on the same macroeconomic forces that move US housing prices or Dubai commercial yields. That is the practical diversification argument. The exposure does come with a currency layer: most Bali villas are priced and rented in US dollars, while operating costs such as staffing, maintenance, and utilities are paid in Indonesian rupiah. A sustained rupiah appreciation would compress dollar-denominated returns, so the currency risk runs in both directions. For more on this, see our article on the <a href="/blog/usd-idr-exchange-rate-bali-property">USD/IDR exchange rate and Bali property</a>.</p>
<p>Well-managed short-term rental villas in established areas like <a href="/blog/canggu-vs-tabanan-property-investment">Canggu and Tabanan</a> deliver gross yields in the 8 to 12 percent range, according to <a href="https://iqiglobal.com/blog/bali-property-market-feb-2026" data-external="true">IQI Global's February 2026 Bali market update</a>. After deducting management fees (typically 25 to 35 percent of gross revenue), Indonesian rental income tax at 10 percent on gross for non-residents, and maintenance and insurance, net yields settle considerably lower. A realistic net figure for a competently managed property is 5 to 7 percent in a well-run year. Past performance does not guarantee future returns.</p>
<p>Foreigners cannot hold freehold land in Indonesia. The standard routes for a US or UAE investor are a registered leasehold, typically 25 to 50 years and renewable by agreement with the landowner, or a <a href="/blog/pt-pma-setup-bali-property">PT PMA</a>, a foreign-owned Indonesian company that can hold building title under Hak Guna Bangunan. <a href="https://emerhub.com/bali/property-investment-in-bali/" data-external="true">Emerhub's Bali property investment guide</a> covers both structures in detail. The PT PMA adds set-up cost and annual compliance but removes the term-limited nature of a personal leasehold. The right choice depends on your intended holding period and home-country tax treatment.</p>
<p>Bali is an illiquid market. A competitively priced leasehold in a well-connected area near Canggu typically takes 3 to 12 months to find a buyer. In quieter coastal or hillside locations, allow 12 months or more. Do not put capital into Bali property that you may need to access within three years. For most US or UAE investors, a Bali villa fits best in the alternatives sleeve of a portfolio, as one asset within a broader real estate allocation rather than the whole of it. Treat any position as capital committed for at least five to seven years.</p>`,
    venues: [],
    faq: [
      {
        question:
          "What share of my investment portfolio should I put into Bali property?",
        answer:
          "No standard rule applies to every investor. Most financial planners treat international illiquid real estate as part of an alternatives sleeve, which is often capped at 10 to 20 percent of a total portfolio. Within that sleeve, a single Bali asset would be one position among several. The illiquidity of a Bali leasehold or PT PMA structure means you should size the position so that a five to seven year hold does not constrain your broader plan. This is general information, not financial advice.",
      },
      {
        question:
          "How does Bali property income correlate with US or Dubai real estate?",
        answer:
          "No formal correlation study on Bali real estate versus US or Dubai markets has been published. The underlying demand drivers are structurally different: Bali income depends on international leisure tourism, US housing on local employment and mortgage rates, and Dubai on regional capital flows and expatriate demand. That structural difference suggests the day-to-day correlation is low, though it is not zero. A global travel shock, like the 2020 pandemic, would affect all three markets simultaneously.",
      },
      {
        question:
          "What liquidity constraints should I understand before buying Bali property?",
        answer:
          "A Bali leasehold or PT PMA structure does not trade on an exchange, so exit depends on finding a willing buyer and completing a notarized assignment or company share transfer. In well-connected areas near Canggu, this typically takes 3 to 12 months. In quieter locations, allow 12 months or more. The shorter the remaining lease term, the smaller the pool of buyers. Do not commit capital to Bali property that you may need within three years.",
      },
    ],
    publishedAt: "2026-10-31",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/portfolio-allocation-pie-chart-planning.webp",
    gallery: [
      {
        url: "/blog/real-estate-portfolio-key-charts-investment.webp",
        alt: "A house-shaped key fob and two gold keys hanging above a model house filled with rolled euro banknotes, with colourful investment charts spread beneath them on a table, representing real estate as part of a financial portfolio",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/30139610/",
      },
      {
        url: "/blog/bali-villa-aerial-pool-rice-fields-investment.webp",
        alt: "Aerial drone view of a Bali villa with a rectangular turquoise pool and terracotta-roofed buildings surrounded by dense tropical trees and a green rice field, representing the real estate component of an investment portfolio",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/36965360/",
      },
    ],
    citations: [
      {
        label:
          "IQI Global - Bali Property Market February 2026: commercial prices continued rising; villas and short-term rentals stayed in high demand among local and foreign buyers; gross yields in established areas in the 8 to 12 percent range. Tier 2: established international real estate advisory firm with Southeast Asia coverage.",
        url: "https://iqiglobal.com/blog/bali-property-market-feb-2026",
      },
      {
        label:
          "Emerhub - Property Investment in Bali: leasehold and PT PMA ownership structures for foreigners, typical leasehold terms of 25 to 50 years, Hak Guna Bangunan title under a PT PMA. Tier 2: established Indonesian company-setup and legal advisory firm.",
        url: "https://emerhub.com/bali/property-investment-in-bali/",
      },
    ],
  },
  {
    slug: "bali-vs-penang-malaysia-property-investment",
    title: "Bali vs Penang Malaysia Property for Foreign Investors",
    category: "investment",
    imageUrl: null,
    sortOrder: 119,
    metaDescription:
      "Bali vs Penang property investment compared: freehold access, rental yields, capital gains taxes, and residency paths for US and UAE buyers.",
    body: `<p>Penang gives foreign buyers something Bali cannot: the right to hold freehold property in their own name. That difference matters, but ownership structure is only one of several factors separating these two markets for a US or UAE investor.</p><p><strong>Ownership structure.</strong> In Malaysia, foreigners can hold freehold title directly with no company structure required, provided the property meets the state minimum price. On Penang Island, that minimum is RM 1,000,000 (roughly USD 213,000) for a strata condominium and RM 3,000,000 (roughly USD 640,000) for landed residential property. In Bali, foreigners cannot hold freehold land under any structure. The two legal routes are a personal leasehold (Hak Sewa, typically 25 to 30 years initial term, extendable) or a PT PMA company holding <a href="/blog/hak-guna-bangunan-bali-pt-pma">Hak Guna Bangunan (HGB)</a> rights for up to 80 years of effective tenure.</p><p><strong>Entry cost and transaction taxes.</strong> From January 2026, foreign buyers in Malaysia pay an 8 percent federal stamp duty plus a Penang state levy of around 3 percent on the purchase price, so total transaction costs for a foreign buyer run to roughly 11 percent on top of the purchase price. Bali off-plan villas in emerging corridors like Kaba Kaba and Tabanan start from around USD 160,000 to USD 250,000, with combined transfer taxes of roughly 5 percent. Both markets have a comparable price floor for a qualifying foreign purchase, but the Bali product is typically a standalone villa with a private pool rather than a strata apartment unit.</p><p><strong>Rental yields.</strong> Penang Island condominiums returned gross yields of approximately 4 to 6 percent in 2025, with net returns closer to 3 to 4 percent after vacancy, maintenance, and management costs. Bali villas commonly cite gross yields of 8 to 15 percent; realistic net returns sit closer to 6 to 10 percent after management fees, tax, and property costs. Bali's higher gross yield reflects the short-term rental model and strong leisure tourism demand: Bali drew 6.95 million international visitors in 2025, up 9.7 percent year on year.</p><p><strong>Capital gains and residency.</strong> Malaysia levies Real Property Gains Tax (RPGT) of 30 percent on gains from sales within the first five years and 10 percent thereafter; foreigners never reach the zero-percent rate that Malaysian citizens access. Indonesia levies a final withholding tax of 2.5 percent of the transaction price on the seller regardless of actual gain or hold period. On residency, Malaysia's <a href="https://mishu.my/blog/visa/mm2h-requirements/" data-external="true">My Second Home (MM2H) programme</a> grants a 5-year renewable visa with no minimum stay requirement, with a property purchase now mandatory. Indonesia's Second Home Visa gives 5 to 10 years of legal stay, requiring either a deposit of IDR 2 billion (roughly USD 130,000) in an Indonesian bank account or evidence of qualifying Hak Pakai property.</p><p>For a buyer who values freehold title and legal simplicity, Penang is the cleaner structure. For a buyer seeking higher rental yield from a standalone villa in a market growing on leisure tourism, Bali competes on return potential despite the leasehold restriction. Neither investment guarantees income; treat any yield figure as a projection dependent on management quality and occupancy. <em>This article is for general information only and is not financial or legal advice.</em></p>`,
    venues: [],
    faq: [
      {
        question:
          "Can foreigners own freehold property in Penang more easily than in Bali?",
        answer:
          "Yes. Malaysia allows foreigners to hold freehold title directly in their own name without setting up a company, provided the property meets the state minimum purchase price. On Penang Island, that threshold is RM 1,000,000 (roughly USD 213,000) for a strata condominium and RM 3,000,000 for landed residential property. In Bali, foreigners cannot hold freehold land under any structure; the only legal options are a personal leasehold or a PT PMA company holding Hak Guna Bangunan rights.",
      },
      {
        question:
          "Are Bali or Penang rental yields higher for investment properties?",
        answer:
          "Bali yields are typically higher. Penang Island condominiums returned gross yields of approximately 4 to 6 percent in 2025, with net returns closer to 3 to 4 percent after vacancy and costs. Bali villas commonly cite gross yields of 8 to 15 percent, with net returns in the 6 to 10 percent range after management, tax, and maintenance. Bali's higher gross reflects the short-term villa rental model and strong leisure tourism demand. Neither figure is a guarantee; actual returns depend on location, management quality, and occupancy.",
      },
      {
        question:
          "What does the Malaysia My Second Home visa give versus the Bali Second Home Visa?",
        answer:
          "Both give multi-year renewable residency with no minimum stay requirement. Malaysia's MM2H programme grants a 5-year renewable visa; the 2025 revamp made a property purchase mandatory, with minimums starting at RM 600,000 for the Silver tier. Indonesia's Second Home Visa gives 5 to 10 years of legal stay; the requirement is either a deposit of IDR 2 billion (roughly USD 130,000) in an Indonesian bank account or evidence of qualifying Hak Pakai property. The Bali visa does not require buying a specific product type, giving more flexibility in how you meet the deposit or property requirement.",
      },
    ],
    publishedAt: "2026-11-03",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/penang-cityscape-sunrise-aerial.webp",
    gallery: [
      {
        url: "/blog/penang-tanjung-tokong-condo-skyline.webp",
        alt: "Penang's Tanjung Tokong condo skyline viewed from a hillside, showing a cluster of high-rise residential towers rising above lush tropical greenery against a backdrop of mountain ridges and blue sky, representing the foreign-buyer property market on Penang Island",
        credit: "Jun Lei Lim / Pexels",
        sourceUrl: "https://www.pexels.com/photo/11484007/",
      },
      {
        url: "/blog/penang-night-aerial-cityscape.webp",
        alt: "Night aerial view of George Town, Penang, showing the UNESCO-listed heritage district with low-rise shophouses lit by streetlights in the foreground and the Penang Strait with port lights and the Penang mainland skyline visible across the water in the background",
        credit: "Wilfried Strang / Pexels",
        sourceUrl: "https://www.pexels.com/photo/31019129/",
      },
    ],
    citations: [
      {
        label:
          "IQI Global - Penang Rental Yield Gross vs Net: Penang Island condominiums averaging approximately 5.74 percent gross in 2026, with net yields lower after vacancy and operating costs. Tier 2: established international real estate advisory firm with Southeast Asia coverage.",
        url: "https://iqiglobal.com/blog/penang-rental-yield-gross-vs-net",
      },
      {
        label:
          "propcashflow.my - Minimum Property Price for Foreigners by State: Penang Island minimum of RM 1,000,000 for strata property and RM 3,000,000 for landed residential; Penang mainland minimums lower. Tier 2: Malaysia property advisory with state-by-state price floor data.",
        url: "https://propcashflow.my/blog/minimum-price-foreigner-property-by-state/",
      },
      {
        label:
          "propcashflow.my - RPGT Foreigner Malaysia 2026: 30 percent RPGT on gains within first 5 years of ownership, 10 percent from year 6 onwards; foreigners do not reach the zero-percent rate available to Malaysian citizens. Tier 2: Malaysia property advisory.",
        url: "https://propcashflow.my/blog/rpgt-foreigner-malaysia-2026/",
      },
      {
        label:
          "mishu.my - MM2H Requirements 2025: three-tier MM2H structure (Silver, Gold, Platinum), 5-year renewable visa, mandatory property purchase requirement, no minimum stay. Tier 2: Malaysia immigration and company-setup specialist.",
        url: "https://mishu.my/blog/visa/mm2h-requirements/",
      },
      {
        label:
          "Polarius Real Estate - Bali Real Estate Market Insights 2026: Bali visitor arrivals 6.95 million in 2025, up 9.7 percent year on year; net villa yields of 6 to 10 percent; off-plan entry prices USD 160,000 to USD 250,000 in emerging corridors. Tier 2: Bali property market data.",
        url: "https://polariusrealestate.com/en/market/bali-real-estate-market-insights-2026",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "bali-earthquake-volcanic-risk-property-investors",
    title: "Bali Earthquake and Volcanic Risk for Property Investors",
    category: "investment",
    imageUrl: null,
    sortOrder: 120,
    metaDescription:
      "Bali recorded 547 earthquakes in 2025, almost all unfelt. Here is what the 2017-18 Agung eruption taught investors about seismic risk and insurance.",
    body: `<p>The core earthquake and volcanic risks for a Bali property buyer are well-documented and insurable. <a href="https://www.bmkg.go.id/" data-external="true">BMKG</a>, Indonesia's meteorology and geophysics agency, recorded 547 earthquakes in Bali Province in 2025, but only 10 of those broke the threshold needed to be felt at the surface. The largest reached magnitude 5.4. Bali sits on the Sunda subduction zone, yet its seismic activity is frequent in count and low in destructive impact compared to Java or Sumatra, where proximity to different fault geometries produces larger surface events more often.</p><p>The 2017 to 2018 Mount Agung eruption is the clearest case study of how volcanic activity plays out for a Bali property investment. When Agung entered its first significant eruption in 50 years in November 2017, Ngurah Rai airport closed for approximately two to three days, disrupting around 445 flights. A Bank Indonesia survey covering Q4 2017 found that residential rents across Bali remained stable during the acute phase of the crisis. The property resale market did not record a confirmed price collapse. Rental income from active short-term villa listings dropped during airport closure days, then recovered as alert levels fell.</p><p>For properties in Tabanan and the Kaba Kaba corridor, the meaningful volcanic risk from Agung is ash fall, not lava or pyroclastic flow. <a href="https://magma.esdm.go.id/" data-external="true">PVMBG</a>, Indonesia's volcanology authority, maps the primary lava and pyroclastic hazard zones on Agung's eastern and southern slopes; western Bali sits outside those zones. PVMBG uses four alert levels: Level I Normal, Level II Waspada (Watch), Level III Siaga (Standby), and Level IV Awas (Warning). The Level IV declaration in November 2017 triggered mandatory evacuations and the airport closure. As of late 2025, Agung's official status on the MAGMA Indonesia platform was Level I. Investors can monitor current status directly on that platform before visits or during active management of a rental property.</p><p>To cover both seismic and volcanic exposure, add an EQVET rider (Earthquake, Volcanic Eruption, and Tsunami) to a standard Indonesian Property All Risks base policy. Indonesia's financial regulator, <a href="https://www.maybank.co.id/en/premier/aset-proteksi-umum/asuransi-gempa-bumi" data-external="true">OJK</a>, sets reference premium rates by province; for a residential villa in Bali, the indicative EQVET rate is around 0.135 percent of the insured rebuild value per year before risk adjustments. Pairing it with an FTSWD rider also covers flood, storm, and wind. This is not financial advice; consult a licensed Indonesian insurance broker for a property-specific quote and confirm both riders are active before accepting handover from a developer.</p>`,
    venues: [],
    faq: [
      {
        question:
          "How often do earthquakes affect Bali compared to the rest of Indonesia?",
        answer:
          "BMKG recorded 547 earthquakes in Bali Province in 2025, of which only 10 were felt at the surface. By comparison, Sumatra and Java experience larger-magnitude damaging events more frequently because they sit closer to the most active fault segments of the Sunda subduction system. Bali's seismic activity is high in raw event count but low in felt impact, with most energy released at depth. The main structural risk comes from periodic M4 to M5 events that can cause minor building damage in poorly constructed structures, which is why asking your developer for confirmation that the design follows Indonesia's SNI 1726 seismic building standard matters.",
      },
      {
        question:
          "Does Mount Agung volcanic activity affect Bali property values?",
        answer:
          "The 2017 to 2018 eruption, Agung's first significant activity in 50 years, provides the best real-world data point. Airport closures lasted two to three days in November 2017, disrupting around 445 flights and causing short-term rental income losses for affected villa owners. A Bank Indonesia survey found residential rents remained stable in Q4 2017 and no confirmed property price collapse occurred. The market recovered as alert levels fell. The main lesson is that short-duration volcanic events compress income temporarily without destroying asset values, particularly in areas like Tabanan and Kaba Kaba that lie outside the primary lava and pyroclastic hazard zones mapped by PVMBG.",
      },
      {
        question:
          "How do I insure a Bali villa against earthquake and volcanic damage?",
        answer:
          "Add an EQVET rider (Earthquake, Volcanic Eruption, and Tsunami) to a standard Indonesian Property All Risks or FLEXAS base policy. OJK, Indonesia's financial regulator, sets reference rates for the EQVET rider by province; for a Bali residential villa, the indicative rate is approximately 0.135 percent of the insured rebuild value per year before property-specific risk adjustments. Also add an FTSWD rider for flood, storm, and wind. Get a formal quote from a licensed Indonesian insurance broker once you have the rebuild cost assessment from your developer or an independent valuer, and confirm both riders are active before handover.",
      },
    ],
    publishedAt: "2026-11-04",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/indonesia-mount-bromo-volcanic-steam-sunrise.webp",
    gallery: [
      {
        url: "/blog/indonesia-bromo-volcanic-landscape-steam.webp",
        alt: "Panoramic view of Mount Bromo caldera at sunrise with thin white steam rising from the active crater, Mount Semeru visible in the background above a band of cloud, representing Indonesia's active volcanic landscape and seismic risk context for Bali property investors",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/6863992/",
      },
      {
        url: "/blog/indonesia-bromo-caldera-wide-landscape.webp",
        alt: "Wide daytime aerial view of the full Mount Bromo volcanic complex showing the caldera ash desert, the Bromo crater cone with wisps of volcanic steam, Batok cone, and Mount Semeru in the far background under a blue sky, illustrating the scale of active volcanic geology in Indonesia",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/32644515/",
      },
    ],
    citations: [
      {
        label:
          "BMKG (BBMKG3) - 2025 Bali earthquake data: 547 earthquakes recorded in Bali Province in 2025, 10 felt, strongest magnitude 5.4. Tier 1: Indonesia's national meteorology and geophysics agency, Bali regional office.",
        url: "https://www.bmkg.go.id/",
      },
      {
        label:
          "PVMBG / MAGMA Indonesia - Volcanic alert level system: four-level classification (Normal, Waspada, Siaga, Awas) under ESDM Ministerial Regulation No. 15/2011; current status of all active Indonesian volcanoes including Mount Agung and Mount Batur. Tier 1: Indonesia's volcanology and geological disaster mitigation agency.",
        url: "https://magma.esdm.go.id/",
      },
      {
        label:
          "OJK / Maybank Indonesia - EQVET earthquake insurance: OJK-regulated reference premium rate of approximately 0.135 percent of insured sum per year for residential property in Bali; covers earthquake, volcanic eruption, and tsunami. Tier 1 regulation, Tier 2 product description.",
        url: "https://www.maybank.co.id/en/premier/aset-proteksi-umum/asuransi-gempa-bumi",
      },
      {
        label:
          "ReTalkAsia / Bank Indonesia - Bali property market Q4 2017: Bank Indonesia survey finding residential rents stable in Bali during the peak Mount Agung alert period; hotel room rates fell but residential property values held. Tier 2: Bank Indonesia data reported by regional real estate analytics outlet.",
        url: "https://www.retalkasia.com/node/6950",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "bali-villa-personal-use-rental-tax-deductions",
    title: "Personal Use vs Rental Income: Tax Rules for a Bali Villa",
    category: "investment",
    imageUrl: "/blog/bali-villa-rental-tax-tropical-resort-pool.webp",
    sortOrder: 121,
    metaDescription:
      "Indonesia taxes only actual rental receipts from your Bali villa. Personal-use days create no liability. Learn how PP 34/2017 and PT PMA affect what you owe.",
    body: `<p>Under Indonesian tax law, the days you spend in your own Bali villa do not affect the rental income tax you owe. Only actual rental receipts trigger a tax liability. There is no equivalent to the US Section 280A "14-day rule" or any personal-use threshold that limits your deductions or increases your tax rate.</p><p>When a villa is held in a personal name, <a href="https://www.pajak.go.id/" data-external="true">Government Regulation PP 34/2017</a> imposes a flat 10 percent final tax on gross rental receipts. No operating expenses are deductible against that base: management fees, maintenance, pool cleaning, and platform commissions do not reduce the taxable amount. If you collect IDR 500 million in rent over a year, you owe IDR 50 million in tax regardless of running costs or personal nights stayed.</p><p>The calculation changes inside a <a href="https://emerhub.com/indonesia/pt-pma/" data-external="true">PT PMA (foreign-owned company)</a>. A PT PMA pays 22 percent corporate income tax on net taxable profit, so allowable operating costs reduce the taxable base. Personal use by a director-shareholder is treated as a non-deductible benefit rather than a rental expense, so only commercial rental days drive revenue and cost recognition. Depending on the villa's cost structure, the effective rate under PT PMA may be lower than 10 percent of gross revenue once legitimate deductions are applied.</p><p>Non-residents face a different withholding rate. If you are not an Indonesian tax resident (the threshold is 183 or more days in Indonesia within a 12-month period), rental income falls under PPh Pasal 26 at 20 percent of gross receipts by default. The US-Indonesia tax treaty can reduce that rate for US-based owners; UAE residents should verify whether the Indonesia-UAE tax treaty applies to their structure and income type.</p><p>Keep clear records of rental check-ins separate from personal stays, work with an Indonesian tax adviser to register under the correct regime, and confirm whether your holding structure affects both the deductions available and the withholding your property manager must remit. This article is for general information only and is not tax or legal advice. Consult a qualified Indonesian tax professional before making any decisions.</p>`,
    venues: [],
    faq: [
      {
        question:
          "How does Indonesia treat a Bali villa that is partly rented and partly used by the owner?",
        answer:
          "Indonesia taxes only the rental receipts. Personal-use days create no tax event, so there is no prorated deduction loss or added liability tied to the nights you stay. The 10 percent flat final tax under PP 34/2017 applies only to amounts actually collected from paying guests.",
      },
      {
        question:
          "Can I deduct villa operating costs against rental income in my personal name?",
        answer:
          "No. The PP 34/2017 final tax is levied on gross rental receipts, not net profit. Expenses such as management fees, maintenance, and platform commissions are not deductible. Only a PT PMA structure allows the villa to report net taxable profit after legitimate operating costs are accounted for.",
      },
      {
        question:
          "What proportion of the year does a Bali villa need to be rented to claim expense deductions?",
        answer:
          "Indonesian tax law has no minimum rental proportion requirement for a personal-name owner. Under PP 34/2017, you simply owe 10 percent of whatever gross rental income you collect. Expense deductions are not available under that regime regardless of occupancy proportion. Only a PT PMA can claim them, and there is no minimum rental ratio required there either.",
      },
      {
        question:
          "What tax rate applies if I am not an Indonesian tax resident?",
        answer:
          "Non-residents are subject to PPh Pasal 26 withholding at 20 percent of gross rental receipts by default. The US-Indonesia double-taxation agreement can reduce that rate for qualifying US-based owners. Consult an Indonesian tax adviser to confirm whether the reduced treaty rate applies to your structure before assuming it does.",
      },
    ],
    publishedAt: "2026-11-05",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/bali-villa-rental-tax-tropical-resort-pool.webp",
    gallery: [
      {
        url: "/blog/indonesia-rental-tax-accountant-calculator.webp",
        alt: "Tax accountant reviewing rental income documents with a calculator, representing Indonesia's PP 34/2017 final tax calculation on gross villa rental receipts",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/",
      },
      {
        url: "/blog/bali-property-investment-legal-documents.webp",
        alt: "Legal gavel resting next to a laptop and printed documents, representing the Indonesian regulatory framework for foreign property ownership and rental tax compliance",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/",
      },
    ],
    citations: [
      {
        label:
          "Direktorat Jenderal Pajak (DJP) / Peraturan Pemerintah No. 34 Tahun 2017 (PP 34/2017): 10 percent final income tax on gross rental receipts from land and buildings for individual taxpayers; no expense deductions permitted under this regime. Tier 1: Indonesia's official tax authority and the regulation itself.",
        url: "https://www.pajak.go.id/",
      },
      {
        label:
          "Emerhub - PT PMA Indonesia: foreign-owned company structure under Indonesian investment law; 22 percent corporate income tax on net taxable profit; operating expenses deductible from taxable base; personal use by director-shareholders treated as non-deductible benefit. Tier 2: established Indonesian business setup and advisory firm.",
        url: "https://emerhub.com/indonesia/pt-pma/",
      },
      {
        label:
          "ILA Global Consulting - Indonesian Tax for Foreign Property Investors: PPh Pasal 26 non-resident withholding rate of 20 percent on gross rental receipts; US-Indonesia and UAE-Indonesia double-taxation agreement overview for property rental income. Tier 2: Indonesia legal and tax advisory firm serving foreign investors.",
        url: "https://ilaglobal.com/",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "bali-ppat-notary-property-purchase-explained",
    title: "What Is a PPAT Notary in Bali and What Do They Do?",
    category: "investment",
    imageUrl: "/blog/ppat-notary-scales-gavel-legal-desk.webp",
    sortOrder: 122,
    metaDescription:
      "A PPAT is Indonesia's land deed official who signs the AJB transfer deed. Learn what a PPAT does, what fees to expect, and how to pick one for your Bali property purchase.",
    body: `<p>A PPAT (Pejabat Pembuat Akta Tanah) is a government-appointed land deed official in Indonesia who prepares and signs the Akta Jual Beli (AJB), the deed of sale and purchase that legally transfers title at the National Land Agency (BPN). Without a PPAT, ownership cannot be formally registered. A Notaris (Notary) can draft the preliminary sale and purchase agreement (PPJB) and authenticate documents, but only a PPAT can execute the AJB that moves the certificate to your name or structure.</p><p>The two roles often overlap: many PPAT practitioners are also licensed Notaries, so you may work with one professional wearing both hats. That said, they are legally distinct credentials with separate authority under <a href="https://peraturan.bpk.go.id/Details/5765/pp-no-24-tahun-2016" data-external="true">Government Regulation No. 24 of 2016 (PP 24/2016)</a>. For off-plan deals, a developer typically engages a PPAT to handle the final AJB once the building is complete and the certificate is ready for transfer.</p><p>PPAT fees are capped at 1 percent of the transaction value under <a href="https://www.atrbpn.go.id/" data-external="true">Ministry of ATR/BPN Regulation No. 33 of 2021 (Permen ATR/BPN 33/2021)</a>. In practice many PPATs charge 0.5 to 1 percent, negotiated before signing. The fee covers deed preparation, BPN filing, and coordination with the buyer and seller for tax-payment receipts: the PPAT cannot sign the AJB until both parties show proof of BPHTB (land acquisition tax, paid by the buyer) and PPh (income tax on the sale, paid by the seller).</p><p>As a foreign buyer, you can and generally should appoint your own PPAT rather than relying solely on the developer's PPAT. Your PPAT acts in your interest, reviews the certificate for encumbrances, checks zoning status with BPN, and confirms the seller's right to sell. For a leasehold structure, the PPAT draws the Akta Perjanjian Sewa (long-term lease deed). For a foreign-owned PT PMA buying on Hak Guna Bangunan (HGB), the PPAT files the HGB certificate in the company's name. Ask an Indonesian property lawyer or a Tier 2 advisory firm such as Emerhub or ILA Global Consulting to recommend a PPAT with active BPN credentials in Tabanan Regency, where Kaba Kaba is located.</p>`,
    venues: [],
    faq: [
      {
        question:
          "What is the difference between a Notary and a PPAT in an Indonesian property deal?",
        answer:
          "A Notaris (Notary) can authenticate documents and draft preliminary agreements such as the PPJB, but only a PPAT (Pejabat Pembuat Akta Tanah) is authorized to prepare the AJB deed of sale that is filed with BPN to register the ownership transfer. Many practitioners hold both licenses, but the PPAT credential is the one that matters for the final transfer step.",
      },
      {
        question:
          "How much does a PPAT charge for a Bali property transaction?",
        answer:
          "PPAT fees are capped at 1 percent of the transaction value under Permen ATR/BPN No. 33/2021. Most PPATs in Bali charge between 0.5 and 1 percent, agreed in advance. The fee covers AJB preparation, BPN filing, and coordination of tax-payment receipts from both parties. It does not cover the buyer's BPHTB or the seller's PPh income tax, which are separate.",
      },
      {
        question:
          "Should a foreign buyer use their own PPAT or the developer's PPAT in a Bali off-plan deal?",
        answer:
          "You can appoint your own PPAT, and doing so is recommended. The developer's PPAT is engaged by the developer and primarily serves the developer's side of the transaction. Your own PPAT checks the certificate, verifies zoning, confirms no liens exist, and acts in your interest throughout the BPN filing process. The cost is a small share of the deal value and reduces legal risk significantly.",
      },
      {
        question:
          "When in the off-plan purchase process does a PPAT get involved?",
        answer:
          "For off-plan purchases, the PPAT typically gets involved at two stages. Early on, a Notary (who may also be a PPAT) prepares the PPJB preliminary agreement and receives the deposit. The PPAT's formal role at BPN happens at completion, once the building certificate is issued and both parties have paid the required taxes, at which point the AJB is signed and BPN records the transfer.",
      },
    ],
    publishedAt: "2026-11-09",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/ppat-notary-scales-gavel-legal-desk.webp",
    gallery: [
      {
        url: "/blog/ppat-deed-signing-consultation-office.webp",
        alt: "Client signing a property deed document while a professional official watches across the desk, representing a PPAT deed-signing session in a Bali notary office",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/",
      },
      {
        url: "/blog/property-deal-handshake-documents-desk.webp",
        alt: "Two professionals shaking hands over a desk with property documents and a laptop, representing the completion of an Indonesian property deal after PPAT signs the AJB deed",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/",
      },
    ],
    citations: [
      {
        label:
          "Ministry of ATR/BPN - Permen ATR/BPN No. 33 of 2021: sets the maximum PPAT fee at 1 percent of transaction value; sets out deed-preparation and BPN-filing obligations. Tier 1: Indonesia's National Land Agency and the regulation itself.",
        url: "https://www.atrbpn.go.id/",
      },
      {
        label:
          "Government Regulation No. 24 of 2016 (PP 24/2016) on PPAT: defines PPAT authority to prepare AJB and other land-rights deeds; distinguishes PPAT from Notary functions. Tier 1: Indonesian government regulation.",
        url: "https://peraturan.bpk.go.id/Details/5765/pp-no-24-tahun-2016",
      },
      {
        label:
          "Emerhub - PT PMA Indonesia: PPAT role in HGB certificate transfers for foreign-owned companies; interaction between PT PMA structure and BPN land registration. Tier 2: established Indonesian business setup and advisory firm.",
        url: "https://emerhub.com/indonesia/pt-pma/",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "bali-vs-koh-samui-property-investment",
    title: "Bali vs Koh Samui for Foreign Property Investors",
    category: "investment",
    imageUrl: "/blog/koh-samui-ang-thong-islands-aerial.webp",
    sortOrder: 123,
    metaDescription:
      "Bali vs Koh Samui property comparison: ownership rules, rental yields, tourism scale, and costs for US and UAE investors deciding between the two islands.",
    body: `<p>Bali and Koh Samui are two of Southeast Asia's most recognisable holiday villa markets, but they differ meaningfully on ownership rules, tourism scale, and market depth. For most foreign investors, Bali offers more ownership routes and a larger visitor base; Koh Samui suits buyers who want direct access to Thailand's market and are comfortable with a narrower legal framework.</p><p>On ownership, neither country permits foreigners to hold land freehold directly. In Thailand, the standard foreign route for a villa is a registered 30-year leasehold under the Land Code. Extensions beyond 30 years are contractual rather than statutory, so a "30+30+30" structure depends entirely on what your lease agreement says. Condominium units are the exception: foreigners can hold a freehold condo title under Thailand's Condominium Act, subject to a 49 percent foreign-quota cap per building. Thai company structures carry legal risk under the Foreign Business Act if a Thai nominee holds shares on paper for a foreign buyer. In Indonesia, options are broader: a notarial leasehold (Hak Sewa) of up to 25 years with renewals, Hak Pakai (Right of Use) for foreign residents with a valid stay permit, or Hak Guna Bangunan (HGB) title held through a legally established PT PMA foreign-owned company. For a full breakdown see the <a href="/blog/freehold-vs-leasehold-bali">leasehold vs freehold guide</a>.</p><p>Tourism volumes favour Bali by a large margin. Bali recorded roughly 6.33 million international arrivals in 2024 according to <a href="https://bali.bps.go.id/en/pressrelease/2024/08/01/717896/perkembangan-pariwisata-provinsi-bali-juni-2024.html" data-external="true">BPS Bali</a>. Koh Samui's Samui International Airport handled around 2.46 million passengers in the same period, a mix of domestic and international traffic, and connectivity is dominated by Bangkok Airways with limited direct international routes. Wider tourist numbers translate to a bigger addressable rental market for Bali villa owners.</p><p>Rental yields on Koh Samui are reported by villa management operator Staylar at roughly 7.2 to 7.5 percent net, with occupancy around 68 to 70 percent, though supply pressure is rising: listings on the island grew approximately 34 percent year-on-year to around 3,055 units and average nightly rates fell about 11 percent in Q1 2025 according to <a href="https://www.hospitalitynet.org/news/4128409.html" data-external="true">C9 Hotelworks data via Hospitality Net</a>. Bali villas in established rental corridors are commonly quoted at 8 to 15 percent gross and 5 to 12 percent net depending on management quality and location. Treat both ranges as indicative, not guaranteed. This is not financial advice.</p>`,
    venues: [],
    faq: [
      {
        question: "Can foreigners own property in Koh Samui more easily than in Bali?",
        answer:
          "Neither country allows foreigners to hold land freehold in their own name. In Koh Samui the standard structure is a registered 30-year leasehold under Thai land law, with any renewal beyond 30 years dependent on the lease contract rather than statute. In Bali, foreigners can choose between a notarial leasehold (Hak Sewa), Hak Pakai (Right of Use) for residents, or a PT PMA company holding HGB title. The PT PMA structure gives broader rights and a clearer renewal path than a Thai leasehold for most foreign villa investors.",
      },
      {
        question: "Are Bali or Koh Samui rental yields higher for holiday villas?",
        answer:
          "Koh Samui villa managers report net yields of roughly 7.2 to 7.5 percent with occupancy around 68 to 70 percent, though new supply is growing quickly. Bali villas in active rental corridors such as Canggu are commonly quoted at 8 to 15 percent gross and 5 to 12 percent net, backed by roughly 6.3 million international arrivals per year versus Koh Samui's roughly 2.5 million total passenger throughput. Both figures are ranges and depend heavily on location, management, and market conditions. This is not financial advice.",
      },
      {
        question: "How do infrastructure and accessibility compare between Bali and Koh Samui?",
        answer:
          "Bali's Ngurah Rai International Airport receives direct international flights from across Asia, Australia, the Middle East, and Europe, with dozens of airlines. Koh Samui's airport is dominated by Bangkok Airways, meaning most international visitors connect through Bangkok, adding a transit leg. That connectivity gap affects the breadth of the tourism market each island can capture and is a factor when comparing rental demand.",
      },
      {
        question: "What is the difference between a Thai leasehold and a Bali leasehold for a foreign buyer?",
        answer:
          "A Thai leasehold under the Land Code is registered for a maximum of 30 years at the Land Office. Any extension is a matter of contract between the landowner and tenant, not a statutory right. A Bali notarial leasehold (Hak Sewa) is typically structured for 25 years with renewal options written into the deed, and renewal terms can be negotiated upfront. Neither automatically converts to ownership, but both give secured use rights for the agreed term.",
      },
    ],
    publishedAt: "2026-11-11",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/koh-samui-ang-thong-islands-aerial.webp",
    gallery: [
      {
        url: "/blog/koh-samui-thai-villa-pool-elephant.webp",
        alt: "Resort pool villa with tropical garden on Koh Samui, Thailand, showing the style of holiday villa available to foreign rental investors on the island",
        credit: "sergei morkovine / Pexels",
        sourceUrl: "https://www.pexels.com/photo/31705537/",
      },
      {
        url: "/blog/koh-samui-coastal-road-sea-view.webp",
        alt: "Winding coastal road on Koh Samui with sea views, showing the island road infrastructure that connects villa locations to beaches and the airport",
        credit: "Anetta Kolesnikova / Pexels",
        sourceUrl: "https://www.pexels.com/photo/33271606/",
      },
    ],
    citations: [
      {
        label:
          "BPS Bali - International Tourist Arrivals June 2024: Bali recorded approximately 6.33 million international visitors in 2024, source for the tourism scale comparison. Tier 1: Statistics Indonesia, Bali province.",
        url: "https://bali.bps.go.id/en/pressrelease/2024/08/01/717896/perkembangan-pariwisata-provinsi-bali-juni-2024.html",
      },
      {
        label:
          "C9 Hotelworks via Hospitality Net - Koh Samui villa market: villa listings grew 34 percent year-on-year to 3,055 units; average nightly rate fell 11 percent in Q1 2025 to THB 13,012. Tier 2: C9 Hotelworks is an established hotel and real estate advisory firm in Thailand.",
        url: "https://www.hospitalitynet.org/news/4128409.html",
      },
      {
        label:
          "Emerhub - Foreigners Buying Property in Thailand: 30-year leasehold limit under Thai Land Code; condominium 49 percent foreign quota; risks of Thai nominee structures. Tier 2: established business advisory firm covering Indonesia and Thailand.",
        url: "https://emerhub.com/thailand/foreigners-guide-to-buying-property-in-thailand/",
      },
      {
        label:
          "ASEAN Briefing - Thailand Land Ownership Rules for Foreigners: confirms 30-year maximum registered leasehold, freehold condo options, and legal risks of nominee structures under the Foreign Business Act. Tier 2: ASEAN Briefing is an established business law publication.",
        url: "https://www.aseanbriefing.com/news/thailands-land-ownership-rules-for-foreigners-a-comprehensive-guide/",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "bali-property-tourism-downturn-2020-covid-recovery",
    title: "How Bali Property Performed During COVID: Lessons for Investors",
    category: "investment",
    imageUrl: "/blog/tropical-resort-pool-beachfront-aerial-recovery.webp",
    sortOrder: 124,
    metaDescription:
      "Bali tourism fell 83% in 2020 and to near zero in 2021. Here is what happened to property values and rental income, and how fast the market recovered by 2024.",
    body: `<p>Bali property did not collapse during the 2020 to 2022 tourism closure, but rental income came to a near standstill for owners who depended on short-term visitors. Understanding what happened and how fast the market recovered is important context for any foreign investor assessing Bali's resilience as a rental asset.</p><p>The scale of the disruption was real. Bali recorded approximately 6.27 million international arrivals in 2019, according to <a href="https://bali.bps.go.id/" data-external="true">BPS Bali</a> (Statistics Indonesia, Bali province). That figure fell to roughly 1.07 million in 2020 as borders tightened, then collapsed to just 51 foreign visitors in 2021 during the full international closure. For villas operating on the short-term tourist market, the guest pipeline dried up almost entirely. Local agents and industry observers reported asking prices fell an estimated 10 to 25 percent during 2020 and that long-term lease rates dropped more sharply as operators sought any income to cover costs. Those figures come from industry sources and should be treated as estimates rather than verified index data.</p><p>The recovery was faster than most observers predicted. Quarantine-free international travel resumed on March 7, 2022, following the restart of international flights on February 16, 2022. By 2023, <a href="https://balihotelsassociation.com/monthly-passengers-statistic/2023/" data-external="true">BPS data compiled by the Bali Hotels Association</a> showed roughly 5.27 million international arrivals, close to the 2019 baseline. By 2024 arrivals reached roughly 6.33 million, surpassing the pre-pandemic peak. The market went from near zero to a record high in about two years.</p><p>For investors thinking about downside risk, the Bali COVID experience offers a few lessons. The trigger was external and global: a once-in-a-generation travel shutdown. Local real estate fundamentals, land supply constraints, and long-term demand did not change. Buyers who held through the closure and had enough cash reserves to cover costs largely recovered their position. Those with longer leasehold terms or a PT PMA structure were not forced to sell at distressed prices. If you are stress-testing a Bali investment, model a scenario where occupancy falls to near zero for 12 to 24 months and check whether your reserves cover holding costs for that window. That is not financial advice; it is a planning framework drawn from what actually happened. With a long enough hold period and adequate reserves, Bali's recovery trajectory makes that scenario manageable for many investors.</p>`,
    venues: [],
    faq: [
      {
        question: "How did Bali property prices change during the 2020 COVID travel ban?",
        answer:
          "The closure cut short-term rental income to near zero. Local agents and industry observers reported asking prices fell an estimated 10 to 25 percent during 2020, and long-term lease rates dropped further as operators sought any income. These are industry estimates, not verified index data. Property did not rebound until quarantine-free travel resumed in March 2022, after which the market recovered rapidly.",
      },
      {
        question: "Did Bali villa rental income fall to zero during the pandemic closure?",
        answer:
          "Effectively yes for short-term tourist rentals. BPS Bali (Statistics Indonesia, Bali province) recorded just 51 international visitors in 2021 during the full international closure, meaning villas that relied on inbound tourists had essentially no occupancy for that period. Some owners pivoted to longer-term domestic or expat lets at reduced rates.",
      },
      {
        question: "How quickly did Bali rental yields recover after borders reopened in 2022?",
        answer:
          "Quarantine-free travel resumed March 7, 2022. International arrivals reached roughly 5.27 million in 2023, close to the 2019 baseline of 6.27 million, and roughly 6.33 million in 2024, surpassing the pre-pandemic peak. Occupancy and rental income broadly followed that tourism rebound, with the full recovery taking around two years from reopening.",
      },
      {
        question: "What financial buffer should a Bali villa investor hold for a future downturn?",
        answer:
          "The 2020 to 2021 period shows that a worst-case scenario can mean near-zero rental income for 12 to 24 months. A prudent stress test is to calculate your total annual holding costs (management fees, land tax, PT PMA compliance, insurance, maintenance) and hold at least 18 to 24 months of those costs as a reserve before committing to a purchase. This is not financial advice; consult a licensed financial adviser before investing.",
      },
    ],
    publishedAt: "2026-11-12",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/tropical-resort-pool-beachfront-aerial-recovery.webp",
    gallery: [
      {
        url: "/blog/tourism-arrivals-recovery-growth-chart.webp",
        alt: "Wooden blocks arranged as a rising staircase with an upward growth arrow, representing Bali international arrival numbers recovering from near zero in 2021 to record highs in 2024",
        credit: "Nataliya Vaitkevich / Pexels",
        sourceUrl: "https://www.pexels.com/photo/brown-wooden-blocks-on-gray-surface-9822733/",
      },
      {
        url: "/blog/bali-beach-tourists-aerial-recovery.webp",
        alt: "Aerial view of a Bali beach with tourists walking on white sand, representing the return of international visitors after Bali reopened quarantine-free in March 2022",
        credit: "Sreeraag Rajesh / Pexels",
        sourceUrl: "https://www.pexels.com/photo/aerial-view-of-tropical-beach-in-bali-35517896/",
      },
    ],
    citations: [
      {
        label:
          "BPS Bali - International Tourist Arrivals: 2019 baseline approximately 6.27 million arrivals; 2020 approximately 1.07 million; 2021 just 51 international visitors during the full border closure; 2024 approximately 6.33 million, surpassing the pre-pandemic peak. Tier 1: Statistics Indonesia, Bali province.",
        url: "https://bali.bps.go.id/",
      },
      {
        label:
          "Bali Hotels Association - Monthly Passenger Statistics 2023: 5.27 million international arrivals in 2023, citing BPS Bali data, confirming near-baseline recovery one year after reopening. Tier 1-sourced compilation.",
        url: "https://balihotelsassociation.com/monthly-passengers-statistic/2023/",
      },
      {
        label:
          "The Jakarta Post - Bali Welcomes Back Tourists (February 2022): Reports international flights restarted February 16-17, 2022; quarantine-free international entry began March 7, 2022. Tier 2: leading Indonesian English-language newspaper of record.",
        url: "https://www.thejakartapost.com/business/2022/02/17/bali-welcomes-back-tourists-with-first-international-flight",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "bali-rtrw-spatial-plan-villa-development-guide",
    title: "Bali RTRW Spatial Plan: Zoning for Villa Development",
    category: "investment",
    imageUrl: "/blog/bali-agricultural-farmland-green-zone-aerial.webp",
    sortOrder: 125,
    metaDescription:
      "Bali's RTRW spatial plan assigns every plot to a zone. Only tourist-zone land allows a commercial rental villa. Here is what each zone means and how to check before you buy.",
    body: `<p>Bali's RTRW (Rencana Tata Ruang Wilayah) is the provincial spatial plan that assigns every parcel of land to a zone, and that zone determines whether a villa can be built, permitted, and licensed as a short-term rental. The current plan, <a href="https://pasal.id/peraturan/perda/perda-provinsi-bali-no-2-tahun-2023" data-external="true">Perda Provinsi Bali No. 2 Tahun 2023</a>, was approved by Bali's provincial parliament (DPRD) in early 2023 and runs through 2043. Any purchase that skips a zoning check risks buying land where a PBG building permit or SLF certificate of feasibility cannot legally be issued.</p><p>Agents in Bali use color shorthand drawn from the RTRW and the regency-level RDTR (Rencana Detail Tata Ruang). Pink zones (Kawasan Pariwisata, or Tourism Zone) are where commercial short-term rentals are permitted and where a Pondok Wisata license can be obtained. Yellow zones (Kawasan Permukiman, Residential Zone) allow a private villa but restrict commercial rental licenses, with restrictions varying by each regency's own RDTR. Green zones (Kawasan Pertanian or Kawasan Lindung, Agricultural or Protected Zone) prohibit construction: a villa built there cannot receive a PBG under Government Regulation 16/2021 or the SLF certificate required before handover, making it non-compliant from day one.</p><p>The RTRW sets the province-wide framework; the RDTR is the regency-level detailed plan that governs a specific plot. Badung, Gianyar, and Tabanan each have their own Perda RDTR. If a regency has not finalized an RDTR, the land falls into a holding zone under the provincial RTRW, which can delay or block permitting. Customary village rules (awig-awig) can add setback or buffer requirements on top of the formal government hierarchy, but these are enforced by the village, not the regency planning office.</p><p>As a buyer, you have three ways to verify a plot's zone before signing. Check the Ministry of ATR/BPN portal <a href="https://gistaru.atrbpn.go.id" data-external="true">GISTARU</a> or the Bali provincial portal <a href="https://tarubali.baliprov.go.id" data-external="true">TARUBALI</a> for the Rencana Pola Ruang layer. For a binding written confirmation, request a Keterangan Rencana Kabupaten/Kota (KRK) from the regency planning office (Dinas PUPR). An online map is a first screen only; a licensed PPAT notary or Indonesian property lawyer should review the zone code before you commit. This is not legal advice; consult a qualified Indonesian property lawyer before purchasing.</p>`,
    venues: [],
    faq: [
      {
        question: "What is the RTRW and how does it differ from local village zoning in Bali?",
        answer:
          "The RTRW is Bali's provincial spatial master plan, currently Perda No. 2/2023 running to 2043, which sets zone categories across the whole island. Each regency then publishes a more detailed RDTR (Rencana Detail Tata Ruang) that governs specific plots. On top of both, Balinese customary villages (Desa Adat) can impose their own awig-awig rules for setbacks and ceremonial buffers, enforced locally rather than by the government planning hierarchy.",
      },
      {
        question: "How do I find out if a specific plot in Bali is zoned for tourism use?",
        answer:
          "Start with the Ministry of ATR/BPN portal GISTARU (gistaru.atrbpn.go.id) or the Bali provincial portal TARUBALI (tarubali.baliprov.go.id) and look at the Rencana Pola Ruang layer for the parcel. For a legally binding written confirmation, request a Keterangan Rencana Kabupaten/Kota (KRK) letter from the regency planning office (Dinas PUPR). An online map check is a screening tool, not a permit. Have your PPAT notary or property lawyer verify the zone code before signing any agreement.",
      },
      {
        question: "What changed under the revised Bali RTRW and does it affect villa rentals?",
        answer:
          "Perda No. 2/2023 replaced the previous Bali RTRW and runs to 2043. It formalized Kawasan Pariwisata (Tourism Zone) designations across the main tourism belt, strengthened protections for LP2B (protected productive farmland), and introduced a holding-zone category for areas where regency RDTR plans are still pending. For investors, the practical effect is that agricultural land protection has tightened: any villa built on green-zone land after this revision faces clearer legal exposure, including inability to obtain a PBG or SLF and potential restoration orders.",
      },
      {
        question: "Can I build a rental villa on agricultural or green-zone land in Bali?",
        answer:
          "No. A villa on Kawasan Pertanian (Agricultural Zone) or Kawasan Lindung (Protected Zone) land cannot obtain a PBG building permit under Government Regulation 16/2021 or an SLF certificate of feasibility. Without both, the structure is legally non-compliant, cannot be commercially licensed as a Pondok Wisata, and may be subject to demolition or restoration orders. Agents sometimes advertise green-zone land at a price that looks attractive, but the lack of a buildable path is the reason. Always verify the zone designation with a KRK letter before purchase.",
      },
    ],
    publishedAt: "2026-11-13",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/bali-agricultural-farmland-green-zone-aerial.webp",
    gallery: [
      {
        url: "/blog/spatial-plan-zoning-drawing-review.webp",
        alt: "Two professionals reviewing architectural planning drawings on a table, representing zoning document review before a Bali property purchase",
        credit: "Alena Darmel / Pexels",
        sourceUrl: "https://www.pexels.com/photo/people-pointing-at-a-floor-plan-7642088/",
      },
      {
        url: "/blog/land-surveyor-gps-tropical-site-indonesia.webp",
        alt: "Land surveyor in high-visibility vest and hard hat using GPS equipment on a tropical green site in Indonesia, representing field due diligence before buying land in Bali",
        credit: "D'riva Motiva / Pexels",
        sourceUrl: "https://www.pexels.com/photo/39235160/",
      },
    ],
    citations: [
      {
        label:
          "Perda Provinsi Bali No. 2 Tahun 2023 - Bali Provincial Spatial Plan (RTRW) 2023 to 2043: the governing regulation for land use zones across Bali, including Kawasan Pariwisata, Kawasan Permukiman, Kawasan Pertanian, and Kawasan Lindung designations. Tier 1: Bali Provincial Government.",
        url: "https://pasal.id/peraturan/perda/perda-provinsi-bali-no-2-tahun-2023",
      },
      {
        label:
          "ANTARA Bali - DPRD Bali Setujui Raperda RTRWP 2023-2043: confirms Bali's provincial parliament approved the new RTRW covering the period 2023 to 2043. Tier 1-sourced news report.",
        url: "https://bali.antaranews.com/berita/306540/dprd-bali-setujui-raperda-rtrwp-2023-2043",
      },
      {
        label:
          "ATR/BPN GISTARU - National Spatial Planning Information System: the official government GIS portal where buyers can query the Rencana Pola Ruang zoning layer for any Bali parcel by province and regency. Tier 1: Ministry of Agrarian Affairs and Spatial Planning.",
        url: "https://gistaru.atrbpn.go.id",
      },
      {
        label:
          "Seven Stones Indonesia - Understanding Bali Land Zoning Regulations for Commercial Villas: explains the color-coded zone system (pink tourist, yellow residential, green agricultural), Pondok Wisata licensing requirements, and consequences of building in a prohibited zone. Tier 2: established Indonesia legal and property advisory firm.",
        url: "https://realestate.sevenstonesindonesia.com/understanding-bali-land-zoning-regulations-for-commercial-villas",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "can-foreigner-buy-raw-land-bali",
    title: "Can a Foreigner Buy Raw Land in Bali and Build a Villa?",
    category: "investment",
    imageUrl: "/blog/indonesia-raw-land-plots-aerial-banten.webp",
    sortOrder: 126,
    metaDescription:
      "Foreigners cannot hold freehold land in Bali directly. A PT PMA with HGB title is the standard route to buy raw land and build a villa. Here is how it works.",
    body: `<p>A foreign investor cannot hold raw land in Bali in their own name. Under Indonesia's Basic Agrarian Law (UUPA No. 5/1960), freehold ownership (Hak Milik) is reserved exclusively for Indonesian citizens. That does not close the door. Three legal structures give a foreigner access to an undeveloped plot, and one of them is the standard choice for anyone who wants to build a villa.</p><p>A leasehold (Hak Sewa) lets an individual foreigner lease a plot from a local landowner, typically for 25 to 30 years with an optional renewal, but a leasehold does not carry automatic building rights of its own. <a href="/blog/hak-pakai-bali-foreign-buyers">Hak Pakai</a> (Right to Use) is available to foreigners who hold a valid KITAS or KITAP residency permit, granting a fixed-term personal right that can be used for a residential property. For a foreign investor who wants to develop a villa, the standard structure is a <a href="/blog/pt-pma-setup-bali-property">PT PMA</a>, an Indonesian foreign-owned limited liability company, which can hold a Hak Guna Bangunan (HGB) title. Under Government Regulation PP No. 18/2021, HGB runs for an initial 30 years, extendable by 20 years, and renewable for a further 30 years, giving a potential total of 80 years.</p><p>Before acquiring any plot, zoning is the first check. The land must sit in a Kawasan Pariwisata (Tourism Zone) or a zone that permits a commercial rental license. Agricultural and protected zones cannot receive a <a href="/blog/bali-villa-building-permit-pbg-explained">PBG building permit</a> under Government Regulation 16/2021 or the SLF certificate of feasibility required before handover. The Ministry of ATR/BPN's <a href="https://gistaru.atrbpn.go.id" data-external="true">GISTARU portal</a> and the Bali provincial <a href="https://tarubali.baliprov.go.id" data-external="true">TARUBALI</a> system are the starting points for a zoning check. See the guide to the <a href="/blog/bali-rtrw-spatial-plan-villa-development-guide">Bali RTRW spatial plan</a> for a fuller explanation of zone categories and how to get a binding KRK letter from the regency planning office.</p><p>Buying raw land and building your own villa gives more design control and can allow a lower entry price than a completed property, but it adds meaningful complexity. You must set up a PT PMA before purchasing (typically 4 to 8 weeks), commission an architect, obtain a PBG permit, manage the build, and arrange an SLF certificate before the property can be legally occupied or rented. An off-plan purchase shifts that burden to the developer. Neither route is inherently superior; the right choice depends on budget, timeline, and appetite for managing a build from the ground up. This is not financial or legal advice; consult a licensed Indonesian property lawyer and a registered PPAT notary before proceeding.</p>`,
    venues: [],
    faq: [
      {
        question: "Can a PT PMA company buy undeveloped land in Bali to build a villa?",
        answer:
          "Yes. A PT PMA (foreign-owned Indonesian company) can hold a Hak Guna Bangunan (HGB) title on undeveloped land, which is the building-rights title that permits construction. Under Government Regulation PP No. 18/2021, HGB runs for a potential total of 80 years: an initial 30 years, extendable by 20 years, and renewable for a further 30 years. The PT PMA must be established before the land purchase and must hold the HGB in the company name, not in the individual shareholder's name.",
      },
      {
        question: "What are the main restrictions on a foreigner buying raw land in Bali?",
        answer:
          "Three restrictions apply. First, an individual foreigner cannot hold freehold (Hak Milik) title in their own name; that title is reserved for Indonesian citizens under UUPA No. 5/1960. Second, the land must sit in a zone that permits the intended use; agricultural and protected green-zone land cannot receive a PBG building permit. Third, HGB title can only be held by a PT PMA or an Indonesian citizen, not by a foreign individual directly. A personal leasehold is possible but does not carry automatic building rights.",
      },
      {
        question: "How is buying land and building a villa different from buying off-plan in Bali?",
        answer:
          "With an off-plan purchase, the developer owns the land, holds the title, secures the PBG permit, manages the construction, and delivers a finished unit. The buyer pays in installments and receives a leasehold or PT PMA title on handover. With a land purchase, the buyer's PT PMA acquires the plot, hires an architect and contractor, applies for the PBG permit, and manages the entire build. This gives more design flexibility and can be cheaper per square metre, but it typically adds 12 to 24 months and requires hands-on oversight or a trusted local project manager.",
      },
      {
        question: "How do I check the zoning of a raw land plot in Bali before buying?",
        answer:
          "Start with the Ministry of ATR/BPN's GISTARU portal (gistaru.atrbpn.go.id) and the Bali provincial TARUBALI portal (tarubali.baliprov.go.id). Search the Rencana Pola Ruang layer for the parcel to see the zone classification. For a binding written ruling, request a Keterangan Rencana Kabupaten/Kota (KRK) letter from the regency planning office (Dinas PUPR). An online map result is a screening tool only; have a licensed PPAT notary or Indonesian property lawyer confirm the zone before signing any agreement.",
      },
    ],
    publishedAt: "2026-11-14",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/indonesia-raw-land-plots-aerial-banten.webp",
    gallery: [
      {
        url: "/blog/indonesia-land-surveyor-theodolite-tropical-beach.webp",
        alt: "Land surveyor using a yellow theodolite instrument on a tropical beach in Indonesia, with palm trees in the background, representing land measurement and site due diligence before buying a plot in Bali",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/39106296/",
      },
      {
        url: "/blog/villa-foundation-concrete-tropical-build.webp",
        alt: "Workers levelling fresh concrete for a building foundation at a tropical construction site, representing the development phase after a foreign investor's PT PMA acquires raw land in Bali",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/2219024/",
      },
    ],
    citations: [
      {
        label:
          "Indonesia Basic Agrarian Law UUPA No. 5/1960 - Article 21: Hak Milik (freehold) can only be held by Indonesian citizens (Warga Negara Indonesia). Land nominally held by a foreign national reverts to the state. Tier 1: Ministry of Agrarian Affairs and Spatial Planning / ATR/BPN.",
        url: "https://www.atrbpn.go.id/regulasi/undang-undang",
      },
      {
        label:
          "Government Regulation PP No. 18/2021 on Land Rights, Apartment Units, and Land Registration - Articles 34 to 36: HGB is granted for an initial 30 years, extendable by 20 years, renewable for 30 years; Hak Pakai for foreigners with valid immigration status is granted for up to 30 years. Tier 1: Indonesian Central Government via JDIH.",
        url: "https://jdih.setneg.go.id/viewpdfperaturan/PP182021.pdf",
      },
      {
        label:
          "Ministry of ATR/BPN - GISTARU National Spatial Planning Portal: the official government GIS tool for querying zoning classifications (Rencana Pola Ruang) on any parcel, including land in Bali. Tier 1: Ministry of Agrarian Affairs and Spatial Planning.",
        url: "https://gistaru.atrbpn.go.id",
      },
      {
        label:
          "Emerhub - Buying Property in Bali as a Foreigner: explains the PT PMA route, HGB title terms, and the land purchase process for foreign investors; confirms the UUPA freehold restriction and the Hak Pakai residency requirement. Tier 2: established Indonesia company-setup and legal advisory firm.",
        url: "https://emerhub.com/bali/buying-property-in-bali-as-foreigner/",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "find-property-lawyer-bali-foreign-buyers",
    title: "How to Find a Property Lawyer in Bali as a Foreign Buyer",
    category: "investment",
    imageUrl: "/blog/bali-property-lawyer-legal-consultation.webp",
    sortOrder: 127,
    metaDescription:
      "Foreign buyers in Bali need both a property lawyer (Advokat) and a PPAT notary. Learn how to find, verify, and work with the right legal professionals.",
    body: `<p>For a Bali property purchase, you need two separate licensed professionals: a property lawyer (Advokat) for due diligence and contract advice, and a PPAT notary who must execute the official deed of transfer. Many foreign buyers assume one person covers both roles, but that gap can leave you unprotected.</p><p>The key difference is who each professional represents. A PPAT notary is legally required to be impartial between buyer and seller; they execute the deed, not negotiate it. Your Advokat works solely for you and reviews the PPJB (binding sale agreement), checks the land certificate at BPN, verifies zoning, and advises on the ownership structure that fits your situation, whether leasehold, Hak Pakai, or a <a href="/blog/pt-pma-setup-bali-property">PT PMA company</a>. See the guide to <a href="/blog/bali-property-due-diligence-checklist">Bali property due diligence</a> for the full checklist.</p><p>To verify that an Advokat is properly licensed, they should hold registration with PERADI (Perhimpunan Advokat Indonesia), Indonesia's official bar association under Advocate Law No. 18 of 2003. Ask to see the lawyer's PERADI membership card. To confirm a PPAT notary's appointment, they must hold an SKT letter (Surat Keputusan) issued by the Ministry of ATR/BPN. The ministry's official portal <a href="https://www.atrbpn.go.id" data-external="true">atrbpn.go.id</a> lists registered land office jurisdictions by region.</p><p>Several established advisory firms handle foreign Bali transactions and can direct you to qualified legal counsel. <a href="https://emerhub.com/bali/" data-external="true">Emerhub</a>, <a href="https://cekindo.com" data-external="true">Cekindo</a>, <a href="https://realestate.sevenstonesindonesia.com" data-external="true">Seven Stones Indonesia</a>, and Bali Exception Legal Services are regularly cited in this space.</p><p>Legal and notary fees combined typically run 1 to 2 percent of the purchase price. For a USD 250,000 villa, budget roughly USD 3,000 to USD 5,000. A standalone due diligence report covering title, zoning, and encumbrances generally costs USD 300 to USD 1,200 for a standard residential parcel, depending on complexity. Confirm fees directly with the firm before engaging.</p><p>Three red flags: a lawyer who also represents the seller or developer has a conflict of interest; requests for payment into a personal bank account are irregular; and any professional who suggests using an Indonesian nominee to hold your Bali property should be avoided, since nominee arrangements are illegal under Indonesia's Basic Agrarian Law (UUPA No. 5/1960). This is not legal advice; consult a licensed Indonesian Advokat before proceeding.</p>`,
    venues: [],
    faq: [
      {
        question: "What is the difference between a property lawyer and a PPAT notary in Bali?",
        answer:
          "A property lawyer (Advokat) works solely for the buyer, reviewing the PPJB contract, conducting due diligence, and advising on ownership structure. A PPAT notary is legally required to be impartial between buyer and seller; they prepare and execute the official deed of transfer (AJB) required for title registration at BPN. For a purchase you need both: the PPAT to execute the legal deed, and your own Advokat to protect your interests before you sign.",
      },
      {
        question: "How do I verify that a property lawyer is properly licensed in Indonesia?",
        answer:
          "Ask the lawyer to show their PERADI (Perhimpunan Advokat Indonesia) membership card. PERADI is Indonesia's official bar association established under Advocate Law No. 18 of 2003. For a PPAT notary, ask to see their SKT appointment letter issued by the Ministry of ATR/BPN confirming they are a registered land deed official. A legitimate professional will provide both documents without hesitation.",
      },
      {
        question: "How much does a property lawyer charge for a Bali villa transaction?",
        answer:
          "Legal and notary fees combined typically run 1 to 2 percent of the purchase price. For a USD 250,000 villa, that is roughly USD 3,000 to USD 5,000. A standalone due diligence report covering title verification, zoning checks, and encumbrances generally costs USD 300 to USD 1,200 for a standard residential parcel. Confirm fees directly with the firm before engaging; these are illustrative ranges and actual costs vary.",
      },
      {
        question: "What red flags should I watch for when hiring a property lawyer in Bali?",
        answer:
          "Four main red flags: a lawyer who also represents the seller or developer (conflict of interest); requests for payment into a personal bank account rather than a firm account; reluctance to provide land certificate, zoning, and permit documents for review; and any suggestion to use an Indonesian nominee to hold your property. Nominee arrangements are illegal under Indonesia's Basic Agrarian Law (UUPA No. 5/1960) and expose you to total loss of your investment.",
      },
    ],
    publishedAt: "2026-11-19",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/bali-property-lawyer-legal-consultation.webp",
    gallery: [
      {
        url: "/blog/property-contract-review-signing.webp",
        alt: "A person reviewing and signing a property contract at a desk, representing the PPJB binding sale agreement review stage in a Bali off-plan purchase",
        credit: "Pexels / Karola G",
        sourceUrl: "https://www.pexels.com/photo/person-signing-a-contract-5387258/",
      },
      {
        url: "/blog/real-estate-keys-property-documents.webp",
        alt: "Real estate keys placed on property documents next to a small house model, representing the land title and deed registration process in a Bali property transaction",
        credit: "Pexels / Jakub Zerdzicki",
        sourceUrl: "https://www.pexels.com/photo/real-estate-keys-and-documents-with-house-models-34135038/",
      },
    ],
    citations: [
      {
        label:
          "Indonesia Advocate Law No. 18 of 2003 (Undang-Undang No. 18 Tahun 2003 tentang Advokat): establishes PERADI as the unified bar association for licensed advocates, sets education and licensing requirements for all practicing Advokat in Indonesia. Tier 1: Indonesian Central Government via JDIH.",
        url: "https://jdih.kemenkumham.go.id/database-peraturan/uu/4126",
      },
      {
        label:
          "Ministry of ATR/BPN - official portal for Indonesian land rights information, PPAT appointment verification, and land certificate records. Tier 1: Indonesian Ministry of Agrarian Affairs and Spatial Planning.",
        url: "https://www.atrbpn.go.id",
      },
      {
        label:
          "Emerhub - How to Buy a Villa in Bali as a Foreigner: explains the distinction between the PPAT notary role and a buyer's property lawyer (Advokat), and what due diligence a buyer's lawyer conducts before signing. Tier 2: established Indonesia legal advisory and company-setup firm.",
        url: "https://emerhub.com/bali/how-to-buy-a-villa-in-bali-as-a-foreigner/",
      },
      {
        label:
          "Emerhub - Common Mistakes When Buying Property in Bali: identifies conflict-of-interest risks, nominee arrangement illegality under UUPA 1960, and professional verification steps for foreign buyers. Tier 2: established Indonesia legal advisory firm.",
        url: "https://emerhub.com/bali/common-mistakes-when-buying-property-in-bali-according-to-an-expert/",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "bali-off-plan-contract-usd-or-idr-pricing",
    title: "Bali Off-Plan Contract: Should You Pay in USD or IDR?",
    category: "investment",
    imageUrl: null,
    sortOrder: 128,
    metaDescription:
      "Most Bali off-plan developers quote prices in USD, but Indonesian law requires IDR settlement. What that means for your contract currency and exchange rate risk.",
    body: `<p>Most Bali off-plan developers quote prices in US dollars, but Indonesian law requires domestic transactions to settle in rupiah (IDR), so your PPJB will ultimately need an IDR equivalent figure regardless of the headline currency. Understanding the gap between those two things is one of the more important steps before you sign anything.</p>
<p>Bank Indonesia Regulation No. 17/3/PBI/2015, which took effect on 1 July 2015 and is implemented by Circular Letter No. 17/11/DKSP, requires all parties inside Indonesia to use rupiah for domestic payments and prohibits price quotation in a foreign currency without a formal exemption. For off-plan buyers, the practical result is that your international wire transfer arrives in USD, the developer's Indonesian bank account converts it to IDR at the spot rate on that day, and the PPJB is typically notarised with an IDR amount alongside any USD reference figure.</p>
<p>If your PPJB is denominated in IDR, your dollar cost changes with each payment tranche. A stronger dollar means you pay fewer dollars for the same IDR amount; a weaker dollar costs you more. If the contract is in USD, the IDR equivalent is calculated at the spot rate on each transfer date, which moves the exchange risk to the developer or notary at settlement. Either way, staged off-plan payments spread over 12 to 18 months mean the exchange rate on each milestone is a real variable for US and UAE buyers.</p>
<p>Before signing, ask the developer two specific questions: which currency the PPJB uses as its primary denomination, and how the exchange rate is handled between signing and each payment date. Some developers fix a reference rate; others use a floating spot rate. For each tranche, a specialist FX provider may allow you to book a forward rate in advance, which can reduce the spread and lock your cost on the home-currency leg. The IDR conversion on arrival inside Indonesia is unavoidable. This post is not financial or legal advice; speak to a qualified Indonesian lawyer and a licensed FX adviser before committing to any payment structure.</p>`,
    venues: [],
    faq: [
      {
        question: "What are the currency risks of a Bali property contract in IDR versus USD?",
        answer:
          "An IDR-denominated PPJB means your dollar outlay for each tranche shifts with the exchange rate. A USD contract fixes your dollar cost per tranche but the IDR amount on arrival varies by the spot rate on transfer day. Either way, staged off-plan payments over 12 to 18 months give you multiple conversion events, each at a different rate.",
      },
      {
        question: "Can a Bali off-plan developer legally price a contract in US dollars?",
        answer:
          "Bank Indonesia Regulation PBI No. 17/3/PBI/2015 requires domestic transactions to use rupiah, and Circular Letter No. 17/11/DKSP prohibits price quotation in foreign currencies for domestic transactions without an exemption. Many developers still list prices in USD for a foreign-buyer audience, but the PPJB settlement must convert to IDR. Ask to see the PPJB draft before paying any reservation fee.",
      },
      {
        question: "How does USD vs IDR pricing affect payment transfers and exchange costs?",
        answer:
          "Whether your PPJB is in USD or IDR, an international wire passes through at least one conversion: your home currency to USD, then USD to IDR as it enters the Indonesian banking system. Each conversion carries a spread. Specialist FX providers typically offer tighter spreads than retail banks for the upstream leg, and some allow you to book a forward rate for each staged payment milestone.",
      },
    ],
    publishedAt: "2026-11-20",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/usd-idr-dollar-rupiah-currency-contrast.webp",
    gallery: [
      {
        url: "/blog/property-payment-floor-plan-currency-handover.webp",
        alt: "A buyer handing cash to a property agent over an architectural floor plan with house keys on a clipboard, representing the property payment stage in a Bali off-plan purchase",
        credit: "Pexels / Pavel Danilyuk",
        sourceUrl: "https://www.pexels.com/photo/7937717/",
      },
      {
        url: "/blog/currency-converter-app-forex-dollar-exchange.webp",
        alt: "A smartphone showing a currency converter app with USD exchange rates, surrounded by dollar and euro banknotes, representing the currency conversion steps a foreign buyer takes when paying for Bali property",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/31035096/",
      },
    ],
    citations: [
      {
        label:
          "Bank Indonesia Circular Letter No. 17/11/DKSP (2015): implements the mandatory use of rupiah for domestic transactions and prohibits price quotation in foreign currencies, based on BI Regulation No. 17/3/PBI/2015 and Law No. 7/2011 on Currency. Tier 1: Bank Indonesia official publication.",
        url: "https://www.bi.go.id/en/publikasi/peraturan/Pages/se_171115.aspx",
      },
      {
        label:
          "ABNR Law - Regulation on Mandatory Use of Rupiah and Prohibition of Dual Price Denomination: explains PBI No. 17/3/PBI/2015 scope, exemptions, and enforcement for businesses operating in Indonesia. Tier 2: established Indonesian law firm.",
        url: "https://www.abnrlaw.com/news/regulation-on-mandatory-use-of-rupiah-and-prohibition-of-dual-price-denomination",
      },
      {
        label:
          "Emerhub - How to Buy a Villa in Bali as a Foreigner: covers PPJB structure, payment mechanics, and the role of a notary (PPAT) in Bali villa transactions, including how international transfers interact with IDR settlement. Tier 2: established Indonesia legal advisory and company-setup firm.",
        url: "https://emerhub.com/bali/how-to-buy-a-villa-in-bali-as-a-foreigner/",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "bali-condotel-investment-foreign-buyers",
    title: "Bali Condotel Investment: What Foreigners Need to Know",
    category: "investment",
    imageUrl: null,
    sortOrder: 129,
    metaDescription:
      "A Bali condotel is a hotel-branded unit you own individually but operate via a revenue pool. Find out how foreigners can buy one, what title they get, and what yields to expect.",
    body: `<p>A condotel in Bali is a condominium unit inside a hotel-branded development, sold individually but operated collectively by a hotel management company under a revenue-pooling arrangement. Foreigners can invest in one, but the route they use and the title they receive differ from a standard leasehold villa.</p>
<p>Under Law No. 20/2011 on Flats, a condotel unit is classed as HMSRS (Hak Milik atas Satuan Rumah Susun), a form of strata title. Government Regulation No. 18/2021 extended HMSRS eligibility to foreign nationals holding a valid KITAS or KITAP, limited to one unit per residential building. The catch for most Bali buyers is that full foreign HMSRS ownership is restricted to designated economic zones and free trade zones. Standard tourism areas in South Bali, Ubud, and Tabanan fall outside those zones. Outside the designated zones, the most practical legal vehicle for foreign ownership of a condotel unit is a PT PMA (foreign investment company), which holds the underlying HGB title and can own property without zone restrictions.</p>
<p>Revenue pooling means your return depends on the entire hotel's occupancy, not just the performance of your specific unit. Developers in Bali typically market gross yields of 7 to 15 percent, but after management fees, operational costs, and maintenance reserves, net yields on well-run condotel projects tend to run in the range of 4 to 7 percent annually. Those figures are not guaranteed and vary significantly by operator, location, and market conditions. This post is not financial advice.</p>
<p>The key difference from a villa leasehold is operational control. Leasehold villa buyers typically choose their management company and can occupy their property freely outside rental periods. Condotel buyers surrender operational control to the hotel management company and may face restrictions on personal use. Before purchasing, verify the title type the developer is offering, confirm the zone classification of the land, and check whether the management agreement allows the yield splits and exit conditions you are expecting.</p>`,
    venues: [],
    faq: [
      {
        question:
          "How is a Bali condotel structured differently from a standard villa leasehold?",
        answer:
          "A villa leasehold gives you a time-limited right to occupy and rent a specific freestanding property, often with your own management company. A condotel unit is individually owned strata title inside a hotel building, but all units are operated collectively by the hotel management company under a revenue-pooling agreement. You receive a share of the pool, not the revenue your specific unit generates, and personal use is usually restricted by the management terms.",
      },
      {
        question:
          "What yields do condotel units in Bali generate versus standalone villas?",
        answer:
          "Developers typically market gross yields of 7 to 15 percent for Bali condotel units. After hotel management fees, operational reserves, and maintenance costs, net yields on well-run projects historically land in the range of 4 to 7 percent per year. Standalone villa leaseholds with active short-term rental management can generate similar or higher gross figures, but management costs and vacancy risk are borne directly by the owner. Neither structure guarantees a fixed return.",
      },
      {
        question:
          "What are the risks of buying a condotel unit in Bali off-plan?",
        answer:
          "The main risks are title type confusion (confirm whether the offer is HMSRS strata title, a leasehold interest, or a PT PMA share structure before signing), zone restrictions (full foreign HMSRS ownership is limited to designated economic zones, not standard Bali tourism areas), revenue pool dependency (your return is tied to the hotel operator's performance across all units, not your unit alone), and developer delivery risk on off-plan projects. Always have an independent Indonesian property lawyer review the PPJB before paying any reservation fee.",
      },
    ],
    publishedAt: "2026-11-22",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/bali-condotel-apartment-hotel-poolside.webp",
    gallery: [
      {
        url: "/blog/managed-resort-pool-modern-architecture.webp",
        alt: "A multi-story managed resort complex with an outdoor pool, sun loungers, palm trees, and a hammock, representing the hotel-branded managed accommodation model of a Bali condotel development",
        credit: "Pexels / Margo Evardson",
        sourceUrl: "https://www.pexels.com/photo/35681353/",
      },
      {
        url: "/blog/condotel-unit-bedroom-living-interior.webp",
        alt: "A modern hotel apartment studio unit with a double bed on one side and a living area with sofa and television on the other, representing the interior of an individually owned condotel unit in Bali",
        credit: "Pexels / Nguyen Thi Minh Nghi",
        sourceUrl: "https://www.pexels.com/photo/9877452/",
      },
    ],
    citations: [
      {
        label:
          "Government Regulation No. 18/2021 on Management Rights, Use Rights, and Strata Title (PP 18/2021): establishes the current framework for Hak Pakai and HMSRS eligibility for foreign nationals and the zone restrictions that apply to foreign strata title ownership. Tier 1: official Indonesian government regulation.",
        url: "https://peraturan.bpk.go.id/Details/163055/pp-no-18-tahun-2021",
      },
      {
        label:
          "Law No. 20/2011 on Flats (Undang-Undang tentang Rumah Susun): defines Hak Milik atas Satuan Rumah Susun (HMSRS) as the ownership right over an individual strata unit and sets out the legal basis for condotel unit ownership in Indonesia. Tier 1: official Indonesian statute.",
        url: "https://peraturan.bpk.go.id/Details/38662/uu-no-20-tahun-2011",
      },
      {
        label:
          "Emerhub - How Foreigners Can Own Property in Bali: explains PT PMA as the standard foreign ownership vehicle for condotel and villa investments in standard Bali zones outside designated economic areas, and covers the HGB title held by a PT PMA. Tier 2: established Indonesia legal advisory and company-setup firm.",
        url: "https://emerhub.com/bali/how-to-buy-a-villa-in-bali-as-a-foreigner/",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "bali-villa-price-per-sqm-valuation",
    title: "Bali Villa Pricing: What Drives the Price Per Square Metre?",
    category: "investment",
    imageUrl: null,
    sortOrder: 130,
    metaDescription:
      "Bali villa prices range from $250/sqm in Tabanan to over $4,000/sqm in Canggu. What drives the valuation: leasehold term, views, build quality, and permits.",
    body: `<p>Bali villa prices vary widely by location, finish, and leasehold term. As of 2026, completed leasehold villas trade at roughly $250 to $1,691 per square metre in Tabanan, $400 to $1,771 per sqm in Ubud, $1,200 to $3,126 per sqm in Seminyak, and $1,600 to $4,200 per sqm in Canggu and Berawa. Those ranges reflect the spread between a basic build on a quiet road and a high-specification villa with sea or rice paddy views. This post is for general information only and is not financial or legal advice.</p>
<p>The single biggest lever on per-sqm value is the remaining length of the leasehold. A villa with fewer than 15 years left on its title sells at a steep discount because a buyer has limited time to generate income or reassign the asset before needing to renegotiate with the landowner. Always check the remaining term before comparing two properties on a per-sqm basis.</p>
<p>Beyond the lease, views command the most reliable premium. Rice paddy or ocean views typically add 30 to 50 percent to a comparable inland or road-facing villa. Build quality also drives a large share of the number: investment-grade construction in Bali currently costs roughly $1,000 to $1,800 per sqm to deliver, so a villa built to a lower specification should trade below that threshold. A valid PBG building permit and an SLF Certificate of Feasibility matter as well, because a property that cannot produce clean permits carries legal risk that buyers will price in.</p>
<p>Off-plan pricing tends to sit below the equivalent completed price at the same specification, often by 15 to 30 percent at the launch stage. The gap narrows as construction progresses and construction risk falls. For the Tabanan corridor and areas like <a href="/blog/where-is-kaba-kaba-bali">Kaba Kaba</a>, land costs remain far below Canggu, with raw land trading under $250 per sqm, which allows off-plan pricing to stay competitive while delivering a comparable finish.</p>
<p>When comparing two villas on a per-sqm basis, check the remaining leasehold term, the view orientation, the build quality, and whether both properties hold clean permits. A lower per-sqm figure does not always mean better value.</p>`,
    venues: [],
    faq: [
      {
        question:
          "What is the average price per square metre for a villa in Canggu, Tabanan, and Ubud?",
        answer:
          "In 2026, completed leasehold villas trade at roughly $1,600 to $4,200 per sqm in Canggu and Berawa, $400 to $1,771 per sqm in Ubud, and $250 to $1,691 per sqm in the Tabanan corridor. The wide range within each area reflects remaining leasehold years, build quality, views, and permit status. Off-plan units at the same specification typically launch at 15 to 30 percent below the equivalent completed price.",
      },
      {
        question: "What features add the most value to a Bali villa sale price?",
        answer:
          "The remaining leasehold term is the largest single factor: a villa with under 15 years left sells at a significant discount regardless of condition. After that, ocean or rice paddy views add 30 to 50 percent over a comparable no-view villa. Build quality and specification also matter heavily, with investment-grade construction costing $1,000 to $1,800 per sqm to deliver. Clean permits (a valid PBG and SLF) remove legal risk and support the full asking price.",
      },
      {
        question:
          "How does off-plan pricing compare to completed villa prices per sqm in Bali?",
        answer:
          "Off-plan units typically launch at 15 to 30 percent below the price of a comparable finished villa, reflecting the construction and delivery risk the buyer takes on. As the build progresses toward completion, that discount narrows. In lower-land-cost areas like Tabanan, the off-plan entry price can remain competitive even at later stages because the underlying land cost is a fraction of what it is in Canggu or Seminyak.",
      },
    ],
    publishedAt: "2026-11-25",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/bali-villa-luxury-cliffside-aerial.webp",
    gallery: [
      {
        url: "/blog/villa-pricing-review-architectural-plans.webp",
        alt: "A person reviewing architectural floor plans on a laptop, representing the process of evaluating villa specifications and build cost per square metre before a Bali property purchase",
        credit: "Pexels / Thirdman",
        sourceUrl: "https://www.pexels.com/photo/8470773/",
      },
      {
        url: "/blog/bali-paddy-view-aerial-tabanan.webp",
        alt: "Aerial view of lush green rice terraces and palm trees in Bali, illustrating the paddy view premium that can add 30 to 50 percent to a comparable villa's per-sqm valuation",
        credit: "Pexels / Tom Fisk",
        sourceUrl: "https://www.pexels.com/photo/35428411/",
      },
    ],
    citations: [
      {
        label:
          "Balitecture Realty - Price Per Square Metre by Area in Bali (2026): provides a detailed breakdown of villa and land prices per sqm across Canggu, Seminyak, Ubud, and Tabanan, based on active listings and completed transactions. Tier 2: established Bali real estate agency.",
        url: "https://www.balitecturerealty.com/how-much-does-a-house-in-bali-cost-price-per-m%C2%B2-by-area/",
      },
      {
        label:
          "Balitecture Realty - Real Estate Appraisal in Bali: What Your Villa or Land Is Really Worth (2026): explains the key valuation drivers for Bali property including remaining leasehold term, view premium (30 to 50 percent for paddy or ocean views), build quality cost benchmarks, and the importance of clean permits (PBG and SLF). Tier 2: established Bali real estate agency.",
        url: "https://www.balitecturerealty.com/real-estate-appraisal-in-bali-what-your-villa-or-land-is-really-worth-2026/",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "cipta-kerja-omnibus-law-bali-property-foreigners",
    title: "Indonesia's Omnibus Law and Bali Property for Foreigners",
    category: "investment",
    imageUrl: "/blog/indonesia-omnibus-law-legal-regulation-signing.webp",
    sortOrder: 131,
    metaDescription:
      "Indonesia's Cipta Kerja Omnibus Law and PP No. 18/2021 extended Hak Pakai to 80 years for foreigners in Bali. What changed and what still limits foreign ownership.",
    body: `<p>Indonesia's <a href="https://peraturan.bpk.go.id/Details/161852/uu-no-11-tahun-2020" data-external="true">Cipta Kerja Omnibus Law (Law No. 11/2020)</a>, and its successor <a href="https://peraturan.bpk.go.id/Details/236483/perpu-no-2-tahun-2022" data-external="true">Law No. 6/2023</a>, made the most significant change to foreign property rights in Bali since the 1960 Basic Agrarian Law by extending the maximum Hak Pakai (Right to Use) term for foreigners from 25 years to 80 years under <a href="https://peraturan.bpk.go.id/Details/163676/pp-no-18-tahun-2021" data-external="true">Government Regulation PP No. 18/2021</a>. This post is for general information only and is not financial or legal advice.</p>
<p>Under the previous framework set by PP No. 40/1996, a foreigner holding Hak Pakai could get an initial 25-year grant, extendable once for 20 years, and then renewed for a further 25 years if the landowner agreed. The old three-stage ceiling was 70 years. PP No. 18/2021 restructured that to 30 years on initial grant, 20 years on extension, and 30 years on renewal, raising the ceiling to 80 years. HGB (Hak Guna Bangunan) held by a PT PMA company follows the same 30+20+30 structure.</p>
<p>Several things did not change. Hak Milik (freehold) remains closed to foreigners. Nominee arrangements, where a foreign buyer uses a local Indonesian as the named titleholder, are still illegal and courts have consistently refused to enforce them. To hold Hak Pakai directly you still need a valid KITAS or KITAP (Indonesian residence permit). The minimum property value thresholds the government sets for foreign purchases also remain in force: as of 2024, IDR 5 billion for landed property in Bali and IDR 2 billion for a strata-title apartment.</p>
<p>PP 18/2021 also introduced HMSRS (Hak Milik atas Satuan Rumah Susun), a strata-title right that allows foreigners with a valid KITAS or KITAP to own one apartment unit per building in designated economic areas. This mainly applies to condotel and apartment projects in Bali's tourism zones rather than landed villas.</p>
<p>For off-plan investors buying into a development like <a href="/blog/what-is-off-plan-property-bali">an off-plan Bali project</a>, the practical impact of the law is a longer usable title on completion. A fresh 30-year initial grant now delivers a first extension and renewal cycle out to 80 years if all terms are met, which improves the asset's long-term income and resale position compared with the old 25-year starting point. The key step is verifying that the developer's land title and the agreed ownership structure are legally compliant before you sign.</p>`,
    venues: [],
    faq: [
      {
        question:
          "What property ownership changes did the Cipta Kerja law introduce for foreigners in Bali?",
        answer:
          "The Cipta Kerja Omnibus Law, through implementing regulation PP No. 18/2021, restructured Hak Pakai (Right to Use) terms for foreigners from the old 25+20+25 structure to 30+20+30, raising the maximum title duration from 70 years to 80 years. HGB held by a PT PMA company follows the same new structure. It also introduced HMSRS strata-title rights for apartment units. Hak Milik (freehold) and nominee arrangements remain unchanged and are still not available to foreigners.",
      },
      {
        question:
          "Did the Omnibus Law improve Hak Pakai rights for foreign property owners in Indonesia?",
        answer:
          "Yes. PP No. 18/2021 extended the initial Hak Pakai grant from 25 years to 30 years, and raised the renewal cap from 25 years to 30 years, giving a total maximum of 80 years across three stages. Foreigners still need a valid KITAS or KITAP to hold the title directly, and minimum purchase prices set by regulation still apply (IDR 5 billion for landed Bali property as of 2024).",
      },
      {
        question:
          "How did PP No. 18/2021 change land title durations for foreigners in Bali?",
        answer:
          "PP No. 18/2021 replaced the old PP No. 40/1996 framework. The old structure allowed 25 years initial, 20 years extension, 25 years renewal. The new structure is 30 years initial, 20 years extension, 30 years renewal, for a maximum of 80 years. Each stage still requires the landowner or relevant authority to agree, so the 80-year figure is a ceiling, not a guarantee.",
      },
      {
        question:
          "Can foreigners own a strata-title apartment in Bali under the new law?",
        answer:
          "PP 18/2021 allows foreigners with a valid KITAS or KITAP to hold HMSRS (strata-title) rights on one apartment unit per building in designated economic areas. In Bali this mainly applies to condotel and apartment projects in tourism zones. Outside those designated zones a PT PMA is still required to hold the developer's HGB first. This is a general summary and not legal advice.",
      },
    ],
    publishedAt: "2026-11-28",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/indonesia-omnibus-law-legal-regulation-signing.webp",
    gallery: [
      {
        url: "/blog/foreign-investor-reviewing-property-law-document.webp",
        alt: "A businessman in a navy suit reading a legal contract, representing a foreign investor reviewing Indonesian property law documentation following the Cipta Kerja Omnibus Law changes",
        credit: "Pexels / Mikhail Nilov",
        sourceUrl: "https://www.pexels.com/photo/8730992/",
      },
      {
        url: "/blog/bali-property-regulation-consultation-investor.webp",
        alt: "Two professionals in a business consultation, illustrating a foreign investor discussing Bali property rights and the implications of PP No. 18/2021 with a legal adviser",
        credit: "Pexels / Fauxels",
        sourceUrl: "https://www.pexels.com/photo/5668858/",
      },
    ],
    citations: [
      {
        label:
          "Peraturan BPK - PP No. 18 Tahun 2021 (Government Regulation on Land Rights, Space Use, and Flats): official text of the implementing regulation that restructured Hak Pakai and HGB terms for foreigners and PT PMA companies. Tier 1: official Indonesian government legislation portal.",
        url: "https://peraturan.bpk.go.id/Details/163676/pp-no-18-tahun-2021",
      },
      {
        label:
          "ASEAN Briefing - Indonesia's Omnibus Law: A Guide for Foreign Investors: analysis of the Cipta Kerja law's impact on property and foreign investment, including the revised Hak Pakai and HGB terms. Tier 2: established regional business law publication.",
        url: "https://www.aseanbriefing.com/news/indonesias-omnibus-law-a-guide-for-foreign-investors/",
      },
      {
        label:
          "ICLG - Indonesia Real Estate Laws and Regulations 2024: authoritative cross-jurisdictional reference covering Indonesian land title types, foreign ownership restrictions, and the impact of the Cipta Kerja reforms. Tier 2 source.",
        url: "https://iclg.com/practice-areas/real-estate-laws-and-regulations/indonesia",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "pt-pma-annual-compliance-indonesia-bali",
    title: "PT PMA Annual Compliance in Indonesia: What Owners Must Do",
    category: "investment",
    imageUrl: "/blog/pt-pma-annual-compliance-report-review.webp",
    sortOrder: 132,
    metaDescription:
      "A PT PMA in Bali must file monthly tax returns, quarterly LKPM reports, and an annual corporate tax return. Here is what foreign investors need to know.",
    body: `<p>A PT PMA in Indonesia has four recurring compliance tracks that run on different schedules: monthly tax returns, quarterly LKPM investment activity reports filed through Indonesia's OSS portal, an annual corporate tax return due by April 30, and an annual general meeting that must be held by June 30 for December year-end companies. This post is a general information summary and not legal or financial advice.</p>
<p>The corporate income tax rate for a PT PMA is 22%, confirmed by the <a href="https://www.deloitte.com/content/dam/assets-shared/docs/services/tax/2026/dttl-tax-indonesiahighlights-2026.pdf" data-external="true">Deloitte Indonesia Tax Highlights 2026</a>. Each month the company must file installment payments toward that rate (PPh 25), employee withholding returns (PPh 21), and service-fee withholding returns (PPh 23). If the company is VAT-registered it also files monthly PPN returns. These are due regardless of activity. The annual SPT Tahunan Badan consolidates the year and settles any balance; it is due by April 30 for a December 31 year-end. Financial statements must accompany it, and a PT PMA with total assets or annual revenue above IDR 50 billion needs those statements audited by a registered Indonesian public accountant.</p>
<p>LKPM reporting runs quarterly. Each report covers the previous quarter's capital realization, employment figures, and investment activity, and is filed through the <a href="https://oss.go.id" data-external="true">OSS portal</a>. Deadlines fall within the first two weeks of April, July, October, and January. Even a property-holding PT PMA with no rental activity in a quarter must file a nil report. Skipping reports leads to escalating written warnings (SP1, SP2, SP3) and can result in suspension of the company's NIB (business registration number), which halts its right to operate.</p>
<p>The annual general meeting (RUPS) must approve the prior year financial statements and must be held by June 30. Under Permenkum No. 49/2025, the notarial deed from that meeting must be submitted to the Ministry of Law via AHU Online within 30 days. For most foreign-owned property holding companies these administrative steps are handled by a local accounting or legal firm. Third-party compliance packages for a property-holding PT PMA typically run from USD 4,000 to USD 5,000 per year, covering monthly filings, quarterly LKPM reports, the annual return, and corporate secretarial work. Actual costs vary by adviser and company activity. This is not financial advice; get specific quotes from licensed Indonesian professionals before committing to a structure.</p>`,
    venues: [],
    faq: [
      {
        question:
          "What LKPM reports does a Bali PT PMA need to file each year?",
        answer:
          "A PT PMA must file four quarterly LKPM (Investment Activity Reports) via the OSS portal. The Q1 report is due by mid-April, Q2 by mid-July, Q3 by mid-October, and Q4 by mid-January. The report covers capital realization, employment, and investment progress. Zero-activity quarters still require a nil submission. Missing reports leads to written warnings and can result in NIB suspension, which halts the company's right to operate.",
      },
      {
        question:
          "What is the annual corporate income tax rate for a PT PMA in Indonesia?",
        answer:
          "The standard corporate income tax rate in Indonesia is 22% as of 2026. The annual tax return (SPT Tahunan Badan) is due by April 30 for December year-end companies, reconciling monthly installment payments made throughout the year. A PT PMA with total assets or annual revenue above IDR 50 billion must also have its financial statements audited by a licensed Indonesian public accountant.",
      },
      {
        question:
          "What happens if a PT PMA misses its Indonesian compliance deadlines?",
        answer:
          "Missing LKPM reporting deadlines triggers escalating administrative warnings from BKPM: a first written warning (SP1), then a second (SP2), and then a third (SP3) that can result in suspension of the NIB (business registration number), which halts the company's right to operate. Late or missing annual tax returns incur financial penalties and interest under Indonesia's General Taxation Law.",
      },
      {
        question:
          "How much does it cost per year to keep a PT PMA in good standing in Indonesia?",
        answer:
          "Third-party compliance packages from Indonesian company management firms typically run from USD 4,000 to USD 5,000 per year for a property-holding PT PMA, covering monthly tax filings, quarterly LKPM submissions, the annual corporate tax return, and corporate secretarial services. Costs rise if the company is VAT-registered, has employees, or needs a formal audit. This is a general range and not financial advice.",
      },
    ],
    publishedAt: "2026-12-01",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/pt-pma-annual-compliance-report-review.webp",
    gallery: [
      {
        url: "/blog/pt-pma-tax-filing-deadline-calendar.webp",
        alt: "A tax return form with an April calendar in the background, illustrating annual filing deadlines - for a PT PMA in Indonesia the annual corporate tax return (SPT Tahunan Badan) is due by April 30",
        credit: "Pexels / Nataliya Vaitkevich",
        sourceUrl: "https://www.pexels.com/photo/6863529/",
      },
      {
        url: "/blog/pt-pma-annual-general-meeting-boardroom.webp",
        alt: "An empty corporate boardroom with leather chairs and a presentation screen, representing the annual general meeting (RUPS) that a PT PMA must hold by June 30 each year in Indonesia",
        credit: "Pexels / Leandro Alamino",
        sourceUrl: "https://www.pexels.com/photo/3906592/",
      },
    ],
    citations: [
      {
        label:
          "Deloitte Indonesia Tax Highlights 2026: confirms the 22% standard corporate income tax (CIT) rate applicable to PT PMA entities in Indonesia, plus the April 30 annual return deadline and monthly tax filing obligations. Tier 2: Big Four accounting firm with dedicated Indonesia tax practice.",
        url: "https://www.deloitte.com/content/dam/assets-shared/docs/services/tax/2026/dttl-tax-indonesiahighlights-2026.pdf",
      },
      {
        label:
          "Forvis Mazars Indonesia Tax FAQ 2026: covers monthly and annual corporate tax obligations for PT PMA companies in Indonesia, including SPT Tahunan Badan deadlines and VAT registration thresholds. Tier 2: established international accounting and advisory firm with Indonesia practice.",
        url: "https://www.forvismazars.com/id/en/services/tax/indonesia-tax-faq-2026",
      },
      {
        label:
          "Cekindo - LKPM Reporting Guide: explains quarterly LKPM reporting obligations for PT PMA companies via the OSS portal, including deadline windows, required report contents, and the penalty escalation for non-filing. Tier 2: established Indonesia company formation and compliance firm.",
        url: "https://www.cekindo.com/blog/lkpm-reporting",
      },
      {
        label:
          "Forvis Mazars Foreign Investment FAQ 2026: covers PT PMA setup requirements and ongoing compliance including annual reporting to BKPM/OSS and financial statement obligations. Tier 2: established international accounting and advisory firm with Indonesia practice.",
        url: "https://www.forvismazars.com/id/en/services/outsourcing/foreign-investment-in-indonesia-faq-2026",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "bali-villa-amenities-rental-yield-impact",
    title: "How Villa Amenities Affect Rental Yield in Bali",
    category: "investment",
    imageUrl: null,
    sortOrder: 133,
    metaDescription:
      "A private pool leads Bali villa rental performance. Find out which amenities lift nightly rates, hold low-season occupancy, and deserve budget priority.",
    body: `<p>A private pool is the single amenity that most separates high-performing Bali rental villas from average ones. Established Bali property managers consistently identify it as the primary driver of nightly rate and booking volume, particularly on <a href="https://www.airbnb.com" data-external="true">Airbnb</a> and <a href="https://www.booking.com" data-external="true">Booking.com</a>, where guests filter for private pools first. Without a pool, a Bali villa operates at a structural disadvantage versus comparable listings, regardless of how well it is managed or priced.</p>
<p>Beyond the pool, two amenities stand out in the Bali market. An outdoor kitchen or covered BBQ area appeals directly to families and group stays, the guests who book longer, pay more in total, and generate more stable returns in low season (November to March). A traditional Balinese bale, an open-sided pavilion with a pitched thatch roof, is a Bali-specific feature guests cannot find in Phuket or in branded hotels. It signals authenticity and photographs well, which matters for OTA listing conversion. Villas with both a bale and a private pool tend to hold occupancy better in the green season than pool-only properties.</p>
<p>Air conditioning in every bedroom and fast Wi-Fi (50 Mbps or above) are baseline requirements, not differentiators. Guests searching short-term rentals in Bali treat these as given; their absence loses bookings, but their presence does not lift rates. A gym or dedicated spa treatment room adds a secondary premium tier, particularly for wellness-focused guests and stays of seven nights or more.</p>
<p>Gross rental yields in well-amenitised Canggu and Seminyak villas typically run from 8 to 12%, with net yields running 6 to 9% after management fees, tax, and maintenance, based on Bali property market data. In Tabanan and Kaba Kaba, where the nightly rate ceiling is lower than in Canggu, a well-specified outdoor amenity package helps the villa hold more of its occupancy in the softer months. This is a general information summary and not financial advice; actual returns depend on management quality, location, and market conditions.</p>`,
    venues: [],
    faq: [
      {
        question:
          "Does a private pool significantly increase nightly rate for a Bali villa?",
        answer:
          "Yes. A private pool is the top filter guests use on Airbnb and Booking.com for Bali villa searches. Property managers across Bali consistently identify it as the single biggest driver of nightly rate and occupancy. Villas without a pool compete at a structural disadvantage because guests actively filter them out in OTA search results.",
      },
      {
        question:
          "Which villa features command the highest rental premium in Bali?",
        answer:
          "After a private pool, an outdoor kitchen or covered BBQ area and a traditional Balinese bale pavilion are the two amenities most cited by Bali property managers as driving premium rates and longer average stays. Views, particularly rice field or ocean views, also lift nightly rates and perform well in listing photos on OTA platforms.",
      },
      {
        question:
          "Is it worth adding a gym or spa to a Bali investment villa to increase yield?",
        answer:
          "It depends on your target guest. A gym or spa treatment room targets wellness-focused guests and stays of seven nights or more. These features add build cost and ongoing maintenance, so the incremental yield gain must be weighed against the capital outlay. For most standard investment villas, maximising the pool area and outdoor kitchen delivers a stronger return per dollar spent than adding a gym.",
      },
      {
        question: "How do villa amenities hold up in Bali's low season?",
        answer:
          "Low season in Bali runs roughly November to March, when occupancy for average villas can drop to 35 to 55%. Villas with strong outdoor amenities, specifically a private pool, shaded bale, and outdoor kitchen, tend to hold occupancy better in the green season because they suit long-stay guests and remote workers who book for weeks, not days.",
      },
    ],
    publishedAt: "2026-12-03",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/villa-outdoor-kitchen-poolside-tropical.webp",
    gallery: [
      {
        url: "/blog/bali-bale-pavilion-private-pool-sunset.webp",
        alt: "A traditional Balinese bale pavilion with thatched roof beside a private plunge pool at dusk, one of the most distinctive and in-demand amenities for Bali rental villas",
        credit: "Pexels / Thibault Om",
        sourceUrl: "https://www.pexels.com/photo/13914283/",
      },
      {
        url: "/blog/villa-outdoor-kitchen-poolside-tropical.webp",
        alt: "A modern outdoor kitchen with gas stovetop overlooking a private tropical pool with sun loungers and palms, showing how outdoor cooking and pool amenities combine to drive Bali villa rental appeal",
        credit: "Pexels / Alef Morais",
        sourceUrl: "https://www.pexels.com/photo/34569486/",
      },
    ],
    citations: [
      {
        label:
          "Bali Home Immo / REID H1 2026 Yield Report: Bali ROI, Yields and Capital Growth Explained - covers gross and net yield ranges for Canggu and Seminyak villas and the cost items that erode headline yields. Tier 2: established Bali property advisory publication.",
        url: "https://bali-home-immo.com/blog/invest-in-bali/2026-bali-roi-yields-and-capital-growth-explained",
      },
      {
        label:
          "Exotiq Property - Why Many Bali Villa ROI Projections Were Too Optimistic: explains the gap between gross and net villa yields and the role of management fees, OTA commissions, and vacancy on actual returns. Tier 2: established Bali property agency.",
        url: "https://www.exotiqproperty.com/blog/why-many-bali-villa-roi-projections-were-too-optimistic",
      },
      {
        label:
          "Villa Bali Sale (Kibarer) - Bali Villa Rental Income 2026: market data on villa rental income, occupancy rates, and the amenity features that drive platform performance. Tier 2 proxy: Kibarer-linked Bali property marketplace.",
        url: "https://www.villabalisale.com/blog/bali-villa-rental-income-2026",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "bali-adat-customary-land-foreign-buyers",
    title: "Adat Land in Bali: What Foreign Buyers Must Understand",
    category: "investment",
    imageUrl: null,
    sortOrder: 134,
    metaDescription:
      "Adat customary land in Bali carries village claims a standard BPN title search will not reveal. Here is what foreign buyers need to check before signing.",
    body: `<p>Adat customary land, known as tanah adat in Indonesia, is land governed partly by traditional Balinese village law rather than the national title registry alone. It is one of the most significant due diligence risks a foreign buyer can overlook, because a clean SHM land certificate from the national registry does not guarantee the land is free of community claims.</p>
<p>Three categories of adat land appear most often in Bali transactions. Tanah ayahan desa is land tied to customary village obligations, originally granted to a family in exchange for duties to the desa (village) community. Tanah laba pura is temple endowment land administered by a Balinese Hindu pura for religious purposes and cannot legally be sold. Tanah karang desa covers settlement land that the desa adat considers communal. Each category can be leased in practice, but the banjar and desa adat retain authority over use and transfer, alongside the registered titleholder.</p>
<p>Under Indonesia's Basic Agrarian Law (UUPA, Law No. 5 of 1960), adat rights are formally recognized alongside the national land registration system under Article 3. This legal pluralism means a plot can carry both a registered title and unregistered customary claims. For a foreign buyer, the gap matters most when a landowner wants to sign a 25-year leasehold but the village asserts the land cannot be transferred without community consent, or when a developer sells an off-plan villa on land where temple or village obligations attach.</p>
<p>Checking for adat status requires two steps beyond the standard BPN title search. First, verify the land certificate directly at the local Ministry of ATR/BPN office or use Indonesia's GISTARU mapping portal to confirm zone and registration status. Second, ask an independent notary (PPAT) or property lawyer to visit the banjar and desa adat records. Adat obligations are recorded in village registers, not national maps, so a BPN search alone will miss them. If the village head or banjar leadership cannot confirm the land is free of communal obligations, treat any lease as carrying higher risk.</p>
<p>A developer building on adat land should provide written confirmation from the desa adat alongside a clean BPN title search. If either document is missing, raise it with your PPAT notary before paying any deposit. This article is a general information guide and not legal advice; consult a licensed Indonesian property lawyer before transacting on adat land in Bali.</p>`,
    venues: [],
    faq: [
      {
        question:
          "What is the difference between registered (SHM) land and adat land in Bali?",
        answer:
          "SHM (Sertifikat Hak Milik) is fully registered freehold title under the national land registry, held exclusively by Indonesian citizens. Adat land falls partly under customary village authority even where a formal certificate exists. The certificate shows who the state recognizes as titleholder; it does not necessarily reflect the village community's rights over how the land can be used or transferred. Both can co-exist on the same plot under Indonesia's legal framework.",
      },
      {
        question:
          "Can a foreigner safely buy a leasehold on adat land in Bali?",
        answer:
          "It depends on the category of adat land and whether the desa adat and banjar confirm that a leasehold is permitted. Tanah laba pura (temple land) legally cannot be sold or transferred at all. Tanah ayahan desa carries the highest transfer restrictions among the remaining categories. A foreign buyer who proceeds on adat land without written village clearance risks the community or future landowners disputing the transaction. Independent legal advice from a licensed Indonesian property lawyer is essential before signing.",
      },
      {
        question:
          "How do I check if a Bali plot has adat land claims before buying?",
        answer:
          "Start with a formal title verification at the local Ministry of ATR/BPN office and use the GISTARU mapping tool to check zone and registration status. Then commission an independent PPAT notary or property lawyer to check the banjar and desa adat village records. Adat obligations are not on the national map; they appear only in village registers. If neither the BPN search nor the village confirms the land is free of communal claims, do not proceed without further legal advice.",
      },
    ],
    publishedAt: "2026-12-05",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/bali-pura-temple-gate-adat-land.webp",
    gallery: [
      {
        url: "/blog/bali-rice-terraces-village-complex-aerial.webp",
        alt: "Aerial view of a traditional Balinese village complex surrounded by terraced rice fields in Selat, Bali, illustrating the communal landscape in which adat customary land obligations arise",
        credit: "Pexels / Agung Pandit Wiguna",
        sourceUrl: "https://www.pexels.com/photo/17716409/",
      },
      {
        url: "/blog/bali-land-document-due-diligence-review.webp",
        alt: "Two professionals reviewing legal documents at a desk, representing the importance of independent legal due diligence when checking adat land claims and BPN certificate validity in Bali property transactions",
        credit: "Pexels / Pavel Danilyuk",
        sourceUrl: "https://www.pexels.com/photo/8152745/",
      },
    ],
    citations: [
      {
        label:
          "Indonesian Basic Agrarian Law (UUPA), Law No. 5 of 1960 - Article 3 formally recognizes adat (customary) land rights alongside the national registration system; Article 42 limits foreigners to Hak Pakai (use rights) and Hak Sewa (lease rights) only. Tier 1: Indonesian national legislation.",
        url: "https://www.atrbpn.go.id/",
      },
      {
        label:
          "Ministry of ATR/BPN - GISTARU National Land Mapping Portal: official Indonesian government tool for checking land zone, registration status, and certificate information across all regencies, including Tabanan and Bali. Tier 1: Indonesian government land authority.",
        url: "http://gistaru.atrbpn.go.id/",
      },
      {
        label:
          "Emerhub - Land Ownership in Bali: covers foreign ownership structures including the distinction between nationally registered and customary adat land, Hak Pakai, and the PT PMA route for investment-grade property. Tier 2: established Indonesia company formation and legal compliance firm.",
        url: "https://emerhub.com/bali/land-ownership-in-bali/",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "indonesia-golden-visa-bali-property",
    title: "Indonesia's Golden Visa: Can a Bali Property Purchase Qualify?",
    category: "investment",
    imageUrl: null,
    sortOrder: 135,
    metaDescription:
      "Indonesia's Golden Visa requires a USD 1 million apartment purchase, not a leasehold villa. Here is what Bali property buyers need to know about the Golden Visa and its alternatives.",
    body: `<p>Indonesia's Golden Visa was introduced on 24 August 2023 under Permenkumham No. 22/2023, amended in 2024 by Permenkumham 11/2024. It offers a multi-year stay permit for foreign investors who meet defined financial or property thresholds. For most Bali property buyers, the direct answer is no: a leasehold villa does not qualify. The Golden Visa property route requires purchase of an apartment or condominium in Indonesia at a minimum value of USD 1 million, which under the current framework supports a 10-year stay permit.</p>
<p>The apartment requirement is a strict filter that excludes nearly every product in the Bali off-plan market. Landed villas, whether held on leasehold, as a Hak Pakai right under a PT PMA company structure, or on any other title arrangement available to foreigners, do not meet the Golden Visa criteria. The property route requires a strata-title condominium unit, the type of product more common in Jakarta and Surabaya than in Bali's villa-dominated residential market.</p>
<p>For comparison, the UAE Golden Visa sets a property threshold of AED 2 million (roughly USD 545,000) and accepts completed residential units in that bracket. Indonesia's USD 1 million floor is higher in nominal terms, and the apartment-only restriction removes most of the Bali market from consideration.</p>
<p>Investors seeking an Indonesian residency pathway at a lower entry point have two realistic options. The Second Home Visa, available since late 2022, grants a 5- or 10-year stay permit to foreign nationals who place USD 130,000 in an approved Indonesian bank account or acquire qualifying property at that value. A foreign investor who establishes a PT PMA in Indonesia and takes a director role can apply for a director-level KITAS (limited stay permit), giving multi-year residency tied to the company's operational status.</p>
<p>If the Golden Visa is the goal, the most direct property-based route is purchasing a luxury apartment in Jakarta or another major Indonesian city at or above USD 1 million. Bali off-plan townhouses and villas offer genuine investment and lifestyle value, but they sit outside the Golden Visa framework as currently written. Property thresholds can change; verify the current requirements with a registered Indonesian immigration lawyer before proceeding. This article is general information only and not immigration or legal advice.</p>`,
    venues: [],
    faq: [
      {
        question:
          "How does the Indonesia Golden Visa differ from the Bali Second Home Visa?",
        answer:
          "The Indonesia Golden Visa requires a minimum USD 1 million apartment purchase (or a qualifying financial investment) and targets high-net-worth individuals and investors. The Second Home Visa has a much lower threshold of USD 130,000 placed in an approved Indonesian bank account or used to purchase qualifying property. For most Bali villa buyers, the Second Home Visa is the more accessible residency route.",
      },
      {
        question:
          "Does buying a leasehold villa in Bali qualify for the Indonesia Golden Visa?",
        answer:
          "No. Under Permenkumham No. 22/2023 and its 2024 amendment, the Golden Visa property route is limited to apartments or condominiums registered as strata-title units. Landed villas on leasehold, Hak Pakai, or PT PMA structures do not qualify. Only a strata-title apartment purchased at USD 1 million or more meets the property-based Golden Visa criteria.",
      },
      {
        question:
          "How much does a foreign investor need to spend to get the Indonesia Golden Visa through property?",
        answer:
          "A minimum of USD 1 million in a qualifying Indonesian apartment or condominium. The financial investment route offers a 5-year option at USD 350,000 and a 10-year option at USD 700,000, invested in government bonds, IDX-listed shares, or mutual funds. Consult a licensed Indonesian immigration lawyer for the requirements that apply to your specific situation.",
      },
    ],
    publishedAt: "2026-12-08",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/golden-visa-luxury-apartment-building-tropical.webp",
    gallery: [
      {
        url: "/blog/indonesia-passport-golden-visa-yogyakarta.webp",
        alt: "Person holding an Indonesian passport (Paspor Republik Indonesia) at Yogyakarta International Airport, illustrating the documentation required for Indonesia's Golden Visa residency permit application",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/39075598/",
      },
      {
        url: "/blog/luxury-condo-tower-glass-balconies-palms.webp",
        alt: "Modern high-rise condominium tower with glass balconies and palm trees, representing the type of strata-title apartment that qualifies for Indonesia's Golden Visa under the USD 1 million investment threshold",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/17347992/",
      },
    ],
    citations: [
      {
        label:
          "Directorate General of Immigration (Ditjen Imigrasi) - Official Press Release on Golden Visa Regulation: announces Permenkumham No. 22/2023 (amended by No. 11/2024), setting the legal basis, stay periods, and investment thresholds for Indonesia's Golden Visa. Tier 1: official Indonesian government immigration authority.",
        url: "https://imigrasi.go.id/en/2023/09/02/aturan-hukum-golden-visa-disahkan-tarik-orang-asing-berkualitas-untuk-berinvestasi",
      },
      {
        label:
          "Emerhub - Indonesia Golden Visa: explains the financial and property investment thresholds, visa categories, eligibility criteria, and application process for the Indonesia Golden Visa under the current regulation. Tier 2: established Indonesia company formation and legal compliance firm.",
        url: "https://emerhub.com/indonesia/golden-visa/",
      },
      {
        label:
          "Fragomen - Indonesia Golden Visa Program Introduced: legal analysis of the Golden Visa program's eligibility routes, investment thresholds, and practical implications for foreign investors, covering both the financial and property-based application tracks. Tier 2: global immigration law firm.",
        url: "https://www.fragomen.com/insights/indonesia-golden-visa-program-introduced.html",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "sanur-vs-canggu-property-investment",
    title: "Sanur vs Canggu for Property Investment in Bali",
    category: "location",
    imageUrl: null,
    sortOrder: 136,
    metaDescription: "Sanur vs Canggu for property investment: land prices, rental yields, renter profiles and the Sanur Health SEZ compared for foreign buyers.",
    body: `<p>Canggu typically delivers higher short-term rental yields; Sanur suits investors who want lower entry costs, more stable demand, and a structural tailwind from the government-backed Sanur Health Special Economic Zone. Which fits better depends on your investment goal.</p>

<p>On entry cost, the gap is consistent. Sanur leasehold land sits at roughly USD 250 to 450 per sqm in mid-tier locations, while Canggu leasehold land runs USD 400 to 700 per sqm for comparable plots, according to independent market analysis. Canggu prime streets push higher still.</p>

<p>Rental yields follow the same pattern. Canggu villas targeting short-stay visitors and digital nomads report gross yields in the 10 to 15 percent range on well-managed properties. Sanur villas run roughly 8 to 12 percent gross. Sanur's higher proportion of long-stay tenants keeps cleaning and changeover costs lower, so net yield often sits closer to gross than a typical Canggu short-stay operation. These are industry estimates from active agents, not audited data, and actual returns will vary by property, management, and market conditions. This article is general information only and not financial advice.</p>

<p>Renter profiles explain a lot of the difference. Canggu draws surfers, remote workers, and fitness-focused visitors on short stays. Sanur attracts families, long-stay expats, and medical tourists. The <a href="https://emerhub.com/bali/a-guide-to-bali-special-economic-zones-sezs/" data-external="true">Sanur Health Special Economic Zone</a>, a 41-hectare government-designated health tourism hub, now has an operational anchor hospital (Bali International Hospital, opened April 2025). That infrastructure adds a demand driver for the Sanur rental market that Canggu does not have.</p>

<p>Both areas operate under the same Indonesian ownership rules. Foreigners cannot hold freehold Hak Milik title directly. The standard routes are a leasehold, typically 25 to 30 years extendable by agreement, or a PT PMA company holding HGB title. If you are comparing the two areas purely on investment merit, ownership structure is not the deciding factor.</p>

<p>For maximum short-stay yield, Canggu has historically led. For lower entry cost, steadier occupancy, and a demand tailwind from the Sanur SEZ, Sanur offers a different risk-return profile worth evaluating. Neither is clearly better across every dimension.</p>`,
    venues: [
      { name: "Sanur Beach", distance: "40-50 min", coords: "-8.6868,115.2622", url: "https://maps.google.com/?q=Sanur+Beach+Bali" },
      { name: "Canggu (Batu Bolong Beach)", distance: "20-25 min", coords: "-8.6478,115.1385", url: "https://maps.google.com/?q=Canggu+Bali" },
    ],
    faq: [
      {
        question: "Are Sanur or Canggu rental yields higher for investment villas?",
        answer: "Canggu has historically posted higher gross yields, with well-managed short-stay villas in the 10 to 15 percent range. Sanur runs roughly 8 to 12 percent gross. Sanur's long-stay tenants reduce turnover costs, so net yield often sits closer to gross. All figures are industry estimates, not guarantees.",
      },
      {
        question: "How do land prices in Sanur compare to Canggu?",
        answer: "Sanur leasehold land typically falls in the USD 250 to 450 per sqm range for mid-tier plots. Canggu leasehold land generally runs USD 400 to 700 per sqm for comparable positions, with prime streets going higher. Both markets have risen significantly since 2021.",
      },
      {
        question: "Who are the typical renters in Sanur vs Canggu and how does that affect yield?",
        answer: "Canggu attracts short-stay surfers, digital nomads, and fitness tourists, which drives higher peak yields but also higher turnover and cleaning costs. Sanur draws families, long-stay expats, and medical tourists, particularly since the Sanur Health SEZ opened its Bali International Hospital in April 2025. Sanur's mix produces steadier year-round occupancy.",
      },
    ],
    publishedAt: "2026-12-09",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/sanur-pier-drone-aerial.webp",
    gallery: [
      {
        url: "/blog/sanur-sunset-beach-gazebo.webp",
        alt: "Silhouette of a traditional Balinese pavilion gazebo at sunset on Sanur beach, illustrating the calm east-facing shoreline that attracts long-stay expats and medical tourists to the Sanur rental market",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/a-hut-on-a-beach-at-sunset-in-sanur-bali-5939986/",
      },
      {
        url: "/blog/canggu-la-laguna-beachfront.webp",
        alt: "Ornate red-domed wooden wagon hut at La Laguna beach club in Canggu, Bali, representing Canggu's eclectic hospitality scene and the short-stay lifestyle demand that drives villa rental yields in the area",
        credit: "Pexels / Rachel Claire",
        sourceUrl: "https://www.pexels.com/photo/la-laguna-restaurant-in-canggu-bali-5864702/",
      },
    ],
    citations: [
      {
        label: "Jarniascyril - Bali Real Estate Price Comparison: Seminyak, Canggu, Ubud, Sanur (2025): compares leasehold land prices and market trends across Bali areas including Sanur and Canggu, giving the USD 250-450 per sqm Sanur range versus USD 400-700 per sqm Canggu range. Tier 2: established international property analysis.",
        url: "https://www.jarniascyril.com/international-real-estate/invest-in-real-estate-bali-indonesia/bali-real-estate-price-evolution-comparison-seminyak-canggu-ubud-sanur/",
      },
      {
        label: "Magnum Estate - Sanur Bali Property Investment 2026: covers rental yields, entry prices, and market dynamics for Sanur, citing gross yields of 8 to 12 percent and the structural demand impact of the Sanur Health SEZ. Tier 2: established Bali property agency.",
        url: "https://magnumestate.com/blog/sanur-bali-property-investment",
      },
      {
        label: "Emerhub - Guide to Bali Special Economic Zones: explains the Sanur Health SEZ designation, its 41-hectare footprint, and investment framework for businesses operating within it. Tier 2: established Indonesia legal and company-setup firm.",
        url: "https://emerhub.com/bali/a-guide-to-bali-special-economic-zones-sezs/",
      },
    ],
    showMap: true,
  },
  {
    slug: "bali-villa-bedroom-count-investment-roi",
    title: "1-Bedroom vs 2-Bedroom vs 3-Bedroom Bali Villa for Investment",
    category: "investment",
    imageUrl: null,
    sortOrder: 137,
    metaDescription: "Which bedroom count earns the best Bali villa rental return? Compare 1-bedroom, 2-bedroom, and 3-bedroom Bali villas on nightly rates, occupancy, and payback period.",
    body: `<p>The two-bedroom configuration is the most frequently recommended Bali villa size for first-time foreign investors, based on the balance of nightly rate, occupancy, and construction cost. That said, the right choice depends on your budget and the guest profile you want to serve.</p>

<p>A one-bedroom villa draws couples, solo travelers, and digital nomads seeking privacy. Buy-in cost is lowest, occupancy tends to be steady year-round, and the property is simpler to manage. The constraint is income: even at high occupancy, one bedroom limits total annual revenue. Well-managed 1-bedroom villas with a private pool in Canggu and Seminyak typically book in the USD 100 to USD 180 per night range at competitive base rates, with lower-cost areas like Tabanan and <a href="/blog/where-is-kaba-kaba-bali">Kaba Kaba</a> generally running USD 60 to USD 130.</p>

<p>The two-bedroom unit serves a broader audience: couples booking separately, small families, and friend groups. The step up in nightly rate from one to two bedrooms is proportionally larger than the increase from two to three. <a href="https://www.airdna.co/vacation-rental-data/app/id/default/bali/overview" data-external="true">AirDNA</a>, which tracks more than 80,000 short-term rental listings across Bali, shows that the market-wide average daily rate sits around USD 130. Within that pool, 2-bedroom listings typically earn 25 to 40 percent more per night than comparable 1-bedroom properties in the same area while sustaining similar or slightly higher annual occupancy. This combination drives a better revenue-per-dollar-invested outcome in most scenarios, which is why agents active in the Bali market consistently cite this format as the entry-investor sweet spot.</p>

<p>Three-bedroom villas earn the highest total revenue per booking but draw a narrower guest pool: families with children, multi-couple groups, and corporate retreats. Bookings cluster around peak season more than smaller formats do. In prime Seminyak or Uluwatu, a well-positioned 3-bedroom property can command USD 300 to USD 500 per night at peak, but shoulder occupancy is a more critical variable to model than peak rate. The higher build cost and more variable occupancy mean the payback period is typically longer than for a 2-bedroom in the same area.</p>

<p>Construction costs in Bali run from roughly USD 600 to USD 1,000 per square metre for standard to mid-range villa finishes, with luxury builds going above USD 1,500, according to established Indonesian legal and company-setup firms. A compact 2-bedroom villa of 120 to 150 square metres represents a build cost of roughly USD 100,000 to USD 180,000 before land, legal fees, and furnishing. A 3-bedroom equivalent at similar quality may run USD 180,000 to USD 350,000 or more. Land, the legal holding structure (most commonly a leasehold or <a href="/blog/pt-pma-setup-bali-property">PT PMA</a>), pool, landscaping, and furniture typically add 60 to 80 percent to the construction cost alone. These figures are industry estimates and will vary by location and specification. All property investments carry risk; this article is for general information only and is not financial advice.</p>`,
    venues: [],
    faq: [
      {
        question: "Which bedroom count gives the best nightly rate per bedroom in Bali?",
        answer: "On a per-bedroom basis, 1-bedroom Bali villas typically show the strongest rate because the premium for privacy and exclusivity concentrates into a single unit. The two-bedroom is the most recommended format overall because the total nightly rate is significantly higher than a 1-bedroom while occupancy stays close, producing the best revenue-per-dollar-invested outcome in most cases. The three-bedroom earns the most per booking but the per-bedroom rate and annual average occupancy are generally lower than the two-bedroom.",
      },
      {
        question: "Are smaller 1-bedroom Bali villas easier to fill than larger ones?",
        answer: "Yes, occupancy data for Bali short-term rentals suggests smaller villas fill more consistently across the year. One-bedroom villas draw from a larger pool of couples, solo travelers, and digital nomads. Three-bedroom villas fill most reliably at peak season (July to August and the Christmas to New Year window) but can see softer demand during shoulder months (February to May and late October through November). In well-managed portfolios the annual occupancy gap between formats is not dramatic, but 1-bedroom properties show less seasonal variance.",
      },
      {
        question: "How does villa size affect construction cost and payback period in Bali?",
        answer: "Construction cost scales roughly with built area. A compact 1-bedroom villa of 60 to 90 square metres may cost USD 50,000 to USD 90,000 to build at a standard finish, while a 2-bedroom of 120 to 150 square metres runs roughly USD 100,000 to USD 180,000, and a 3-bedroom of 200 to 300 square metres may cost USD 180,000 to USD 350,000 or more. These are build-only estimates from industry sources; land, legal structure, pool, and furnishing add substantially to the total. Because it balances income potential against capital outlay, the 2-bedroom typically offers the shortest payback period among the three formats.",
      },
    ],
    publishedAt: "2026-12-10",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/bali-villa-pool-rice-field-aerial.webp",
    gallery: [
      {
        url: "/blog/bali-villa-pool-rice-field-aerial.webp",
        alt: "Aerial view of a Bali investment villa with a private pool surrounded by lush gardens and rice fields, illustrating the landscape and scale of a typical mid-range 2-bedroom pool villa in rural Tabanan or Ubud",
        credit: "Pexels / Tom Fisk",
        sourceUrl: "https://www.pexels.com/photo/36965360/",
      },
      {
        url: "/blog/bali-two-bedroom-villa-aerial-layout.webp",
        alt: "Overhead aerial view of a compact Balinese two-bedroom villa showing two pavilion-style bedroom wings flanking a small private plunge pool, surrounded by tropical garden plantings",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/34054904/",
      },
      {
        url: "/blog/bali-villa-resort-complex-pool-aerial.webp",
        alt: "Bird's-eye aerial view of a Bali villa resort complex with two large lap pools flanked by villa buildings, lush manicured hedges, and sun loungers, illustrating the scale of a larger multi-bedroom villa investment",
        credit: "Pexels / Lukas Jahn",
        sourceUrl: "https://www.pexels.com/photo/35068661/",
      },
    ],
    citations: [
      {
        label: "AirDNA Bali Short-Term Rental Market Overview: tracks more than 80,000 active Bali STR listings, reporting market-wide average daily rate (~USD 130) and occupancy trends used as the benchmark for Bali short-term rental performance comparisons. Tier 2: established STR data and analytics platform.",
        url: "https://www.airdna.co/vacation-rental-data/app/id/default/bali/overview",
      },
      {
        label: "Airbtics - Annual Airbnb Revenue in Bali: Bali villa occupancy data, average daily rates, and annual revenue analysis for short-term rental listings on the island. Tier 2: STR data platform.",
        url: "https://airbtics.com/annual-airbnb-revenue-in-bali-indonesia/",
      },
      {
        label: "Emerhub - Building a Villa in Bali: construction cost guidance, permitting overview, and per-sqm cost estimates for villa development in Bali from a Tier 2 established Indonesia legal and company-setup firm.",
        url: "https://emerhub.com/bali/building-a-villa-in-bali-and-what-you-need-to-know/",
      },
      {
        label: "Cekindo - Building a Villa in Bali: cost guidance for villa construction in Bali, covering per-sqm ranges, permitting requirements, and legal considerations for a foreign investor building or buying an off-plan villa. Tier 2: established Indonesia legal and company-setup firm.",
        url: "https://www.cekindo.com/blog/building-villa-in-bali",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "bali-off-plan-villa-warranty-defect-liability",
    title: "Bali Off-Plan Villa Warranty: What Buyers Are Entitled To",
    category: "investment",
    imageUrl: null,
    sortOrder: 138,
    metaDescription: "Indonesian law sets a 10-year structural warranty on new Bali villas, but defect liability is set by contract. Here is what your PPJB should include.",
    body: `<p>Indonesian Law No. 2 of 2017 on Construction Services sets a 10-year building-failure liability period from the date of final handover for structural collapse or malfunction. Beyond that, there is no statutory minimum for cosmetic or performance defects, which means your defect rights after a Bali off-plan handover depend almost entirely on what the PPJB (binding sale agreement) says.</p>

<p>The 10-year rule covers structural failure (kegagalan bangunan) - situations where the building collapses or ceases to function as designed. The contractor must state this obligation explicitly in the construction contract and can transfer it via insurance. After 10 years, liability shifts to the building owner. This provision applies regardless of nationality and is part of Indonesia's construction services framework as consolidated by Law 6/2023.</p>

<p>For everything short of structural failure - cracked tiles, faulty plumbing, water ingress, poorly fitted windows - no Indonesian statute sets a minimum defect liability period. <a href="https://ssek.com/?p=1715" data-external="true">SSEK</a>, one of Indonesia's leading law firms, confirms the gap: "Unlike building failure, there are no specific provisions in Law No. 2 and its implementing regulations on the liability period of the contractor concerning building defects." In practice, Bali developers offer anywhere from 3 to 24 months for defects depending on what the buyer negotiates before signing. A 6-month cosmetic defect period is the most common short-form offer; serious buyers push for 12 months minimum with structural elements covered up to the full 10-year statutory period.</p>

<p>Before signing a Bali PPJB, ask your lawyer to include: a minimum 12-month defect liability period for cosmetic and mechanical defects, explicit 10-year coverage for structural elements matching the statutory standard, a joint snagging inspection at handover with a written defect schedule signed by both parties, a fixed developer response deadline (10 working days is reasonable), and confirmation of the arbitration forum or court jurisdiction for disputes. BANI (Badan Arbitrase Nasional Indonesia) is the most common arbitration body in Bali developer contracts.</p>

<p>If a developer refuses to honor warranty terms, start with a formal written demand that cites the specific PPJB warranty clause and documents defects with photos and dates. Consumer protection remedies are available via BPSK under <a href="https://aseanconsumer.org/file/pdf_file/04%20Law-No.-8-Concerning-Consumer-Protection.pdf" data-external="true">Law No. 8 of 1999</a>. For larger claims, breach of contract (wanprestasi) under the Civil Code is an option. As a foreign buyer not based in Indonesia, retaining a local Indonesian lawyer who reviews the contract before you sign is the single most effective protection available.</p>`,
    venues: [],
    faq: [
      {
        question: "How long is the standard warranty period for a newly built Bali villa?",
        answer: "Under Indonesian Law No. 2 of 2017 on Construction Services, structural failure carries a maximum 10-year liability period from handover. For cosmetic and performance defects, no statute sets a minimum - it depends entirely on the PPJB. In practice, Bali developers offer 3 to 24 months; a 6-month cosmetic defect period is common, while buyers who negotiate can typically secure 12 months minimum.",
      },
      {
        question: "What structural defects is a Bali developer required to fix after handover?",
        answer: "Under the 10-year building-failure rule, developers are liable for structural collapse or failure that makes the building cease to function as designed. For defects short of that level - cracked finishes, leaking roofs, faulty windows, plumbing issues - there is no statutory minimum liability period. The developer's obligation to fix these depends on what the PPJB says. A joint snagging inspection at handover, with a signed written defect schedule, is therefore critical.",
      },
      {
        question: "What can a foreign buyer do if the developer refuses to honor the warranty on a Bali villa?",
        answer: "Start with a formal written demand citing the PPJB warranty clause and documenting defects with photos and dates. Most Bali developer contracts specify BANI arbitration for disputes. General consumer protection remedies are also available via BPSK under Law No. 8 of 1999. For larger claims, breach of contract (wanprestasi) under the Civil Code is an option. Retaining a local Indonesian lawyer before you sign the PPJB is the most effective way to ensure warranty clauses are enforceable.",
      },
    ],
    publishedAt: "2026-12-11",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/villa-defect-inspection-checklist-clipboard.webp",
    gallery: [
      {
        url: "/blog/villa-defect-inspection-checklist-clipboard.webp",
        alt: "Home inspection checklist on a clipboard reviewed by buyer and agent at property handover, covering foundation, interior, plumbing, roof, and electrical checks",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/checklist-on-a-clipboard-8293635/",
      },
      {
        url: "/blog/property-warranty-contract-review-agent.webp",
        alt: "Real estate agent explaining a property warranty clause in a contract to buyers inside a newly completed property at handover",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/a-real-estate-agent-discussing-a-document-to-a-man-7415057/",
      },
      {
        url: "/blog/villa-keys-handover-new-owner.webp",
        alt: "Couple receiving villa keys from a broker at off-plan property handover, the moment when defect liability and warranty obligations begin",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/a-couple-receiving-keys-from-a-broker-8730048/",
      },
    ],
    citations: [
      {
        label: "SSEK - Building Failure Liability in Indonesia's Construction Sector: analysis of Law No. 2/2017 on Construction Services confirming the 10-year building-failure liability rule and the absence of a statutory defect liability period for cosmetic and performance defects. Tier 2: leading Indonesian law firm.",
        url: "https://ssek.com/?p=1715",
      },
      {
        label: "ABNR - New Construction Services Law (Law No. 2 of 2017): legal alert summarizing key contractor obligations under Indonesia's construction law, including liability for building failure and the contractual nature of defect periods. Tier 2: leading Indonesian law firm.",
        url: "https://www.abnrlaw.com/news/new-construction-services-law-ndash-law-number-2-of-2017",
      },
      {
        label: "Law No. 8 of 1999 on Consumer Protection (UUPK) - ASEAN Consumer: official English text of Indonesia's consumer protection law, the basis for BPSK dispute resolution available to buyers when developers refuse to honor warranty or defect obligations. Tier 1: official legislation.",
        url: "https://aseanconsumer.org/file/pdf_file/04%20Law-No.-8-Concerning-Consumer-Protection.pdf",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "bali-short-term-rental-regulation-foreign-owners",
    title: "Bali Short-Term Rental Regulations: What Foreign Owners Must Know",
    category: "investment",
    imageUrl: null,
    sortOrder: 139,
    metaDescription: "Foreign-owned Bali villas need an NIB, accommodation KBLI license, and NPWPD to rent short-term legally. Here is what the 2025 crackdown means for owners.",
    body: `<p>Renting a Bali villa short-term is legal, but only if the property holds the right license stack. A listing on Airbnb or Booking.com is not sufficient. Every villa rented to tourists for fewer than 30 nights must register as a commercial accommodation business under Indonesian law.</p><p>The core requirement is an NIB (business identification number) obtained through the <a href="https://oss.go.id" data-external="true">OSS-RBA system</a>, paired with a tourism accommodation KBLI code. Whole-property short-term villas use KBLI 55193, which is now transitioning to 55203 (Vila) under the revised KBLI 2025 classification. Beyond the NIB, a legally operating villa also needs a valid PBG building permit, an SLF Certificate of Feasibility, and an NPWPD (local tourism tax registration number) for Bali's Hotel and Restaurant Tax (PHR).</p><p>Foreign individuals cannot hold any of these licenses in their own name. The smaller Pondok Wisata (homestay) license under KBLI 55130 is restricted to Indonesian citizens. The standard path for a foreign owner is to hold the villa and its business licenses through a PT PMA company, registered under the accommodation KBLI code and issued an NIB via OSS-RBA. Some accommodation KBLI categories carry additional restrictions under provincial regulations, so independent legal advice is essential before choosing your KBLI.</p><p>Bali has moved from informal tolerance to active enforcement. Governor I Wayan Koster estimated that tens of thousands of villas were operating without permits, primarily in Badung, Denpasar, and Gianyar. In 2025, the governor summoned eight major booking platforms including Airbnb and Booking.com and ordered them to delist any property that lacked an NPWPD. Under Government Regulation No. 28 of 2025, all short-term accommodation businesses were required to complete NIB registration by 31 March 2026. After that deadline, enforcement became stricter.</p><p>If your villa does not yet have an NIB and NPWPD, the first step is to work with a licensed Indonesian notary and business setup firm to register through OSS-RBA. Getting the structure right from the start, ideally before the first guest checks in, is both cheaper and simpler than a retroactive correction. A villa caught operating unlicensed faces platform delisting, potential closure by local authorities, and back-collection of unpaid PHR tax. This article is for general information only and is not legal or financial advice. Consult a licensed Indonesian lawyer for guidance specific to your property and ownership structure.</p>`,
    venues: [],
    faq: [
      {
        question: "What is an NPWPD and why does my Bali villa need one?",
        answer: "An NPWPD is a local tourism tax registration number issued by the Bali provincial government. It registers your villa as a collector of the Hotel and Restaurant Tax (PHR), which guests pay at around 10% of the nightly rate. Without an NPWPD, Bali's governor has ordered booking platforms to delist the property, so it is now a practical prerequisite for staying listed on Airbnb and Booking.com.",
      },
      {
        question: "Can a foreigner hold a Pondok Wisata homestay license in Bali?",
        answer: "No. The Pondok Wisata license (KBLI 55130) is restricted to Indonesian citizens and locally-owned entities. Foreign investors must operate through a PT PMA company that holds the NIB and accommodation license under the relevant KBLI code for a villa or short-stay property.",
      },
      {
        question: "What happened to unlicensed Bali villas listed on Airbnb?",
        answer: "Bali's governor summoned eight major booking platforms in 2025 and ordered them to delist any property that could not provide an NPWPD (local tax number). The delisting program targets unlicensed villas operating outside the tax system rather than a blanket ban on short-term rentals or foreign ownership.",
      },
      {
        question: "What is the difference between a Pondok Wisata and a Vila license in Bali?",
        answer: "Pondok Wisata (KBLI 55130) is a small homestay license for owner-occupied properties with up to 5 guest bedrooms. The Vila category (KBLI 55193, transitioning to 55203) covers whole-property short-term rentals where the owner does not live on-site. Most foreign-owned investment villas fall under the Vila category.",
      },
    ],
    publishedAt: "2026-12-13",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/bali-villa-rental-license-inspection-doorway.webp",
    gallery: [
      {
        url: "/blog/bali-villa-rental-license-inspection-doorway.webp",
        alt: "Property compliance inspector with clipboard conducting a rental permit check at a residential property doorway, representing the kind of enforcement Bali is now applying to unlicensed short-term rentals",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/8293667/",
      },
      {
        url: "/blog/bali-traditional-villa-entrance-stairway-compound.webp",
        alt: "Traditional Balinese stone stairway leading to a villa compound entrance surrounded by tropical foliage, representing the type of property subject to Bali short-term rental licensing rules",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/7987628/",
      },
      {
        url: "/blog/accommodation-reception-desk-registration-license.webp",
        alt: "Licensed accommodation reception desk with a brass reception bell and nameplate, representing the professional hospitality registration that Bali villa short-term rentals must meet under Indonesian tourism business licensing",
        credit: "Pexels",
        sourceUrl: "https://www.pexels.com/photo/3771811/",
      },
    ],
    citations: [
      {
        label: "The Jakarta Post - Bali tightens crackdown on unlicensed tourist accommodation (May 2026): reports Bali governor summoning booking platforms and ordering delisting of villas without NPWPD. Tier 2: established press.",
        url: "https://www.thejakartapost.com/business/2026/05/25/bali-tightens-crackdown-on-unlicensed-tourist-accommodation.html",
      },
      {
        label: "South China Morning Post - Indonesia rules out Airbnb ban after Bali crackdown push: confirms Indonesia will not ban Airbnb but Bali is enforcing existing licensing rules more strictly. Tier 2: established press.",
        url: "https://www.scmp.com/week-asia/lifestyle-culture/article/3336074/indonesia-closes-door-airbnb-ban-after-bali-governor-seeks-curb-unlicensed-rentals",
      },
      {
        label: "Emerhub - Pondok Wisata (homestay) license guide: confirms Pondok Wisata is restricted to Indonesian citizens and details the NIB and accommodation KBLI registration process for Bali villas. Tier 2: licensed Indonesian business setup firm.",
        url: "https://emerhub.com/bali/pondok-wisata-bali-homestay-license/",
      },
      {
        label: "Investinasia.id - Bali villa business registration guide: explains PT PMA route for foreign owners and the KBLI codes applicable to short-term villa accommodation in Bali. Tier 2: Indonesian business setup firm.",
        url: "https://investinasia.id/blog/bali-villa-business-registration-guide/",
      },
    ],
    layoutVariant: "qa",
  },
  {
    slug: "transfer-bali-villa-to-spouse-family-member",
    title: "Transferring a Bali Villa to a Spouse or Family Member",
    category: "investment",
    imageUrl: null,
    sortOrder: 140,
    metaDescription: "How to transfer a Bali villa or PT PMA shares to a spouse or adult child: leasehold assignment, PPh hibah exemption, BPHTB, and share transfer steps explained.",
    body: `<p>You can transfer a Bali villa to a spouse or adult child through one of two routes: a leasehold assignment or a PT PMA share transfer. Which path you take depends on how you currently hold the property and whether the recipient qualifies to hold it in their own right.</p><p>For a leasehold (Hak Sewa), the transfer is an assignment of a contractual right, not a title transfer. Because no land title changes hands, BPHTB (the acquisition duty at 5%) typically does not apply. What does apply is PPh on the value of the leasehold right being assigned. Under <a href="https://news.ddtc.co.id/berita/nasional/1810543/pmk-812024-atur-pengecualian-pph-phtb-dan-ppjb-apa-ada-perubahannya" data-external="true">PMK 81/2024 Article 200</a>, that PPh is exempt where there is no business or employment relationship between the parties and the recipient is a direct bloodline relative one degree away: a spouse, parent, or child. You need a DJP exemption certificate before the PPAT can proceed. The original landowner must also consent if the lease restricts assignment, so read that clause before approaching a PPAT (land deed official). The receiving family member can hold a leasehold as a foreign individual without an Indonesian stay permit, which makes this route accessible to non-resident spouses and adult children abroad.</p><p>For a PT PMA, the cleaner route is a share transfer rather than a property deed transfer. Because the land title stays in the company name throughout, no BPHTB is triggered on the underlying property. The process involves four steps: a General Meeting of Shareholders (RUPS) approving the transfer, a notarized Deed of Transfer of Shares (Akta Pemindahan Hak atas Saham), filing through the SABH online system within 30 days per <a href="https://investinasia.id/blog/how-to-transfer-shares-in-an-indonesian-pt-pma/" data-external="true">Indonesia's company law procedures</a>, and updating the OSS/BKPM investment registration. The recipient must meet PT PMA foreign shareholder eligibility; check the KBLI positive list to confirm the company's business classification allows the new ownership split. Income tax on a PT PMA share transfer to family is not automatically exempt under the hibah rules, since shares are not land or buildings, so get specific advice from an Indonesian tax consultant before signing.</p><p>Both routes require a licensed PPAT or notary. As <a href="https://sevenstonesindonesia.com/blog/transfer-property-ownership-in-indonesia/" data-external="true">Seven Stones Indonesia's property ownership guide</a> explains, BPN will not register any change without proof that PPh and BPHTB (where applicable) have been settled. Allow four to eight weeks for the full process, more if the DJP exemption certificate takes time. This is general information and not legal or tax advice; confirm current requirements with a qualified Indonesian property lawyer and your PPAT before proceeding.</p>`,
    venues: [],
    faq: [
      {
        question: "What tax applies when transferring a Bali leasehold to a family member?",
        answer: "Under PMK 81/2024 Article 200, PPh (income tax on the transferred value) is exempt when the recipient is a direct bloodline relative one degree away -- a spouse, parent, or adult child -- and there is no business or employment relationship between the parties. You need a DJP exemption certificate before the PPAT can sign the deed. BPHTB (the 5% acquisition duty) typically does not apply to a leasehold assignment because no registered land title changes hands.",
      },
      {
        question: "Can a foreign spouse receive a Bali leasehold without paying transfer tax?",
        answer: "Yes, if the PPh hibah (gift) exemption applies. Under PMK 81/2024, a gift to a spouse who is a direct-line relative with no business ties to the transferor is exempt from PPh on the transferred leasehold value. BPHTB is typically not triggered by a leasehold assignment. The spouse must qualify to hold a leasehold in their own name, which any foreign individual can do without needing an Indonesian stay permit.",
      },
      {
        question: "Is it easier to transfer PT PMA shares to family than to transfer a leasehold directly?",
        answer: "Often yes, because a PT PMA share transfer does not require the landowner's consent, sidesteps any leasehold assignment clause complications, and does not trigger BPHTB on the underlying property. The process involves a notarized Deed of Transfer of Shares, an RUPS resolution, and a SABH filing within 30 days. The main constraint is that the recipient must qualify as a PT PMA foreign shareholder under Indonesia's investment rules, so check the KBLI positive list before proceeding.",
      },
    ],
    publishedAt: "2026-12-14",
    isInsight: true,
    author: "OMA Townhouse",
    heroImage: "/blog/couple-property-transfer-review-documents.webp",
    gallery: [
      {
        url: "/blog/family-reviewing-property-transfer-documents.webp",
        alt: "Family reviewing property transfer documents with a legal adviser",
        credit: "Kampus Production",
        sourceUrl: "https://www.pexels.com/photo/8729975/",
      },
      {
        url: "/blog/property-deed-assignment-signing.webp",
        alt: "Hand signing a property deed assignment document",
        credit: "Olha Ruskykh",
        sourceUrl: "https://www.pexels.com/photo/7504780/",
      },
    ],
    citations: [
      {
        label: "DDTC News - PMK 81/2024: PPh hibah exemption for land and building gifts to direct bloodline relatives one degree away (spouse, parent, child) with no business relationship. Tier 1: Indonesian tax authority regulation.",
        url: "https://news.ddtc.co.id/berita/nasional/1810543/pmk-812024-atur-pengecualian-pph-phtb-dan-ppjb-apa-ada-perubahannya",
      },
      {
        label: "Direktorat Jenderal Pajak (DJP) - Official guidance: inheritance (waris) is fully exempt from PPh under PMK 81/2024 Article 200(1)(d); a tax exemption certificate from DJP is still required. Tier 1: Indonesian tax authority.",
        url: "https://pajak.go.id/sites/default/files/2025-09/KT-16_2025%20%28Revisi%20Keterangan%20Tertulis%20Nomor%20KT-15_2025%29%20Warisan%20Bukan%20Objek%20Pajak%20Penghasilan_merged.pdf",
      },
      {
        label: "DDTC News - Regional BPHTB reductions of up to 50% for hibah and waris transfers to direct-line relatives; national minimum NPOPTKP is IDR 300 million for such transfers. Tier 1: regional tax regulation analysis.",
        url: "https://news.ddtc.co.id/berita/daerah/1805304/pemda-beri-diskon-bphtb-50-untuk-hibah-dan-waris-begini-ketentuannya",
      },
      {
        label: "Investinasia.id - PT PMA share transfer procedure in Indonesia: RUPS, notarial Akta Pemindahan Hak atas Saham, SABH filing within 30 days, OSS update. Tier 2: Indonesian business advisory firm.",
        url: "https://investinasia.id/blog/how-to-transfer-shares-in-an-indonesian-pt-pma/",
      },
      {
        label: "Seven Stones Indonesia - Property ownership transfer guide: PPAT role, BPN registration requirements, BPHTB and PPh settlement before deed registration. Tier 2: Bali real estate advisory firm.",
        url: "https://sevenstonesindonesia.com/blog/transfer-property-ownership-in-indonesia/",
      },
    ],
    layoutVariant: "qa",
  },
];
