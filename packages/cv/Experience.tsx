import {
  ResumeAwardSchema,
  ResumeEducationSchema,
  ResumeProjectSchema, ResumeSchema, ResumeWorkSchema
} from '.';
import { TimelineItem } from 'react-chrono';

export class Experience {
  private resume: ResumeSchema;

  constructor(resume: ResumeSchema) {
    this.resume = resume;
  }

  public getWork(): TimelineItem[] {
    return this.resume.work?.map((work) => this.getWorkDetails(work)) ?? [];
  }

  public getProjects(): TimelineItem[] {
    return this.resume.projects?.map((project) => this.getProjectDetails(project)) ?? [];
  }

  public getEducation(): TimelineItem[] {
    return this.resume.education?.map((education) => this.getEducationDetails(education)) ?? [];
  }

  public getAwards(): TimelineItem[] {
    return this.resume.awards?.map((award) => this.getAwardDetails(award)) ?? [];
  }

  public getVolunteering(): TimelineItem[] {
    return this.resume.volunteer?.map((volunteer) => this.getVolunteeringDetails(volunteer)) ?? [];
  }

  /**
   * Parse a CV date. `YYYY`, `YYYY-MM` and `YYYY-MM-DD` mean that calendar day
   * wherever the visitor is. The Date constructor alone would read them as UTC,
   * which is the previous day west of Greenwich.
   */
  public static parseDate(dateString?: string): Date {
    if (dateString === undefined) {
      return new Date(NaN);
    }
    const isCalendarDate = /^\d{4}(-\d{2}){0,2}$/.test(dateString);
    // A date with a time and no offset is read as local time.
    return new Date(isCalendarDate ? `${dateString}${'-01-01'.slice(dateString.length - 4)}T00:00` : dateString);
  }

  public static byDateDescending(a: TimelineItem, b: TimelineItem): number {
    return new Date(b.date!).getTime() - new Date(a.date!).getTime();
  }

  private formatYear(dateString?: string): string {
    if (dateString === undefined) {
      return 'present';
    }
    const date = Experience.parseDate(dateString);
    if (isNaN(date.getTime())) {
      // Keep text such as "now" or "present", which resumes commonly use
      // for current employment, as it was written.
      return dateString;
    }
    return date.toLocaleDateString(undefined, { year: 'numeric' });
  }

  public static duration(timelineItems: TimelineItem[], endDate: Date = new Date()): number {
    const endYear = endDate.getFullYear();
    const startYears = timelineItems.map((period) => period.date ? new Date(period.date).getFullYear() : endYear);
    const earliestYear = startYears.reduce((earliestYear, currentYearToCheck) => (currentYearToCheck < earliestYear) ? currentYearToCheck : earliestYear, endYear);
    const careerDuration = endYear - earliestYear;
    return careerDuration;
  }

  private getWorkDetails(work: ResumeWorkSchema): TimelineItem {
    return {
      title: `${this.formatYear(work.startDate)} - ${this.formatYear(work.endDate)}`,
      date: Experience.parseDate(work.startDate),
      cardTitle: `${work.position ?? 'UNSPECIFIED'} at ${work.name ?? 'UNSPECIFIED EMPLOYER'}`,
      cardSubtitle: work.summary,
      timelineContent: (
        <>
          {work.description && <div>{work.name ?? 'UNSPECIFIED EMPLOYER'}{work.description && `, ${work.description}`}{work.location && `, ${work.location}`}</div>}
        </>
      ),
      hasNestedItems: work.highlights && work.highlights.length > 0,
      items: work.highlights?.map((highlight: string) => ({
        cardDetailedText: highlight
      })) ?? []
    };
  }

  private getProjectDetails(project: ResumeProjectSchema): TimelineItem {
    return {
      title: `${this.formatYear(project.startDate)} - ${this.formatYear(project.endDate)}`,
      date: Experience.parseDate(project.startDate),
      cardTitle: `${project.name ?? 'UNSPECIFIED PROJECT'}`,
      cardSubtitle: `${project.type ? (project.type.charAt(0).toUpperCase() + project.type.slice(1)) : 'Project'}${project.entity ? ' with ' + project.entity : ''}`,
      timelineContent: (
        <>
          <div>{project.description && project.description}</div>
        </>
      ),
      hasNestedItems: project.highlights && project.highlights.length > 0,
      items: project.highlights?.map((highlight: string) => ({
        cardDetailedText: highlight
      })) ?? []
    };
  }

  private getEducationDetails(education: ResumeEducationSchema): TimelineItem {
    return {
      title: `${this.formatYear(education.startDate)} - ${this.formatYear(education.endDate)}`,
      date: Experience.parseDate(education.startDate),
      cardTitle: `${education.studyType ?? 'UNSPECIFIED'} of ${education.area ?? 'UNSPECIFIED AREA'} at ${education.institution ?? 'UNSPECIFIED INSTITUTION'}`,
      items: education.courses?.map((course: string) => ({
        cardDetailedText: course
      })) ?? []
    };
  }

  private getAwardDetails(award: ResumeAwardSchema): TimelineItem {
    return {
      title: `${this.formatYear(award.date)}`,
      date: Experience.parseDate(award.date),
      cardTitle: `${award.title ?? 'UNSPECIFIED TITLE'} at ${award.awarder ?? 'UNSPECIFIED AWARDER'}`,
      cardSubtitle: award.summary,
      items: []
    };
  }

  private getVolunteeringDetails(volunteer: ResumeWorkSchema): TimelineItem {
    return {
      title: `${this.formatYear(volunteer.startDate)} - ${this.formatYear(volunteer.endDate)}`,
      date: Experience.parseDate(volunteer.startDate),
      cardTitle: `${volunteer.position ?? 'UNSPECIFIED'} at ${volunteer.organization ?? 'UNSPECIFIED ORGANIZATION'}`,
      cardSubtitle: volunteer.summary,
      hasNestedItems: volunteer.highlights && volunteer.highlights.length > 0,
      items: volunteer.highlights?.map((highlight: string) => ({
        cardDetailedText: highlight
      })) ?? []
    };
  }
}
