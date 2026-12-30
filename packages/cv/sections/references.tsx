import type { ResumeReferenceSchema, ResumeSchema } from '../resume';

import { CvSectionMenuSummary } from '../cvMenu/CvSectionMenuSummary';
import type { CvMenuSection } from '../cvMenu/types';

export function buildReferencesSection(resume: ResumeSchema): CvMenuSection | null {
  if (resume.references && resume.references.length > 0) {
    return {
      id: 'references',
      title: 'References',
      menu: (
        <CvSectionMenuSummary
          label='References'
          meta={`${resume.references.length} recommendations`}
        />
      ),
      content: (
        <div className='cv-stack-loose'>
          {resume.references.map((ref: ResumeReferenceSchema, index: number) => (
            <div key={`${ref.name}-${index}`}>
              <p>{ref.reference}</p>
              <p>- <em>{ref.name}</em></p>
            </div>
          ))}
        </div>
      )
    };
  }

  return null;
}
