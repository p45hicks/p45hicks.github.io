import type { ResumeInterestSchema, ResumeSchema } from '../resume';

import { CvSectionMenuSummary } from '../cvMenu/CvSectionMenuSummary';
import type { CvMenuSection } from '../cvMenu/types';

export function buildInterestsSection(resume: ResumeSchema): CvMenuSection | null {
  if (resume.interests && resume.interests.length > 0) {
    return {
      id: 'interests',
      title: 'Interests',
      menu: (
        <CvSectionMenuSummary
          label='Interests'
          meta={`${resume.interests.length} areas`}
        />
      ),
      content: (
        <div className='cv-stack'>
          {resume.interests.map((interest: ResumeInterestSchema, index: number) => (
            <div key={`${interest.name}-${index}`}>
              <p>{interest.name}</p>
              <p><em>{interest.keywords?.join(', ')}</em></p>
            </div>
          ))}
        </div>
      )
    };
  }

  return null;
}
