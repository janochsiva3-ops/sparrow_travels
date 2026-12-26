import { isSignedIn } from '@/lib/gallery/auth';
import { savePhotoFile, storeReady } from '@/lib/gallery/store';

const MAX_BYTES = 4 * 1024 * 1024;

// The gallery page shrinks photos to JPEG before sending them here
export async function POST(request) {
  if (!(await isSignedIn())) return Response.json({ error: 'signed-out' }, { status: 401 });
  if (!storeReady()) return Response.json({ error: 'not-ready' }, { status: 503 });

  const bytes = Buffer.from(await request.arrayBuffer());
  const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (!isJpeg || bytes.length > MAX_BYTES) return Response.json({ error: 'invalid' }, { status: 400 });

  return Response.json({ src: await savePhotoFile(bytes) });
}
