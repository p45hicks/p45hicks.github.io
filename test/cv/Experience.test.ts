import { afterEach, beforeEach, describe, it, expect, setSystemTime } from 'bun:test';

import type { ResumeSchema } from '@kurone-kito/jsonresume-types';
import { Experience } from '@p45hicks/cv/Experience';

const headings = (entries: { heading: string }[]) => entries.map((entry) => entry.heading);

const olderJob = { name: 'Example Widgets', position: 'Polisher', startDate: '2012-03-01' };
const newerJob = { name: 'Sample Gadgets', position: 'Sorter', startDate: '2017-04-01' };
const project = { name: 'Gadget Sorter', startDate: '2015-06-15' };
const course = { studyType: 'BSc', area: 'Widgetry', institution: 'Example University', startDate: '2006-09-01' };
const olderAward = { title: 'Bronze Cloth', awarder: 'The Guild', date: '2013-05-20' };
const newerAward = { title: 'Golden Cloth', awarder: 'The Guild', date: '2016-05-20' };

const jobHeading = (job: typeof olderJob) => `${job.position} at ${job.name}`;
const awardHeading = (award: typeof olderAward) => `${award.title} at ${award.awarder}`;

const of = (cv: ResumeSchema) => new Experience(cv);

beforeEach(() => {
  setSystemTime(new Date('2020-06-15T12:00:00Z'));
});

afterEach(() => {
  setSystemTime();
});

describe('Experience work', () => {
  it('gives jobs in the order the CV lists them', () => {
    expect(headings(of({ work: [olderJob, newerJob] }).getWork()))
      .toEqual([jobHeading(olderJob), jobHeading(newerJob)]);
  });

  it('gives jobs and projects together, newest first', () => {
    expect(headings(of({ work: [olderJob, newerJob], projects: [project] }).getWorkAndProjects()))
      .toEqual([jobHeading(newerJob), project.name, jobHeading(olderJob)]);
  });

  it('describes a job by its employer, what they do and where', () => {
    const employer = { description: 'a widget maker', location: 'Springfield' };

    const [entry] = of({ work: [{ ...olderJob, ...employer }] }).getWork();

    expect(entry.details).toBe(`${olderJob.name}, ${employer.description}, ${employer.location}`);
  });

  it('gives a job with no employer description empty details', () => {
    expect(of({ work: [olderJob] }).getWork()[0].details).toBe('');
  });

  it('marks what a job is missing as unspecified', () => {
    expect(headings(of({ work: [{}] }).getWork())).toEqual(['UNSPECIFIED at UNSPECIFIED EMPLOYER']);
  });

  it('names the kind of project and who it was with', () => {
    const entity = 'Sample Gadgets';
    const projects = [{ ...project, type: 'application', entity }];

    expect(of({ projects }).getWorkAndProjects()[0].subheading).toBe(`Application with ${entity}`);
  });

  it('calls a project of no stated kind a project', () => {
    expect(of({ projects: [project] }).getWorkAndProjects()[0].subheading).toBe('Project');
  });
});

describe('Experience education and awards', () => {
  it('gives each course with its subjects', () => {
    const courses = ['Advanced Buffing'];

    const [entry] = of({ education: [{ ...course, courses }] }).getEducation();

    expect(entry.heading).toBe(`${course.studyType} of ${course.area} at ${course.institution}`);
    expect(entry.highlights).toEqual(courses);
  });

  it('counts years of study up to the latest end date', () => {
    const education = [{ ...course, endDate: '2010-06-30' }, { ...course, endDate: '2009-06-30' }];

    expect(of({ education }).yearsOfStudy()).toBe(4);
  });

  it('counts years of study up to today when no course has ended', () => {
    expect(of({ education: [course] }).yearsOfStudy()).toBe(14);
  });

  it('gives awards newest first', () => {
    expect(headings(of({ awards: [olderAward, newerAward] }).getAwards()))
      .toEqual([awardHeading(newerAward), awardHeading(olderAward)]);
  });

  it('gives nothing for parts the CV leaves out', () => {
    const empty = of({});

    expect([empty.getWork(), empty.getWorkAndProjects(), empty.getEducation(), empty.getAwards()])
      .toEqual([[], [], [], []]);
    expect(empty.yearsOfStudy()).toBe(0);
  });
});
