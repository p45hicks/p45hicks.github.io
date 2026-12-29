import { afterEach, beforeEach, describe, it, expect, setSystemTime } from 'bun:test';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Navigate, Route, Routes } from 'react-router-dom';

import type { JSX } from 'react';
import type { ResumeSchema } from '@kurone-kito/jsonresume-types';
import { useCvMenuContributions } from '@p45hicks/cv';

const email = 'ada@example.com';
const position = 'Chief Widget Polisher';

const cv: ResumeSchema = {
  basics: { name: 'Ada Example', email },
  work: [{ name: 'Example Widgets', position, startDate: '2015-06-15' }]
};

/**
 * Test harness that renders CV module section routes from the hook output.
 * This validates the CV module independently of site-level App composition.
 */
function CvModuleRoutes({ resume = cv }: { resume?: ResumeSchema }): JSX.Element {
  const sections = useCvMenuContributions(resume);
  const defaultPath = sections[0]?.path ?? '/profile';

  return (
    <>
      <nav>
        {sections.map((section) => <div key={section.id}>{section.menu}</div>)}
      </nav>
      <Routes>
        {sections.map((section) => (
          <Route
            key={section.id}
            path={section.path}
            element={(
              <section className='cv-stack'>
                <h2 className='text-2xl font-bold'>{section.title}</h2>
                {section.content}
              </section>
            )}
          />
        ))}
        <Route path='/' element={<Navigate to={defaultPath} replace />} />
        <Route path='*' element={<Navigate to={defaultPath} replace />} />
      </Routes>
    </>
  );
}

describe('CV module contributions', () => {
  it('renders profile content from CV route contributions', () => {
    render(
      <MemoryRouter initialEntries={['/profile']}>
        <CvModuleRoutes />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: /Profile/i })).toBeInTheDocument();
    expect(screen.getByText(email)).toBeInTheDocument();
  });

  it('renders experience content from CV route contributions', () => {
    render(
      <MemoryRouter initialEntries={['/experience']}>
        <CvModuleRoutes />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: /Experience/i })).toBeInTheDocument();
    expect(screen.getByText(`${position} at ${cv.work![0].name}`)).toBeInTheDocument();
  });

  it('redirects unknown routes to the CV default section', () => {
    render(
      <MemoryRouter initialEntries={['/does-not-exist']}>
        <CvModuleRoutes />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: /Profile/i })).toBeInTheDocument();
  });
});

function renderCvAt(path: string, resume: ResumeSchema) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <CvModuleRoutes resume={resume} />
    </MemoryRouter>
  );
}

describe('CV with no work or projects', () => {
  it('has no Experience section', () => {
    renderCvAt('/experience', { basics: cv.basics });

    expect(screen.getByRole('heading', { name: 'Profile' })).toBeInTheDocument();
    expect(screen.queryByText('Experience')).not.toBeInTheDocument();
  });
});

describe('CV dates, viewed west of UTC', () => {
  const originalTimeZone = process.env.TZ;
  const newYearsDayJob: ResumeSchema = {
    work: [{ name: 'Example Widgets', position, startDate: '2013-01-01', endDate: '2014-01-01' }]
  };

  beforeEach(() => {
    process.env.TZ = 'America/New_York';
    setSystemTime(new Date('2020-06-15T12:00:00Z'));
  });

  afterEach(() => {
    // bun test runs in UTC when TZ is unset
    process.env.TZ = originalTimeZone ?? 'UTC';
    setSystemTime();
  });

  it('shows the start date as written in the CV', () => {
    renderCvAt('/experience', newYearsDayJob);

    expect(screen.getByText('Jan 01, 2013')).toBeInTheDocument();
  });

  it('counts the years of experience from the year as written', () => {
    renderCvAt('/experience', newYearsDayJob);

    expect(screen.getByText('1 positions over 7 years')).toBeInTheDocument();
  });
});
