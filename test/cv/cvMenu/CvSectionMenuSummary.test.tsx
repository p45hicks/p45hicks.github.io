import { describe, it, expect } from 'bun:test';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';

import { CvSectionMenuSummary } from '@p45hicks/cv/cvMenu/CvSectionMenuSummary';

describe('CvSectionMenuSummary', () => {
  it('shows the label above its detail', () => {
    const label = 'Experience';
    const meta = '2 positions over 8 years';

    render(<CvSectionMenuSummary label={label} meta={meta} />);

    expect(screen.getByText(label).compareDocumentPosition(screen.getByText(meta)))
      .toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  });
});
