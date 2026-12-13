import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Printer,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  BOOKING_ADDONS,
  DINING_ITEMS,
  EVENT_VENUES,
  HOTEL_INFO,
  OFFER_ITEMS,
  ROOMS_DATA,
  formatBDT,
} from '../data/hotelData';
import {
  BookingCategoryType,
  BookingConfirmation,
  BookingFormState,
} from '../types/hotel';

interface BookingModalProps {
  isOpen: boolean;
  initialState?: Partial<BookingFormState>;
  onClose: () => void;
}

function getDefaultCheckDates() {
  const today = new Date();
  const inDate = new Date(today);
  inDate.setDate(today.getDate() + 1);
  const outDate = new Date(today);
  outDate.setDate(today.getDate() + 2);
  return {
    checkIn: inDate.toISOString().split('T')[0],
    checkOut: outDate.toISOString().split('T')[0],
  };
}

function calculateNights(checkIn: string, checkOut: string): number {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const diffMs = end.getTime() - start.getTime();
  const days = Math.round(diffMs / (1000 * 60 * 60 * 24));
  return Number.isFinite(days) && days > 0 ? days : 1;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  initialState,
  onClose,
}) => {
  const defaultDates = getDefaultCheckDates();

  const buildInitialForm = (): BookingFormState => ({
    categoryType: initialState?.categoryType || 'room',
    selectedItemId: initialState?.selectedItemId || ROOMS_DATA[1].id,
    appliedOfferId: initialState?.appliedOfferId ?? null,
    checkIn: initialState?.checkIn || defaultDates.checkIn,
    checkOut: initialState?.checkOut || defaultDates.checkOut,
    adults: initialState?.adults ?? 2,
    children: initialState?.children ?? 0,
    selectedAddonIds: initialState?.selectedAddonIds || [],
    guestName: '',
    guestPhone: '',
    guestEmail: '',
    specialRequests: '',
  });

  const [form, setForm] = useState<BookingFormState>(buildInitialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setForm(buildInitialForm());
      setErrors({});
      setConfirmation(null);
      setCopiedRef(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialState]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const selectableOptions = useMemo(() => {
    if (form.categoryType === 'room') {
      return ROOMS_DATA.map((r) => ({
        id: r.id,
        label: `${r.name} (${formatBDT(r.ratePerNight)} / night)`,
        unitRate: r.ratePerNight,
        title: r.name,
      }));
    }
    if (form.categoryType === 'dining') {
      return DINING_ITEMS.map((d) => ({
        id: d.id,
        label: `${d.name} (${formatBDT(d.pricePerGuest)} / guest)`,
        unitRate: d.pricePerGuest,
        title: d.name,
      }));
    }
    if (form.categoryType === 'event') {
      return EVENT_VENUES.map((v) => ({
        id: v.id,
        label: `${v.name} (From ${formatBDT(v.startingRate)})`,
        unitRate: v.startingRate,
        title: v.name,
      }));
    }
    // offer
    return OFFER_ITEMS.map((o) => {
      const linkedRoom = ROOMS_DATA.find((r) => r.id === o.targetRoomId);
      const unitRate = linkedRoom ? linkedRoom.ratePerNight : EVENT_VENUES[0].startingRate;
      return {
        id: o.id,
        label: `${o.title} (Save ${o.discountPercent}%)`,
        unitRate,
        title: o.title,
      };
    });
  }, [form.categoryType]);

  const currentOption =
    selectableOptions.find((opt) => opt.id === form.selectedItemId) || selectableOptions[0];

  const activeOffer = useMemo(() => {
    if (form.categoryType === 'offer') {
      return OFFER_ITEMS.find((o) => o.id === currentOption.id) || null;
    }
    if (form.appliedOfferId) {
      return OFFER_ITEMS.find((o) => o.id === form.appliedOfferId) || null;
    }
    return null;
  }, [form.categoryType, form.appliedOfferId, currentOption.id]);

  const pricing = useMemo(() => {
    const nights =
      form.categoryType === 'room' || form.categoryType === 'offer'
        ? calculateNights(form.checkIn, form.checkOut)
        : 1;

    const totalGuests = Math.max(1, form.adults + form.children);

    let baseRateTotal = currentOption.unitRate;
    if (form.categoryType === 'room' || (form.categoryType === 'offer' && activeOffer?.targetRoomId)) {
      baseRateTotal = currentOption.unitRate * nights;
    } else if (form.categoryType === 'dining') {
      baseRateTotal = currentOption.unitRate * totalGuests;
    }

    const discountAmount = activeOffer
      ? Math.round(baseRateTotal * (activeOffer.discountPercent / 100))
      : 0;

    const addonsTotal = form.selectedAddonIds.reduce((sum, addonId) => {
      const addon = BOOKING_ADDONS.find((a) => a.id === addonId);
      if (!addon) return sum;
      return sum + (addon.perNight ? addon.price * nights : addon.price);
    }, 0);

    const subtotal = Math.max(0, baseRateTotal - discountAmount + addonsTotal);
    const serviceCharge = Math.round(subtotal * HOTEL_INFO.serviceChargeRate);
    const grandTotal = subtotal + serviceCharge;

    return {
      nights,
      baseRateTotal,
      discountAmount,
      addonsTotal,
      serviceCharge,
      grandTotal,
    };
  }, [form, currentOption.unitRate, activeOffer]);

  if (!isOpen) return null;

  const handleCategoryChange = (nextCategory: BookingCategoryType) => {
    let defaultId = ROOMS_DATA[0].id;
    if (nextCategory === 'dining') defaultId = DINING_ITEMS[0].id;
    if (nextCategory === 'event') defaultId = EVENT_VENUES[0].id;
    if (nextCategory === 'offer') defaultId = OFFER_ITEMS[0].id;

    setForm((prev) => ({
      ...prev,
      categoryType: nextCategory,
      selectedItemId: defaultId,
      appliedOfferId: nextCategory === 'offer' ? defaultId : null,
    }));
  };

  const toggleAddon = (addonId: string) => {
    setForm((prev) => {
      const exists = prev.selectedAddonIds.includes(addonId);
      return {
        ...prev,
        selectedAddonIds: exists
          ? prev.selectedAddonIds.filter((id) => id !== addonId)
          : [...prev.selectedAddonIds, addonId],
      };
    });
  };

  const validateForm = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (form.guestName.trim().length < 2) {
      nextErrors.guestName = 'Please enter the primary guest name.';
    }
    if (!/^[+\d\s()-]{7,20}$/.test(form.guestPhone.trim())) {
      nextErrors.guestPhone = 'Enter a valid phone number for booking updates.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.guestEmail.trim())) {
      nextErrors.guestEmail = 'Enter a valid email address for your receipt.';
    }
    if (form.categoryType === 'room' && form.checkOut < form.checkIn) {
      nextErrors.dates = 'Check-out date must be on or after check-in date.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const refCode = `GMH-${new Date().getFullYear().toString().slice(-2)}${Math.floor(
      10000 + Math.random() * 90000
    )}`;

    const addonLabels = form.selectedAddonIds
      .map((id) => BOOKING_ADDONS.find((a) => a.id === id)?.label)
      .filter((label): label is string => Boolean(label));

    setConfirmation({
      referenceCode: refCode,
      createdAt: new Date().toLocaleString(),
      itemTitle: currentOption.title,
      categoryType: form.categoryType,
      appliedOfferTitle: activeOffer?.title,
      checkIn: form.checkIn,
      checkOut: form.checkOut,
      nights: pricing.nights,
      adults: form.adults,
      children: form.children,
      baseRateTotal: pricing.baseRateTotal,
      discountAmount: pricing.discountAmount,
      addonsTotal: pricing.addonsTotal,
      serviceCharge: pricing.serviceCharge,
      grandTotal: pricing.grandTotal,
      addonLabels,
      guestName: form.guestName.trim(),
      guestPhone: form.guestPhone.trim(),
      guestEmail: form.guestEmail.trim(),
      specialRequests: form.specialRequests.trim(),
    });
  };

  const handleCopyRef = async () => {
    if (!confirmation) return;
    try {
      await navigator.clipboard.writeText(
        `The Grand Mafi Hotel & Suites Booking Ref: ${confirmation.referenceCode} | ${confirmation.itemTitle} | Total: ${formatBDT(confirmation.grandTotal)}`
      );
      setCopiedRef(true);
      window.setTimeout(() => setCopiedRef(false), 2500);
    } catch {
      // Fallback ignored gracefully
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#12100E]/80 backdrop-blur-sm overflow-y-auto"
    >
      <div className="relative w-full max-w-4xl bg-[#FAF8F5] text-[#12100E] border border-[#C89D54]/35 rounded-sm shadow-2xl overflow-hidden my-auto animate-modal-in max-h-[92vh] flex flex-col">
        {/* Top Modal Header */}
        <div className="bg-[#12100E] text-[#FAF8F5] px-6 py-4 flex items-center justify-between gap-4 border-b border-[#C89D54]/30 shrink-0">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E2B969]">
              The Grand Mafi Hotel &amp; Suites · Direct Reservation
            </p>
            <h2 id="booking-modal-title" className="font-serif text-xl sm:text-2xl font-semibold">
              {confirmation ? 'Reservation Confirmed' : 'Complete Your Reservation'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="w-9 h-9 flex items-center justify-center rounded-sm border border-white/20 text-[#FAF8F5] hover:bg-[#C89D54] hover:text-[#12100E] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-6 sm:p-8">
          {confirmation ? (
            <div id="booking-confirmation-printable" className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#12100E]/12">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#12100E] text-[#E2B969] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#7A1C1C]">
                      Confirmed · Pay at Hotel or Direct Concierge Verification
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-[#12100E] mt-0.5">
                      {confirmation.itemTitle}
                    </h3>
                    <p className="text-xs text-[#6A5E52] mt-1">
                      Mirabazar, Sylhet - 3100, Bangladesh · {HOTEL_INFO.phones[0]}
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-[#C89D54]/45 rounded-sm px-4 py-2.5 text-left sm:text-right shrink-0">
                  <span className="text-[11px] text-[#6A5E52] block">Booking Reference</span>
                  <span className="font-mono text-base font-bold text-[#12100E] tabular-nums">
                    {confirmation.referenceCode}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white border border-[#12100E]/10 rounded-sm p-5 space-y-3 text-sm">
                  <h4 className="font-serif text-base font-semibold text-[#12100E] pb-2 border-b border-[#12100E]/10">
                    Guest &amp; Stay Details
                  </h4>
                  <div className="flex justify-between gap-3">
                    <span className="text-[#6A5E52]">Guest Name</span>
                    <span className="font-semibold">{confirmation.guestName}</span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-[#6A5E52]">Phone</span>
                    <span className="font-medium tabular-nums">{confirmation.guestPhone}</span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-[#6A5E52]">Email</span>
                    <span className="font-medium">{confirmation.guestEmail}</span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-[#6A5E52]">Dates</span>
                    <span className="font-medium tabular-nums">
                      {confirmation.checkIn} → {confirmation.checkOut} ({confirmation.nights}{' '}
                      {confirmation.nights === 1 ? 'night' : 'nights'})
                    </span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-[#6A5E52]">Party</span>
                    <span className="font-medium tabular-nums">
                      {confirmation.adults} Adults, {confirmation.children} Children
                    </span>
                  </div>
                  {confirmation.addonLabels.length > 0 && (
                    <div className="pt-2 border-t border-[#12100E]/8">
                      <span className="text-xs text-[#6A5E52] block mb-1">Selected Add-ons</span>
                      <p className="text-xs font-medium text-[#12100E]">
                        {confirmation.addonLabels.join(' · ')}
                      </p>
                    </div>
                  )}
                  {confirmation.specialRequests && (
                    <div className="pt-2 border-t border-[#12100E]/8">
                      <span className="text-xs text-[#6A5E52] block mb-1">Special Requests</span>
                      <p className="text-xs text-[#3A322B]">{confirmation.specialRequests}</p>
                    </div>
                  )}
                </div>

                <div className="bg-white border border-[#12100E]/10 rounded-sm p-5 space-y-3 text-sm">
                  <h4 className="font-serif text-base font-semibold text-[#12100E] pb-2 border-b border-[#12100E]/10">
                    Tariff Summary
                  </h4>
                  <div className="flex justify-between tabular-nums">
                    <span className="text-[#6A5E52]">Base Rate</span>
                    <span className="font-medium">{formatBDT(confirmation.baseRateTotal)}</span>
                  </div>
                  {confirmation.discountAmount > 0 && (
                    <div className="flex justify-between tabular-nums text-[#7A1C1C]">
                      <span>
                        Offer Savings{' '}
                        {confirmation.appliedOfferTitle
                          ? `(${confirmation.appliedOfferTitle})`
                          : ''}
                      </span>
                      <span className="font-semibold">
                        −{formatBDT(confirmation.discountAmount)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between tabular-nums">
                    <span className="text-[#6A5E52]">Add-on Facilities</span>
                    <span className="font-medium">{formatBDT(confirmation.addonsTotal)}</span>
                  </div>
                  <div className="flex justify-between tabular-nums">
                    <span className="text-[#6A5E52]">Service Charge (10%)</span>
                    <span className="font-medium">{formatBDT(confirmation.serviceCharge)}</span>
                  </div>
                  <div className="pt-3 border-t border-[#12100E]/12 flex justify-between items-baseline tabular-nums">
                    <span className="font-semibold text-[#12100E]">Estimated Total</span>
                    <span className="text-xl font-bold text-[#12100E]">
                      {formatBDT(confirmation.grandTotal)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#12100E]/10">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyRef}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-[#12100E]/20 hover:border-[#C89D54] text-xs font-semibold rounded-sm transition-colors cursor-pointer"
                  >
                    {copiedRef ? (
                      <>
                        <Check className="w-4 h-4 text-[#9B7330]" />
                        <span>Reference Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-[#C89D54]" />
                        <span>Copy Reference</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-[#12100E]/20 hover:border-[#C89D54] text-xs font-semibold rounded-sm transition-colors cursor-pointer"
                  >
                    <Printer className="w-4 h-4 text-[#C89D54]" />
                    <span>Print Summary</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setConfirmation(null);
                    setForm(buildInitialForm());
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:from-[#B45309] hover:to-[#92400E] text-white text-xs font-semibold rounded-[2px] shadow-sm transition-all duration-200 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Start New Booking</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left 7 Cols: Configuration & Guest Details */}
              <div className="lg:col-span-7 space-y-6">
                {/* Category Tabs */}
                <div>
                  <span className="block text-xs font-semibold text-[#5C5146] mb-2">
                    1. Select Experience Category
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 bg-[#EFEAE2] rounded-sm">
                    {(
                      [
                        { id: 'room', label: 'Suites & Rooms' },
                        { id: 'dining', label: 'Fine Dining' },
                        { id: 'event', label: 'Events & Meetings' },
                        { id: 'offer', label: 'Special Offers' },
                      ] as { id: BookingCategoryType; label: string }[]
                    ).map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleCategoryChange(cat.id)}
                        className={`py-2 px-2.5 text-xs font-semibold rounded-sm transition-colors cursor-pointer ${
                          form.categoryType === cat.id
                            ? 'bg-[#12100E] text-[#E2B969]'
                            : 'text-[#4A4036] hover:text-[#12100E]'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Specific Selection */}
                <div>
                  <label
                    htmlFor="booking-item-select"
                    className="block text-xs font-semibold text-[#3A322B] mb-1.5"
                  >
                    2. Choose Option
                  </label>
                  <select
                    id="booking-item-select"
                    value={currentOption.id}
                    onChange={(e) => {
                      const val = e.target.value;
                      setForm((p) => ({
                        ...p,
                        selectedItemId: val,
                        appliedOfferId: p.categoryType === 'offer' ? val : p.appliedOfferId,
                      }));
                    }}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#12100E]/15 rounded-sm focus:outline-none focus:border-[#C89D54]"
                  >
                    {selectableOptions.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Dates & Guests */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="col-span-1 sm:col-span-2">
                    <label
                      htmlFor="booking-checkin"
                      className="block text-xs font-semibold text-[#3A322B] mb-1.5"
                    >
                      {form.categoryType === 'room' || form.categoryType === 'offer'
                        ? 'Check-in Date'
                        : 'Preferred Date'}
                    </label>
                    <input
                      id="booking-checkin"
                      type="date"
                      value={form.checkIn}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => setForm((p) => ({ ...p, checkIn: e.target.value }))}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#12100E]/15 rounded-sm focus:outline-none focus:border-[#C89D54]"
                    />
                  </div>

                  <div className="col-span-1 sm:col-span-2">
                    <label
                      htmlFor="booking-checkout"
                      className="block text-xs font-semibold text-[#3A322B] mb-1.5"
                    >
                      Check-out Date
                    </label>
                    <input
                      id="booking-checkout"
                      type="date"
                      value={form.checkOut}
                      min={form.checkIn}
                      onChange={(e) => setForm((p) => ({ ...p, checkOut: e.target.value }))}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#12100E]/15 rounded-sm focus:outline-none focus:border-[#C89D54]"
                    />
                  </div>

                  <div className="col-span-1 sm:col-span-2">
                    <label
                      htmlFor="booking-adults"
                      className="block text-xs font-semibold text-[#3A322B] mb-1.5"
                    >
                      Adults
                    </label>
                    <select
                      id="booking-adults"
                      value={form.adults}
                      onChange={(e) => setForm((p) => ({ ...p, adults: Number(e.target.value) }))}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#12100E]/15 rounded-sm focus:outline-none focus:border-[#C89D54]"
                    >
                      {[1, 2, 3, 4, 6, 10].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'Adult' : 'Adults'}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-span-1 sm:col-span-2">
                    <label
                      htmlFor="booking-children"
                      className="block text-xs font-semibold text-[#3A322B] mb-1.5"
                    >
                      Children
                    </label>
                    <select
                      id="booking-children"
                      value={form.children}
                      onChange={(e) => setForm((p) => ({ ...p, children: Number(e.target.value) }))}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#12100E]/15 rounded-sm focus:outline-none focus:border-[#C89D54]"
                    >
                      {[0, 1, 2, 3, 4].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'Child' : 'Children'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                {errors.dates && (
                  <p className="flex items-center gap-1.5 text-xs text-[#7A1C1C]">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.dates}</span>
                  </p>
                )}

                {/* Add-ons */}
                <div>
                  <span className="block text-xs font-semibold text-[#3A322B] mb-2">
                    3. Optional Hospitality Add-ons
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {BOOKING_ADDONS.map((addon) => {
                      const checked = form.selectedAddonIds.includes(addon.id);
                      return (
                        <label
                          key={addon.id}
                          className={`flex items-start gap-2.5 p-3 rounded-sm border cursor-pointer transition-colors ${
                            checked
                              ? 'bg-white border-[#C89D54]'
                              : 'bg-white/70 border-[#12100E]/12 hover:border-[#12100E]/30'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAddon(addon.id)}
                            className="mt-0.5 accent-[#12100E]"
                          />
                          <div className="text-xs">
                            <p className="font-semibold text-[#12100E]">{addon.label}</p>
                            <p className="text-[#6A5E52] mt-0.5">{addon.description}</p>
                            <p className="font-semibold text-[#9B7330] mt-1 tabular-nums">
                              +{formatBDT(addon.price)}
                              {addon.perNight ? ' / night' : ''}
                            </p>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Guest Details */}
                <div className="pt-2 border-t border-[#12100E]/10 space-y-3">
                  <span className="block text-xs font-semibold text-[#3A322B]">
                    4. Primary Guest Contact
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <input
                        type="text"
                        aria-label="Guest Full Name"
                        placeholder="Full Name *"
                        value={form.guestName}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, guestName: e.target.value }));
                          if (errors.guestName) setErrors((p) => ({ ...p, guestName: '' }));
                        }}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#12100E]/15 rounded-sm focus:outline-none focus:border-[#C89D54]"
                      />
                      {errors.guestName && (
                        <p className="mt-1 text-[11px] text-[#7A1C1C] flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          <span>{errors.guestName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <input
                        type="tel"
                        aria-label="Guest Phone Number"
                        placeholder="Phone Number *"
                        value={form.guestPhone}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, guestPhone: e.target.value }));
                          if (errors.guestPhone) setErrors((p) => ({ ...p, guestPhone: '' }));
                        }}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#12100E]/15 rounded-sm focus:outline-none focus:border-[#C89D54]"
                      />
                      {errors.guestPhone && (
                        <p className="mt-1 text-[11px] text-[#7A1C1C] flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          <span>{errors.guestPhone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <input
                    type="email"
                    aria-label="Guest Email Address"
                    placeholder="Email Address *"
                    value={form.guestEmail}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, guestEmail: e.target.value }));
                      if (errors.guestEmail) setErrors((p) => ({ ...p, guestEmail: '' }));
                    }}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#12100E]/15 rounded-sm focus:outline-none focus:border-[#C89D54]"
                  />
                  {errors.guestEmail && (
                    <p className="text-[11px] text-[#7A1C1C] flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.guestEmail}</span>
                    </p>
                  )}

                  <textarea
                    rows={2}
                    aria-label="Special Requests"
                    placeholder="Special requests (e.g. flight arrival time, extra pillows, dietary notes)..."
                    value={form.specialRequests}
                    onChange={(e) => setForm((p) => ({ ...p, specialRequests: e.target.value }))}
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#12100E]/15 rounded-sm focus:outline-none focus:border-[#C89D54]"
                  />
                </div>
              </div>

              {/* Right 5 Cols: Real-Time Calculation Summary */}
              <div className="lg:col-span-5">
                <div className="bg-white border border-[#12100E]/12 rounded-sm p-6 sticky top-0 space-y-5">
                  <div className="pb-4 border-b border-[#12100E]/10">
                    <span className="text-xs font-semibold text-[#9B7330]">
                      Live Reservation Summary
                    </span>
                    <h3 className="font-serif text-xl font-semibold text-[#12100E] mt-1">
                      {currentOption.title}
                    </h3>
                    <p className="text-xs text-[#6A5E52] mt-1 tabular-nums">
                      {form.checkIn} → {form.checkOut} · {pricing.nights}{' '}
                      {pricing.nights === 1 ? 'night' : 'nights'} · {form.adults + form.children}{' '}
                      guests
                    </p>
                  </div>

                  {activeOffer && (
                    <div className="p-3 bg-[#FAF8F5] border border-[#C89D54]/45 rounded-sm text-xs">
                      <p className="font-semibold text-[#7A1C1C]">
                        Offer Applied: {activeOffer.title}
                      </p>
                      <p className="text-[#4A4036] mt-0.5">
                        {activeOffer.discountPercent}% privilege deducted automatically.
                      </p>
                    </div>
                  )}

                  <div className="space-y-2.5 text-sm">
                    <div className="flex justify-between tabular-nums">
                      <span className="text-[#5C5146]">Base Tariff</span>
                      <span className="font-medium">{formatBDT(pricing.baseRateTotal)}</span>
                    </div>

                    {pricing.discountAmount > 0 && (
                      <div className="flex justify-between tabular-nums text-[#7A1C1C]">
                        <span>Seasonal Offer Savings</span>
                        <span className="font-semibold">−{formatBDT(pricing.discountAmount)}</span>
                      </div>
                    )}

                    <div className="flex justify-between tabular-nums">
                      <span className="text-[#5C5146]">Selected Add-ons</span>
                      <span className="font-medium">{formatBDT(pricing.addonsTotal)}</span>
                    </div>

                    <div className="flex justify-between tabular-nums">
                      <span className="text-[#5C5146]">Hospitality Service Charge (10%)</span>
                      <span className="font-medium">{formatBDT(pricing.serviceCharge)}</span>
                    </div>

                    <div className="pt-3 border-t border-[#12100E]/12 flex items-baseline justify-between tabular-nums">
                      <span className="font-semibold text-[#12100E]">Total Payable</span>
                      <span className="text-2xl font-bold text-[#12100E]">
                        {formatBDT(pricing.grandTotal)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-5 bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:from-[#B45309] hover:to-[#92400E] text-white font-semibold text-sm rounded-[2px] shadow-sm transition-all duration-200 cursor-pointer"
                  >
                    Confirm Reservation
                  </button>

                  <p className="text-[11px] text-[#6A5E52] text-center leading-relaxed">
                    No immediate card charge required. Pay upon arrival at Mirabazar reception or
                    confirm via {HOTEL_INFO.phones[0]}.
                  </p>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
