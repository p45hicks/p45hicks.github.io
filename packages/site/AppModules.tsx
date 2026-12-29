import type { JSX } from 'react';

import type { ResumeSchema } from '@kurone-kito/jsonresume-types';
import { createCvSections } from '@p45hicks/cv';
import App from './App';
import { createAboutModuleSection } from './aboutModule';

/**
 * Application module composition.
 *
 * Responsibility: aggregate feature modules (CV, About, and future modules)
 * into a single ordered section list for the shared App shell.
 */

/**
 * Compose module contributions and pass them to the feature-agnostic App shell.
 *
 * Add new app modules here by appending additional section contributions.
 */
export default function AppModules({ cv }: { cv: ResumeSchema }): JSX.Element {
  const appSections = [
    ...createCvSections(cv),
    createAboutModuleSection(cv.basics?.name)
  ];

  return <App sections={appSections} />;
}
