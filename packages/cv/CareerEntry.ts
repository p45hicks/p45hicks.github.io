/**
 * Parse a CV date. `YYYY`, `YYYY-MM` and `YYYY-MM-DD` mean that calendar day
 * wherever the visitor is. The Date constructor alone would read them as UTC,
 * which is the previous day west of Greenwich.
 */
export function parseDate(dateString?: string): Date {
  if (dateString === undefined) {
    return new Date(NaN);
  }
  const isCalendarDate = /^\d{4}(-\d{2}){0,2}$/.test(dateString);
  // A date with a time and no offset is read as local time.
  return new Date(isCalendarDate ? `${dateString}${'-01-01'.slice(dateString.length - 4)}T00:00` : dateString);
}

interface CareerEntryFields {
  startDate?: string;
  endDate?: string;
  /** True for something that happened once, such as an award. */
  isSingleDate?: boolean;
  heading: string;
  subheading?: string;
  details?: string;
  highlights?: string[];
}

/** One dated thing in a career: a job, project, course or award. */
export class CareerEntry {
  readonly startDate: Date;
  readonly endDate: Date;
  readonly heading: string;
  readonly subheading?: string;
  readonly details?: string;
  readonly highlights: string[];
  readonly yearRange: string;

  constructor(fields: CareerEntryFields) {
    this.startDate = parseDate(fields.startDate);
    this.endDate = parseDate(fields.endDate);
    this.heading = fields.heading;
    this.subheading = fields.subheading;
    this.details = fields.details;
    this.highlights = fields.highlights ?? [];
    this.yearRange = fields.isSingleDate
      ? formatYear(fields.startDate)
      : `${formatYear(fields.startDate)} - ${formatYear(fields.endDate)}`;
  }

  public static byStartDateDescending(a: CareerEntry, b: CareerEntry): number {
    return b.startDate.getTime() - a.startDate.getTime();
  }

  /** Whole years from the earliest start among the entries to `until`. */
  public static yearsSpanned(entries: CareerEntry[], until: Date = new Date()): number {
    const endYear = until.getFullYear();
    // An invalid start date gives NaN, which is never earlier.
    const earliestYear = entries
      .map((entry) => entry.startDate.getFullYear())
      .reduce((earliest, year) => (year < earliest ? year : earliest), endYear);
    return endYear - earliestYear;
  }
}

function formatYear(dateString?: string): string {
  if (dateString === undefined) {
    return 'present';
  }
  const date = parseDate(dateString);
  if (isNaN(date.getTime())) {
    // Keep text such as "now" or "present", which resumes commonly use
    // for current employment, as it was written.
    return dateString;
  }
  return date.toLocaleDateString(undefined, { year: 'numeric' });
}
