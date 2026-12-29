import type { ResumeSchema } from '../resume';

import { buildAwardsSection } from '../sections/awards';
import { buildEducationSection } from '../sections/education';
import { buildExperienceSection } from '../sections/experience';
import { buildInterestsSection } from '../sections/interests';
import { buildProfileSection } from '../sections/profile';
import { buildReferencesSection } from '../sections/references';
import { buildSkillsSection } from '../sections/skills';

import type { CvMenuSection } from './types';

/** The sections in the order they are shown. */
const builders = [
  buildProfileSection,
  buildExperienceSection,
  buildSkillsSection,
  buildInterestsSection,
  buildEducationSection,
  buildReferencesSection,
  buildAwardsSection
];

export function buildCvMenuSections(resume: ResumeSchema): CvMenuSection[] {
  return builders
    .map((build) => build(resume))
    .filter((section) => section !== null);
}
