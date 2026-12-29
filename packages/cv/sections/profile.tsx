import type { ResumeProfileSchema, ResumeSchema } from '../resume';

import { CvSectionMenuSummary } from '../cvMenu/CvSectionMenuSummary';
import type { CvMenuSection } from '../cvMenu/types';

export function buildProfileSection(resume: ResumeSchema): CvMenuSection | null {
  return {
    id: 'profile',
    title: 'Profile',
    menu: (
      <CvSectionMenuSummary
        label={resume.basics?.name ?? 'Basic Info'}
        meta={resume.basics?.label ?? 'Profile'}
      />
    ),
    content: (
      <div className='grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-4 items-start'>
        <div>
          <div className='text-2xl font-bold'>{resume.basics?.name}</div>
          <div>{resume.basics?.label}</div>
          <div className='mt-2'>{resume.basics?.email}</div>
          <div>{resume.basics?.phone}</div>
          {resume.basics?.summary && <p className='mt-3'>{resume.basics.summary}</p>}
          {resume.basics?.profiles && resume.basics.profiles.length > 0 && <div className='mt-3 flex flex-wrap items-center gap-2'>
            {resume.basics.profiles.map((profile: ResumeProfileSchema, index: number) => (
              <div key={profile.url ?? `${profile.network}-${index}`}>
                {profile.html ? (
                  <div dangerouslySetInnerHTML={{ __html: profile.html }} />
                ) : (
                  <a href={profile.url} target='_blank' rel='noopener noreferrer'>{profile.network}</a>
                )}
              </div>
            ))}
          </div>}
        </div>
        {resume.basics?.image && (
          <img
            className='h-24 place-self-center rounded-md'
            src={resume.basics.image}
            alt={resume.basics?.name ?? 'Profile image'}
          />
        )}
      </div>
    )
  };
}
