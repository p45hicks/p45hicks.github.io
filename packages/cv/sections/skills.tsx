import type { ResumeSkillSchema, ResumeSchema } from '../resume';

import { CvSectionMenuSummary } from '../cvMenu/CvSectionMenuSummary';
import type { CvMenuSection } from '../cvMenu/types';

export function buildSkillsSection(resume: ResumeSchema): CvMenuSection | null {
  if (resume.skills && resume.skills.length > 0) {
    return {
      id: 'skills',
      title: 'Skills',
      menu: (
        <CvSectionMenuSummary
          label='Skills'
          meta={`${resume.skills.length} skill groups`}
        />
      ),
      content: (
        <div className='cv-stack'>
          {resume.skills.map((skill: ResumeSkillSchema, index: number) => (
            <div key={`${skill.name}-${index}`}>
              <p>{skill.level} {skill.name}</p>
              <p><em>{skill.keywords?.join(', ')}</em></p>
            </div>
          ))}
        </div>
      )
    };
  }

  return null;
}
