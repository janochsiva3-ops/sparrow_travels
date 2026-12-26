import { del, list, put } from '@vercel/blob';
import { unstable_cache } from 'next/cache';
import DEFAULT_PHOTOS from './defaultPhotos';

// Photos and the photo list are kept in the project's Vercel Blob store.
// Each save writes a new list, so visitors never get a half-updated or outdated one.
const LIST_PREFIX = 'gallery/list/';
const PHOTO_PREFIX = 'gallery/photos/';
const MAX_PHOTOS = 200;

export const GALLERY_TAG = 'gallery';

export const storeReady = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);

async function savedLists() {
  const { blobs } = await list({ prefix: LIST_PREFIX, limit: 1000 });
  return blobs.sort((a, b) => b.pathname.localeCompare(a.pathname));
}

/** The current photo list. `version` changes with every save. */
export async function readGallery() {
  if (!storeReady()) return { version: 'default', photos: DEFAULT_PHOTOS };
  const [latest] = await savedLists();
  if (!latest) return { version: 'default', photos: DEFAULT_PHOTOS };
  const response = await fetch(latest.url, { cache: 'no-store' });
  if (!response.ok) throw new Error(`Gallery list could not be read (${response.status})`);
  return { version: latest.pathname, photos: await response.json() };
}

const readForVisitors = unstable_cache(readGallery, ['gallery'], { tags: [GALLERY_TAG], revalidate: 86400 });

/**
 * The photo list for visitors. If the store can't be reached, an error here makes Next.js
 * keep the last good page. Only a build has no earlier page, so it uses the original photos.
 */
export async function getGalleryPhotos() {
  try {
    return (await readForVisitors()).photos;
  } catch (error) {
    if (process.env.NEXT_PHASE !== 'phase-production-build') throw error;
    console.error('Gallery fell back to the original photos:', error.message);
    return DEFAULT_PHOTOS;
  }
}

export async function savePhotoFile(bytes) {
  const blob = await put(`${PHOTO_PREFIX}photo.jpg`, bytes, {
    access: 'public',
    addRandomSuffix: true,
    contentType: 'image/jpeg',
  });
  return blob.url;
}

const text = (value) => (typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, 200) : '');
const size = (value) => (Number.isInteger(value) && value > 0 && value <= 10000 ? value : null);

function isGalleryImage(src) {
  if (DEFAULT_PHOTOS.some((photo) => photo.src === src)) return true;
  const url = typeof src === 'string' ? URL.parse(src) : null;
  return Boolean(
    url &&
      url.protocol === 'https:' &&
      url.hostname.endsWith('.public.blob.vercel-storage.com') &&
      url.pathname.startsWith(`/${PHOTO_PREFIX}`)
  );
}

/** Keeps only known fields. Returns null if the list is not valid. */
export function cleanPhotos(input) {
  if (!Array.isArray(input) || input.length > MAX_PHOTOS) return null;
  const photos = input.map((item) => ({
    id: text(item?.id),
    src: item?.src,
    width: size(item?.width),
    height: size(item?.height),
    caption: { en: text(item?.caption?.en), ta: text(item?.caption?.ta), si: text(item?.caption?.si) },
  }));
  const valid = photos.every((p) => p.id && p.width && p.height && isGalleryImage(p.src));
  const unique = new Set(photos.map((p) => p.id)).size === photos.length;
  return valid && unique ? photos : null;
}

/** Saves the list and deletes the files of removed photos. */
export async function saveGallery(photos, previousPhotos) {
  const stamp = String(Date.now()).padStart(15, '0');
  const saved = await put(`${LIST_PREFIX}${stamp}.json`, JSON.stringify(photos), {
    access: 'public',
    addRandomSuffix: true,
    contentType: 'application/json',
  });

  // Tidying up must not make a finished save look like a failure
  try {
    const kept = new Set(photos.map((photo) => photo.src));
    const previous = new Set(previousPhotos.map((photo) => photo.src));
    const dayAgo = Date.now() - 24 * 60 * 60 * 1000;
    const { blobs } = await list({ prefix: PHOTO_PREFIX, limit: 1000 });
    // Also clears photos that were uploaded but never saved, once they are a day old
    const removedFiles = blobs
      .filter(({ url, uploadedAt }) => !kept.has(url) && (previous.has(url) || uploadedAt < dayAgo))
      .map(({ url }) => url);
    const oldLists = (await savedLists()).slice(5).map((blob) => blob.url);
    const unwanted = [...removedFiles, ...oldLists];
    if (unwanted.length) await del(unwanted);
  } catch (error) {
    console.error('Old gallery files could not be deleted:', error.message);
  }
  return saved.pathname;
}
