import type { ResumeSchema } from '../resume';

import { CvSectionMenuSummary } from '../cvMenu/CvSectionMenuSummary';
import { CvTimeline } from '../cvMenu/CvTimeline';
import type { CvMenuSection } from '../cvMenu/types';
import { Experience } from '../Experience';

export function buildAwardsSection(resume: ResumeSchema): CvMenuSection | null {
  const awards = new Experience(resume).getAwards();
  if (awards.length > 0) {
    return {
      id: 'awards',
      title: 'Awards',
      menu: (
        <CvSectionMenuSummary
          label='Awards'
          meta={`${awards.length} awards`}
        />
      ),
      content: <CvTimeline entries={awards} />
    };
  }

  return null;
}
