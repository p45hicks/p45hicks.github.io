import { afterEach, beforeEach, describe, it, expect, setSystemTime } from 'bun:test';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';

import { buildExperienceSection } from '@p45hicks/cv/sections/experience';

const job = { name: 'Example Widgets', position: 'Polisher', startDate: '2012-03-01' };
const project = { name: 'Gadget Sorter', startDate: '2009-06-15' };
const resume = { work: [job], projects: [project] };

describe('experience section', () => {
  beforeEach(() => {
    setSystemTime(new Date('2020-06-15T12:00:00Z'));
  });

  afterEach(() => {
    setSystemTime();
  });

  it('is left out when the CV has no work or projects', () => {
    expect(buildExperienceSection({})).toBeNull();
    expect(buildExperienceSection({ work: [], projects: [] })).toBeNull();
  });

  it('is identified and titled as Experience', () => {
    expect(buildExperienceSection(resume)).toMatchObject({ id: 'experience', title: 'Experience' });
  });

  it('is included for a CV with projects but no jobs', () => {
    expect(buildExperienceSection({ projects: [project] })).not.toBeNull();
  });

  it('counts jobs as positions, and years from the earliest job or project', () => {
    render(buildExperienceSection(resume)!.menu);

    expect(screen.getByText('Experience')).toBeInTheDocument();
    expect(screen.getByText('1 positions over 11 years')).toBeInTheDocument();
  });

  it('shows both jobs and projects', () => {
    render(buildExperienceSection(resume)!.content);

    expect(screen.getByText(`${job.position} at ${job.name}`)).toBeInTheDocument();
    expect(screen.getByText(project.name)).toBeInTheDocument();
  });
});
