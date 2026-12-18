import React from 'react';
import ReactDOM from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App';
import { LandscapeGate } from './components/LandscapeGate';
import './index.css';
import './responsive.css';

// The educational surface behaves like an app, not a selectable web document.
const isEditable=(target:EventTarget|null)=>target instanceof Element&&Boolean(target.closest('input,textarea,[contenteditable="true"]'));
document.addEventListener('contextmenu',event=>event.preventDefault(),{capture:true});
document.addEventListener('selectstart',event=>{if(!isEditable(event.target))event.preventDefault();},{capture:true});
document.addEventListener('dragstart',event=>{
  const target=event.target;
  if(target instanceof Element&&target.closest('img,a,svg')&&!target.closest('[draggable="true"]')&&!isEditable(target))event.preventDefault();
},{capture:true});

// Register Service Worker safely for offline PWA support
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  try {
    registerSW({
      immediate: true,
      onRegisteredSW(_swUrl, registration) {
        if (registration) {
          registration.update().catch(() => {});
        }
      },
      onRegisterError() {
        // Non-blocking fallback when SW is restricted in preview frames
      },
    });
  } catch {
    // ignore
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <LandscapeGate><App /></LandscapeGate>
  </React.StrictMode>,
);
