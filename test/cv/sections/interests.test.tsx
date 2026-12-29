import { describe, it, expect } from 'bun:test';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';

import { buildInterestsSection } from '@p45hicks/cv/sections/interests';

const gadgets = { name: 'Gadgets', keywords: ['cogs', 'springs'] };
const widgets = { name: 'Widgets' };
const resume = { interests: [gadgets, widgets] };

describe('interests section', () => {
  it('is left out when the CV has no interests', () => {
    expect(buildInterestsSection({})).toBeNull();
    expect(buildInterestsSection({ interests: [] })).toBeNull();
  });

  it('is identified and titled as Interests', () => {
    expect(buildInterestsSection(resume)).toMatchObject({ id: 'interests', title: 'Interests' });
  });

  it('counts the areas of interest in the menu', () => {
    render(buildInterestsSection(resume)!.menu);

    expect(screen.getByText('Interests')).toBeInTheDocument();
    expect(screen.getByText('2 areas')).toBeInTheDocument();
  });

  it('shows each interest with its keywords', () => {
    render(buildInterestsSection(resume)!.content);

    expect(screen.getByText(gadgets.name)).toBeInTheDocument();
    expect(screen.getByText('cogs, springs')).toBeInTheDocument();
    expect(screen.getByText(widgets.name)).toBeInTheDocument();
  });
});
