import { endSession, isCorrectPassword, passwordReady, startSession } from '@/lib/gallery/auth';

export async function POST(request) {
  if (!passwordReady()) return Response.json({ error: 'not-ready' }, { status: 503 });
  const body = await request.json().catch(() => null);
  if (!isCorrectPassword(body?.password)) {
    await new Promise((resolve) => setTimeout(resolve, 1000)); // slows down guessing
    return Response.json({ error: 'wrong-password' }, { status: 401 });
  }
  await startSession();
  return Response.json({ ok: true });
}

export async function DELETE() {
  await endSession();
  return Response.json({ ok: true });
}
