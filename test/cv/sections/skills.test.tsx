import { describe, it, expect } from 'bun:test';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';

import { buildSkillsSection } from '@p45hicks/cv/sections/skills';

const buffing = { level: 'Expert', name: 'Buffing', keywords: ['brass', 'chrome'] };
const sorting = { level: 'Novice', name: 'Sorting' };
const resume = { skills: [buffing, sorting] };

describe('skills section', () => {
  it('is left out when the CV has no skills', () => {
    expect(buildSkillsSection({})).toBeNull();
    expect(buildSkillsSection({ skills: [] })).toBeNull();
  });

  it('is identified and titled as Skills', () => {
    expect(buildSkillsSection(resume)).toMatchObject({ id: 'skills', title: 'Skills' });
  });

  it('counts the skill groups in the menu', () => {
    render(buildSkillsSection(resume)!.menu);

    expect(screen.getByText('Skills')).toBeInTheDocument();
    expect(screen.getByText('2 skill groups')).toBeInTheDocument();
  });

  it('shows each skill with its level and keywords', () => {
    render(buildSkillsSection(resume)!.content);

    expect(screen.getByText('Expert Buffing')).toBeInTheDocument();
    expect(screen.getByText('brass, chrome')).toBeInTheDocument();
    expect(screen.getByText('Novice Sorting')).toBeInTheDocument();
  });
});
