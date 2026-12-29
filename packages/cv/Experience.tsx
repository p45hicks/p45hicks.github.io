import type {
  ResumeAwardSchema,
  ResumeEducationSchema,
  ResumeProjectSchema, ResumeSchema, ResumeWorkSchema
} from './resume';

import { CareerEntry } from './CareerEntry';

/** Answers questions about the career described by a CV. */
export class Experience {
  private resume: ResumeSchema;

  constructor(resume: ResumeSchema) {
    this.resume = resume;
  }

  public getWork(): CareerEntry[] {
    return this.resume.work?.map((work) => this.toWorkEntry(work)) ?? [];
  }

  /** Jobs and projects together, newest first. */
  public getWorkAndProjects(): CareerEntry[] {
    const projects = this.resume.projects?.map((project) => this.toProjectEntry(project)) ?? [];
    return [...this.getWork(), ...projects].toSorted(CareerEntry.byStartDateDescending);
  }

  public getEducation(): CareerEntry[] {
    return this.resume.education?.map((education) => this.toEducationEntry(education)) ?? [];
  }

  /** Awards, newest first. */
  public getAwards(): CareerEntry[] {
    const awards = this.resume.awards?.map((award) => this.toAwardEntry(award)) ?? [];
    return awards.toSorted(CareerEntry.byStartDateDescending);
  }

  /** Years from the first course to the latest end date, or to today if none has one. */
  public yearsOfStudy(): number {
    const education = this.getEducation();
    const endTimes = education.map((entry) => entry.endDate.getTime()).filter((time) => !Number.isNaN(time));
    const latestEnd = endTimes.length > 0 ? new Date(Math.max(...endTimes)) : undefined;
    return CareerEntry.yearsSpanned(education, latestEnd);
  }

  private toWorkEntry(work: ResumeWorkSchema): CareerEntry {
    const employer = work.name ?? 'UNSPECIFIED EMPLOYER';
    return new CareerEntry({
      startDate: work.startDate,
      endDate: work.endDate,
      heading: `${work.position ?? 'UNSPECIFIED'} at ${employer}`,
      subheading: work.summary,
      // Empty, not absent, so every job's card keeps the same spacing.
      details: work.description
        ? [employer, work.description, work.location].filter(Boolean).join(', ')
        : '',
      highlights: work.highlights
    });
  }

  private toProjectEntry(project: ResumeProjectSchema): CareerEntry {
    const kind = project.type ? project.type.charAt(0).toUpperCase() + project.type.slice(1) : 'Project';
    return new CareerEntry({
      startDate: project.startDate,
      endDate: project.endDate,
      heading: project.name ?? 'UNSPECIFIED PROJECT',
      subheading: project.entity ? `${kind} with ${project.entity}` : kind,
      details: project.description ?? '',
      highlights: project.highlights
    });
  }

  private toEducationEntry(education: ResumeEducationSchema): CareerEntry {
    return new CareerEntry({
      startDate: education.startDate,
      endDate: education.endDate,
      heading: `${education.studyType ?? 'UNSPECIFIED'} of ${education.area ?? 'UNSPECIFIED AREA'} at ${education.institution ?? 'UNSPECIFIED INSTITUTION'}`,
      highlights: education.courses
    });
  }

  private toAwardEntry(award: ResumeAwardSchema): CareerEntry {
    return new CareerEntry({
      startDate: award.date,
      isSingleDate: true,
      heading: `${award.title ?? 'UNSPECIFIED TITLE'} at ${award.awarder ?? 'UNSPECIFIED AWARDER'}`,
      subheading: award.summary
    });
  }
}
