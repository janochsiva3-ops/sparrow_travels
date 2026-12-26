// Reads the reviews Google picks (up to 5, most relevant first) for Sparrow Travels on Google Maps.
// Needs GOOGLE_REVIEWS_KEY (a Google key with Places API (New) enabled) in the Vercel project settings.
// Google does not allow reviews to be stored, so every answer is fresh and nothing is cached.
import { LANGUAGES } from '@/lib/i18n/languages';

const PLACE_ID = process.env.GOOGLE_PLACE_ID || 'ChIJUyOqMgCV_joRS6IldpqxtmI';
const FIELDS = 'rating,userRatingCount,reviews';

const answer = (body, status = 200) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

const httpsUrl = (value) => (typeof value === 'string' && value.startsWith('https://') ? value : null);

function toReview(review) {
  return {
    // The customer's own words, not Google's translation
    text: review.originalText?.text || review.text?.text || '',
    rating: Math.min(5, Math.max(1, Math.round(review.rating || 0))),
    when: review.relativePublishTimeDescription || '',
    url: httpsUrl(review.googleMapsUri),
    name: review.authorAttribution?.displayName || 'Google Maps',
    photo: httpsUrl(review.authorAttribution?.photoUri),
    profile: httpsUrl(review.authorAttribution?.uri),
  };
}

export async function GET(request) {
  const key = process.env.GOOGLE_REVIEWS_KEY;
  if (!key) return answer({ error: 'not-ready' }, 503);
  // Each call counts towards Google's monthly allowance, so only our own pages may ask
  if (request.headers.get('sec-fetch-site') !== 'same-origin') return answer({ error: 'forbidden' }, 403);

  const asked = new URL(request.url).searchParams.get('lang');
  const lang = LANGUAGES.some(({ code }) => code === asked) ? asked : 'en';

  try {
    const response = await fetch(`https://places.googleapis.com/v1/places/${PLACE_ID}?languageCode=${lang}`, {
      headers: { 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': FIELDS },
      cache: 'no-store',
      signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) {
      console.error('Google reviews: Google answered', response.status);
      return answer({ error: 'unavailable' }, 502);
    }
    const place = await response.json();
    return answer({
      rating: place.rating ?? null,
      count: place.userRatingCount ?? null,
      reviews: (place.reviews || []).map(toReview),
    });
  } catch (cause) {
    console.error('Google reviews: request failed', cause?.name);
    return answer({ error: 'unavailable' }, 502);
  }
}
