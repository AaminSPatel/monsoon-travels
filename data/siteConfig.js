// ============================================================================
// SITE CONFIG — Single source of truth for all agency/business details
// ============================================================================
// Edit ONLY this file to update brand name, logo, contact info, social links,
// pricing, destinations, packages etc. across the entire website.
// ============================================================================

export const business = {
  name: "Monsoon Trails",
  tagline: "Chase the Rain, Find the Wild",
  logoText: "Monsoon", // used in navbar as styled text logo
  logoAccent: "Trails", // second word, rendered in accent color
  description:
    "Indore's monsoon-special travel agency curating unforgettable rain-season trips to waterfalls, hills, and valleys around Madhya Pradesh.",
  foundedYear: 2018,
  city: "Indore",
  state: "Madhya Pradesh",
  country: "India",

  // ---- Contact ----
  contact: {
    phonePrimary: "+91 98765 43210",
    phoneSecondary: "+91 91234 56789",
    whatsappNumber: "919876543210", // no + or spaces, used for wa.me links
    whatsappDefaultMessage:
      "Hi Monsoon Trails! I'm interested in a monsoon trip. Could you share more details?",
    email: "hello@monsoontrails.in",
    bookingEmail: "bookings@monsoontrails.in",
    address: "212, Yeshwant Niwas Road, Near Bombay Hospital, Indore, Madhya Pradesh 452003",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.0!2d75.8577!3d22.7196!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDQzJzEwLjYiTiA3NcKwNTEnMjcuNyJF!5e0!3m2!1sen!2sin!4v1700000000000",
    workingHours: "Mon – Sun: 9:00 AM – 8:00 PM",
  },

  // ---- Socials ----
  socials: {
    instagram: "https://instagram.com/monsoontrails",
    facebook: "https://facebook.com/monsoontrails",
    youtube: "https://youtube.com/@monsoontrails",
    twitter: "https://twitter.com/monsoontrails",
  },

  // ---- Stats shown on homepage (for trust/credibility) ----
  stats: [
    { label: "Happy Travelers", value: 12000, suffix: "+" },
    { label: "Monsoon Treks", value: 350, suffix: "+" },
    { label: "Destinations", value: 12, suffix: "" },
    { label: "Years of Trust", value: 8, suffix: "+" },
  ],

  // ---- SEO defaults ----
  seo: {
    defaultTitle: "Monsoon Trails | Best Monsoon Trips Near Indore – Patalpani, Ralamandal, Maheshwar",
    defaultDescription:
      "Book monsoon special trips near Indore with Monsoon Trails. Waterfalls, hills & valleys: Patalpani, Ralamandal, Kalakund, Mandav, Tinchi Falls, Choral Dam, Maheshwar & more. Group tours, photography packages, easy WhatsApp booking.",
    keywords:
      "monsoon trips Indore, Patalpani waterfall trip, Ralamandal trek, Kalakund monsoon, Mandav trip from Indore, Tinchi waterfall, Choral dam trip, Maheshwar Mandleshwar tour, Indore travel agency, monsoon tour package Indore, weekend getaway Indore",
    siteUrl: "https://www.monsoontrails.in",
    ogImage:
      '/maheshwar1.avif',
  },
};

// ============================================================================
// DESTINATIONS — All places to visit during monsoon near Indore
// ============================================================================
export const destinations = [
  {
    slug: "patalpani-waterfall",
    name: "Patalpani Waterfall",
    region: "Mhow, Indore",
    distanceFromIndore: "35 km",
    bestTime: "July – September",
    difficulty: "Easy",
    duration: "Half Day",
    rating: 4.7,
    price: 999,
    tagline: "Indore's most iconic monsoon waterfall, roaring at full force",
    description:
      "Patalpani is the crown jewel of Indore's monsoon season — a dramatic waterfall plunging over 300 feet amid misty green hills. The toy train route nearby adds old-world charm, while the viewpoint offers postcard-worthy panoramas of the rain-soaked Vindhya ranges.",
    highlights: ["300 ft waterfall", "Toy train track view", "Misty viewpoints", "Photography paradise"],
  image: 'pik9.avif',
    gallery: [
      'pik1.avif',
       'pik2.avif',
        'pik3.avif',
       ],
  },
  {
    slug: "ralamandal-wildlife-sanctuary",
    name: "Ralamandal Wildlife Sanctuary",
    region: "Indore",
    distanceFromIndore: "13 km",
    bestTime: "July – September",
    difficulty: "Easy",
    duration: "Half Day",
    rating: 4.5,
    price: 699,
    tagline: "A green escape minutes from the city, alive after the first rain",
    description:
      "Just on the edge of Indore, Ralamandal transforms into a lush forest sanctuary once the monsoon arrives. Trails wind through dense sal and teak trees, deer roam freely, and a watchtower offers sweeping views of the rain-washed city skyline.",
    highlights: ["Nature trails", "Deer & peacocks", "Watchtower sunset views", "Closest weekend escape"],
    image: 'pik4.avif',
    gallery: [
     'pik4.avif',
       'pik5.avif',
        'pik6.avif',
       ],
  },
  {
    slug: "kalakund",
    name: "Kalakund",
    region: "Mhow, Indore",
    distanceFromIndore: "42 km",
    bestTime: "July – September",
    difficulty: "Moderate",
    duration: "Half Day",
    rating: 4.6,
    price: 1099,
    tagline: "Where the Patalpani toy train disappears into the clouds",
    description:
      "Kalakund is a hidden gem along the Mhow–Khandwa railway line, known for its narrow-gauge toy train weaving through tunnels and valleys soaked in monsoon green. The surrounding hills turn into a carpet of mist, making it a dream for trekkers and railway photographers alike.",
    highlights: ["Toy train tunnels", "Valley viewpoints", "Untouched greenery", "Offbeat trekking"],
   image: 'pik1.avif',
    gallery: [
     'pik6.avif',
       'pik7.avif',
        'pik8.avif',
       ],
  },
  {
    slug: "mandav",
    name: "Mandav (Mandu)",
    region: "Dhar District",
    distanceFromIndore: "100 km",
    bestTime: "July – September",
    difficulty: "Easy",
    duration: "Full Day",
    rating: 4.8,
    price: 1899,
    tagline: "The city of joy, where Afghan palaces meet monsoon clouds",
    description:
      "Mandav's medieval palaces and pavilions look their most romantic in the monsoon — Jahaz Mahal floats between two lakes under grey skies, and Rewa Kund and Roopmati's Pavilion offer views over a green, cloud-wrapped valley unlike any other season.",
    highlights: ["Jahaz Mahal", "Roopmati Pavilion", "Rewa Kund", "Historic architecture in mist"],
   image: 'pik8.avif',
    gallery: [
      'pik8.avif',
       'pik9.avif',
        'pik1.avif',
      ],
  },
  {
    slug: "jamgate",
    name: "Jamgate",
    region: "Mhow, Indore",
    distanceFromIndore: "38 km",
    bestTime: "July – September",
    difficulty: "Moderate",
    duration: "Half Day",
    rating: 4.4,
    price: 999,
    tagline: "A lesser-known valley with cascading streams and quiet hills",
    description:
      "Jamgate stays off most tourist maps, which is exactly its charm. Small streams cascade over rocky beds, the hills stay a deep, saturated green, and the silence is broken only by birdsong and falling rain — perfect for those craving an offbeat monsoon escape.",
    highlights: ["Hidden streams", "Quiet hills", "Birdwatching", "Few crowds"],
   image: 'pik7.avif',
   gallery: [
     'pik9.avif',
       'pik2.avif',
        'pik3.avif',
      ],
  },
  {
    slug: "junapani",
    name: "Junapani",
    region: "Indore",
    distanceFromIndore: "18 km",
    bestTime: "July – September",
    difficulty: "Easy",
    duration: "Half Day",
    rating: 4.3,
    price: 799,
    tagline: "Ancient burial mounds wrapped in monsoon mist",
    description:
      "Junapani is home to mysterious megalithic burial sites dating back centuries, set across rolling hills that turn a vivid green in the rains. It's a quieter, history-rich detour for travelers who want their monsoon trip layered with a bit of mystery.",
    highlights: ["Megalithic site", "Rolling green hills", "Historical significance", "Peaceful drive"],
    image: 'pik6.avif',
    gallery: [
      'pik3.avif',
       'pik4.avif',
        'pik5.avif',
       ],
  },
  {
    slug: "tinchi-waterfall",
    name: "Tinchi Waterfall",
    region: "Dhar District",
    distanceFromIndore: "60 km",
    bestTime: "July – September",
    difficulty: "Moderate",
    duration: "Full Day",
    rating: 4.6,
    price: 1299,
    tagline: "A thunderous curtain of water deep in the Vindhyas",
    description:
      "Tinchi Waterfall rewards those willing to venture a little further with one of the region's most powerful monsoon cascades. Surrounded by dense forest and rocky cliffs, the roar of falling water and the cool spray make it an unforgettable monsoon highlight.",
    highlights: ["Powerful cascade", "Forest trek", "Rock pools", "Adventure photography"],
   image: 'pik5.avif',
    gallery: [
     'pik5.avif',
       'pik2.avif',
        'pik3.avif',
        ],
  },
  {
    slug: "choral-dam",
    name: "Choral Dam",
    region: "Mhow, Indore",
    distanceFromIndore: "45 km",
    bestTime: "July – September",
    difficulty: "Easy",
    duration: "Half Day",
    rating: 4.5,
    price: 999,
    tagline: "Open spillways, racing water, and sweeping reservoir views",
    description:
      "When the monsoon fills the Choral river, the dam's spillways open to release a dramatic rush of water — a sight that draws photographers and families alike. The drive itself, through tree-lined roads dripping with rain, is half the experience.",
    highlights: ["Open spillway views", "Reservoir vistas", "Scenic drive", "Family friendly"],
   image: 'pik4.avif',
    gallery: [
     'pik6.avif',
       'pik2.avif',
        'pik3.avif',
      ],
  },
  {
    slug: "maheshwar",
    name: "Maheshwar",
    region: "Khargone District",
    distanceFromIndore: "90 km",
    bestTime: "July – September",
    difficulty: "Easy",
    duration: "Full Day / Overnight",
    rating: 4.9,
    price: 2499,
    tagline: "Ghats, temples, and the swollen Narmada at her most majestic",
    description:
      "Maheshwar sits on the banks of the sacred Narmada River, its ancient ghats and forts looking even more dramatic as the river swells with monsoon rain. Wander through the famous Maheshwari saree weaving lanes, watch the sunset from Ahilya Fort, and feel the river's power up close.",
    highlights: ["Narmada Ghats", "Ahilya Fort", "Maheshwari sarees", "Riverside sunset"],
   image: 'pik3.avif',
    gallery: [
     'pik7.avif',
       'pik2.avif',
        'pik3.avif',
      ],
  },
  {
    slug: "mandleshwar",
    name: "Mandleshwar",
    region: "Khargone District",
    distanceFromIndore: "92 km",
    bestTime: "July – September",
    difficulty: "Easy",
    duration: "Full Day",
    rating: 4.6,
    price: 2299,
    tagline: "Maheshwar's quieter twin across the river, rich in temple heritage",
    description:
      "Just across the Narmada from Maheshwar, Mandleshwar offers ancient temples, peaceful ghats, and far fewer crowds. It pairs perfectly with a Maheshwar visit, letting you experience two riverside heritage towns swollen with monsoon energy in a single trip.",
    highlights: ["Ancient temples", "Quiet ghats", "Narmada views", "Pairs with Maheshwar"],
   image: 'pik2.avif',
     gallery: [
     'pik8.avif',
       'pik2.avif',
        'pik3.avif',
       ],
  },
  {
    slug: "pachmarhi",
    name: "Pachmarhi",
    region: "Hoshangabad District",
    distanceFromIndore: "210 km",
    bestTime: "July – September",
    difficulty: "Moderate",
    duration: "2–3 Days",
    rating: 4.9,
    price: 5999,
    tagline: "Madhya Pradesh's only hill station, drenched and dazzling in monsoon",
    description:
      "Pachmarhi is the queen of the Satpuras — waterfalls like Bee Falls and Rajat Prapat thunder at full strength, Pandav Caves sit shrouded in fog, and the entire plateau turns into a dense green wilderness. It's the ultimate multi-day monsoon escape from Indore.",
    highlights: ["Bee Falls & Rajat Prapat", "Pandav Caves", "Dense forest viewpoints", "Cool hill climate"],
   image: 'pik1.avif',
    gallery: [
    'pik1.avif',
       'pik2.avif',
        'pik3.avif',
      ],
  },
];

// ============================================================================
// PACKAGES — Bookable tour packages (incl. optional photography add-on)
// ============================================================================
export const packages = [
  {
    slug: "patalpani-ralamandal-day-trip",
    name: "Patalpani + Ralamandal Day Escape",
    type: "Day Trip",
    destinations: ["Patalpani Waterfall", "Ralamandal Wildlife Sanctuary"],
    duration: "1 Day",
    groupSize: "2 – 20 people",
    price: 1499,
    originalPrice: 1899,
    rating: 4.8,
    reviews: 214,
    badge: "Bestseller",
    inclusions: [
      "AC vehicle pickup & drop from Indore",
      "Professional local guide",
      "Breakfast & evening snacks",
      "First-aid & safety kit",
      "All toll & parking charges",
    ],
    exclusions: ["Personal expenses", "Photography add-on (optional)"],
    itinerary: [
      { time: "6:00 AM", activity: "Pickup from designated points in Indore" },
      { time: "7:00 AM", activity: "Arrive Patalpani, breakfast & waterfall trek" },
      { time: "10:30 AM", activity: "Photography & viewpoint time" },
      { time: "12:30 PM", activity: "Drive to Ralamandal Sanctuary" },
      { time: "1:30 PM", activity: "Nature trail walk & wildlife spotting" },
      { time: "4:00 PM", activity: "Evening snacks at watchtower" },
      { time: "6:00 PM", activity: "Return drive to Indore" },
    ],
    image: 'pik2.avif',
    photographyAddon: { available: true, price: 1999, note: "1 professional photographer, 2 hrs shoot, 30+ edited photos" },
  },
  {
    slug: "kalakund-jamgate-offbeat-trail",
    name: "Kalakund & Jamgate Offbeat Trail",
    type: "Day Trip",
    destinations: ["Kalakund", "Jamgate"],
    duration: "1 Day",
    groupSize: "2 – 15 people",
    price: 1699,
    originalPrice: 2099,
    rating: 4.7,
    reviews: 132,
    badge: "Offbeat Pick",
    inclusions: [
      "AC vehicle pickup & drop from Indore",
      "Experienced trek guide",
      "Breakfast & lunch (veg/non-veg)",
      "Toy-train viewpoint stop",
      "Safety equipment for trail",
    ],
    exclusions: ["Personal expenses", "Photography add-on (optional)"],
    itinerary: [
      { time: "6:30 AM", activity: "Pickup from Indore" },
      { time: "8:00 AM", activity: "Arrive Kalakund, toy-train viewpoint trek" },
      { time: "11:00 AM", activity: "Breakfast amid the valley" },
      { time: "1:00 PM", activity: "Move to Jamgate, stream & valley walk" },
      { time: "2:30 PM", activity: "Lunch & relaxed photography time" },
      { time: "5:00 PM", activity: "Return drive to Indore" },
    ],
    image: 'pik3.avif',
   photographyAddon: { available: true, price: 2299, note: "1 professional photographer, 3 hrs shoot, 40+ edited photos" },
  },
  {
    slug: "mandav-monsoon-heritage-trip",
    name: "Mandav Monsoon Heritage Trip",
    type: "Day Trip",
    destinations: ["Mandav"],
    duration: "1 Day",
    groupSize: "2 – 25 people",
    price: 2199,
    originalPrice: 2699,
    rating: 4.9,
    reviews: 308,
    badge: "Most Loved",
    inclusions: [
      "AC vehicle pickup & drop from Indore",
      "Heritage guide for all monuments",
      "Breakfast & lunch at local thali restaurant",
      "Entry tickets to all monuments",
      "Bottled water throughout the day",
    ],
    exclusions: ["Personal expenses", "Photography add-on (optional)"],
    itinerary: [
      { time: "6:00 AM", activity: "Pickup from Indore" },
      { time: "8:30 AM", activity: "Arrive Mandav, visit Jahaz Mahal" },
      { time: "10:30 AM", activity: "Rewa Kund & Roopmati Pavilion" },
      { time: "1:00 PM", activity: "Traditional Malwa thali lunch" },
      { time: "2:30 PM", activity: "Hoshang Shah's Tomb & Jami Masjid" },
      { time: "5:30 PM", activity: "Return drive to Indore" },
    ],
   image: 'pik4.avif',
    photographyAddon: { available: true, price: 2999, note: "1 professional photographer, full-day shoot, 60+ edited photos + reels" },
  },
  {
    slug: "maheshwar-mandleshwar-riverside",
    name: "Maheshwar – Mandleshwar Riverside Tour",
    type: "Overnight",
    destinations: ["Maheshwar", "Mandleshwar"],
    duration: "1 Night / 2 Days",
    groupSize: "2 – 20 people",
    price: 4499,
    originalPrice: 5499,
    rating: 4.9,
    reviews: 256,
    badge: "Premium",
    inclusions: [
      "AC vehicle pickup & drop from Indore",
      "1 night stay (heritage-style property)",
      "All meals (2 breakfast, 2 lunch, 1 dinner)",
      "Boat ride on the Narmada",
      "Local guide for ghats & temples",
    ],
    exclusions: ["Personal shopping", "Photography add-on (optional)"],
    itinerary: [
      { time: "Day 1, 7:00 AM", activity: "Depart Indore for Maheshwar" },
      { time: "Day 1, 11:00 AM", activity: "Ahilya Fort & ghat visit, boat ride" },
      { time: "Day 1, 1:00 PM", activity: "Lunch & saree weaving lanes walk" },
      { time: "Day 1, 5:00 PM", activity: "Sunset at the ghats, check-in" },
      { time: "Day 2, 8:00 AM", activity: "Cross to Mandleshwar, temple visits" },
      { time: "Day 2, 1:00 PM", activity: "Lunch & return drive to Indore" },
    ],
   image: 'pik5.avif',
    photographyAddon: { available: true, price: 3999, note: "1 professional photographer for full trip, 100+ edited photos + highlight reel" },
  },
  {
    slug: "pachmarhi-monsoon-getaway",
    name: "Pachmarhi Monsoon Getaway",
    type: "Multi-day",
    destinations: ["Pachmarhi"],
    duration: "3 Days / 2 Nights",
    groupSize: "2 – 18 people",
    price: 8999,
    originalPrice: 10999,
    rating: 5.0,
    reviews: 189,
    badge: "Premium",
    inclusions: [
      "AC vehicle pickup & drop from Indore",
      "2 nights stay in resort/hotel",
      "All meals included",
      "Forest entry permits & guide",
      "Bee Falls, Pandav Caves, Dhoopgarh sunrise point",
    ],
    exclusions: ["Personal expenses", "Photography add-on (optional)"],
    itinerary: [
      { time: "Day 1", activity: "Depart Indore, arrive Pachmarhi by evening, check-in" },
      { time: "Day 2", activity: "Bee Falls, Rajat Prapat, Pandav Caves, Dhoopgarh sunset" },
      { time: "Day 3", activity: "Dhoopgarh sunrise, Apsara Vihar, return drive to Indore" },
    ],
   image: 'pik6.avif',
    photographyAddon: { available: true, price: 5999, note: "1 professional photographer for full trip, 150+ edited photos + cinematic reel" },
  },
  {
    slug: "choral-tinchi-adventure",
    name: "Choral Dam & Tinchi Waterfall Adventure",
    type: "Day Trip",
    destinations: ["Choral Dam", "Tinchi Waterfall"],
    duration: "1 Day",
    groupSize: "2 – 15 people",
    price: 1899,
    originalPrice: 2299,
    rating: 4.7,
    reviews: 98,
    badge: "Adventure",
    inclusions: [
      "AC vehicle pickup & drop from Indore",
      "Trek guide & safety gear",
      "Breakfast & packed lunch",
      "Dam viewpoint access",
      "First-aid kit",
    ],
    exclusions: ["Personal expenses", "Photography add-on (optional)"],
    itinerary: [
      { time: "6:00 AM", activity: "Pickup from Indore" },
      { time: "8:00 AM", activity: "Choral Dam spillway viewpoint" },
      { time: "10:00 AM", activity: "Drive to Tinchi Waterfall trailhead" },
      { time: "11:00 AM", activity: "Forest trek to waterfall" },
      { time: "1:00 PM", activity: "Packed lunch near the falls" },
      { time: "5:30 PM", activity: "Return drive to Indore" },
    ],
    image: 'pik7.avif',
    photographyAddon: { available: true, price: 2499, note: "1 professional photographer, 4 hrs adventure shoot, 50+ edited photos" },
  },
];

// ============================================================================
// TESTIMONIALS
// ============================================================================
export const testimonials = [
  {
    name: "Ananya Sharma",
    location: "Indore",
    rating: 5,
    text: "Patalpani trip with Monsoon Trails was unreal. The waterfall was roaring and our guide knew every safe viewpoint. The photography add-on was worth every rupee — our reels still get comments!",
    trip: "Patalpani + Ralamandal Day Escape",
  },
  {
    name: "Rohit Verma",
    location: "Bhopal",
    rating: 5,
    text: "Booked the Maheshwar overnight package for our anniversary. The Narmada boat ride at sunset was magical. Everything from pickup to the hotel was handled smoothly.",
    trip: "Maheshwar – Mandleshwar Riverside Tour",
  },
  {
    name: "Priya & Friends",
    location: "Indore",
    rating: 5,
    text: "We're a group of 8 college friends and the Mandav trip exceeded expectations. Our guide's stories about Jahaz Mahal made the whole trip feel cinematic. Highly recommend the photography add-on.",
    trip: "Mandav Monsoon Heritage Trip",
  },
 /*  {
    name: "Sandeep & Family",
    location: "Ujjain",
    rating: 5,
    text: "Took the kids to Pachmarhi for 3 days, organized end-to-end. Bee Falls in monsoon is something else. WhatsApp support team replied within minutes throughout the trip planning.",
    trip: "Pachmarhi Monsoon Getaway",
  }, */
];

// ============================================================================
// FAQ
// ============================================================================
export const faqs = [
  {
    q: "Is it safe to visit waterfalls during monsoon?",
    a: "Yes — all our treks are led by experienced local guides who know safe viewpoints and avoid restricted zones. We carry first-aid kits and brief every group on safety before any waterfall visit.",
  },
  {
    q: "What is the photography add-on and how does it work?",
    a: "You can add a professional photographer to any package for an extra charge. They travel with your group, capture candid and posed shots throughout the trip, and deliver edited photos (and reels for longer trips) within 3-5 days.",
  },
  {
    q: "How do I book a trip?",
    a: "Simply choose a package, fill the booking form with your preferred date and group size, and our team will confirm availability over WhatsApp or phone within a few hours. A small advance secures your slot.",
  },
  {
    q: "Do you offer custom or private group trips?",
    a: "Absolutely. Message us on WhatsApp with your dates, group size, and preferred destinations, and we'll build a custom itinerary and quote for you.",
  },
  {
    q: "What should I pack for a monsoon trip?",
    a: "A raincoat or poncho, quick-dry clothes, sturdy non-slip footwear, a waterproof bag for electronics, and a change of clothes. We share a detailed checklist over WhatsApp after booking.",
  },
];