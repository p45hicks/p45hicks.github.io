import type { ResumeSchema } from '../resume';

import { CareerEntry } from '../CareerEntry';
import { CvSectionMenuSummary } from '../cvMenu/CvSectionMenuSummary';
import { CvTimeline } from '../cvMenu/CvTimeline';
import type { CvMenuSection } from '../cvMenu/types';
import { Experience } from '../Experience';

export function buildExperienceSection(resume: ResumeSchema): CvMenuSection | null {
  const experience = new Experience(resume);
  const entries = experience.getWorkAndProjects();
  if (entries.length === 0) {
    return null;
  }

  return {
    id: 'experience',
    title: 'Experience',
    menu: (
      <CvSectionMenuSummary
        label='Experience'
        meta={`${experience.getWork().length} positions over ${CareerEntry.yearsSpanned(entries)} years`}
      />
    ),
    content: <CvTimeline entries={entries} />
  };
}
