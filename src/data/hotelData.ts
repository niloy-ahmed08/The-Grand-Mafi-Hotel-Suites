import {
  BookingAddon,
  CelebrationEventItem,
  DiningItem,
  EventVenueItem,
  FacilityItem,
  GuestReviewItem,
  HeroSlide,
  NavSection,
  OfferItem,
  RoomItem,
} from '../types/hotel';

export const HOTEL_INFO = {
  name: 'The Grand Mafi',
  subtitle: 'Hotel & Suites',
  fullName: 'The Grand Mafi Hotel & Suites',
  promisePrimary: 'Hospitality Redefined — Our Hotel Is The Perfect Choice For Your Stay',
  promiseSecondary: 'As a Home Away Home',
  address: 'Mirabazar, Sylhet - 3100, Bangladesh',
  phones: ['+8801923530053', '+8801947337722'],
  whatsappNumber: '8801923530053',
  email: 'reservations@grandmafihotel.com',
  checkInTime: '2:00 PM',
  checkOutTime: '12:00 PM',
  serviceChargeRate: 0.1,
};

export const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'rooms', label: 'Rooms & Suites' },
  { id: 'dining-meetings', label: 'Dining & Meetings' },
  { id: 'marriage-love', label: 'Marriage & Love' },
  { id: 'reception-offers', label: 'Reception & Offers' },
  { id: 'contact', label: 'Contact' },
];

// Curated hospitality photography for The Grand Mafi Hotel & Suites
const IMAGES = {
  heroSkylineSuite: '/src/assets/images/hero_sylhet_skyline_suite_1797188269803.jpg',
  heroLuxurySuite: '/src/assets/images/hero_luxury_suite_1797184295189.jpg',
  bdLuxuryCoupleRoom: '/src/assets/images/bd_luxury_couple_room_1797185194944.jpg',
  bdTwinCrimsonRoom: '/src/assets/images/bd_twin_crimson_room_1797185193465.jpg',
  bdBanquetHall: '/src/assets/images/bd_banquet_dining_hall_1797185195415.jpg',
  bdWeddingStage: '/src/assets/images/bd_royal_wedding_decor_1797187739567.jpg',
  bdMehediLounge: '/src/assets/images/bd_mehedi_floral_lounge_1797187739932.jpg',
  bdLoveSuite: '/src/assets/images/bd_love_anniversary_suite_1797185195918.jpg',
  fineRestaurant: '/src/assets/images/dining_fine_restaurant_1797184296977.jpg',
  corporateBoardroom: '/src/assets/images/corporate_boardroom_1797184297036.jpg',
  facilityGym: '/src/assets/images/facility_gym_sylhet_1797188269733.jpg',
  facilityPool: '/src/assets/images/facility_rooftop_pool_1797188270160.jpg',
  facilitySalon: '/src/assets/images/facility_bridal_salon_1797188270648.jpg',
  reelReception: '/src/assets/images/reel_reception_welcome_1797188920301.jpg',
  reelGuestSuite: '/src/assets/images/reel_guest_entering_suite_1797188921341.jpg',
  reelMeeting: '/src/assets/images/reel_corporate_meeting_active_1797188922170.jpg',
};

export const HOTEL_TOUR_SCENES = [
  {
    id: 'scene-reception',
    shortLabel: 'Reception',
    title: 'Warm 24/7 Reception & Concierge Welcome',
    image: {
      id: 'reel-1',
      url: IMAGES.reelReception,
      alt: 'Guests greeted warmly at The Grand Mafi marble reception desk',
      caption: '24/7 Reception & Keycard Check-In',
    },
  },
  {
    id: 'scene-suite-arrival',
    shortLabel: 'Suite Arrival',
    title: 'Stepping Into Your Sunlit Sylhet Suite',
    image: {
      id: 'reel-2',
      url: IMAGES.reelGuestSuite,
      alt: 'Couple entering a sunlit luxury hotel suite with luggage',
      caption: 'Suites Overlooking Sylhet Greenery',
    },
  },
  {
    id: 'scene-dining',
    shortLabel: 'Dining',
    title: 'The Mafi Crown Banquet & Fine Dining',
    image: {
      id: 'reel-3',
      url: IMAGES.bdBanquetHall,
      alt: 'Crimson and gold banquet dining room at The Grand Mafi',
      caption: 'All-Day Heritage & Continental Dining',
    },
  },
  {
    id: 'scene-meetings',
    shortLabel: 'Meetings',
    title: 'Executive Boardroom & Corporate Summits',
    image: {
      id: 'reel-4',
      url: IMAGES.reelMeeting,
      alt: 'Executives collaborating in The Grand Mafi walnut boardroom',
      caption: 'Private Corporate Boardroom Sessions',
    },
  },
  {
    id: 'scene-pool',
    shortLabel: 'Pool & Wellness',
    title: 'Open-Sky Rooftop Pool & Recreation',
    image: {
      id: 'reel-5',
      url: IMAGES.facilityPool,
      alt: 'Open-sky rooftop swimming pool overlooking Sylhet',
      caption: 'Rooftop Pool, Gym & Bridal Salon',
    },
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-skyline-suite',
    kicker: 'Mirabazar, Sylhet - 3100 · As a Home Away Home',
    headline: 'Hospitality Redefined — The Perfect Choice For Your Stay',
    subheadline:
      'Panoramic Sylhet skyline suite featuring warm honey-gold paneling, crimson silk bedding, and serene daylight seating.',
    primaryCtaLabel: 'Explore Rooms & Suites',
    targetSection: 'rooms',
    image: {
      id: 'hero-1',
      url: IMAGES.heroSkylineSuite,
      alt: 'Panoramic Sylhet skyline luxury suite with crimson silk bedding and carved wooden chairs',
      caption: 'Grand Mafi Panoramic Sylhet Skyline Suite',
    },
  },
  {
    id: 'slide-luxury-interior',
    kicker: 'Signature Walnut & Gold Suite Sanctuary',
    headline: 'A Home Away From Home in the Heart of Sylhet',
    subheadline:
      'Sunlit timber-paneled hotel suite interior featuring brass pendant lighting, plush gold linens, and serene floor-to-ceiling drapery.',
    primaryCtaLabel: 'Explore Rooms & Suites',
    targetSection: 'rooms',
    image: {
      id: 'hero-2',
      url: IMAGES.heroLuxurySuite,
      alt: 'Luxury Grand Mafi hotel suite interior with warm walnut paneling, brass chandelier, and sunlight curtains',
      caption: 'The Grand Mafi Signature Gold & Walnut Suite Interior',
    },
  },
  {
    id: 'slide-marriage-love',
    kicker: 'Celebrate Moments · Create Memories',
    headline: 'Royal Weddings, Mehedi Nights & Couple Escapes',
    subheadline:
      'From vibrant Holud stages and Akht receptions to romantic rose-petal anniversary suites crafted for lifelong memories.',
    primaryCtaLabel: 'Explore Marriage & Love Events',
    targetSection: 'marriage-love',
    image: {
      id: 'hero-3',
      url: IMAGES.bdWeddingStage,
      alt: 'Bangladeshi royal wedding floral stage with red roses and crystal chandeliers',
      caption: 'The Grand Mafi Royal Wedding Ballroom',
    },
  },
];

export const ROOMS_DATA: RoomItem[] = [
  {
    id: 'deluxe-single',
    name: 'Deluxe Single',
    category: 'Single',
    ratePerNight: 1700,
    capacityLabel: '1 Adult',
    maxAdults: 1,
    maxChildren: 1,
    bedConfig: '1 Queen Bed',
    sizeSqFt: 260,
    sizeSqM: 24,
    viewLabel: 'Mirabazar City View',
    shortDescription:
      'Tailored for solo professionals and Sylhet visitors seeking clean modern comfort, warm honey-gold paneling, and a quiet study corner.',
    amenities: [
      'High-Speed Wi-Fi',
      'Climate Air Conditioning',
      '24/7 Room Service',
      '43" Smart TV',
      'En-suite Rain Shower',
      'Executive Work Desk',
    ],
    photos: [
      {
        id: 'ds-1',
        url: IMAGES.bdLuxuryCoupleRoom,
        alt: 'Deluxe Single Room with warm honey-gold headboard and dark wood desk',
        caption: 'Deluxe Single — Honey-Gold Paneling & Soft Daylight',
        objectPosition: 'object-left',
      },
      {
        id: 'ds-2',
        url: IMAGES.bdTwinCrimsonRoom,
        alt: 'Deluxe Single work desk and crimson window drapery detail',
        caption: 'Dedicated Executive Study Desk & Window Drapes',
        objectPosition: 'object-right',
      },
    ],
  },
  {
    id: 'premium-couple',
    name: 'Premium Couple',
    category: 'Couple',
    ratePerNight: 2500,
    capacityLabel: '2 Adults',
    maxAdults: 2,
    maxChildren: 1,
    bedConfig: '1 King Bed',
    sizeSqFt: 345,
    sizeSqM: 32,
    viewLabel: 'Sylhet Skyline View',
    shortDescription:
      'Our signature couple sanctuary featuring vertical honey-gold padded paneling, deep crimson window drapes, and warm recessed cove lighting.',
    amenities: [
      'High-Speed Wi-Fi',
      'Climate Air Conditioning',
      '24/7 Room Service',
      '50" 4K Smart TV',
      'En-suite Marble Bath',
      'Lounge Tea & Coffee Bar',
    ],
    photos: [
      {
        id: 'pc-1',
        url: IMAGES.bdLuxuryCoupleRoom,
        alt: 'Premium Couple Suite with honey-gold headboard and golden bed runner',
        caption: 'Premium Couple Suite — Signature Grand Mafi Styling',
      },
      {
        id: 'pc-2',
        url: IMAGES.heroSkylineSuite,
        alt: 'Bright daylight window and Sylhet greenery vista',
        caption: 'Panoramic Sylhet Horizon & Tea Lounge',
      },
    ],
  },
  {
    id: 'twin-room',
    name: 'Twin Room',
    category: 'Twin',
    ratePerNight: 3500,
    capacityLabel: '2 Adults',
    maxAdults: 2,
    maxChildren: 1,
    bedConfig: '2 Plush Twin Beds',
    sizeSqFt: 390,
    sizeSqM: 36,
    viewLabel: 'Courtyard & City View',
    shortDescription:
      'Crisp twin beds dressed in royal crimson runners and charcoal tufted paneling—ideal for colleagues, friends, or wedding family guests.',
    amenities: [
      'High-Speed Wi-Fi',
      'Climate Air Conditioning',
      '24/7 Room Service',
      '50" Smart TV',
      'En-suite Dual Vanity Bath',
      'Dual Reading & Work Desk',
    ],
    photos: [
      {
        id: 'tr-1',
        url: IMAGES.bdTwinCrimsonRoom,
        alt: 'Twin Room with two crisp white beds and royal crimson runners',
        caption: 'Twin Room — Royal Crimson & Charcoal Interior',
      },
      {
        id: 'tr-2',
        url: IMAGES.corporateBoardroom,
        alt: 'Executive boardroom floor access for business guests',
        caption: 'Seamless Executive Boardroom Access',
      },
    ],
  },
  {
    id: 'family-suite',
    name: 'Family Suite',
    category: 'Family',
    ratePerNight: 5000,
    capacityLabel: '4 Guests (2 Adults, 2 Children)',
    maxAdults: 4,
    maxChildren: 2,
    bedConfig: '1 King Bed + Lounge Sofa Bed',
    sizeSqFt: 580,
    sizeSqM: 54,
    viewLabel: 'Panoramic Sylhet View',
    shortDescription:
      'Expansive multi-zone family living crafted as a true home away from home—combining generous sleeping quarters with an airy lounge nook.',
    amenities: [
      'High-Speed Wi-Fi',
      'Dual-Zone Air Conditioning',
      '24/7 Room Service',
      '55" Smart TV + Family Channels',
      'En-suite Tub & Shower',
      'Private Lounge & Minibar',
    ],
    photos: [
      {
        id: 'fs-1',
        url: IMAGES.bdTwinCrimsonRoom,
        alt: 'Family Suite spacious multi-bed sleeping arrangement',
        caption: 'Family Suite — Dual Comfort Sleeping Quarters',
      },
      {
        id: 'fs-2',
        url: IMAGES.bdBanquetHall,
        alt: 'Family banquet and breakfast buffet dining hall',
        caption: 'Family Dining & Weekend Buffet Access',
      },
    ],
  },
  {
    id: 'honeymoon-suite',
    name: 'Honeymoon Suite',
    category: 'Couple',
    ratePerNight: 6000,
    capacityLabel: '2 Adults',
    maxAdults: 2,
    maxChildren: 0,
    bedConfig: '1 King Bed + Romantic Lounge',
    sizeSqFt: 515,
    sizeSqM: 48,
    viewLabel: 'Panoramic Sylhet Skyline View',
    shortDescription:
      'Adorned with crimson silk skirts, fresh rose petals, and a private window-side tea table overlooking Sylhet’s lush horizon.',
    amenities: [
      'Complimentary Rose & Floral Styling',
      'Private Candlelit Tea for Two',
      '24/7 Room Service',
      '55" 4K Smart TV',
      'En-suite Soaking Bath',
      'Late Check-out Privilege',
    ],
    photos: [
      {
        id: 'hs-1',
        url: IMAGES.heroSkylineSuite,
        alt: 'Honeymoon Suite with crimson rose petals and Sylhet skyline view',
        caption: 'Honeymoon Suite — Rose Petal Styling & Skyline Vista',
      },
      {
        id: 'hs-2',
        url: IMAGES.bdLoveSuite,
        alt: 'Candlelit anniversary dining table inside honeymoon suite',
        caption: 'Candlelit Dinner & Tea Service for Two',
      },
    ],
  },
  {
    id: 'royal-executive-suite',
    name: 'Royal Executive Suite',
    category: 'Executive',
    ratePerNight: 7500,
    capacityLabel: '3 Adults',
    maxAdults: 3,
    maxChildren: 2,
    bedConfig: '1 Emperor King Bed + Private Parlor',
    sizeSqFt: 820,
    sizeSqM: 76,
    viewLabel: 'Corner Panoramic Vista',
    shortDescription:
      'Our flagship Sylhet residence featuring carved walnut lattice paneling, chandelier warmth, a private dining parlor for two, and VIP concierge care.',
    amenities: [
      'Dedicated Fiber Wi-Fi',
      'Smart Climate Control',
      '24/7 Butler & Room Service',
      '65" OLED Smart TV',
      'Marble Soaking Tub & Rain Shower',
      'Private Executive Study & Dining',
    ],
    photos: [
      {
        id: 'res-1',
        url: IMAGES.bdLoveSuite,
        alt: 'Royal Executive Suite carved wood paneling and window dining parlor',
        caption: 'Royal Executive Suite — Flagship Residence & Private Dining',
      },
      {
        id: 'res-2',
        url: IMAGES.heroSkylineSuite,
        alt: 'Royal Executive Suite panoramic Sylhet horizon',
        caption: 'Corner Panoramic Vista & Lounge Chairs',
      },
    ],
  },
];

export const PHOTO_FACILITIES: FacilityItem[] = [
  {
    id: 'fac-restaurants',
    title: 'Restaurants',
    availability: '6:30 AM – 11:30 PM',
    description:
      'Savor multi-cuisine Bangladeshi, Sylheti Shatkora, Mughlai, and Continental dishes prepared fresh by our culinary team.',
    iconKey: 'concierge',
    photo: {
      id: 'fac-p-1',
      url: IMAGES.bdBanquetHall,
      alt: 'The Grand Mafi specialty dining and banquet restaurant',
      caption: 'The Mafi Crown Restaurant & Dining Hall',
    },
  },
  {
    id: 'fac-lounge',
    title: 'Skyline Lounge & Tea Bar',
    availability: '8:00 AM – 11:00 PM',
    description:
      'A welcoming atmosphere serving Srimangal single-estate teas, specialty espresso, mocktails, and light evening fare.',
    iconKey: 'support',
    photo: {
      id: 'fac-p-2',
      url: IMAGES.fineRestaurant,
      alt: 'Warm evening lounge bar and tea conservatory at The Grand Mafi',
      caption: 'Mirabazar Lounge & Tea Conservatory',
    },
  },
  {
    id: 'fac-pool',
    title: 'Swimming Pool',
    availability: '7:00 AM – 9:00 PM',
    description:
      'For relaxation and recreation of our guests, enjoy our serene open-sky rooftop swimming pool overlooking Sylhet city.',
    iconKey: 'power',
    photo: {
      id: 'fac-p-3',
      url: IMAGES.facilityPool,
      alt: 'Open-sky rooftop swimming pool overlooking Sylhet skyline',
      caption: 'Open-Sky Rooftop Swimming Pool',
    },
  },
  {
    id: 'fac-gym',
    title: 'Gym',
    availability: '6:00 AM – 10:00 PM',
    description:
      'Maintain your daily fitness routine in our sunlit panoramic gymnasium equipped with modern cardio and strength stations.',
    iconKey: 'wifi',
    photo: {
      id: 'fac-p-4',
      url: IMAGES.facilityGym,
      alt: 'Modern fitness gymnasium with city skyline windows',
      caption: 'Panoramic Fitness Gymnasium',
    },
  },
  {
    id: 'fac-salon',
    title: 'Beauty & Bridal Salon',
    availability: '10:00 AM – 9:00 PM',
    description:
      'Dedicated grooming, haircare, and bridal makeover salon crafted for wedding guests, executives, and family stays.',
    iconKey: 'security',
    photo: {
      id: 'fac-p-5',
      url: IMAGES.facilitySalon,
      alt: 'Luxury beauty and bridal grooming salon with amber ceiling lighting',
      caption: 'Beauty & Bridal Grooming Salon',
    },
  },
  {
    id: 'fac-banquet',
    title: 'Banquet & Events',
    availability: 'Up to 650 Guests',
    description:
      'Our pillar-free Royal Ballroom and Executive Boardrooms provide the ideal setting for weddings, receptions, and summits.',
    iconKey: 'parking',
    photo: {
      id: 'fac-p-6',
      url: IMAGES.bdWeddingStage,
      alt: 'The Grand Mafi Royal Ballroom ready for banquets and events',
      caption: 'The Grand Mafi Royal Banquet Hall',
    },
  },
];

export const DINING_ITEMS: DiningItem[] = [
  {
    id: 'saffron-grand-dining',
    name: 'The Mafi Crown Banquet & Dining Hall',
    subtitle: 'All-Day Bangladeshi Heritage, Mughlai & Continental Dining',
    timings: '6:30 AM – 11:30 PM Daily',
    cuisineStyle: 'Sylheti Royal · Mughlai · Continental',
    pricePerGuest: 1450,
    description:
      'Beneath geometric lattice ceiling medallions and crimson-and-gold drapery, enjoy authentic Sylheti Shatkora beef, traditional Kacchi Biryani, live kebab platters, and continental mains.',
    highlights: [
      'Complimentary Artisan Buffet Breakfast (6:30 AM – 10:30 AM)',
      'Traditional Sylheti Feast & Royal Buffet Spreads',
      'Dedicated Family & Executive Private Dining Tables',
    ],
    photos: [
      {
        id: 'din-1',
        url: IMAGES.bdBanquetHall,
        alt: 'The Mafi Crown Dining Hall crimson and gold banquet setup',
        caption: 'The Mafi Crown Dining Hall — Crimson & Gold Banquet Seating',
      },
      {
        id: 'din-2',
        url: IMAGES.fineRestaurant,
        alt: 'Intimate evening dining tables and brass chandelier ambiance',
        caption: 'Evening À La Carte & Candlelit Table Service',
      },
    ],
  },
  {
    id: 'espresso-tea-parlor',
    name: 'Mirabazar Lounge & Tea Conservatory',
    subtitle: 'Srimangal Single-Estate Tea, Espresso & Pastry Salon',
    timings: '8:00 AM – 11:00 PM Daily',
    cuisineStyle: 'Sylhet Estate Teas · Pastries · Light Fare',
    pricePerGuest: 750,
    description:
      'Featuring hand-picked Srimangal estate teas, specialty espresso, savory snacks, and plated desserts in an inviting lounge designed for warm hospitality and quiet meetings.',
    highlights: [
      'Curated Srimangal Seven-Layer & Single-Estate Teas',
      'Quiet Business Seating with Enterprise Wi-Fi',
      '24-Hour In-Room Beverage & Pastry Delivery',
    ],
    photos: [
      {
        id: 'din-3',
        url: IMAGES.fineRestaurant,
        alt: 'Warm evening lounge bar and tea conservatory',
        caption: 'Warm Amber Lounge & Evening Refreshments',
      },
      {
        id: 'din-4',
        url: IMAGES.bdBanquetHall,
        alt: 'Bright daytime dining hall seating for family tea gatherings',
        caption: 'Daylight Tea & Family Gathering Salon',
      },
    ],
  },
];

export const EVENT_VENUES: EventVenueItem[] = [
  {
    id: 'royal-wedding-banquet',
    kind: 'wedding',
    headline: 'A Wedding Venue Beyond the Ordinary',
    name: 'The Grand Mafi Royal Ballroom',
    tagline: 'Biye, Akht, Walima & Gala Receptions',
    capacityRange: '150 – 650 Guests',
    areaSqFt: 8400,
    startingRate: 85000,
    description:
      'Adorned with cascading crystal chandeliers, crimson-and-gold banquet seating, and carved ceiling medallions, our Royal Ballroom transforms seamlessly for traditional Bangladeshi weddings, Akht ceremonies, and Walima feasts.',
    inclusions: [
      'Custom Floral Stage & Chandelier Lighting Choreography',
      'Dedicated Bridal & Groom Preparation Suites',
      'Bespoke Royal Sylheti Kacchi & Mughlai Banquet Menus',
      'Valet Parking & Dedicated Event Concierge Team',
    ],
    photos: [
      {
        id: 'wed-1',
        url: IMAGES.bdWeddingStage,
        alt: 'Grand Bangladeshi wedding floral stage with crystal chandeliers',
        caption: 'The Grand Mafi Royal Ballroom — Floral Stage & Chandeliers',
      },
      {
        id: 'wed-2',
        url: IMAGES.bdBanquetHall,
        alt: 'Crimson and gold banquet seating arranged for Walima dining',
        caption: 'Royal Crimson & Gold Walima Banquet Arrangement',
      },
      {
        id: 'wed-3',
        url: IMAGES.bdLoveSuite,
        alt: 'Bridal and honeymoon preparation suite with rose petals',
        caption: 'Complimentary Bridal & Honeymoon Suite Access',
      },
    ],
  },
  {
    id: 'executive-boardroom',
    kind: 'corporate',
    headline: 'Every Corporate Meeting Deserves the Right Setting',
    name: 'The Mirabazar Executive Boardroom & Summit Suite',
    tagline: 'Board Meetings, Seminars & Diplomatic Briefings',
    capacityRange: '12 – 120 Delegates',
    areaSqFt: 2200,
    startingRate: 18000,
    description:
      'Acoustically insulated walnut paneling, ergonomic leather chairs, dual-fiber redundancy, and seamless 4K projection ensure corporate conferences, NGO workshops, and leadership briefings run smoothly.',
    inclusions: [
      '75" 4K Interactive Display & Wireless Presentation Hub',
      'Conference Audio Array & Dedicated IT Support',
      'Mid-Morning Espresso Breaks & Working Executive Lunch',
      'Preferential Corporate Room Block Rates',
    ],
    photos: [
      {
        id: 'corp-1',
        url: IMAGES.corporateBoardroom,
        alt: 'Executive Boardroom with walnut table and leather seating',
        caption: 'The Mirabazar Executive Boardroom — Strategy Layout',
      },
      {
        id: 'corp-2',
        url: IMAGES.bdBanquetHall,
        alt: 'Large conference seminar and corporate dinner hall',
        caption: 'Full Banquet Seminar & Corporate Gala Configuration',
      },
      {
        id: 'corp-3',
        url: IMAGES.bdTwinCrimsonRoom,
        alt: 'Executive delegate accommodation rooms',
        caption: 'Delegate Room Block Accommodation',
      },
    ],
  },
];

export const MARRIAGE_LOVE_EVENTS: CelebrationEventItem[] = [
  {
    id: 'celebration-wedding-walima',
    category: 'Wedding & Akht',
    title: 'Royal Biye, Akht & Walima Receptions',
    tagline: 'Grand Banquet Hospitality for 150 to 650 Guests',
    capacityLabel: '150 – 650 Guests',
    startingRate: 85000,
    bookingType: 'event',
    linkedBookingId: 'royal-wedding-banquet',
    description:
      'Honor cherished Bangladeshi wedding traditions with bespoke red-and-gold stage florals, crystal chandelier lighting, dedicated bridal rooms, and authentic Sylheti Kacchi and roast banquet feasts.',
    highlights: [
      'Full Floral Stage, Gate & Walkway Lighting Decor',
      'Dedicated Bridal Resting & Makeup Suite Included',
      'Authentic Sylheti & Mughlai Chef Banquet Catering',
      'Valet Arrival Coordination for Groom & Guest Motorcades',
    ],
    photos: [
      {
        id: 'ml-wed-1',
        url: IMAGES.bdWeddingStage,
        alt: 'Bangladeshi royal wedding stage with crimson roses and golden chandeliers',
        caption: 'Royal Wedding Stage & Chandelier Illumination',
      },
      {
        id: 'ml-wed-2',
        url: IMAGES.bdBanquetHall,
        alt: 'Crimson and gold banquet dining arrangement for wedding guests',
        caption: 'Crimson & Gold Walima Dining Hall',
      },
    ],
  },
  {
    id: 'celebration-mehedi-holud',
    category: 'Mehedi & Holud',
    title: 'Vibrant Mehedi Nights & Gaye Holud Galas',
    tagline: 'Marigold Garlands, Acoustic Sound & Festive Seating',
    capacityLabel: '80 – 300 Guests',
    startingRate: 55000,
    bookingType: 'event',
    linkedBookingId: 'royal-wedding-banquet',
    description:
      'Celebrate joyful Mehedi and Holud evenings in an indoor climate-controlled hall adorned with marigold garlands, colorful stage seating, live music acoustics, and traditional Bengali pitha & cha stations.',
    highlights: [
      'Custom Marigold & Crimson Floral Swing / Stage Backdrop',
      'Indoor Sound System & Warm Festive Uplighting',
      'Live Jhalmuri, Fuchka & Srimangal Tea Counters',
      'Family Photography Lounge & Guest Valet Care',
    ],
    photos: [
      {
        id: 'ml-holud-1',
        url: IMAGES.bdMehediLounge,
        alt: 'Festive Bangladeshi Mehedi and Holud floral swing pavilion with brass lanterns',
        caption: 'Marigold & Crimson Mehedi Floral Pavilion',
      },
      {
        id: 'ml-holud-2',
        url: IMAGES.bdBanquetHall,
        alt: 'Festive dining tables for Mehedi night family buffet',
        caption: 'Indoor Climate-Controlled Banquet Seating',
      },
    ],
  },
  {
    id: 'celebration-love-anniversary',
    category: 'Love & Anniversary',
    title: 'Honeymoon, Love & Anniversary Suites',
    tagline: 'Rose-Petal Suite Styling & Candlelit Dinner for Two',
    capacityLabel: '2 Adults (Private Suite)',
    startingRate: 6000,
    bookingType: 'room',
    linkedBookingId: 'honeymoon-suite',
    description:
      'Surprise your partner with an intimate romantic stay in our Honeymoon or Royal Executive Suite—styled with fresh red rose petals, warm candlelight, celebration cake, and private window-side tea & dinner service.',
    highlights: [
      'Fresh Red Rose Petal Bed & Suite Floral Arrangement',
      'Private Candlelit Tea, Cake & Plated Dinner for Two',
      'Complimentary Morning Breakfast Served in Suite',
      'Extended Late Check-out Until 3:00 PM',
    ],
    photos: [
      {
        id: 'ml-love-1',
        url: IMAGES.bdLoveSuite,
        alt: 'Romantic Bangladeshi couple suite decorated with red rose petals and candles',
        caption: 'Rose-Petal Couple Suite & Candlelit Table for Two',
      },
      {
        id: 'ml-love-2',
        url: IMAGES.heroSkylineSuite,
        alt: 'Panoramic Sylhet skyline honeymoon bedroom',
        caption: 'Honeymoon Suite — Panoramic Sylhet Vista',
      },
    ],
  },
  {
    id: 'celebration-birthday-milestone',
    category: 'Birthday & Gala',
    title: 'Birthday Parties, Proposals & Couple Dinners',
    tagline: 'Celebrate Moments, Create Memories with Family & Loved Ones',
    capacityLabel: '10 – 150 Guests',
    startingRate: 24000,
    bookingType: 'event',
    linkedBookingId: 'royal-wedding-banquet',
    description:
      'Host unforgettable milestone birthdays, surprise engagement dinners, or golden anniversary family gatherings with curated theme drapes, custom cakes, and attentive table service.',
    highlights: [
      'Custom Balloon, Floral & Crimson-Gold Table Styling',
      'Chef-Crafted Celebration Cake & Mocktail Bar',
      'Flexible Buffet or Plated Family Menu Packages',
      'Private Photo Backdrop & Dedicated Host Staff',
    ],
    photos: [
      {
        id: 'ml-bday-1',
        url: IMAGES.bdBanquetHall,
        alt: 'Private family celebration and birthday banquet hall',
        caption: 'Private Family Milestone & Birthday Banquet Setup',
      },
      {
        id: 'ml-bday-2',
        url: IMAGES.bdLoveSuite,
        alt: 'Intimate candlelit table and celebration pastries',
        caption: 'Intimate Surprise Dinner & Pastry Presentation',
      },
    ],
  },
];

export const FACILITY_ITEMS: FacilityItem[] = [
  {
    id: 'front-desk',
    title: '24-Hour Reception & Concierge',
    availability: 'Open 24/7',
    description:
      'Bilingual front-desk specialists welcoming every arrival day and night with warm hospitality, express check-in, and Sylhet travel guidance.',
    iconKey: 'concierge',
  },
  {
    id: 'airport-pickup',
    title: 'Airport & Station Pickup',
    availability: 'On Request · 25 Mins to Osmani Airport',
    description:
      'Chauffeur-driven sedans and executive SUVs coordinated seamlessly from Osmani International Airport and Sylhet Railway Station.',
    iconKey: 'airport',
  },
  {
    id: 'luggage-care',
    title: 'Express Luggage & Bell Care',
    availability: 'Complimentary 24/7',
    description:
      'Secure early-arrival and late-departure luggage vaulting with attentive bell service straight to your suite.',
    iconKey: 'luggage',
  },
  {
    id: 'guest-support',
    title: 'Family & Corporate Care Desk',
    availability: 'Dedicated Liaison',
    description:
      'Customized baby cribs, doctor-on-call coordination, laundry pressing, and corporate invoicing handled under one roof.',
    iconKey: 'support',
  },
  {
    id: 'parking',
    title: 'Valet & Covered Parking',
    availability: 'Complimentary for Guests',
    description:
      'Monitored basement and portico valet parking accommodating personal vehicles and wedding motorcades safely.',
    iconKey: 'parking',
  },
  {
    id: 'power-backup',
    title: 'Uninterrupted Power & Climate',
    availability: '100% Automated Backup',
    description:
      'Dual silent industrial generators guarantee seamless air conditioning, elevators, and lighting without interruption.',
    iconKey: 'power',
  },
  {
    id: 'security',
    title: 'Round-the-Clock Security',
    availability: '24/7 CCTV & Keycard Access',
    description:
      'Electronic RFID suite locks, floor-restricted elevator access, and trained hospitality security personnel.',
    iconKey: 'security',
  },
  {
    id: 'wifi',
    title: 'Enterprise Dual-Fiber Wi-Fi',
    availability: 'Complimentary High-Speed',
    description:
      'Dedicated high-throughput wireless coverage across every guest suite, restaurant lounge, and conference room.',
    iconKey: 'wifi',
  },
];

export const OFFER_ITEMS: OfferItem[] = [
  {
    id: 'sylhet-couple-retreat',
    title: 'Sylhet Serenity Couple Getaway',
    categoryLabel: 'Couple Escape',
    validity: 'Valid Year-Round · Save 15%',
    discountPercent: 15,
    targetRoomId: 'premium-couple',
    description:
      'Designed for weekend retreats and anniversaries—enjoy 15% savings on our Premium Couple Suite with complimentary morning breakfast and late 2:00 PM check-out.',
    perks: [
      '15% Privilege on Premium Couple Suite Rate',
      'Complimentary Buffet Breakfast for Two',
      'Srimangal Welcome Tea & Seasonal Fruit Basket',
    ],
    photo: {
      id: 'off-1',
      url: IMAGES.heroSkylineSuite,
      alt: 'Romantic Couple Suite styled for Sylhet Serenity Getaway',
      caption: 'Sylhet Serenity Couple Getaway',
    },
  },
  {
    id: 'family-homecoming-package',
    title: 'Home Away From Home Family Package',
    categoryLabel: 'Family Stay',
    validity: '2+ Nights Recommended · Save 18%',
    discountPercent: 18,
    targetRoomId: 'family-suite',
    description:
      'Reconnect with loved ones in Sylhet with generous savings on our 580 sq ft Family Suite, complimentary kids dining perks, and priority airport pickup coordination.',
    perks: [
      '18% Savings on Family Suite Bookings',
      'Complimentary Breakfast for Up to 4 Guests',
      '20% Dining Privilege at The Mafi Crown',
    ],
    photo: {
      id: 'off-2',
      url: IMAGES.bdTwinCrimsonRoom,
      alt: 'Spacious Family Suite for multi-guest stays',
      caption: 'Home Away From Home Family Package',
    },
  },
  {
    id: 'executive-corporate-privilege',
    title: 'Executive Business & Boardroom Privilege',
    categoryLabel: 'Corporate Travel',
    validity: 'Weekdays & Long Stays · Save 20%',
    discountPercent: 20,
    targetRoomId: 'royal-executive-suite',
    description:
      'Tailored for visiting directors and corporate teams—pair a Royal Executive Suite or Twin Room with complimentary garment pressing and priority boardroom hours.',
    perks: [
      '20% Corporate Rate on Executive & Twin Stays',
      '2 Hours Complimentary Boardroom Access',
      'Express Laundry Pressing (2 Pieces Daily)',
    ],
    photo: {
      id: 'off-3',
      url: IMAGES.corporateBoardroom,
      alt: 'Executive corporate boardroom and hospitality privilege',
      caption: 'Executive Business & Boardroom Privilege',
    },
  },
  {
    id: 'royal-wedding-early-privilege',
    title: 'Grand Wedding Early-Booking Privilege',
    categoryLabel: 'Weddings & Banquets',
    validity: 'Advance 45-Day Booking · Save 12%',
    discountPercent: 12,
    description:
      'Reserve The Grand Mafi Royal Ballroom at least 45 days ahead to receive 12% savings on hall rental plus a complimentary honeymoon night in the Royal Executive Suite.',
    perks: [
      '12% Savings on Ballroom Venue Package',
      'Complimentary Bridal Suite & Honeymoon Night',
      'Custom Stage Lighting Consultation Included',
    ],
    photo: {
      id: 'off-4',
      url: IMAGES.bdWeddingStage,
      alt: 'Royal Ballroom set for an evening wedding celebration',
      caption: 'Grand Wedding Early-Booking Privilege',
    },
  },
];

export const BOOKING_ADDONS: BookingAddon[] = [
  {
    id: 'addon-airport',
    label: 'Osmani Airport Chauffeur Pickup',
    description: 'Private AC sedan meet-and-greet directly to Mirabazar',
    price: 1200,
  },
  {
    id: 'addon-breakfast',
    label: 'Gourmet Buffet Breakfast',
    description: 'Full Sylheti & Continental morning spread per night',
    price: 550,
    perNight: true,
  },
  {
    id: 'addon-late-checkout',
    label: 'Extended Late Check-out (4:00 PM)',
    description: 'Unwind longer with four additional suite hours',
    price: 900,
  },
  {
    id: 'addon-floral',
    label: 'Celebration Rose & Anniversary Decor',
    description: 'Fresh crimson rose petals, candles, and celebration pastry platter',
    price: 1800,
  },
];

export const GUEST_REVIEWS_DATA: GuestReviewItem[] = [
  {
    id: 'rev-uk-1',
    guestName: 'Dr. Tariq & Sarah Rahman',
    origin: 'London, United Kingdom',
    originGroup: 'international',
    stayContext: 'Royal Suite · Family Visit',
    rating: 5,
    stayMonth: 'November 2026',
    comment:
      'Every time we fly from Heathrow to Sylhet, The Grand Mafi feels like a true home away from home. The Mirabazar reception team arranged our Osmani Airport pickup seamlessly, and the skyline suite was spotless.',
  },
  {
    id: 'rev-bd-1',
    guestName: 'Nusrat Jahan & Farhan Chowdhury',
    origin: 'Gulshan, Dhaka',
    originGroup: 'bangladeshi',
    stayContext: 'Grand Suite & Wedding Banquet',
    rating: 5,
    stayMonth: 'October 2026',
    comment:
      'We hosted our sister’s Akht and Mehedi reception here with over 400 guests. The floral pavilion, Sylheti kacchi dinner, and bridal salon support exceeded every expectation from start to finish.',
  },
  {
    id: 'rev-ca-1',
    guestName: 'Daniel & Claire Henderson',
    origin: 'Toronto, Canada',
    originGroup: 'international',
    stayContext: 'Honeymoon Suite · Tea Estate Tour',
    rating: 5,
    stayMonth: 'September 2026',
    comment:
      'Visiting Sylhet’s tea valleys was unforgettable, and coming back each evening to warm hospitality, quiet comfort, and delicious buffet breakfasts made our trip extraordinary.',
  },
  {
    id: 'rev-bd-2',
    guestName: 'Engr. Mahbubul Alam',
    origin: 'Banani, Dhaka',
    originGroup: 'bangladeshi',
    stayContext: 'Executive Deluxe · Business Stay',
    rating: 5,
    stayMonth: 'November 2026',
    comment:
      'Best business hotel in central Mirabazar. High-speed Wi-Fi, calm workspace, attentive 24/7 room service, and very easy access to Zindabazar and corporate offices.',
  },
  {
    id: 'rev-jp-1',
    guestName: 'Kenji Takahashi',
    origin: 'Tokyo, Japan',
    originGroup: 'international',
    stayContext: 'Executive Deluxe · Corporate Summit',
    rating: 5,
    stayMonth: 'August 2026',
    comment:
      'Remarkably warm Bangladeshi hospitality paired with crisp international standards. The rooftop pool at sunset and silent air-conditioned rooms made my work week in Sylhet effortless.',
  },
  {
    id: 'rev-bd-3',
    guestName: 'Tasnim & Rafiqul Islam',
    origin: 'Chattogram, Bangladesh',
    originGroup: 'bangladeshi',
    stayContext: 'Deluxe Couple · Anniversary',
    rating: 5,
    stayMonth: 'October 2026',
    comment:
      'Booked the couple celebration package for our anniversary—the rose-petal suite decor, candlelit dinner, and courteous late check-out made us feel truly valued.',
  },
];

export function formatBDT(amount: number): string {
  return `৳${amount.toLocaleString('en-US')}`;
}
