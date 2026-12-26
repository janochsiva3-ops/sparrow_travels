'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useT } from '@/lib/i18n/client';

export default function GalleryGrid({ photos }) {
  const { t } = useT();
  const dialog = useRef(null);
  const [openIndex, setOpenIndex] = useState(null);
  const open = openIndex === null ? null : photos[openIndex];
  const step = (by) => setOpenIndex((index) => (index + by + photos.length) % photos.length);

  useEffect(() => {
    if (open && !dialog.current.open) dialog.current.showModal();
  }, [open]);

  return (
    <>
      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <figure key={photo.id}>
            <button type="button" onClick={() => setOpenIndex(index)} aria-label={photo.caption || t('Open photo {n}', { n: index + 1 })}>
              <Image src={photo.src} alt={photo.caption || t('Sparrow Travels trip photo')} fill sizes="(max-width: 768px) 50vw, 33vw" />
            </button>
            {photo.caption && <figcaption>{photo.caption}</figcaption>}
          </figure>
        ))}
      </div>

      <dialog
        ref={dialog}
        className="gallery-dialog"
        aria-label={t('Photo Gallery')}
        onClose={() => setOpenIndex(null)}
        onClick={(event) => event.target === dialog.current && dialog.current.close()}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') step(1);
          if (event.key === 'ArrowLeft') step(-1);
        }}
      >
        {open && (
          <>
            <Image
              key={open.id}
              src={open.src}
              alt={open.caption || t('Sparrow Travels trip photo')}
              width={open.width}
              height={open.height}
              sizes="100vw"
            />
            {open.caption && <p>{open.caption}</p>}
            <div className="gallery-dialog-buttons">
              <button type="button" onClick={() => step(-1)} aria-label={t('Previous photo')}>‹</button>
              <button type="button" onClick={() => dialog.current.close()}>{t('Close')}</button>
              <button type="button" onClick={() => step(1)} aria-label={t('Next photo')}>›</button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
