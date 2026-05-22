
export type SkillContext = {
  userId: string;
  slots?: Record<string, any>;
  results?: Record<string, any>;
  flags?: Record<string, boolean>;
};

export type SkillResult =
  | { ok: true; output?: any }
  | { ok: true; needUserInput: { question: string; missing: string[] } }
  | { ok: false; error: string };

export type SkillFn = (input: any, ctx: SkillContext) => Promise<SkillResult>;

const skills: Record<string, SkillFn> = {};

// ✅ đăng ký skill
export function registerSkill(id: string, fn: SkillFn) {
  skills[id] = fn;
}

// ✅ chạy skill theo id
export async function runSkill(id: string, input: any, ctx: SkillContext): Promise<SkillResult> {
  const fn = skills[id];
  if (!fn) return { ok: false, error: `Skill not found: ${id}` };
  return fn(input, ctx);
}

import { identifyGuestNeeds } from "./skills/identify_guest_needs";
import { extractBookingEntities } from "./skills/extract_booking_entities";

registerSkill("identify_guest_needs", identifyGuestNeeds);
registerSkill("extract_booking_entities", extractBookingEntities);

import { searchAccommodation } from "./skills/search_accommodation";
import { filterResults } from "./skills/filter_results";

registerSkill("search_accommodation", searchAccommodation);
registerSkill("filter_results", filterResults);
