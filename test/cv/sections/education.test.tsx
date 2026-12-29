import { describe, it, expect } from 'bun:test';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';

import { buildEducationSection } from '@p45hicks/cv/sections/education';

const degree = { studyType: 'BSc', area: 'Widgetry', institution: 'Example University', startDate: '2006-09-01', endDate: '2009-06-30' };
const diploma = { studyType: 'Diploma', area: 'Buffing', institution: 'Sample College', startDate: '2009-09-01', endDate: '2010-06-30' };
const resume = { education: [degree, diploma] };

const courseHeading = (course: typeof degree) => `${course.studyType} of ${course.area} at ${course.institution}`;

describe('education section', () => {
  it('is left out when the CV has no education', () => {
    expect(buildEducationSection({})).toBeNull();
    expect(buildEducationSection({ education: [] })).toBeNull();
  });

  it('is identified and titled as Education', () => {
    expect(buildEducationSection(resume)).toMatchObject({ id: 'education', title: 'Education' });
  });

  it('counts the courses and the years of study in the menu', () => {
    render(buildEducationSection(resume)!.menu);

    expect(screen.getByText('Education')).toBeInTheDocument();
    expect(screen.getByText('2 courses over 4 years')).toBeInTheDocument();
  });

  it('counts a single course in the singular', () => {
    render(buildEducationSection({ education: [degree] })!.menu);

    expect(screen.getByText('1 course over 3 years')).toBeInTheDocument();
  });

  it('shows each course', () => {
    render(buildEducationSection(resume)!.content);

    expect(screen.getByText(courseHeading(degree))).toBeInTheDocument();
    expect(screen.getByText(courseHeading(diploma))).toBeInTheDocument();
  });
});
