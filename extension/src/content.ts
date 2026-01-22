// content.ts — detect YouTube playlist, extract video IDs, autoplay and chain
type Playlist = {
  id: string;
  videos: string[];
};

let playlistIds: string[] = [];
let currentListId: string | null = null;

function getQueryParam(name: string, url = location.href) {
  const u = new URL(url);
  return u.searchParams.get(name);
}

function extractVideoIdFromHref(href: string): string | null {
  try {
    const u = new URL(href, location.origin);
    return u.searchParams.get('v');
  } catch (e) {
    return null;
  }
}

function gatherPlaylistVideoIds(): string[] {
  // Best-effort: look for playlist item links on the page
  const anchors = Array.from(document.querySelectorAll('a.yt-simple-endpoint, a')) as HTMLAnchorElement[];
  const ids: string[] = [];
  const seen = new Set<string>();
  for (const a of anchors) {
    const href = a.href || '';
    if (!href.includes('watch')) continue;
    const vid = extractVideoIdFromHref(href);
    if (!vid) continue;
    // Ensure link includes the same list param if present
    const list = getQueryParam('list');
    if (list) {
      try {
        const u = new URL(href);
        const l2 = u.searchParams.get('list');
        if (l2 && l2 !== list) continue;
      } catch (e) {}
    }
    if (!seen.has(vid)) {
      // quick filter: skip anchors that indicate deleted/private in text
      const label = (a.textContent || '').toLowerCase();
      if (label.includes('private') || label.includes('deleted') || label.includes('supprimée') || label.includes('privée')) continue;
      seen.add(vid);
      ids.push(vid);
    }
  }
  return ids;
}

async function tryPlay(video: HTMLVideoElement | null) {
  if (!video) return Promise.reject('no-video');
  return video.play();
}

async function goToVideo(videoId: string, listId?: string) {
  const url = new URL('/watch', location.origin);
  url.searchParams.set('v', videoId);
  if (listId) url.searchParams.set('list', listId);
  location.href = url.toString();
}

async function persistPlayedIndex(listId: string | null, index: number) {
  if (!listId) return;
  const key = `playlist:${listId}:lastIndex`;
  await browser.runtime.sendMessage({ command: 'persist-played-index', listId, index });
}

browser.runtime.onMessage.addListener((msg) => {
  if (!msg) return;
  if (msg.command === 'start-autoplay') {
    const video = document.querySelector('video') as HTMLVideoElement | null;
    tryPlay(video).catch(() => {
      browser.runtime.sendMessage({ event: 'autoplay-blocked' });
    });
    return;
  }
  if (msg.command === 'pause') {
    const video = document.querySelector('video') as HTMLVideoElement | null;
    if (video) video.pause();
    return;
  }
  if (msg.command === 'next') {
    const currentId = getQueryParam('v');
    const idx = playlistIds.indexOf(currentId || '');
    let nextIdx = idx + 1;
    while (nextIdx < playlistIds.length) {
      const nextId = playlistIds[nextIdx];
      // navigate to next
      await persistPlayedIndex(currentListId, nextIdx);
      await goToVideo(nextId, currentListId || undefined);
      return;
    }
    // nothing more
    browser.runtime.sendMessage({ event: 'playlist-empty' });
    return;
  }
});

// Main init flow
(async function init() {
  const listId = getQueryParam('list');
  if (!listId) return; // not a playlist page

  const settings = await browser.storage.local.get({ autoplay_enabled: false });
  const autoplayEnabled = !!settings.autoplay_enabled;

  const ids = gatherPlaylistVideoIds();
  playlistIds = ids;
  currentListId = listId;
  if (!ids.length) return;

  // Attempt autoplay if enabled
  const videoEl = document.querySelector('video') as HTMLVideoElement | null;
  if (autoplayEnabled && videoEl) {
    tryPlay(videoEl).catch(() => {
      // blocked — UI/popup will request user gesture
    });
  }

  // On video end, navigate to next available
  if (videoEl) {
    videoEl.addEventListener('ended', async () => {
      // find current video id
      const currentId = getQueryParam('v');
      const idx = ids.indexOf(currentId || '');
      let nextIdx = idx + 1;
      while (nextIdx < ids.length) {
        const nextId = ids[nextIdx];
        // navigate to next
        await persistPlayedIndex(listId, nextIdx);
        await goToVideo(nextId, listId);
        return;
      }
      // no more videos — do nothing
    });
  }
})();
