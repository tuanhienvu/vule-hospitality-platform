import type { SkillFn } from "../index.js";

export const identifyGuestNeeds: SkillFn = async (input, ctx) => {
  const message: string = String(input?.message || "");

  // Ví dụ siêu đơn giản: detect travelType
  let travelType = "unknown";
  if (message.includes("gia đình")) travelType = "family";
  if (message.includes("cặp") || message.includes("couple")) travelType = "couple";
  if (message.includes("công tác") || message.includes("business")) travelType = "business";

  return {
    ok: true,
    output: { slots: { travelType } },
  };
};