import { describe, it, expect } from 'bun:test';

import { createCvSections } from '@p45hicks/cv';

const fullCv = {
  basics: { name: 'Ada Example' },
  work: [{ name: 'Example Widgets' }],
  skills: [{ name: 'Buffing' }],
  interests: [{ name: 'Gadgets' }],
  education: [{ area: 'Widgetry' }],
  references: [{ name: 'Grace Example' }],
  awards: [{ title: 'Golden Cloth' }]
};

describe('CV sections', () => {
  it('come in a fixed order', () => {
    expect(createCvSections(fullCv).map((section) => section.id))
      .toEqual(['profile', 'experience', 'skills', 'interests', 'education', 'references', 'awards']);
  });
});
