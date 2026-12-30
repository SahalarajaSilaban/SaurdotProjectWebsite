/**
 * Master toggle for the strict Coming Soon screen.
 * - Set `COMING_SOON_DEFAULT = false` here OR set `VITE_COMING_SOON=false` in Netlify
 *   Environment Variables to launch the full website immediately.
 * - Team members can preview the full website anytime via: `/?preview=saurdot`
 *   (and lock back to Coming Soon via: `/?preview=off`).
 */
export const COMING_SOON_DEFAULT = false;
export const PREVIEW_QUERY_KEY = 'preview';
export const PREVIEW_SECRET_VALUE = 'saurdot';
const PREVIEW_STORAGE_KEY = 'saurdot_preview_unlocked';

export function isComingSoonEnabled(): boolean {
  const envVal = import.meta.env.VITE_COMING_SOON as string | undefined;
  if (envVal !== undefined) {
    return envVal.toLowerCase() === 'true';
  }
  return COMING_SOON_DEFAULT;
}

export function resolveShouldShowComingSoon(): boolean {
  if (!isComingSoonEnabled()) return false;
  if (typeof window === 'undefined') return true;

  try {
    const url = new URL(window.location.href);
    const param = url.searchParams.get(PREVIEW_QUERY_KEY);

    if (param === PREVIEW_SECRET_VALUE) {
      window.sessionStorage.setItem(PREVIEW_STORAGE_KEY, '1');
      url.searchParams.delete(PREVIEW_QUERY_KEY);
      window.history.replaceState({}, '', url.pathname + url.search + url.hash);
      return false;
    }

    if (param === 'off') {
      window.sessionStorage.removeItem(PREVIEW_STORAGE_KEY);
      url.searchParams.delete(PREVIEW_QUERY_KEY);
      window.history.replaceState({}, '', url.pathname + url.search + url.hash);
      return true;
    }

    return window.sessionStorage.getItem(PREVIEW_STORAGE_KEY) !== '1';
  } catch {
    return true;
  }
}
