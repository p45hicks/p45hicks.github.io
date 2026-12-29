import type { ResumeSchema } from '..';

import { buildAwardsSection } from '../sections/awards';
import { buildEducationSection } from '../sections/education';
import { buildExperienceSection } from '../sections/experience';
import { buildInterestsSection } from '../sections/interests';
import { buildProfileSection } from '../sections/profile';
import { buildReferencesSection } from '../sections/references';
import { buildSkillsSection } from '../sections/skills';

import type { CvMenuSection } from './types';

export function buildCvMenuSections(resume: ResumeSchema): CvMenuSection[] {
  const sections: CvMenuSection[] = [];
  const profileSection = buildProfileSection(resume);
  if (profileSection) {
    sections.push(profileSection);
  }

  const experienceSection = buildExperienceSection(resume);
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

  const educationSection = buildEducationSection(resume);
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
