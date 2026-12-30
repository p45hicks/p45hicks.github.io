import { describe, it, expect } from 'bun:test';

import { buildCvMenuSections } from '@p45hicks/cv/cvMenu/buildCvMenuSections';
import type { ResumeSchema } from '@p45hicks/cv';

const idsFor = (resume: ResumeSchema) => buildCvMenuSections(resume).map((section) => section.id);

describe('buildCvMenuSections', () => {
  it('gives only the Profile section for an empty CV', () => {
    expect(idsFor({})).toEqual(['profile']);
  });

  it('leaves no gaps for the sections a CV has nothing for', () => {
    const resume = { skills: [{ name: 'Buffing' }], awards: [{ title: 'Golden Cloth' }] };

    expect(idsFor(resume)).toEqual(['profile', 'skills', 'awards']);
  });
});
