(() => {
  'use strict';
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', async () => {
      try {
        const workerURL = new URL('/swl-app-worker.js', location.origin).href;
        const existing = await navigator.serviceWorker.getRegistration('/');
        const workers = existing ? [existing.active, existing.waiting, existing.installing].filter(Boolean) : [];
        if (workers.some(worker => worker.scriptURL !== workerURL)) {
          console.info('SWL app: existing service worker preserved.');
          return;
        }
        await navigator.serviceWorker.register('/swl-app-worker.js', {scope:'/'});
      } catch (error) {
        console.warn('SWL app: service worker registration failed.', error);
      }
    });
  }

  // Optional homepage install button. The app remains installable via browser menus.
  let promptEvent = null;
  const button = document.getElementById('install-swl-app');
  const instructions = document.getElementById('swl-install-instructions');
  const standalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (button && standalone()) button.hidden = true;
  window.addEventListener('beforeinstallprompt', event => {
    if (!button) return;
    event.preventDefault();
    promptEvent = event;
  });
  button?.addEventListener('click', async () => {
    if (standalone()) return;
    if (promptEvent) {
      const prompt = promptEvent;
      promptEvent = null;
      try {
        await prompt.prompt();
        const choice = await prompt.userChoice;
        if (choice.outcome === 'accepted') button.hidden = true;
        return;
      } catch (error) {
        console.warn('SWL app: native installation prompt unavailable.', error);
      }
    }
    const message = 'iPhone: open in Safari, tap Share, then Add to Home Screen and Open as Web App (if shown). Android: open in Chrome, tap the menu, then Add to Home screen or Install app.';
    if (instructions) {
      instructions.textContent = message;
      instructions.hidden = false;
    } else {
      window.alert(message);
    }
  });
  window.addEventListener('appinstalled', () => {
    promptEvent = null;
    if (button) button.hidden = true;
    if (instructions) instructions.hidden = true;
  });
})();
