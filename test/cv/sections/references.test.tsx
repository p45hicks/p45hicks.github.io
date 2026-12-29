import { describe, it, expect } from 'bun:test';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';

import { buildReferencesSection } from '@p45hicks/cv/sections/references';

const manager = { name: 'Grace Example', reference: 'Buffs like nobody else.' };
const colleague = { name: 'Alan Sample', reference: 'Sorts with great care.' };
const resume = { references: [manager, colleague] };

describe('references section', () => {
  it('is left out when the CV has no references', () => {
    expect(buildReferencesSection({})).toBeNull();
    expect(buildReferencesSection({ references: [] })).toBeNull();
  });

  it('is identified and titled as References', () => {
    expect(buildReferencesSection(resume)).toMatchObject({ id: 'references', title: 'References' });
  });

  it('counts the recommendations in the menu', () => {
    render(buildReferencesSection(resume)!.menu);

    expect(screen.getByText('References')).toBeInTheDocument();
    expect(screen.getByText('2 recommendations')).toBeInTheDocument();
  });

  it('shows each reference with who gave it', () => {
    render(buildReferencesSection(resume)!.content);

    expect(screen.getByText(manager.reference)).toBeInTheDocument();
    expect(screen.getByText(manager.name)).toBeInTheDocument();
    expect(screen.getByText(colleague.reference)).toBeInTheDocument();
    expect(screen.getByText(colleague.name)).toBeInTheDocument();
  });
});
