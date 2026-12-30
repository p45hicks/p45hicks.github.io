import type { ResumeSchema } from './resume';

import { buildCvMenuSections } from './cvMenu/buildCvMenuSections';
import type { CvMenuContribution } from './cvMenu/types';

/**
 * CV menu API.
 *
 * Use createCvSections() to get route-ready CV sections (menu/title/content/path).
 * Example usage: packages/site/AppModules.tsx composes these CV sections with
 * other module contributions and passes them to the shared app shell.
 */
export type { CvMenuContribution } from './cvMenu/types';
export type { ResumeSchema };

export function createCvSections(cv: ResumeSchema): CvMenuContribution[] {
  return buildCvMenuSections(cv).map((section) => ({
    ...section,
    path: `/${section.id}`
  }));
}
