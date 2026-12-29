import { afterEach, beforeEach, describe, it, expect, setSystemTime } from 'bun:test';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';

import type { ResumeSchema } from '@kurone-kito/jsonresume-types';
import { createCvSections } from '@p45hicks/cv';

const job = {
  name: 'Example Widgets',
  position: 'Widget Polisher',
  summary: 'Kept every widget shiny',
  description: 'a widget maker',
  location: 'Springfield',
  startDate: '2012-03-01',
  highlights: ['Polished a record batch']
};

const project = {
  name: 'Gadget Sorter',
  type: 'application',
  entity: 'Sample Gadgets',
  description: 'Sorts gadgets by size',
  startDate: '2015-06-15',
  highlights: ['Sorted ten thousand gadgets']
};

const course = {
  studyType: 'BSc',
  area: 'Widgetry',
  institution: 'Example University',
  startDate: '2006-09-01',
  endDate: '2010-06-30',
  courses: ['Advanced Buffing']
};

const award = {
  title: 'Golden Cloth',
  awarder: 'The Polishers Guild',
  summary: 'For outstanding shine',
  date: '2014-05-20'
};

const cv: ResumeSchema = { work: [job], projects: [project], education: [course], awards: [award] };

const sectionWithId = (id: string) => createCvSections(cv).find((section) => section.id === id)!;

const shownText = () => document.body.textContent ?? '';

describe('CV timelines', () => {
  beforeEach(() => {
    setSystemTime(new Date('2020-06-15T12:00:00Z'));
  });

  afterEach(() => {
    setSystemTime();
  });

  it('shows a job with its summary, employer and highlights', () => {
    render(sectionWithId('experience').content);

    expect(screen.getByText(`${job.position} at ${job.name}`)).toBeInTheDocument();
    expect(shownText()).toContain(job.summary);
    expect(shownText()).toContain(`${job.name}, ${job.description}, ${job.location}`);
    expect(shownText()).toContain(job.highlights[0]);
  });

  it('shows a project with its kind, description and highlights', () => {
    render(sectionWithId('experience').content);

    expect(screen.getByText(project.name)).toBeInTheDocument();
    expect(shownText()).toContain(`Application with ${project.entity}`);
    expect(shownText()).toContain(project.description);
    expect(shownText()).toContain(project.highlights[0]);
  });

  it('lists work and projects together, newest first', () => {
    render(sectionWithId('experience').content);

    const text = shownText();
    expect(text.indexOf(project.name)).toBeLessThan(text.indexOf(job.position));
  });

  it('shows a course of study with its subjects', () => {
    render(sectionWithId('education').content);

    expect(screen.getByText(`${course.studyType} of ${course.area} at ${course.institution}`)).toBeInTheDocument();
    expect(shownText()).toContain(course.courses[0]);
  });

  it('shows an award with its summary', () => {
    render(sectionWithId('awards').content);

    expect(screen.getByText(`${award.title} at ${award.awarder}`)).toBeInTheDocument();
    expect(shownText()).toContain(award.summary);
  });

  it('counts the years of study from the first start to the latest end', () => {
    render(sectionWithId('education').menu);

    expect(screen.getByText('1 course over 4 years')).toBeInTheDocument();
  });
});
