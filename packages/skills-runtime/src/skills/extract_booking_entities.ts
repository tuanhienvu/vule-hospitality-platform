import type { SkillFn } from "../index.js";

export const extractBookingEntities: SkillFn = async (input, ctx) => {
  const message: string = String(input?.message || "");

  // Demo: nếu có "Đà Lạt" thì set location, nếu không thì hỏi lại
  if (!message.toLowerCase().includes("đà lạt")) {
    return {
      ok: true,
      needUserInput: {
        question: "Dạ quý khách đi khu vực nào ạ (ví dụ: Đà Lạt / Nha Trang)?",
        missing: ["location"],
      },
    };
  }

  return {
    ok: true,
    output: {
      slots: { location: "Đà Lạt" },
    },
  };
};