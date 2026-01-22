// background.ts — handle storage and forward play requests to active tab
browser.runtime.onMessage.addListener(async (msg, sender) => {
  if (msg?.command === 'set-autoplay') {
    await browser.storage.local.set({ autoplay_enabled: !!msg.value });
    return { status: 'ok' };
  }
  if (msg?.command === 'request-play') {
    const tabs = await browser.tabs.query({ active: true, currentWindow: true });
    if (tabs.length) {
      await browser.tabs.sendMessage(tabs[0].id as number, { command: 'start-autoplay' });
    }
  }
  if (msg?.command === 'request-pause') {
    const tabs = await browser.tabs.query({ active: true, currentWindow: true });
    if (tabs.length) {
      await browser.tabs.sendMessage(tabs[0].id as number, { command: 'pause' });
    }
  }
  if (msg?.command === 'request-next') {
    const tabs = await browser.tabs.query({ active: true, currentWindow: true });
    if (tabs.length) {
      await browser.tabs.sendMessage(tabs[0].id as number, { command: 'next' });
    }
  }

  if (msg?.command === 'persist-played-index') {
    // Persist last played index for a playlist
    const { listId, index } = msg;
    if (listId != null && typeof index === 'number') {
      const key = `playlist:${listId}:lastIndex`;
      await browser.storage.local.set({ [key]: index });
    }
  }
  if (msg?.command === 'set-default-playlist') {
    await browser.storage.local.set({ default_playlist: msg.value || '' });
    return { status: 'ok' };
  }
  if (msg?.command === 'open-playlist') {
    const playlistRaw = msg.playlist || '';
    // normalize: accept full URL or just id
    let listId = playlistRaw;
    try {
      const u = new URL(playlistRaw);
      listId = u.searchParams.get('list') || u.pathname.split('/').pop() || playlistRaw;
    } catch (e) {
      // not a URL, assume id
    }
    const url = `https://www.youtube.com/playlist?list=${encodeURIComponent(listId)}`;
    await browser.tabs.create({ url });
    return { status: 'ok' };
  }
  // Events forwarded from content scripts (e.g. autoplay blocked, playlist-empty)
  if (msg?.event) {
    // persist last status and notify popup if open
    await browser.storage.local.set({ last_status: msg.event });
    try {
      browser.runtime.sendMessage({ event: 'status', status: msg.event });
    } catch (e) {
      // ignore if no listeners
    }
    return { status: 'ok' };
  }
});
