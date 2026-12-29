import type { ResumeSchema } from '..';

import { CareerEntry } from '../CareerEntry';
import { Experience } from '../Experience';
import { buildAwardsSection } from '../sections/awards';
import { buildInterestsSection } from '../sections/interests';
import { buildProfileSection } from '../sections/profile';
import { buildReferencesSection } from '../sections/references';
import { buildSkillsSection } from '../sections/skills';

import { CvSectionMenuSummary } from './CvSectionMenuSummary';
import { CvTimeline } from './CvTimeline';
import type { CvMenuSection } from './types';

export function buildCvMenuSections(resume: ResumeSchema): CvMenuSection[] {
  const experience = new Experience(resume);

  const sections: CvMenuSection[] = [];
  const profileSection = buildProfileSection(resume);
  if (profileSection) {
    sections.push(profileSection);
  }

  const experienceSection = buildExperienceSection(experience);
  if (experienceSection) {
    sections.push(experienceSection);
  }

  const skillsSection = buildSkillsSection(resume);
  if (skillsSection) {
    sections.push(skillsSection);
  }

  const interestsSection = buildInterestsSection(resume);
  if (interestsSection) {
    sections.push(interestsSection);
  }

  const educationSection = buildEducationSection(experience);
  if (educationSection) {
    sections.push(educationSection);
  }

  const referencesSection = buildReferencesSection(resume);
  if (referencesSection) {
    sections.push(referencesSection);
  }

  const awardsSection = buildAwardsSection(resume);
  if (awardsSection) {
    sections.push(awardsSection);
  }

  return sections;
}

function buildExperienceSection(experience: Experience): CvMenuSection | null {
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

function buildEducationSection(experience: Experience): CvMenuSection | null {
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
