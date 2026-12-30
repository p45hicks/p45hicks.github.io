import { describe, it, expect } from 'bun:test';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';

import { CareerEntry } from '@p45hicks/cv/CareerEntry';
import { CvTimeline } from '@p45hicks/cv/cvMenu/CvTimeline';

const older = new CareerEntry({
  startDate: '2012-03-01',
  endDate: '2014-01-01',
  heading: 'Widget Polisher',
  subheading: 'Example Widgets',
  details: 'Kept every widget shiny',
  highlights: ['Polished a record batch']
});
const newer = new CareerEntry({ startDate: '2015-06-15', heading: 'Gadget Sorter' });

const shownText = () => document.body.textContent ?? '';

describe('CvTimeline', () => {
  it('shows an entry\'s start date and everything written about it', () => {
    render(<CvTimeline entries={[older]} />);

    const { heading, subheading, details, highlights } = older;
    for (const text of ['Mar 01, 2012', heading, subheading!, details!, ...highlights]) {
      expect(shownText()).toContain(text);
    }
  });

  it('keeps entries in the order given', () => {
    render(<CvTimeline entries={[older, newer]} />);

    expect(shownText().indexOf(older.heading)).toBeLessThan(shownText().indexOf(newer.heading));
  });

  it('shows the new entries when given different ones', () => {
    const { rerender } = render(<CvTimeline entries={[older]} />);

    rerender(<CvTimeline entries={[newer]} />);

    expect(screen.getByText(newer.heading)).toBeInTheDocument();
    expect(screen.queryByText(older.heading)).not.toBeInTheDocument();
  });
});
