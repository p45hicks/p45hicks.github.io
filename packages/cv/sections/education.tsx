import type { ResumeSchema } from '../resume';

import { CvSectionMenuSummary } from '../cvMenu/CvSectionMenuSummary';
import { CvTimeline } from '../cvMenu/CvTimeline';
import type { CvMenuSection } from '../cvMenu/types';
import { Experience } from '../Experience';

export function buildEducationSection(resume: ResumeSchema): CvMenuSection | null {
  const experience = new Experience(resume);
  const education = experience.getEducation();
  if (education.length > 0) {
    return {
      id: 'education',
      title: 'Education',
      menu: (
        <CvSectionMenuSummary
          label='Education'
          meta={`${education.length} course${education.length !== 1 ? 's' : ''} over ${experience.yearsOfStudy()} years`}
        />
      ),
      content: <CvTimeline entries={education} />
    };
  }

  return null;
}
