'use client';

import { useEffect, useState } from 'react';

const LONGEST_SIDE = 1600;

const MESSAGES = {
  'wrong-password': 'That password is not correct. Please try again.',
  'not-ready': 'The gallery is not set up yet. The password and photo storage must be added in Vercel first.',
  'signed-out': 'You have been signed out. Please open this page again and sign in.',
  'changed-elsewhere': 'The gallery was changed on another phone or computer. Please reload this page and make your changes again.',
};
const messageFor = (code) => MESSAGES[code] || 'Something went wrong. Please check your internet connection and try again.';

async function call(url, options) {
  const response = await fetch(url, options);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || 'failed');
  return data;
}

const sendJson = (method, body) => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});

/** Makes the photo smaller, turns it the right way up and drops hidden details such as location. */
async function shrinkPhoto(file) {
  const image = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const scale = Math.min(1, LONGEST_SIDE / Math.max(image.width, image.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
  image.close();
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.85));
  if (!blob) throw new Error('unreadable');
  return { blob, width: canvas.width, height: canvas.height };
}

function SignIn({ onSignedIn }) {
  const [password, setPassword] = useState('');
  const [problem, setProblem] = useState('');
  const [busy, setBusy] = useState(false);

  const signIn = async (event) => {
    event.preventDefault();
    setBusy(true);
    setProblem('');
    try {
      await call('/api/gallery/login', sendJson('POST', { password }));
      await onSignedIn();
    } catch (error) {
      setProblem(messageFor(error.message));
    }
    setBusy(false);
  };

  return (
    <form onSubmit={signIn} className="gallery-sign-in">
      <div className="form-group">
        <label htmlFor="gallery-password">Password</label>
        <input
          id="gallery-password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
      </div>
      {problem && <p className="gallery-problem" role="alert">{problem}</p>}
      <button type="submit" className="btn btn-primary btn-full" disabled={busy}>
        {busy ? 'Signing in...' : 'Sign In'}
      </button>
    </form>
  );
}

function PhotoEditor({ photo, isFirst, isLast, onCaption, onMove, onRemove }) {
  const field = (lang, label) => (
    <div className="form-group">
      <label htmlFor={`${photo.id}-${lang}`}>{label}</label>
      <input
        id={`${photo.id}-${lang}`}
        type="text"
        maxLength={200}
        value={photo.caption[lang]}
        onChange={(event) => onCaption(lang, event.target.value)}
      />
    </div>
  );

  return (
    <li className="gallery-item">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photo.src} alt="" loading="lazy" />
      <div className="gallery-item-fields">
        {field('en', 'Caption')}
        <details>
          <summary>Tamil and Sinhala captions (optional)</summary>
          {field('ta', 'Tamil caption')}
          {field('si', 'Sinhala caption')}
        </details>
        <div className="gallery-item-buttons">
          <button type="button" onClick={() => onMove(-1)} disabled={isFirst}>↑ Move up</button>
          <button type="button" onClick={() => onMove(1)} disabled={isLast}>↓ Move down</button>
          <button type="button" className="danger" onClick={onRemove}>Remove</button>
        </div>
      </div>
    </li>
  );
}

export default function GalleryManager() {
  const [view, setView] = useState('loading'); // loading, sign-in, editor or problem
  const [version, setVersion] = useState('');
  const [photos, setPhotos] = useState([]);
  const [changed, setChanged] = useState(false);
  const [removed, setRemoved] = useState(null); // the last removed photo, so it can be put back
  const [busy, setBusy] = useState('');
  const [notice, setNotice] = useState('');
  const [problem, setProblem] = useState('');

  const load = async () => {
    const gallery = await call('/api/gallery');
    setVersion(gallery.version);
    setPhotos(gallery.photos);
    setView('editor');
  };

  useEffect(() => {
    load().catch((error) => {
      if (error.message === 'signed-out') return setView('sign-in');
      setProblem(messageFor(error.message));
      setView('problem');
    });
  }, []);

  // Warn before closing the page with unsaved changes
  useEffect(() => {
    if (!changed) return undefined;
    const warn = (event) => event.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [changed]);

  const change = (update) => {
    setPhotos(update);
    setChanged(true);
    setNotice('');
  };

  const addPhotos = async (event) => {
    const files = [...event.target.files];
    event.target.value = '';
    setProblem('');
    const failed = [];
    for (const [index, file] of files.entries()) {
      setBusy(`Adding photo ${index + 1} of ${files.length}...`);
      try {
        const { blob, width, height } = await shrinkPhoto(file);
        const { src } = await call('/api/gallery/photos', {
          method: 'POST',
          headers: { 'Content-Type': 'image/jpeg' },
          body: blob,
        });
        const photo = { id: crypto.randomUUID(), src, width, height, caption: { en: '', ta: '', si: '' } };
        change((current) => [photo, ...current]);
      } catch (error) {
        if (error.message === 'signed-out') {
          failed.length = 0;
          setProblem(messageFor(error.message));
          break;
        }
        failed.push(file.name);
      }
    }
    if (failed.length) {
      setProblem(`These photos could not be added: ${failed.join(', ')}. Please try again, or use a JPG photo.`);
    }
    setBusy('');
  };

  const move = (index, by) =>
    change((current) => {
      const next = [...current];
      [next[index], next[index + by]] = [next[index + by], next[index]];
      return next;
    });

  const setCaption = (id, lang, value) =>
    change((current) =>
      current.map((photo) =>
        photo.id === id ? { ...photo, caption: { ...photo.caption, [lang]: value } } : photo
      )
    );

  const remove = (index) => {
    setRemoved({ photo: photos[index], index });
    change((current) => current.filter((_, i) => i !== index));
  };

  const undoRemove = () => {
    change((current) => current.toSpliced(removed.index, 0, removed.photo));
    setRemoved(null);
  };

  const save = async () => {
    setBusy('Saving...');
    setProblem('');
    try {
      const saved = await call('/api/gallery', sendJson('PUT', { version, photos }));
      setVersion(saved.version);
      setPhotos(saved.photos);
      setChanged(false);
      setRemoved(null);
      setNotice('Saved. Your gallery page is updated.');
    } catch (error) {
      setProblem(messageFor(error.message));
    }
    setBusy('');
  };

  const signOut = async () => {
    try {
      await call('/api/gallery/login', { method: 'DELETE' });
      setChanged(false);
      setView('sign-in');
    } catch (error) {
      setProblem(messageFor(error.message));
    }
  };

  if (view === 'loading') return <p>Loading...</p>;
  if (view === 'sign-in') return <SignIn onSignedIn={load} />;
  if (view === 'problem') return <p className="gallery-problem" role="alert">{problem}</p>;

  return (
    <>
      <p>Add photos, type captions and change the order. Visitors see your changes after you press Save.</p>
      <label className={`btn btn-accent gallery-add ${busy ? 'disabled' : ''}`}>
        + Add Photos
        <input type="file" accept="image/*" multiple onChange={addPhotos} disabled={Boolean(busy)} />
      </label>

      <ul className="gallery-items">
        {photos.map((photo, index) => (
          <PhotoEditor
            key={photo.id}
            photo={photo}
            isFirst={index === 0}
            isLast={index === photos.length - 1}
            onCaption={(lang, value) => setCaption(photo.id, lang, value)}
            onMove={(by) => move(index, by)}
            onRemove={() => remove(index)}
          />
        ))}
      </ul>

      <button type="button" className="btn btn-outline" onClick={signOut} disabled={Boolean(busy)}>Sign Out</button>

      <div className="gallery-save-bar">
        <div role="status">
          {problem && <span className="gallery-problem">{problem}</span>}
          {!problem && (busy || notice || (changed ? 'You have changes that are not saved yet.' : ''))}
          {removed && !busy && (
            <button type="button" className="gallery-undo" onClick={undoRemove}>Put removed photo back</button>
          )}
        </div>
        <button type="button" className="btn btn-primary" onClick={save} disabled={!changed || Boolean(busy)}>Save</button>
      </div>
    </>
  );
}
