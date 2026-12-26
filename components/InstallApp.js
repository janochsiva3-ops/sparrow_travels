'use client';

import { useEffect, useState } from 'react';
import { useT } from '@/lib/i18n/client';

// Chrome, Edge and Samsung Internet hand the page an install prompt, sometimes before this button is drawn
let installPrompt = null;
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (event) => {
    installPrompt = event;
    window.dispatchEvent(new Event('installpromptready'));
  });
}

function phoneType() {
  const { userAgent, platform, maxTouchPoints } = navigator;
  if (/iPhone|iPad|iPod/.test(userAgent) || (platform === 'MacIntel' && maxTouchPoints > 1)) return 'ios';
  return /Android/.test(userAgent) ? 'android' : null;
}

/** Installs the website as an app, or explains how where the browser has no install prompt. */
export default function InstallApp() {
  const { t } = useT();
  const [phone, setPhone] = useState(null);
  const [visible, setVisible] = useState(false);
  const [showSteps, setShowSteps] = useState(false);

  useEffect(() => {
    navigator.serviceWorker?.register('/sw.js').catch(() => {});

    const installed = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    if (installed) return undefined;

    const type = phoneType();
    setPhone(type);
    setVisible(Boolean(type || installPrompt));

    const show = () => setVisible(true);
    const hide = () => setVisible(false);
    window.addEventListener('installpromptready', show);
    window.addEventListener('appinstalled', hide);
    return () => {
      window.removeEventListener('installpromptready', show);
      window.removeEventListener('appinstalled', hide);
    };
  }, []);

  if (!visible) return null;

  const install = async () => {
    if (!installPrompt) {
      setShowSteps((open) => !open);
      return;
    }
    const prompt = installPrompt;
    installPrompt = null; // A prompt can only be used once
    await prompt.prompt();
  };

  return (
    <div className="install-app">
      <button type="button" className="install-app-btn" onClick={install}>
        <i className="fa-solid fa-mobile-screen-button" aria-hidden="true"></i> {t('Install Our App')}
      </button>
      <div role="status">
        {showSteps && (
          <p className="install-app-steps">
            {phone === 'ios'
              ? t('Tap the Share button in your browser, then choose "Add to Home Screen".')
              : t('Open your browser menu (⋮), then choose "Add to Home screen" or "Install app".')}{' '}
            {t('If you opened this page inside Facebook or Instagram, open it in Safari or Chrome first.')}
          </p>
        )}
      </div>
    </div>
  );
}
