export interface SeriesDependency {
  from: readonly string[];
  to: string;
  relation: string;
  description: string;
}

export interface SeriesResource {
  title: string;
  role: string;
  url: string;
}

export interface SeriesRevisionStep {
  /** Internal ordering for semantic series; not displayed as an article identifier. */
  order?: number;
  /** Legacy order label retained for existing series data. */
  number?: string;
  slug: string;
  articleSlug?: string;
  title: string;
  question: string;
  idea: string;
  notions: readonly (readonly [string, string])[];
  relations: readonly (readonly [string, string])[];
  example: string;
  distinctions: readonly string[];
  takeaways: readonly string[];
  evidenceStatus: string;
  position: string;
}

export interface SeriesSynthesisCheck {
  question: string;
  answer: string;
  diagnostic: readonly string[];
}

export interface SeriesRevisionData {
  title: string;
  question: string;
  promise: string;
  progressionTitle: string;
  overview: string;
  status: string;
  audience: string;
  prerequisites: string;
  steps: readonly SeriesRevisionStep[];
  dependencies: readonly SeriesDependency[];
  dependencyNote?: string;
  synthesisCheck?: SeriesSynthesisCheck;
  relatedResources?: readonly SeriesResource[];
}
