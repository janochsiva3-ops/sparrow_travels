'use client';

import { useT } from '@/lib/i18n/client';
import { useState, useEffect, useRef } from 'react';

// Shown until Google's reviews arrive, and whenever Google cannot be reached
const TESTIMONIALS = [
  {
    stars: '★★★★★',
    text: `"Very friendly and good driving. Affordable price recharge to jaffna. Vehicles very comfortable."`,
    avatar: 'JT',
    avatarBg: '#4285F4',
    name: 'Jeyakarthik Thangavel',
    role: 'Google Reviewer • 5.0 ★★★★★',
  },
  {
    stars: '★★★★★',
    text: `"Excellent service, clean vehicle, polite driver. Safe and comfortable trip. I recommend Sparrow Travels to everyone."`,
    avatar: 'SP',
    avatarBg: '#34A853',
    name: 'Sivanesan Pavalan',
    role: 'Google Reviewer • 5.0 ★★★★★',
  },
  {
    stars: '★★★★★',
    text: `"Very good quality vehicle. Clean and easy to travel anywhere sparrow travels."`,
    avatar: 'KR',
    avatarBg: '#EA4335',
    name: 'Kps Rajeevan',
    role: 'Google Reviewer • 5.0 ★★★★★',
  },
];

const requests = {};

/** Asks Google once per visit and language; resolves to null when there is nothing to show. */
function loadGoogleReviews(lang) {
  requests[lang] ??= fetch(`/api/reviews?lang=${lang}`)
    .then((response) => (response.ok ? response.json() : null))
    .then((data) => (data?.reviews?.length ? data : null))
    .catch(() => null);
  return requests[lang];
}

function GoogleReview({ review, t }) {
  const [photoFailed, setPhotoFailed] = useState(false);
  return (
    <div className="testimonial-card">
      <div className="testimonial-stars" role="img" aria-label={t('{n} out of 5 stars', { n: review.rating })}>
        {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
      </div>
      {review.text && <p className="testimonial-text google-review-text">{review.text}</p>}
      <div className="testimonial-author">
        {review.photo && !photoFailed ? (
          // eslint-disable-next-line @next/next/no-img-element -- Google's photos may not be copied or resized by us
          <img
            className="testimonial-avatar"
            src={review.photo}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setPhotoFailed(true)}
          />
        ) : (
          <div className="testimonial-avatar" style={{ color: '#fff' }}>{[...review.name][0]}</div>
        )}
        <div className="testimonial-author-info">
          <p className="name">
            {review.profile
              ? <a href={review.profile} target="_blank" rel="noopener noreferrer">{review.name}</a>
              : review.name}
          </p>
          <p className="role">{review.when}</p>
          {review.url && (
            <a className="google-review-link" href={review.url} target="_blank" rel="noopener noreferrer">
              {t('Read this review on')} <span translate="no">Google Maps</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function TestimonialSlider() {
  const { t, lang } = useT();
  const [current, setCurrent] = useState(0);
  const [google, setGoogle] = useState(null);
  const slider = useRef(null);
  const total = google ? google.reviews.length : TESTIMONIALS.length;

  // Google counts every request, so only ask when the visitor gets close to this section
  useEffect(() => {
    let active = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      loadGoogleReviews(lang).then((data) => {
        if (!active || !data) return;
        setCurrent(0);
        setGoogle(data);
      });
    }, { rootMargin: '400px' });
    observer.observe(slider.current);
    return () => {
      active = false;
      observer.disconnect();
    };
  }, [lang]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, google ? 8000 : 5000);
    return () => clearInterval(timer);
  }, [total, google]);

  return (
    <div className="testimonial-slider" ref={slider}>
      <div
        className="testimonial-track"
        style={{ transform: `translateX(-${current * 100}%)`, transition: 'transform 0.5s ease-in-out' }}
      >
        {google ? google.reviews.map((review, idx) => (
          <GoogleReview review={review} t={t} key={review.url || idx} />
        )) : TESTIMONIALS.map((review, idx) => (
          <div className="testimonial-card" key={idx}>
            <div className="testimonial-stars">{review.stars}</div>
            <p className="testimonial-text">{review.text}</p>
            <div className="testimonial-author">
              <div className="testimonial-avatar" style={{ background: review.avatarBg, color: '#fff' }}>
                {review.avatar}
              </div>
              <div className="testimonial-author-info">
                <p className="name">{review.name}</p>
                <p className="role">{review.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="slider-dots mt-3">
        {Array.from({ length: total }, (_, idx) => (
          <button
            key={idx}
            className={`dot ${current === idx ? 'active' : ''}`}
            aria-label={t('Slide {n}', { n: idx + 1 })}
            onClick={() => setCurrent(idx)}
          />
        ))}
      </div>
      {google && (
        <p className="google-review-note">
          {google.rating && google.count && (
            <strong>{t('{rating} out of 5 from {count} reviews', { rating: google.rating, count: google.count })}{' · '}</strong>
          )}
          {t('Most relevant reviews from')} <span translate="no">Google Maps</span>
        </p>
      )}
    </div>
  );
}
