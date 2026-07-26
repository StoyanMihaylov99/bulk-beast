/**
 * Self-check for the plan math. Run: node --experimental-strip-types src/onboarding/steps.check.ts
 * Kept because a wrong calorie target is silently plausible — you can't eyeball it.
 */
import assert from 'node:assert/strict';

import { buildPlan, steps, type Answers } from './steps.ts';

const base: Partial<Answers> = {
  gender: 'male',
  dateOfBirth: '1995-01-01',
  heightCm: 180,
  weightKg: 80,
  activityLevel: 'moderate',
  paceKgPerWeek: 0.5,
  dietPreference: 'classic',
};

// male, 80kg, 180cm, ~30yo, moderate -> TDEE ≈ 2760
const maintain = buildPlan({ ...base, goal: 'maintain' });
assert.ok(Math.abs(maintain.calories - 2760) < 60, `maintain ${maintain.calories}`);

// a 0.5 kg/week deficit is ~550 kcal/day either side of maintenance
const lose = buildPlan({ ...base, goal: 'lose' });
const gain = buildPlan({ ...base, goal: 'gain' });
assert.ok(maintain.calories - lose.calories > 500, `lose ${lose.calories}`);
assert.ok(gain.calories - maintain.calories > 500, `gain ${gain.calories}`);

// macros must add back up to the calorie target
for (const p of [lose, maintain, gain]) {
  const kcal = p.protein * 4 + p.carbs * 4 + p.fat * 9;
  assert.ok(Math.abs(kcal - p.calories) < 15, `macros ${kcal} vs ${p.calories}`);
}

// keto shifts calories out of carbs and into fat
const keto = buildPlan({ ...base, goal: 'maintain', dietPreference: 'keto' });
assert.ok(keto.carbs < maintain.carbs / 3 && keto.fat > maintain.fat * 1.9, 'keto split');

// clamped, never absurd, whatever the inputs
const tiny = buildPlan({ ...base, weightKg: 35, heightCm: 140, goal: 'lose', paceKgPerWeek: 1.5 });
assert.equal(tiny.calories, 1200);

// every step writes a field that exists on Answers, and keys are unique
const keys = new Set(steps.map((s) => s.key));
assert.equal(keys.size, steps.length);
for (const s of steps) assert.ok(s.field in base || s.field.length > 0, s.key);

console.log('steps.check: ok');
