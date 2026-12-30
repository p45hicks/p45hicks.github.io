import { describe, it, expect } from 'bun:test';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';

import { createAboutModuleSection } from '@p45hicks/site/aboutModule';

const owner = 'Ada Example';

describe('createAboutModuleSection', () => {
  it('is identified, routed and titled as About', () => {
    expect(createAboutModuleSection()).toMatchObject({ id: 'about', path: '/about', title: 'About' });
  });

  it('shows as About, with site notes, in the menu', () => {
    render(createAboutModuleSection().menu);

    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByText('Site notes')).toBeInTheDocument();
  });

  it('says whose CV the site shows', () => {
    render(createAboutModuleSection(owner).content);

    expect(screen.getByText(`CV content belongs to ${owner}.`)).toBeInTheDocument();
  });

  it('uses general wording when no owner is named', () => {
    render(createAboutModuleSection().content);

    expect(screen.getByText('CV content belongs to the profile owner.')).toBeInTheDocument();
  });
});
