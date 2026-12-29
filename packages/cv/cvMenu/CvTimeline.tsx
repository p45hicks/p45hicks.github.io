import { useMemo, type JSX } from 'react';
import { Chrono, type TimelineProps } from 'react-chrono';

import type { CareerEntry } from '../CareerEntry';
import { useIsWideScreen } from './useIsWideScreen';

import 'react-chrono/dist/style.css';
import './CvTimeline.css';

/**
 * Shared CV timeline renderer.
 *
 * This is intentionally the single place where react-chrono is configured for CV timelines,
 * including theme, display behavior, semantic tags, and responsive mode selection.
 */

const CV_CHRONO_THEME: TimelineProps['theme'] = {
  primary: 'var(--cv-accent)',
  secondary: 'var(--cv-accent-strong)',
  timelineBgColor: 'var(--cv-surface)',
  textColor: 'var(--cv-text)',
  titleColor: 'var(--cv-text-muted)',
  titleColorActive: 'var(--cv-text)',
  cardBgColor: 'var(--cv-surface)',
  cardDetailsBackGround: 'var(--cv-surface)',
  cardDetailsColor: 'var(--cv-text)',
  cardTitleColor: 'var(--cv-text)',
  cardSubtitleColor: 'var(--cv-text-muted)',
  detailsColor: 'var(--cv-text)',
  toolbarBgColor: 'var(--cv-surface-muted)',
  toolbarTextColor: 'var(--cv-text)',
  toolbarBtnBgColor: 'var(--cv-surface-active)',
  shadowColor: 'var(--cv-border)'
};

const CV_CHRONO_BASE_PROPS: Omit<TimelineProps, 'items' | 'mode'> = {
  theme: CV_CHRONO_THEME,
  darkMode: {
    enabled: false,
    showToggle: false
  },
  display: {
    toolbar: {
      enabled: false
    }
  },
  content: {
    semanticTags: {
      title: 'span',
      subtitle: 'span'
    }
  },
  style: {
    classNames: {
      title: 'cv-chrono-title'
    }
  }
};

type TimelineItem = NonNullable<TimelineProps['items']>[number];

function toTimelineItem(entry: CareerEntry): TimelineItem {
  return {
    title: entry.yearRange,
    date: entry.startDate,
    cardTitle: entry.heading,
    cardSubtitle: entry.subheading,
    timelineContent: entry.details === undefined ? undefined : <div>{entry.details}</div>,
    hasNestedItems: entry.highlights.length > 0,
    items: entry.highlights.map((highlight) => ({ cardDetailedText: highlight }))
  };
}

export function CvTimeline({ entries }: { entries: CareerEntry[] }): JSX.Element {
  const isWideScreen = useIsWideScreen();
  const items = useMemo(() => entries.map(toTimelineItem), [entries]);

  return (
    <div className='cv-timeline-wrap'>
      <div className='cv-timeline'>
        <Chrono
          {...CV_CHRONO_BASE_PROPS}
          mode={isWideScreen ? 'alternating' : 'vertical'}
          items={items}
        />
      </div>
    </div>
  );
}
