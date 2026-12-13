import { useEffect, useState } from 'react';
import { AvailabilityBarSection } from './components/AvailabilityBarSection';
import { BookingModal } from './components/BookingModal';
import { ContactSection } from './components/ContactSection';
import { DiningAndMeetingsSection } from './components/DiningAndMeetingsSection';
import { Footer } from './components/Footer';
import { FloatingContactMenu } from './components/FloatingContactMenu';
import { GuestReviewsSection } from './components/GuestReviewsSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HotelTourShowcase } from './components/HotelTourShowcase';
import { ImageLightbox } from './components/ImageLightbox';
import { MarriageAndLoveSection } from './components/MarriageAndLoveSection';
import { ReceptionAndOffersSection } from './components/ReceptionAndOffersSection';
import { RoomsAndSuitesSection } from './components/RoomsAndSuitesSection';
import { DINING_ITEMS, EVENT_VENUES, OFFER_ITEMS, ROOMS_DATA } from './data/hotelData';
import {
  BookingCategoryType,
  BookingFormState,
  CelebrationEventItem,
  DiningItem,
  EventVenueItem,
  NavSection,
  OfferItem,
  PhotoAsset,
  RoomItem,
} from './types/hotel';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('home');

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingInitialState, setBookingInitialState] = useState<Partial<BookingFormState>>({});

  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean;
    photos: PhotoAsset[];
    initialIndex: number;
    title: string;
  }>({
    isOpen: false,
    photos: [],
    initialIndex: 0,
    title: '',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSection]);

  const handleNavigate = (section: NavSection) => {
    setActiveSection(section);
  };

  const openLightbox = (photos: PhotoAsset[], initialIndex: number, title: string) => {
    setLightboxState({
      isOpen: true,
      photos,
      initialIndex,
      title,
    });
  };

  const openBookingGeneric = () => {
    setBookingInitialState({
      categoryType: 'room',
      selectedItemId: ROOMS_DATA[1].id,
      appliedOfferId: null,
    });
    setBookingOpen(true);
  };

  const handleQuickAvailability = (params: {
    checkIn: string;
    checkOut: string;
    guests: number;
    categoryType: BookingCategoryType;
  }) => {
    let defaultId = ROOMS_DATA[1].id;
    if (params.categoryType === 'dining') defaultId = DINING_ITEMS[0].id;
    if (params.categoryType === 'event') defaultId = EVENT_VENUES[0].id;
    if (params.categoryType === 'offer') defaultId = OFFER_ITEMS[0].id;

    setBookingInitialState({
      categoryType: params.categoryType,
      selectedItemId: defaultId,
      appliedOfferId: params.categoryType === 'offer' ? defaultId : null,
      checkIn: params.checkIn,
      checkOut: params.checkOut,
      adults: params.guests,
      children: 0,
    });
    setBookingOpen(true);
  };

  const handleBookRoom = (room: RoomItem) => {
    setBookingInitialState({
      categoryType: 'room',
      selectedItemId: room.id,
      appliedOfferId: null,
      adults: Math.min(2, room.maxAdults),
    });
    setBookingOpen(true);
  };

  const handleBookDining = (dining: DiningItem) => {
    setBookingInitialState({
      categoryType: 'dining',
      selectedItemId: dining.id,
      appliedOfferId: null,
      adults: 2,
    });
    setBookingOpen(true);
  };

  const handleBookEvent = (venue: EventVenueItem) => {
    setBookingInitialState({
      categoryType: 'event',
      selectedItemId: venue.id,
      appliedOfferId: null,
      adults: 10,
    });
    setBookingOpen(true);
  };

  const handleBookCelebration = (celebration: CelebrationEventItem) => {
    setBookingInitialState({
      categoryType: celebration.bookingType,
      selectedItemId: celebration.linkedBookingId,
      appliedOfferId: null,
      adults: celebration.bookingType === 'room' ? 2 : 10,
      selectedAddonIds: celebration.bookingType === 'room' ? ['addon-floral'] : [],
    });
    setBookingOpen(true);
  };

  const handleBookOffer = (offer: OfferItem) => {
    if (offer.targetRoomId) {
      setBookingInitialState({
        categoryType: 'room',
        selectedItemId: offer.targetRoomId,
        appliedOfferId: offer.id,
        adults: 2,
      });
    } else {
      setBookingInitialState({
        categoryType: 'offer',
        selectedItemId: offer.id,
        appliedOfferId: offer.id,
        adults: 10,
      });
    }
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#12100E] overflow-x-hidden">
      <Header
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenBooking={openBookingGeneric}
      />

      <main className="flex-1">
        {activeSection === 'home' && (
          <>
            <HeroSection />
            <HotelTourShowcase onNavigate={handleNavigate} />
            <AvailabilityBarSection
              onNavigate={handleNavigate}
              onQuickCheckAvailability={handleQuickAvailability}
            />
            <RoomsAndSuitesSection
              isPreview
              onViewAll={() => handleNavigate('rooms')}
              onBookRoom={handleBookRoom}
              onOpenLightbox={openLightbox}
            />
            <MarriageAndLoveSection
              isPreview
              onViewAll={() => handleNavigate('marriage-love')}
              onBookCelebration={handleBookCelebration}
              onOpenLightbox={openLightbox}
            />
            <DiningAndMeetingsSection
              isPreview
              onViewAll={() => handleNavigate('dining-meetings')}
              onBookDining={handleBookDining}
              onBookEvent={handleBookEvent}
              onOpenLightbox={openLightbox}
            />
            <ReceptionAndOffersSection
              isPreview
              onViewAll={() => handleNavigate('reception-offers')}
              onBookOffer={handleBookOffer}
              onOpenLightbox={openLightbox}
            />
            <GuestReviewsSection />
            <ContactSection
              isPreview
              onViewFullContact={() => handleNavigate('contact')}
            />
          </>
        )}

        {activeSection === 'rooms' && (
          <RoomsAndSuitesSection
            onBookRoom={handleBookRoom}
            onOpenLightbox={openLightbox}
          />
        )}

        {activeSection === 'marriage-love' && (
          <MarriageAndLoveSection
            onBookCelebration={handleBookCelebration}
            onOpenLightbox={openLightbox}
          />
        )}

        {activeSection === 'dining-meetings' && (
          <DiningAndMeetingsSection
            onBookDining={handleBookDining}
            onBookEvent={handleBookEvent}
            onOpenLightbox={openLightbox}
          />
        )}

        {activeSection === 'reception-offers' && (
          <ReceptionAndOffersSection
            onBookOffer={handleBookOffer}
            onOpenLightbox={openLightbox}
          />
        )}

        {activeSection === 'contact' && <ContactSection />}
      </main>

      <Footer onNavigate={handleNavigate} onOpenBooking={openBookingGeneric} />

      <BookingModal
        isOpen={bookingOpen}
        initialState={bookingInitialState}
        onClose={() => setBookingOpen(false)}
      />

      <ImageLightbox
        isOpen={lightboxState.isOpen}
        photos={lightboxState.photos}
        initialIndex={lightboxState.initialIndex}
        title={lightboxState.title}
        onClose={() => setLightboxState((prev) => ({ ...prev, isOpen: false }))}
      />

      <FloatingContactMenu />
    </div>
  );
}
