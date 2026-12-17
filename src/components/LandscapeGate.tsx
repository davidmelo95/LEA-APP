import React, { useEffect, useState } from 'react';

const QUERY = '(orientation: portrait)';
type LockableOrientation = ScreenOrientation & { lock?: (orientation: 'landscape') => Promise<void> };

export function LandscapeGate({ children }: { children: React.ReactNode }) {
  const [portrait, setPortrait] = useState(() => window.matchMedia(QUERY).matches);
  const [message, setMessage] = useState('');
  useEffect(() => {
    const media = window.matchMedia(QUERY);
    const sync = () => { setPortrait(media.matches); if (!media.matches) setMessage(''); };
    media.addEventListener('change', sync);
    sync();
    return () => media.removeEventListener('change', sync);
  }, []);

  const enterLandscape = async () => {
    try {
      if (!document.fullscreenElement && !window.matchMedia('(display-mode: fullscreen)').matches && document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      }
      const orientation = screen.orientation as LockableOrientation | undefined;
      if (orientation?.lock) await orientation.lock('landscape');
    } catch {
      // Embedded previews, iOS and some browsers do not allow this API.
    }
    if (window.matchMedia(QUERY).matches) setMessage('Gira tu dispositivo físicamente para continuar.');
  };

  return <>
    <div className="lea-landscape-app" inert={portrait} aria-hidden={portrait || undefined}>{children}</div>
    {portrait && <section className="lea-rotate-screen" data-testid="rotate-screen" aria-labelledby="lea-rotate-title">
      <svg className="lea-rotate-device" viewBox="0 0 180 130" width="180" height="130" aria-hidden="true">
        <g className="lea-rotate-icon">
          <rect x="49" y="8" width="82" height="114" rx="13" fill="#5b5075"/>
          <rect x="55" y="16" width="70" height="98" rx="8" fill="#d8eee4"/>
          <path d="M55 87Q73 53 91 85Q106 61 125 84V106Q125 114 117 114H63Q55 114 55 106Z" fill="#9bc4ac"/>
          <circle cx="108" cy="35" r="9" fill="#f6d99d"/>
          <path d="M88 45l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" fill="#fff9e5"/>
        </g>
      </svg>
      <h1 id="lea-rotate-title">¡Gira tu dispositivo!</h1>
      <p>Una gran aventura te espera en horizontal.</p>
      {<button type="button" onClick={enterLandscape}>Jugar en horizontal</button>}
      {message && <p role="status">{message}</p>}
    </section>}
  </>;
}
