import { describe, it, expect } from 'bun:test';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';

import { buildAwardsSection } from '@p45hicks/cv/sections/awards';

const bronze = { title: 'Bronze Cloth', awarder: 'The Guild', date: '2013-05-20' };
const golden = { title: 'Golden Cloth', awarder: 'The Guild', date: '2016-05-20' };
const resume = { awards: [bronze, golden] };

describe('awards section', () => {
  it('is left out when the CV has no awards', () => {
    expect(buildAwardsSection({})).toBeNull();
    expect(buildAwardsSection({ awards: [] })).toBeNull();
  });

  it('is identified and titled as Awards', () => {
    expect(buildAwardsSection(resume)).toMatchObject({ id: 'awards', title: 'Awards' });
  });

  it('counts the awards in the menu', () => {
    render(buildAwardsSection(resume)!.menu);

    expect(screen.getByText('Awards')).toBeInTheDocument();
    expect(screen.getByText('2 awards')).toBeInTheDocument();
  });

  it('shows each award with who gave it', () => {
    render(buildAwardsSection(resume)!.content);

    expect(screen.getByText(`${bronze.title} at ${bronze.awarder}`)).toBeInTheDocument();
    expect(screen.getByText(`${golden.title} at ${golden.awarder}`)).toBeInTheDocument();
  });
});
