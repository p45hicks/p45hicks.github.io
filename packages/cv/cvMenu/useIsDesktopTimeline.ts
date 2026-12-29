import { useSyncExternalStore } from 'react';

const DESKTOP_TIMELINE_MEDIA_QUERY = '(min-width: 768px)';

function subscribe(onChange: () => void): () => void {
  const mediaQueryList = window.matchMedia(DESKTOP_TIMELINE_MEDIA_QUERY);
  mediaQueryList.addEventListener('change', onChange);
  return () => mediaQueryList.removeEventListener('change', onChange);
}

function isDesktopTimeline(): boolean {
  return window.matchMedia(DESKTOP_TIMELINE_MEDIA_QUERY).matches;
}

/**
 * Whether the viewport is at least as wide as the desktop timeline breakpoint.
 * The value is right from the first render, and follows the viewport as it changes.
 */
export function useIsDesktopTimeline(): boolean {
  return useSyncExternalStore(subscribe, isDesktopTimeline);
}
