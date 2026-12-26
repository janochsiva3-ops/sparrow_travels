import { revalidateTag } from 'next/cache';
import { isSignedIn } from '@/lib/gallery/auth';
import { cleanPhotos, GALLERY_TAG, readGallery, saveGallery, storeReady } from '@/lib/gallery/store';

const error = (code, status) => Response.json({ error: code }, { status });

export async function GET() {
  if (!(await isSignedIn())) return error('signed-out', 401);
  if (!storeReady()) return error('not-ready', 503);
  return Response.json(await readGallery(), { headers: { 'Cache-Control': 'no-store' } });
}

export async function PUT(request) {
  if (!(await isSignedIn())) return error('signed-out', 401);
  if (!storeReady()) return error('not-ready', 503);

  const body = await request.json().catch(() => null);
  const photos = cleanPhotos(body?.photos);
  if (!photos) return error('invalid', 400);

  const current = await readGallery();
  if (current.version !== body.version) return error('changed-elsewhere', 409);

  const version = await saveGallery(photos, current.photos);
  revalidateTag(GALLERY_TAG);
  return Response.json({ version, photos });
}
