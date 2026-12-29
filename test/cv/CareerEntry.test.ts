import { afterEach, beforeEach, describe, it, expect, setSystemTime } from 'bun:test';

import { CareerEntry, parseDate } from '@p45hicks/cv/CareerEntry';

const heading = 'Widget Polisher at Example Widgets';

const entryFrom = (startDate?: string, endDate?: string) => new CareerEntry({ startDate, endDate, heading });

const originalTimeZone = process.env.TZ;

beforeEach(() => {
  process.env.TZ = 'America/New_York';
  setSystemTime(new Date('2020-06-15T12:00:00Z'));
});

afterEach(() => {
  // bun test runs in UTC when TZ is unset
  process.env.TZ = originalTimeZone ?? 'UTC';
  setSystemTime();
});

describe('parseDate', () => {
  it.each([
    ['2013', 2013, 0, 1],
    ['2013-05', 2013, 4, 1],
    ['2013-05-20', 2013, 4, 20]
  ])('reads %s as that calendar day where the visitor is', (written, year, month, day) => {
    const parsed = parseDate(written);

    expect([parsed.getFullYear(), parsed.getMonth(), parsed.getDate()]).toEqual([year, month, day]);
  });

  it('keeps the moment of a timestamp that states its offset', () => {
    const timestamp = '2013-05-20T12:00:00Z';

    expect(parseDate(timestamp)).toEqual(new Date(timestamp));
  });

  it('gives an invalid date when there is nothing to read', () => {
    expect(parseDate(undefined).getTime()).toBeNaN();
  });
});

describe('CareerEntry', () => {
  it('holds the dates and text it is given', () => {
    const fields = { heading, subheading: 'Shine', details: 'A widget maker', highlights: ['Record batch'] };

    const startDate = '2012-03-01';
    const endDate = '2014-01-01';

    const entry = new CareerEntry({ ...fields, startDate, endDate });

    expect(entry).toMatchObject(fields);
    expect(entry.startDate).toEqual(parseDate(startDate));
    expect(entry.endDate).toEqual(parseDate(endDate));
  });

  it('has no highlights when given none', () => {
    expect(entryFrom('2012').highlights).toEqual([]);
  });

  it('ranges from the start year to the end year', () => {
    expect(entryFrom('2012-01-01', '2014-01-01').yearRange).toBe('2012 - 2014');
  });

  it('ranges to the present when there is no end date', () => {
    expect(entryFrom('2012').yearRange).toBe('2012 - present');
  });

  it('keeps an end date that is not a date as written', () => {
    expect(entryFrom('2012', 'now').yearRange).toBe('2012 - now');
  });

  it('gives a single year for something that happened once', () => {
    const award = new CareerEntry({ startDate: '2014-05-20', isSingleDate: true, heading });

    expect(award.yearRange).toBe('2014');
  });

  it('sorts newest first', () => {
    const older = entryFrom('2012');
    const newer = entryFrom('2015');

    expect([older, newer].toSorted(CareerEntry.byStartDateDescending)).toEqual([newer, older]);
  });
});

describe('CareerEntry.yearsSpanned', () => {
  // Built inside each test, after the time zone is set.
  const entries = () => [entryFrom('2015-01-01'), entryFrom('2012-01-01')];

  it('counts from the earliest start to the given date', () => {
    expect(CareerEntry.yearsSpanned(entries(), parseDate('2018-01-01'))).toBe(6);
  });

  it('counts to today when no date is given', () => {
    expect(CareerEntry.yearsSpanned(entries())).toBe(8);
  });

  it('is zero when there are no entries', () => {
    expect(CareerEntry.yearsSpanned([])).toBe(0);
  });

  it('ignores entries with no start date', () => {
    expect(CareerEntry.yearsSpanned([entryFrom(), ...entries()])).toBe(8);
  });
});
