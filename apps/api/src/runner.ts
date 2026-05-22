// apps/api/src/runner.ts

// =========================
// Imports (KHÔNG THỤT VÀO TRONG FILE)
// =========================
import { parseIntent } from "./intent-parser";
import { buildResponse } from "./response-builder";

// NOTE: giai đoạn học, mình dùng đường dẫn thật (không dùng alias)
import { WorkflowEngine } from "../../../packages/workflow-engine/src/engine";
import { getContext, updateContext } from "../../../packages/context/src/index";
import { runSkill } from "../../../packages/skills-runtime/src/index";

// =========================
// Workflows (discovery + search)
// =========================
const workflows = [
  {
    name: "discovery",
    steps: [
      { id: "1", skill: "identify_guest_needs" },
      { id: "2", skill: "extract_booking_entities" },
    ],
  },
  {
    name: "search",
    steps: [
      { id: "1", skill: "search_accommodation" },
      { id: "2", skill: "filter_results" },
    ],
  },
];

// =========================
// Skill runner: map skillId -> implementation
// (đặt tên skillRunner để tránh trùng biến runner)
// =========================
const skillRunner = async (skillId: string, input: any, ctx: any) => {
  return runSkill(skillId, input, ctx);
};

// Engine
const engine = new WorkflowEngine(workflows, skillRunner);

// ✅ Đây là hàm chính xử lý 1 tin nhắn chat
export async function handleMessage(userId: string, message: string) {
  // =========================
  // [STEP H] 0) Lấy context hiện tại
  // =========================
  const ctx = getContext(userId);

  // =========================
  // [STEP H] 1) Parse intent từ message và lưu vào context
  // Ví dụ:
  // - "rẻ hơn"  -> sort_price
  // - "đẹp hơn" -> sort_quality
  // - "villa"   -> filter_type villa
  // =========================
  const parsedIntent = parseIntent(message);
  updateContext(userId, { intent: parsedIntent });

  // =========================
// [STEP J] Learn user preference (simple version)
// =========================
if (parsedIntent.type === "sort_price") {
  updateContext(userId, { userPreference: "budget" });
}

if (parsedIntent.type === "filter_type" && parsedIntent.value === "villa") {
  updateContext(userId, { userPreference: "villa" });
}

if (parsedIntent.type === "sort_quality") {
  updateContext(userId, { userPreference: "quality" });
  }
  
  // Lấy lại context mới nhất (đã có intent)
  const ctxLatest = getContext(userId);

  // =========================
  // [STEP H] 2) Chọn workflow dựa trên context mới nhất
  // Nếu đã có location -> search, chưa có -> discovery
  // =========================
  const workflowName = ctxLatest?.slots?.location ? "search" : "discovery";

  // =========================
  // [STEP H] 3) Run workflow bằng context mới nhất
  // =========================
  const result = await engine.run(workflowName, message, ctxLatest);

  // =========================
  // [STEP H] 4) Lưu output vào context (CHỈ UPDATE 1 LẦN, RÕ RÀNG)
  // =========================
  const patch: any = {};

  if (result?.output?.slots) {
    patch.slots = { ...(ctxLatest.slots || {}), ...(result.output.slots || {}) };
  }

  if (result?.output?.results) {
    patch.results = { ...(ctxLatest.results || {}), ...(result.output.results || {}) };
  }

  if (Object.keys(patch).length > 0) {
    updateContext(userId, patch);
  }

  // =========================
  // [STEP H] 5) Trả response “mượt” dựa vào context mới nhất
  // =========================
  const finalCtx = getContext(userId);
  return buildResponse(result, finalCtx);
}