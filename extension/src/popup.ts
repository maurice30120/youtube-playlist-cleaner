document.addEventListener('DOMContentLoaded', async () => {
  const autoplayEl = document.getElementById('autoplay') as HTMLInputElement | null;
  const playBtn = document.getElementById('play') as HTMLButtonElement | null;

  if (!autoplayEl || !playBtn) return;

  const settings = await browser.storage.local.get(['autoplay_enabled']);
  autoplayEl.checked = !!settings.autoplay_enabled;
  autoplayEl.addEventListener('change', () => {
    browser.runtime.sendMessage({ command: 'set-autoplay', value: autoplayEl.checked });
  });

  playBtn.addEventListener('click', () => {
    browser.runtime.sendMessage({ command: 'request-play' });
  });

  const pauseBtn = document.getElementById('pause') as HTMLButtonElement | null;
  const nextBtn = document.getElementById('next') as HTMLButtonElement | null;
  const statusEl = document.getElementById('status') as HTMLElement | null;

  if (pauseBtn) {
    pauseBtn.addEventListener('click', () => {
      browser.runtime.sendMessage({ command: 'request-pause' });
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      browser.runtime.sendMessage({ command: 'request-next' });
    });
  }

  // Show any last status on load
  if (statusEl) {
    const s = await browser.storage.local.get(['last_status']);
    statusEl.textContent = s.last_status || '';
    browser.runtime.onMessage.addListener((msg) => {
      if (msg?.event === 'status') {
        statusEl.textContent = msg.status || '';
      }
    });
  }

  // Default playlist controls
  const defaultInput = document.getElementById('defaultPlaylist') as HTMLInputElement | null;
  const saveBtn = document.getElementById('savePlaylist') as HTMLButtonElement | null;
  const launchBtn = document.getElementById('launchPlaylist') as HTMLButtonElement | null;
  if (!defaultInput || !saveBtn || !launchBtn) return;

  const s2 = await browser.storage.local.get(['default_playlist']);
  defaultInput.value = s2.default_playlist || '';

  saveBtn.addEventListener('click', async () => {
    const v = defaultInput.value.trim();
    await browser.runtime.sendMessage({ command: 'set-default-playlist', value: v });
    // reflect persisted value
    const res = await browser.storage.local.get(['default_playlist']);
    defaultInput.value = res.default_playlist || '';
  });

  launchBtn.addEventListener('click', async () => {
    const res = await browser.storage.local.get(['default_playlist']);
    const playlist = (res.default_playlist || '').trim();
    if (!playlist) {
      alert('Aucune playlist par défaut enregistrée.');
      return;
    }
    // send to background to open the playlist
    browser.runtime.sendMessage({ command: 'open-playlist', playlist });
  });
});
