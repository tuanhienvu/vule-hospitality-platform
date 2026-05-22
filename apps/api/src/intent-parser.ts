// apps/api/src/intent-parser.ts
// [STEP H] Intent parser: đọc câu user và trả ra “ý định lọc/sort”

export type ParsedIntent =
  | { type: "sort_price" }
  | { type: "sort_quality" }
  | { type: "filter_type"; value: "villa" | "hotel" }
  | { type: "unknown" };

export function parseIntent(message: string): ParsedIntent {
  const msg = message.toLowerCase();

  if (msg.includes("rẻ")) return { type: "sort_price" };
  if (msg.includes("đẹp")) return { type: "sort_quality" };
  if (msg.includes("villa")) return { type: "filter_type", value: "villa" };
  if (msg.includes("hotel") || msg.includes("khách sạn"))
    return { type: "filter_type", value: "hotel" };
  if (msg.includes("gần trung tâm"))
    return { type: "sort_location" };

  return { type: "unknown" };
}
