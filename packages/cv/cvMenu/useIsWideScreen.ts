import { useSyncExternalStore } from 'react';

const WIDE_SCREEN_MEDIA_QUERY = '(min-width: 768px)';

function subscribe(onChange: () => void): () => void {
  const mediaQueryList = window.matchMedia(WIDE_SCREEN_MEDIA_QUERY);
  mediaQueryList.addEventListener('change', onChange);
  return () => mediaQueryList.removeEventListener('change', onChange);
}

function isWideScreen(): boolean {
  return window.matchMedia(WIDE_SCREEN_MEDIA_QUERY).matches;
}

/**
 * Whether the viewport is at least as wide as the wide screen breakpoint.
 * The value is right from the first render, and follows the viewport as it changes.
 */
export function useIsWideScreen(): boolean {
  return useSyncExternalStore(subscribe, isWideScreen);
}
