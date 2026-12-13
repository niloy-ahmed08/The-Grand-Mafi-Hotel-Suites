export type NavSection =
  | 'home'
  | 'rooms'
  | 'dining-meetings'
  | 'marriage-love'
  | 'reception-offers'
  | 'contact';

export interface PhotoAsset {
  id: string;
  url: string;
  alt: string;
  caption: string;
  objectPosition?: string;
}

export type RoomCategory =
  | 'All'
  | 'Single'
  | 'Couple'
  | 'Twin'
  | 'Family'
  | 'Executive';

export interface RoomItem {
  id: string;
  name: string;
  category: Exclude<RoomCategory, 'All'>;
  ratePerNight: number;
  capacityLabel: string;
  maxAdults: number;
  maxChildren: number;
  bedConfig: string;
  sizeSqFt: number;
  sizeSqM: number;
  viewLabel: string;
  shortDescription: string;
  amenities: string[];
  photos: PhotoAsset[];
}

export interface DiningItem {
  id: string;
  name: string;
  subtitle: string;
  timings: string;
  cuisineStyle: string;
  pricePerGuest: number;
  description: string;
  highlights: string[];
  photos: PhotoAsset[];
}

export interface EventVenueItem {
  id: string;
  kind: 'wedding' | 'corporate';
  headline: string;
  name: string;
  tagline: string;
  capacityRange: string;
  areaSqFt: number;
  startingRate: number;
  description: string;
  inclusions: string[];
  photos: PhotoAsset[];
}

export interface CelebrationEventItem {
  id: string;
  category: 'Wedding & Akht' | 'Mehedi & Holud' | 'Love & Anniversary' | 'Birthday & Gala';
  title: string;
  tagline: string;
  capacityLabel: string;
  startingRate: number;
  bookingType: 'event' | 'room';
  linkedBookingId: string;
  description: string;
  highlights: string[];
  photos: PhotoAsset[];
}

export interface FacilityItem {
  id: string;
  title: string;
  availability: string;
  description: string;
  photo?: PhotoAsset;
  iconKey:
    | 'concierge'
    | 'airport'
    | 'luggage'
    | 'support'
    | 'parking'
    | 'power'
    | 'security'
    | 'wifi';
}

export interface OfferItem {
  id: string;
  title: string;
  categoryLabel: string;
  validity: string;
  discountPercent: number;
  packagePrice?: number;
  targetRoomId?: string;
  description: string;
  perks: string[];
  photo: PhotoAsset;
}

export interface HeroSlide {
  id: string;
  kicker: string;
  headline: string;
  subheadline: string;
  primaryCtaLabel: string;
  targetSection: NavSection;
  image: PhotoAsset;
}

export interface BookingAddon {
  id: string;
  label: string;
  description: string;
  price: number;
  perNight?: boolean;
}

export type BookingCategoryType = 'room' | 'dining' | 'event' | 'offer';

export interface BookingFormState {
  categoryType: BookingCategoryType;
  selectedItemId: string;
  appliedOfferId: string | null;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  selectedAddonIds: string[];
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  specialRequests: string;
}

export interface BookingConfirmation {
  referenceCode: string;
  createdAt: string;
  itemTitle: string;
  categoryType: BookingCategoryType;
  appliedOfferTitle?: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: number;
  children: number;
  baseRateTotal: number;
  discountAmount: number;
  addonsTotal: number;
  serviceCharge: number;
  grandTotal: number;
  addonLabels: string[];
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  specialRequests: string;
}

export interface ContactFormState {
  fullName: string;
  phone: string;
  email: string;
  department: 'Reservations' | 'Weddings & Events' | 'Corporate Meetings' | 'Concierge';
  message: string;
}

export type ReviewOriginGroup = 'international' | 'bangladeshi';

export interface GuestReviewItem {
  id: string;
  guestName: string;
  origin: string;
  originGroup: ReviewOriginGroup;
  stayContext: string;
  rating: number;
  stayMonth: string;
  comment: string;
}
