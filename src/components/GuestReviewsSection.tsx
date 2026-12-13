import React, { useEffect, useState } from 'react';
import { Globe2, MapPin, MessageSquarePlus, Quote, Star, CheckCircle2 } from 'lucide-react';
import { GUEST_REVIEWS_DATA } from '../data/hotelData';
import { GuestReviewItem, ReviewOriginGroup } from '../types/hotel';

const STORAGE_KEY = 'grand_mafi_guest_reviews_v1';

export const GuestReviewsSection: React.FC = () => {
  const [customReviews, setCustomReviews] = useState<GuestReviewItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as GuestReviewItem[]) : [];
    } catch {
      return [];
    }
  });

  const [filter, setFilter] = useState<'all' | ReviewOriginGroup>('all');
  const [showWriteForm, setShowWriteForm] = useState(false);

  const [guestName, setGuestName] = useState('');
  const [origin, setOrigin] = useState('');
  const [originGroup, setOriginGroup] = useState<ReviewOriginGroup>('bangladeshi');
  const [stayContext, setStayContext] = useState('Deluxe Couple · Suite Stay');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(customReviews));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [customReviews]);

  const allReviews = [...customReviews, ...GUEST_REVIEWS_DATA];
  const filteredReviews =
    filter === 'all' ? allReviews : allReviews.filter((rev) => rev.originGroup === filter);

  const averageScore = (
    allReviews.reduce((acc, item) => acc + item.rating, 0) / Math.max(1, allReviews.length)
  ).toFixed(1);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (guestName.trim().length < 2 || origin.trim().length < 2 || comment.trim().length < 10) {
      return;
    }

    const nowLabel = new Date().toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    });

    const newItem: GuestReviewItem = {
      id: `rev-custom-${Date.now()}`,
      guestName: guestName.trim(),
      origin: origin.trim(),
      originGroup,
      stayContext,
      rating,
      stayMonth: nowLabel,
      comment: comment.trim(),
    };

    setCustomReviews((prev) => [newItem, ...prev]);
    setGuestName('');
    setOrigin('');
    setComment('');
    setRating(5);
    setShowWriteForm(false);
    setSubmittedNotice(true);
    window.setTimeout(() => setSubmittedNotice(false), 4000);
  };

  return (
    <section
      aria-labelledby="guest-reviews-heading"
      className="py-12 sm:py-16 bg-[#FFFFFF] text-[#12100E] border-t border-[#12100E]/8 animate-section-reveal"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Aggregate Score */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-7 border-b border-[#12100E]/10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9B7330]">
              Verified Guest Feedback · Local &amp; International Stays
            </p>
            <h2
              id="guest-reviews-heading"
              className="mt-1.5 font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#12100E] [text-wrap:balance]"
            >
              Stories From Guests Around the World
            </h2>
            <p className="mt-2 text-[#4A4036] text-sm sm:text-base leading-relaxed">
              Read honest reflections from Bangladeshi families, wedding hosts, and international
              travelers who made Mirabazar their home in Sylhet.
            </p>
          </div>

          {/* Rating Pill + Write Review Action */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="bg-[#FAF8F5] border border-[#12100E]/10 rounded-[2px] px-4 py-2.5 flex items-center gap-3">
              <div className="text-2xl font-bold text-[#12100E] tabular-nums leading-none">
                {averageScore}
                <span className="text-xs font-normal text-[#6A5E52]">/5</span>
              </div>
              <div>
                <div className="flex items-center gap-0.5 text-[#D97706]" aria-label={`${averageScore} out of 5 stars`}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-[11px] text-[#5C5146] mt-0.5 tabular-nums">
                  Based on {allReviews.length} verified reviews
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowWriteForm((prev) => !prev)}
              className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:from-[#B45309] hover:to-[#92400E] text-white font-semibold text-xs rounded-[2px] shadow-sm transition-all duration-200 whitespace-nowrap cursor-pointer"
            >
              <MessageSquarePlus className="w-4 h-4" />
              <span>{showWriteForm ? 'Close Review Form' : 'Write a Review'}</span>
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Filter guest reviews by origin"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#FAF8F5] border border-[#12100E]/10 rounded-[2px]"
          >
            {(
              [
                { id: 'all', label: 'All Guest Reviews' },
                { id: 'international', label: 'International Guests' },
                { id: 'bangladeshi', label: 'Bangladeshi Guests' },
              ] as { id: 'all' | ReviewOriginGroup; label: string }[]
            ).map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-[2px] transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-[#D97706] text-white'
                      : 'text-[#4A4036] hover:text-[#12100E]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {submittedNotice && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D]">
              <CheckCircle2 className="w-4 h-4" />
              Thank you! Your guest feedback has been published.
            </span>
          )}
        </div>

        {/* Collapsible Live Review Submission Form */}
        {showWriteForm && (
          <form
            onSubmit={handleSubmitReview}
            className="mt-5 bg-[#FAF8F5] border border-[#D97706]/30 rounded-[2px] p-5 sm:p-6 space-y-4 animate-section-reveal"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#12100E]/10">
              <h3 className="font-serif text-lg font-semibold text-[#12100E]">
                Share Your Experience at The Grand Mafi
              </h3>
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-[#5C5146] mr-1">Your Rating:</span>
                {[1, 2, 3, 4, 5].map((starVal) => (
                  <button
                    key={starVal}
                    type="button"
                    onClick={() => setRating(starVal)}
                    aria-label={`Rate ${starVal} stars`}
                    className="p-0.5 cursor-pointer"
                  >
                    <Star
                      className={`w-4 h-4 ${
                        starVal <= rating
                          ? 'text-[#D97706] fill-[#D97706]'
                          : 'text-[#12100E]/20'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div>
                <label htmlFor="rev-name" className="block text-xs font-semibold text-[#3A322B] mb-1">
                  Full Name *
                </label>
                <input
                  id="rev-name"
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g. Ayesha Siddiqua"
                  className="w-full px-3 py-2 text-sm bg-white border border-[#12100E]/15 rounded-[2px] focus:outline-none focus:border-[#D97706]"
                />
              </div>

              <div>
                <label htmlFor="rev-origin" className="block text-xs font-semibold text-[#3A322B] mb-1">
                  City &amp; Country *
                </label>
                <input
                  id="rev-origin"
                  type="text"
                  required
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  placeholder="e.g. Dhaka or London, UK"
                  className="w-full px-3 py-2 text-sm bg-white border border-[#12100E]/15 rounded-[2px] focus:outline-none focus:border-[#D97706]"
                />
              </div>

              <div>
                <label htmlFor="rev-group" className="block text-xs font-semibold text-[#3A322B] mb-1">
                  Guest Origin
                </label>
                <select
                  id="rev-group"
                  value={originGroup}
                  onChange={(e) => setOriginGroup(e.target.value as ReviewOriginGroup)}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#12100E]/15 rounded-[2px] focus:outline-none focus:border-[#D97706]"
                >
                  <option value="bangladeshi">Bangladeshi Guest</option>
                  <option value="international">International Guest</option>
                </select>
              </div>

              <div>
                <label htmlFor="rev-stay" className="block text-xs font-semibold text-[#3A322B] mb-1">
                  Room or Event
                </label>
                <select
                  id="rev-stay"
                  value={stayContext}
                  onChange={(e) => setStayContext(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#12100E]/15 rounded-[2px] focus:outline-none focus:border-[#D97706]"
                >
                  <option value="Deluxe Couple · Suite Stay">Deluxe Couple · Suite Stay</option>
                  <option value="Honeymoon Suite · Couple Escape">Honeymoon Suite · Couple Escape</option>
                  <option value="Royal Suite · Family Visit">Royal Suite · Family Visit</option>
                  <option value="Grand Suite · Luxury Stay">Grand Suite · Luxury Stay</option>
                  <option value="Royal Wedding Banquet">Royal Wedding Banquet</option>
                  <option value="Executive Deluxe · Business Stay">Executive Deluxe · Business Stay</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="rev-comment" className="block text-xs font-semibold text-[#3A322B] mb-1">
                Your Review *
              </label>
              <textarea
                id="rev-comment"
                required
                minLength={10}
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share what stood out during your stay at The Grand Mafi..."
                className="w-full px-3 py-2 text-sm bg-white border border-[#12100E]/15 rounded-[2px] focus:outline-none focus:border-[#D97706]"
              />
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="submit"
                className="px-6 py-2.5 bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:from-[#B45309] hover:to-[#92400E] text-white font-semibold text-xs rounded-[2px] shadow-sm transition-all duration-200 cursor-pointer"
              >
                Publish Feedback
              </button>
            </div>
          </form>
        )}

        {/* Reviews Grid */}
        <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredReviews.map((review) => (
            <article
              key={review.id}
              className="bg-[#FAF8F5] border border-[#12100E]/10 hover:border-[#D97706]/45 rounded-[2px] p-5 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-[#D97706]" aria-label={`${review.rating} out of 5 stars`}>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-3.5 h-3.5 ${s <= review.rating ? 'fill-current' : 'opacity-25'}`}
                      />
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6A5E52]">
                    {review.originGroup === 'international' ? (
                      <Globe2 className="w-3 h-3 text-[#9B7330]" />
                    ) : (
                      <MapPin className="w-3 h-3 text-[#7A1C1C]" />
                    )}
                    {review.originGroup === 'international' ? 'International' : 'Bangladesh'}
                  </span>
                </div>

                <div className="mt-3 relative">
                  <Quote className="w-5 h-5 text-[#D97706]/30 mb-1" aria-hidden="true" />
                  <p className="text-xs sm:text-sm text-[#3A322B] leading-relaxed">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-[#12100E]/10 flex items-end justify-between gap-2">
                <div>
                  <h3 className="font-serif text-base font-semibold text-[#12100E] leading-tight">
                    {review.guestName}
                  </h3>
                  <p className="text-[11px] text-[#6A5E52] mt-0.5">{review.origin}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[11px] font-semibold text-[#9B7330]">{review.stayContext}</p>
                  <p className="text-[10px] text-[#6A5E52]">{review.stayMonth}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
