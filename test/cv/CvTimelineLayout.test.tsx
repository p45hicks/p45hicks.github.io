import { afterEach, describe, it, expect } from 'bun:test';
import '@testing-library/jest-dom';
import { act, render, waitFor } from '@testing-library/react';

import type { ResumeSchema } from '@p45hicks/cv';
import { createCvSections } from '@p45hicks/cv';

const cv: ResumeSchema = {
  work: [
    { name: 'Example Widgets', startDate: '2015-06-15' },
    { name: 'Sample Gadgets', startDate: '2012-03-01', endDate: '2014-06-15' }
  ]
};

const realMatchMedia = window.matchMedia;

/** Stand in for a screen of a given width, which can then be resized. */
function useScreen(initialWidth: number) {
  let width = initialWidth;
  const listeners = new Map<(event: { matches: boolean }) => void, string>();
  // Other media queries, such as reduced motion, never match.
  const matches = (query: string) => {
    const minWidth = /min-width: (\d+)px/.exec(query)?.[1];
    return minWidth !== undefined && width >= Number(minWidth);
  };

  window.matchMedia = (query: string) => ({
    get matches() {
      return matches(query);
    },
    addEventListener: (_type: string, listener: (event: { matches: boolean }) => void) => listeners.set(listener, query),
    removeEventListener: (_type: string, listener: (event: { matches: boolean }) => void) => listeners.delete(listener)
  }) as unknown as MediaQueryList;

  return {
    resizeTo(newWidth: number) {
      width = newWidth;
      act(() => listeners.forEach((query, listener) => listener({ matches: matches(query) })));
    }
  };
}

function ExperienceTimeline() {
  return createCvSections(cv).find((section) => section.id === 'experience')?.content;
}

// The layout is only visible in the timeline library's class name.
const shownLayout = () => document.querySelector('.timeline-wrapper')?.classList;

describe('CV timeline layout', () => {
  afterEach(() => {
    window.matchMedia = realMatchMedia;
  });

  it('alternates sides on a wide screen', async () => {
    useScreen(1200);

    render(<ExperienceTimeline />);

    await waitFor(() => expect(shownLayout()).toContain('vertical_alternating'));
  });

  it('stacks in one column on a narrow screen', async () => {
    useScreen(400);

    render(<ExperienceTimeline />);

    await waitFor(() => expect(shownLayout()).toContain('vertical'));
  });

  it.each([
    ['wide', 1200],
    ['narrow', 400]
  ])('labels each entry with its years on a %s screen', async (_name, width) => {
    useScreen(width);

    render(<ExperienceTimeline />);

    await waitFor(() => expect(document.body).toHaveTextContent('2012 - 2014'));
    expect(document.body).toHaveTextContent('2015 - present');
  });

  it('changes layout when the screen is resized', async () => {
    const screenSize = useScreen(400);
    render(<ExperienceTimeline />);

    screenSize.resizeTo(1200);
    await waitFor(() => expect(shownLayout()).toContain('vertical_alternating'));

    screenSize.resizeTo(400);
    await waitFor(() => expect(shownLayout()).toContain('vertical'));
  });
});
