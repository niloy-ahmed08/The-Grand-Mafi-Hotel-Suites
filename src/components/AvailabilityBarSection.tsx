import React, { useState } from 'react';
import { Calendar, Users } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';
import { BookingCategoryType, NavSection } from '../types/hotel';

interface AvailabilityBarSectionProps {
  onNavigate: (section: NavSection) => void;
  onQuickCheckAvailability: (params: {
    checkIn: string;
    checkOut: string;
    guests: number;
    categoryType: BookingCategoryType;
  }) => void;
}

function getDefaultDates() {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const dayAfter = new Date(today);
  dayAfter.setDate(today.getDate() + 2);
  return {
    checkIn: tomorrow.toISOString().split('T')[0],
    checkOut: dayAfter.toISOString().split('T')[0],
  };
}

export const AvailabilityBarSection: React.FC<AvailabilityBarSectionProps> = ({
  onNavigate,
  onQuickCheckAvailability,
}) => {
  const defaults = getDefaultDates();
  const [checkIn, setCheckIn] = useState(defaults.checkIn);
  const [checkOut, setCheckOut] = useState(defaults.checkOut);
  const [guests, setGuests] = useState(2);
  const [categoryType, setCategoryType] = useState<BookingCategoryType>('room');

  const handleSubmitBar = (e: React.FormEvent) => {
    e.preventDefault();
    onQuickCheckAvailability({
      checkIn,
      checkOut: checkOut <= checkIn ? checkIn : checkOut,
      guests,
      categoryType,
    });
  };

  return (
    <section
      aria-label="Check Availability"
      className="bg-[#FAF8F5] text-[#12100E] border-b border-[#12100E]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <form
          onSubmit={handleSubmitBar}
          className="bg-white border border-[#C89D54]/25 rounded-[2px] shadow-[0_8px_28px_rgba(18,16,14,0.08)] p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 items-end"
        >
          <div>
            <label
              htmlFor="avail-checkin"
              className="flex items-center gap-1.5 text-xs font-semibold text-[#5C5146] mb-1.5"
            >
              <Calendar className="w-3.5 h-3.5 text-[#C89D54]" />
              <span>Check-in Date</span>
            </label>
            <input
              id="avail-checkin"
              type="date"
              value={checkIn}
              min={new Date().toISOString().split('T')[0]}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#12100E]/15 rounded-[2px] text-[#12100E] focus:outline-none focus:border-[#C89D54]"
              required
            />
          </div>

          <div>
            <label
              htmlFor="avail-checkout"
              className="flex items-center gap-1.5 text-xs font-semibold text-[#5C5146] mb-1.5"
            >
              <Calendar className="w-3.5 h-3.5 text-[#C89D54]" />
              <span>Check-out Date</span>
            </label>
            <input
              id="avail-checkout"
              type="date"
              value={checkOut}
              min={checkIn}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#12100E]/15 rounded-[2px] text-[#12100E] focus:outline-none focus:border-[#C89D54]"
              required
            />
          </div>

          <div>
            <label
              htmlFor="avail-guests"
              className="flex items-center gap-1.5 text-xs font-semibold text-[#5C5146] mb-1.5"
            >
              <Users className="w-3.5 h-3.5 text-[#C89D54]" />
              <span>Guests</span>
            </label>
            <select
              id="avail-guests"
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#12100E]/15 rounded-[2px] text-[#12100E] focus:outline-none focus:border-[#C89D54]"
            >
              <option value={1}>1 Guest</option>
              <option value={2}>2 Guests</option>
              <option value={3}>3 Guests</option>
              <option value={4}>4 Guests</option>
              <option value={6}>6+ Guests / Group</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="avail-category"
              className="block text-xs font-semibold text-[#5C5146] mb-1.5"
            >
              Experience Category
            </label>
            <select
              id="avail-category"
              value={categoryType}
              onChange={(e) => setCategoryType(e.target.value as BookingCategoryType)}
              className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#12100E]/15 rounded-[2px] text-[#12100E] focus:outline-none focus:border-[#C89D54]"
            >
              <option value="room">Luxury Suites &amp; Rooms</option>
              <option value="dining">Fine Dining Reservation</option>
              <option value="event">Wedding / Love Celebration</option>
              <option value="offer">Special Package Offer</option>
            </select>
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <button
              type="submit"
              className="w-full py-2.5 px-4 bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:from-[#B45309] hover:to-[#92400E] text-white font-semibold text-sm rounded-[2px] shadow-sm transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12100E]"
            >
              Check Availability
            </button>
          </div>
        </form>

        {/* Compact 4-Column Hospitality Highlights Strip */}
        <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 text-left">
          <button
            type="button"
            onClick={() => onNavigate('rooms')}
            className="bg-white/80 hover:bg-white border border-[#12100E]/10 px-4 py-3 rounded-[2px] transition-colors cursor-pointer text-left"
          >
            <p className="text-[11px] font-semibold text-[#7A1C1C]">Suites &amp; Rooms</p>
            <p className="font-serif text-sm sm:text-base font-semibold text-[#12100E] mt-0.5 tabular-nums">
              6 Tiers From ৳1,700
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('marriage-love')}
            className="bg-white/80 hover:bg-white border border-[#12100E]/10 px-4 py-3 rounded-[2px] transition-colors cursor-pointer text-left"
          >
            <p className="text-[11px] font-semibold text-[#7A1C1C]">Marriage &amp; Love</p>
            <p className="font-serif text-sm sm:text-base font-semibold text-[#12100E] mt-0.5 tabular-nums">
              Up to 650 Ballroom Guests
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('reception-offers')}
            className="bg-white/80 hover:bg-white border border-[#12100E]/10 px-4 py-3 rounded-[2px] transition-colors cursor-pointer text-left"
          >
            <p className="text-[11px] font-semibold text-[#7A1C1C]">24/7 Hospitality</p>
            <p className="font-serif text-sm sm:text-base font-semibold text-[#12100E] mt-0.5">
              {HOTEL_INFO.promiseSecondary}
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="bg-white/80 hover:bg-white border border-[#12100E]/10 px-4 py-3 rounded-[2px] transition-colors cursor-pointer text-left"
          >
            <p className="text-[11px] font-semibold text-[#7A1C1C]">Mirabazar, Sylhet</p>
            <p className="font-serif text-sm sm:text-base font-semibold text-[#12100E] mt-0.5 tabular-nums">
              25 Mins to Osmani Airport
            </p>
          </button>
        </div>
      </div>
    </section>
  );
};
