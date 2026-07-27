import { eq } from "drizzle-orm";
import { z } from "zod";

import { db, users } from "@/db";
import { planInputSchema } from "@/lib/plan";
import { getAuthUserId, unauthorized } from "@/lib/server-auth";

/** What a screen is allowed to see. Everything else on the row is internal. */
const PROFILE_COLUMNS = {
  gender: users.gender,
  dateOfBirth: users.dateOfBirth,
  heightCm: users.heightCm,
  weightKg: users.weightKg,
  goal: users.goal,
  targetWeightKg: users.targetWeightKg,
  activityLevel: users.activityLevel,
  paceKgPerWeek: users.paceKgPerWeek,
  dietPreference: users.dietPreference,
  timezone: users.timezone,
  dailyCalories: users.dailyCalories,
  proteinG: users.proteinG,
  carbsG: users.carbsG,
  fatG: users.fatG,
  planRationale: users.planRationale,
  planGeneratedAt: users.planGeneratedAt,
  onboardingCompletedAt: users.onboardingCompletedAt,
  createdAt: users.createdAt,
};

const saveProfileSchema = planInputSchema.extend({
  timezone: z.string().min(1).max(64), // IANA, from the device
  plan: z.object({
    calories: z.number().int().min(1),
    protein: z.number().int().min(0),
    carbs: z.number().int().min(0),
    fat: z.number().int().min(0),
    rationale: z.string().max(500),
  }),
});

/** Profile + targets, or `null` for a user who hasn't finished onboarding. */
export async function GET(request: Request) {
  const clerkUserId = await getAuthUserId(request);
  if (!clerkUserId) return unauthorized();

  const [profile] = await db
    .select(PROFILE_COLUMNS)
    .from(users)
    .where(eq(users.clerkUserId, clerkUserId));

  return Response.json(profile ?? null);
}

/**
 * Persist the onboarding answers and the plan that was generated for them.
 *
 * Upsert, never a plain insert: the Clerk webhook may or may not have created the
 * row yet, and either order has to produce exactly one row (PLAN.md "Race
 * condition, handled"). `email` is left alone here — the webhook owns it.
 */
export async function POST(request: Request) {
  const clerkUserId = await getAuthUserId(request);
  if (!clerkUserId) return unauthorized();

  const parsed = saveProfileSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return Response.json(
      { error: "Invalid profile", issues: parsed.error.issues },
      { status: 400 },
    );
  }

  const { plan, ...answers } = parsed.data;
  const now = new Date();
  const columns = {
    ...answers,
    dailyCalories: plan.calories,
    proteinG: plan.protein,
    carbsG: plan.carbs,
    fatG: plan.fat,
    planRationale: plan.rationale,
    planGeneratedAt: now,
    onboardingCompletedAt: now,
  };

  const [profile] = await db
    .insert(users)
    .values({ clerkUserId, ...columns })
    .onConflictDoUpdate({
      target: users.clerkUserId,
      set: { ...columns, updatedAt: now }, // $onUpdate doesn't fire on conflict-update
    })
    .returning(PROFILE_COLUMNS);

  return Response.json(profile);
}
