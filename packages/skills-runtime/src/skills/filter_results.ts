// packages/skills-runtime/src/skills/filter_results.ts
import type { SkillFn } from "../index.js";

export const filterResults: SkillFn = async (_input, ctx) => {
  // =========================
  // [STEP H] 0) Lấy danh sách hiện có từ context
  // =========================
  const list = (ctx as any)?.results?.accommodations || [];

  // =========================
  // [STEP H] 1) Đọc intent từ context để quyết định filter/sort
  // intent được set trong handleMessage (runner.ts)
  // =========================
  const intent = (ctx as any)?.intent;

  // Nếu chưa có list thì không làm gì cả
  if (!Array.isArray(list) || list.length === 0) {
    return { ok: true };
  }

  // Luôn tạo bản copy để không làm “bẩn” data gốc
  let output = [...list];

  // =========================
  // [STEP H] 2) FILTER theo loại (villa/hotel)
  // =========================
  if (intent?.type === "filter_type" && intent.value) {
    output = output.filter((item: any) => item?.type === intent.value);
  }

  // =========================
  // [STEP H] 3) SORT theo giá rẻ nhất (tăng dần)
  // =========================
  if (intent?.type === "sort_price") {
    output.sort((a: any, b: any) => (a?.price ?? 0) - (b?.price ?? 0));
  }

  // [STEP H] sort theo rating (đẹp hơn)
if (intent?.type === "sort_quality") {
  output.sort((a: any, b: any) => (b?.rating ?? 0) - (a?.rating ?? 0));
}

// [STEP H] sort gần trung tâm
if (intent?.type === "sort_location") {
  output.sort((a: any, b: any) => (a?.distanceToCenter ?? 999) - (b?.distanceToCenter ?? 999));
}

// =========================
// [STEP I + STEP J] Ranking Engine + Personalization
// =========================

output = output.map((item: any) => {
  let score = 0;

  // ✅ giá càng thấp càng tốt
  score += (10000000 - (item.price ?? 0)) / 1000000;

  // ✅ rating càng cao càng tốt
  score += (item.rating ?? 0) * 5;

  // ✅ gần trung tâm càng tốt
  score += 10 - (item.distanceToCenter ?? 10);

  // ✅ capacity phù hợp
  if (ctx.slots?.guests) {
    const diff = Math.abs(item.capacity - ctx.slots.guests);
    score += 5 - diff;
  }

  // =========================
  // [STEP J] Personalization boost
  // =========================
  const pref = (ctx as any).userPreference;

  if (pref === "budget") {
    score += (10000000 - (item.price ?? 0)) / 100000;
  }

  if (pref === "villa" && item.type === "villa") {
    score += 10;
  }

  if (pref === "quality") {
    score += (item.rating ?? 0) * 10;
  }

  return {
    ...item,
    __score: score
  };
});

// ✅ sort theo score cao nhất
output.sort((a: any, b: any) => b.__score - a.__score);

  // =========================
// [STEP J] Personalization boost
// =========================
const pref = (ctx as any).userPreference;

  // =========================
  // [STEP H] 5) Trả kết quả về workflow engine
  // output.results.accommodations sẽ được runner.ts merge vào context
  // =========================
  
  return {
    ok: true,
    output: {
      results: {
        accommodations: output,
      },
    },
  };
};