import type { ResumeSchema } from '@kurone-kito/jsonresume-types';

export type { ResumeSchema };

// The library names only the whole résumé, so name the entries we use.
export type ResumeProfileSchema = NonNullable<NonNullable<ResumeSchema['basics']>['profiles']>[number];
export type ResumeWorkSchema = NonNullable<ResumeSchema['work']>[number];
export type ResumeProjectSchema = NonNullable<ResumeSchema['projects']>[number];
export type ResumeEducationSchema = NonNullable<ResumeSchema['education']>[number];
export type ResumeAwardSchema = NonNullable<ResumeSchema['awards']>[number];
export type ResumeSkillSchema = NonNullable<ResumeSchema['skills']>[number];
export type ResumeInterestSchema = NonNullable<ResumeSchema['interests']>[number];
export type ResumeReferenceSchema = NonNullable<ResumeSchema['references']>[number];
