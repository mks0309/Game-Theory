import { describe, it, expect } from 'vitest';
import { ALL_CONCEPTS, getConceptBySlug } from './curriculum';
import { REAL_WORLD_CASES } from './realWorldCases';
import { DAILY_CHALLENGES, PREDICT_SCENARIOS } from './challenges';
import { GLOSSARY_TERMS } from './glossary';
import { REFERENCES } from './references';

describe('Platform Content & Academic Data Integrity', () => {
  it('contains all 43 progressive concepts across 3 levels with complete 6-layer pedagogy', () => {
    expect(ALL_CONCEPTS.length).toBe(43);
    const refIds = new Set(REFERENCES.map((r) => r.id));

    for (const c of ALL_CONCEPTS) {
      expect(c.eli5.length).toBeGreaterThan(40);
      expect(c.simpleExplanation.length).toBeGreaterThan(60);
      expect(c.detailedExplanation.length).toBeGreaterThan(60);
      expect(c.realWorldApps.length).toBeGreaterThanOrEqual(2);
      expect(c.quiz.options.length).toBe(3);
      expect(c.quiz.correctIndex).toBeGreaterThanOrEqual(0);
      expect(c.quiz.correctIndex).toBeLessThan(3);

      for (const rel of c.relatedSlugs) {
        expect(getConceptBySlug(rel), `Broken relatedSlug ${rel} in ${c.slug}`).toBeDefined();
      }
      for (const rId of c.referenceIds) {
        expect(refIds.has(rId), `Broken referenceId ${rId} in ${c.slug}`).toBe(true);
      }
    }
  });

  it('verifies all 20 real-world case studies have complete 8-part analysis and valid links', () => {
    expect(REAL_WORLD_CASES.length).toBe(20);
    for (const cs of REAL_WORLD_CASES) {
      expect(cs.whatHappened.length).toBeGreaterThan(40);
      expect(cs.players.length).toBeGreaterThanOrEqual(1);
      expect(cs.choicesAvailable.length).toBeGreaterThanOrEqual(2);
      expect(cs.possibleOutcomes.length).toBeGreaterThanOrEqual(2);
      expect(cs.broaderLesson.length).toBeGreaterThan(20);
      for (const slug of cs.relatedConceptSlugs) {
        expect(getConceptBySlug(slug), `Broken case concept slug ${slug}`).toBeDefined();
      }
    }
  });

  it('verifies Daily Challenges, Predict Scenarios, Glossary, and References', () => {
    expect(DAILY_CHALLENGES.length).toBeGreaterThanOrEqual(12);
    for (const dc of DAILY_CHALLENGES) {
      expect(getConceptBySlug(dc.conceptSlug)).toBeDefined();
      expect(dc.optimalIndex).toBeGreaterThanOrEqual(0);
      expect(dc.optimalIndex).toBeLessThan(dc.options.length);
    }

    expect(PREDICT_SCENARIOS.length).toBeGreaterThanOrEqual(8);
    for (const ps of PREDICT_SCENARIOS) {
      expect(getConceptBySlug(ps.conceptSlug)).toBeDefined();
      expect(ps.correctIndex).toBeGreaterThanOrEqual(0);
      expect(ps.correctIndex).toBeLessThan(ps.options.length);
    }

    expect(GLOSSARY_TERMS.length).toBeGreaterThanOrEqual(30);
    for (const ref of REFERENCES) {
      expect(ref.url.startsWith('https://')).toBe(true);
    }
  });
});
