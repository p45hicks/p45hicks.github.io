import { afterEach, describe, it, expect } from 'bun:test';
import { act, renderHook } from '@testing-library/react';

import { useIsWideScreen } from '@p45hicks/cv/cvMenu/useIsWideScreen';

const { happyDOM } = window as unknown as {
  happyDOM: { setViewport(viewport: { width: number }): void };
};
const originalWidth = window.innerWidth;
const breakpoint = 768;

const resizeTo = (width: number) => act(() => happyDOM.setViewport({ width }));

describe('useIsWideScreen', () => {
  afterEach(() => {
    happyDOM.setViewport({ width: originalWidth });
  });

  it.each([
    [breakpoint - 1, false],
    [breakpoint, true]
  ])('answers for a screen %i pixels wide from the first render', (width, expected) => {
    resizeTo(width);
    const answers: boolean[] = [];

    renderHook(() => answers.push(useIsWideScreen()));

    expect(answers).toEqual([expected]);
  });

  it('follows the screen as it is resized', () => {
    resizeTo(breakpoint - 1);
    const { result } = renderHook(() => useIsWideScreen());

    resizeTo(breakpoint);
    expect(result.current).toBe(true);

    resizeTo(breakpoint - 1);
    expect(result.current).toBe(false);
  });
});
