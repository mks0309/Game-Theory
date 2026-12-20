import { Concept, LevelId } from '../types';
import { BEGINNER_CONCEPTS } from './curriculumBeginner';
import { INTERMEDIATE_CONCEPTS } from './curriculumIntermediate';
import { ADVANCED_CONCEPTS } from './curriculumAdvanced';

export const ALL_CONCEPTS: Concept[] = [
  ...BEGINNER_CONCEPTS,
  ...INTERMEDIATE_CONCEPTS,
  ...ADVANCED_CONCEPTS,
];

export const CONCEPTS_BY_LEVEL: Record<LevelId, Concept[]> = {
  beginner: BEGINNER_CONCEPTS,
  intermediate: INTERMEDIATE_CONCEPTS,
  advanced: ADVANCED_CONCEPTS,
};

export function getConceptBySlug(slug: string): Concept | undefined {
  return ALL_CONCEPTS.find((c) => c.slug === slug || c.id === slug);
}
