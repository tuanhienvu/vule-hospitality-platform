import type { SkillFn } from "../index.js";
import data from "../../../../tools/mock-db/accommodations.json";

export const searchAccommodation: SkillFn = async (input, ctx) => {
  const location = ctx.slots?.location;

  if (!location) {
    return {
      ok: true,
      needUserInput: {
        question: "Bạn muốn đi đâu ạ?",
        missing: ["location"]
      }
    };
  }

  const results = data.filter(
    (item) => item.location.toLowerCase() === location.toLowerCase()
  );

  return {
    ok: true,
    output: {
      results: {
        accommodations: results
      }
    }
  };
};