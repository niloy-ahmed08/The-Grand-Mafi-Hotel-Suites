import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';
import { ContactFormState } from '../types/hotel';

interface ContactSectionProps {
  isPreview?: boolean;
  onViewFullContact?: () => void;
}

interface LandmarkPin {
  id: string;
  label: string;
  distance: string;
  driveTime: string;
  xPercent: number;
  yPercent: number;
  isHotel?: boolean;
}

const SYLHET_LANDMARKS: LandmarkPin[] = [
  {
    id: 'hotel',
    label: 'The Grand Mafi Hotel & Suites',
    distance: 'Mirabazar Main Road, Sylhet 3100',
    driveTime: 'Central Hub',
    xPercent: 52,
    yPercent: 54,
    isHotel: true,
  },
  {
    id: 'mazar',
    label: 'Hazrat Shahjalal (R.) Mazar',
    distance: '2.4 km northwest',
    driveTime: '8–10 mins drive',
    xPercent: 31,
    yPercent: 32,
  },
  {
    id: 'airport',
    label: 'Osmani International Airport',
    distance: '9.8 km north',
    driveTime: '22–25 mins drive',
    xPercent: 64,
    yPercent: 18,
  },
  {
    id: 'railway',
    label: 'Sylhet Railway Station',
    distance: '3.1 km southwest',
    driveTime: '10–12 mins drive',
    xPercent: 25,
    yPercent: 78,
  },
  {
    id: 'zindabazar',
    label: 'Zindabazar & Amberkhana Center',
    distance: '1.3 km west',
    driveTime: '5 mins drive',
    xPercent: 38,
    yPercent: 50,
  },
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  isPreview = false,
  onViewFullContact,
}) => {
  const [formState, setFormState] = useState<ContactFormState>({
    fullName: '',
    phone: '',
    email: '',
    department: 'Reservations',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [selectedLandmarkId, setSelectedLandmarkId] = useState<string>('hotel');

  const activeLandmark =
    SYLHET_LANDMARKS.find((l) => l.id === selectedLandmarkId) || SYLHET_LANDMARKS[0];

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof ContactFormState, string>> = {};

    if (formState.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[+\d\s()-]{7,20}$/.test(formState.phone.trim())) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formState.message.trim().length < 10) {
      nextErrors.message = 'Please include a brief inquiry message (at least 10 characters).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const code = `INQ-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(code);
  };

  const handleReset = () => {
    setFormState({
      fullName: '',
      phone: '',
      email: '',
      department: 'Reservations',
      message: '',
    });
    setErrors({});
    setSubmittedRef(null);
  };

  const whatsappUrl = `https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello The Grand Mafi Hotel & Suites, I would like to inquire about a reservation in Sylhet.'
  )}`;

  const googleMapsUrl =
    'https://www.google.com/maps/search/?api=1&query=Mirabazar%2C+Sylhet+3100%2C+Bangladesh';

  return (
    <section
      aria-labelledby="contact-heading"
      className="py-16 sm:py-20 bg-[#FFFFFF] text-[#12100E] border-t border-[#12100E]/8 animate-section-reveal"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#12100E]/10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#9B7330]">
              Mirabazar, Sylhet - 3100 · Direct Concierge
            </p>
            <h2
              id="contact-heading"
              className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#12100E] [text-wrap:balance]"
            >
              Visit &amp; Connect With Us
            </h2>
            <p className="mt-3 text-[#4A4036] text-base leading-relaxed">
              Reach our 24-hour reservation desk directly by phone, WhatsApp, or message for suite
              arrangements, wedding dates, or airport transfers.
            </p>
          </div>

          {isPreview && onViewFullContact && (
            <button
              type="button"
              onClick={onViewFullContact}
              className="text-sm font-semibold text-[#12100E] hover:text-[#9B7330] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Full Contact &amp; Directions →
            </button>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Details & Interactive Map Preview */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FAF8F5] border border-[#12100E]/10 rounded-sm p-6 space-y-5">
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#12100E]">
                  {HOTEL_INFO.fullName}
                </h3>
                <p className="text-xs text-[#7A1C1C] font-medium mt-1">
                  &ldquo;{HOTEL_INFO.promiseSecondary}&rdquo;
                </p>
              </div>

              <div className="space-y-4 text-sm text-[#3A322B]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C89D54] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#12100E]">Hotel Address</p>
                    <p>{HOTEL_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#C89D54] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#12100E]">24/7 Reservations &amp; Desk</p>
                    <div className="flex flex-col gap-1 mt-0.5 tabular-nums">
                      {HOTEL_INFO.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone}`}
                          className="hover:text-[#9B7330] font-medium underline underline-offset-4"
                        >
                          {phone}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#C89D54] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#12100E]">Official Email</p>
                    <a
                      href={`mailto:${HOTEL_INFO.email}`}
                      className="hover:text-[#9B7330] underline underline-offset-4"
                    >
                      {HOTEL_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#C89D54] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#12100E]">Operating Hours</p>
                    <p>Front Desk: Open 24 Hours · Restaurant: 6:30 AM – 11:30 PM</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#12100E]/10 flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:from-[#B45309] hover:to-[#92400E] text-white text-xs font-semibold rounded-[2px] shadow-sm transition-all duration-200"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Message on WhatsApp</span>
                </a>
                <a
                  href={`tel:${HOTEL_INFO.phones[0]}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#12100E]/20 hover:border-[#C89D54] text-[#12100E] text-xs font-semibold rounded-sm transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#C89D54]" />
                  <span>Call Reception</span>
                </a>
              </div>
            </div>

            {/* Realistic Mirabazar Sylhet Map Preview with Red Pin */}
            <div className="bg-white text-[#12100E] border border-[#12100E]/12 rounded-sm overflow-hidden shadow-sm">
              <div className="px-5 py-3.5 bg-[#12100E] text-[#FAF8F5] border-b border-[#C89D54]/25 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#E11D48]" />
                  <span className="text-xs font-semibold tracking-wide text-[#E2B969]">
                    Live Location Map · Mirabazar, Sylhet 3100
                  </span>
                </div>
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-[#FAF8F5]/85 hover:text-[#E2B969] transition-colors whitespace-nowrap"
                >
                  <span>Open Directions</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Embedded Real Street Map with Red Marker Pin */}
              <div className="relative h-72 w-full bg-[#EFEAE2]">
                <iframe
                  title={`Map showing ${activeLandmark.label}`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(
                    activeLandmark.isHotel
                      ? 'Mirabazar, Sylhet 3100, Bangladesh'
                      : `${activeLandmark.label}, Sylhet, Bangladesh`
                  )}&t=&z=${activeLandmark.isHotel ? 16 : 14}&ie=UTF8&iwloc=&output=embed`}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              {/* Nearby Sylhet Landmarks Selector */}
              <div className="px-4 py-3 bg-[#FAF8F5] border-t border-[#12100E]/10 flex flex-wrap items-center gap-1.5">
                {SYLHET_LANDMARKS.map((pin) => {
                  const isSelected = pin.id === activeLandmark.id;
                  return (
                    <button
                      key={pin.id}
                      type="button"
                      onClick={() => setSelectedLandmarkId(pin.id)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                        isSelected
                          ? 'bg-[#12100E] text-[#E2B969]'
                          : 'bg-white border border-[#12100E]/12 text-[#3A322B] hover:border-[#C89D54]'
                      }`}
                    >
                      <MapPin
                        className={`w-3 h-3 shrink-0 ${
                          pin.isHotel ? 'text-[#E11D48]' : 'text-[#C89D54]'
                        }`}
                      />
                      <span>{pin.isHotel ? 'Grand Mafi (Mirabazar)' : pin.label.split(' ')[0]}</span>
                    </button>
                  );
                })}
              </div>

              {/* Selected Landmark Distance Footer */}
              <div className="px-5 py-3 bg-white border-t border-[#12100E]/10 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#12100E]">{activeLandmark.label}</p>
                  <p className="text-[11px] text-[#5C5146] mt-0.5">{activeLandmark.distance}</p>
                </div>
                <span className="text-xs font-semibold text-[#7A1C1C] tabular-nums shrink-0">
                  {activeLandmark.driveTime}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Inquiry Form */}
          <div className="lg:col-span-7 bg-[#FAF8F5] border border-[#12100E]/10 rounded-sm p-6 sm:p-8">
            {submittedRef ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#12100E] text-[#E2B969] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-[#12100E]">
                  Inquiry Received by Concierge
                </h3>
                <p className="text-sm text-[#4A4036] max-w-md mx-auto">
                  Thank you, <span className="font-semibold">{formState.fullName}</span>. Our{' '}
                  {formState.department} desk will respond via phone or email shortly.
                </p>
                <div className="inline-block px-4 py-2 bg-white border border-[#12100E]/15 rounded-sm text-xs font-semibold text-[#12100E] tabular-nums">
                  Reference: {submittedRef}
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-2.5 bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:from-[#B45309] hover:to-[#92400E] text-white text-xs font-semibold rounded-[2px] shadow-sm transition-all duration-200 cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="pb-4 border-b border-[#12100E]/10">
                  <h3 className="font-serif text-2xl font-semibold text-[#12100E]">
                    Send a Direct Message
                  </h3>
                  <p className="text-xs text-[#6A5E52] mt-1">
                    For immediate suite reservations or event inspections, call{' '}
                    <span className="tabular-nums font-medium text-[#12100E]">
                      {HOTEL_INFO.phones[0]}
                    </span>
                    .
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-fullname"
                      className="block text-xs font-semibold text-[#3A322B] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-fullname"
                      type="text"
                      value={formState.fullName}
                      onChange={(e) => {
                        setFormState((p) => ({ ...p, fullName: e.target.value }));
                        if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                      }}
                      placeholder="e.g. Tariqul Islam"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#12100E]/15 rounded-sm focus:outline-none focus:border-[#C89D54]"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-[#7A1C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-[#3A322B] mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={formState.phone}
                      onChange={(e) => {
                        setFormState((p) => ({ ...p, phone: e.target.value }));
                        if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                      }}
                      placeholder="+880 1XXX-XXXXXX"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#12100E]/15 rounded-sm focus:outline-none focus:border-[#C89D54]"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-[#7A1C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#3A322B] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={formState.email}
                      onChange={(e) => {
                        setFormState((p) => ({ ...p, email: e.target.value }));
                        if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                      }}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#12100E]/15 rounded-sm focus:outline-none focus:border-[#C89D54]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-[#7A1C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-dept"
                      className="block text-xs font-semibold text-[#3A322B] mb-1.5"
                    >
                      Department
                    </label>
                    <select
                      id="contact-dept"
                      value={formState.department}
                      onChange={(e) =>
                        setFormState((p) => ({
                          ...p,
                          department: e.target.value as ContactFormState['department'],
                        }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#12100E]/15 rounded-sm focus:outline-none focus:border-[#C89D54]"
                    >
                      <option value="Reservations">Suite Reservations</option>
                      <option value="Weddings & Events">Weddings &amp; Banquet Hall</option>
                      <option value="Corporate Meetings">Corporate Meetings &amp; AV</option>
                      <option value="Concierge">Airport Pickup &amp; Concierge</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#3A322B] mb-1.5"
                  >
                    Your Message or Dates *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={formState.message}
                    onChange={(e) => {
                      setFormState((p) => ({ ...p, message: e.target.value }));
                      if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                    }}
                    placeholder="Share your preferred arrival dates, suite count, or event details..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#12100E]/15 rounded-sm focus:outline-none focus:border-[#C89D54]"
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-[#7A1C1C]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2 flex items-center justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:from-[#B45309] hover:to-[#92400E] text-white font-semibold text-sm rounded-[2px] shadow-sm transition-all duration-200 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Inquiry</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
