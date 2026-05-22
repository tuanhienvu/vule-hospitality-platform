import type { Context, Json } from './types.js';

// Very small mapping language:
// - "$message" means use latest user message
// - "$slots" means use slots
// - "$results" means previous results
// For now, mapping is pre-defined in code for safety.

import type { Context, Json, JsonObject, JsonValue } from './types.js';

function stripUndefined(obj: Record<string, unknown>): JsonObject {
  const out: Record<string, JsonValue> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined) continue;
    if (v === null || typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
      out[k] = v;
      continue;
    }
    if (Array.isArray(v)) {
      // chỉ giữ phần tử không undefined
      out[k] = v.filter((x) => x !== undefined) as unknown as JsonValue;
      continue;
    }
    if (typeof v === 'object') {
      out[k] = stripUndefined(v as Record<string, unknown>);
      continue;
    }
  }
  return out;
}


export function buildInput(mapId: string, userMessage: string, ctx: Context): Json {
  switch (mapId) {
    case 'message_only':
      return stripUndefined({ message: userMessage });
    case 'slots_only':
      return stripUndefined({ ...(ctx.slots || {}) });
    case 'search_query':
      
return stripUndefined({
        location: ctx.slots?.location,
        guests: ctx.slots?.guests,
        checkin: ctx.slots?.checkin,
        checkout: ctx.slots?.checkout,
        budget: ctx.slots?.budget,
      });

    case 'compare_candidates':
      return stripUndefined({ options: (ctx.results?.accommodations as any) || [] });
    case 'rank_candidates':
      
return stripUndefined({
        options: (ctx.results?.accommodations as any) || [],
        guest_profile: { ...(ctx.slots || {}) },
      });

    case 'booking_request':
      
return stripUndefined({
        selected: (ctx.results?.best as any) || null,
        slots: { ...(ctx.slots || {}) },
      });

    case 'experiences_query':   
return stripUndefined({
        location: ctx.slots?.location,
        travelType: ctx.slots?.travelType,
      });

    default:
      return stripUndefined({ message: userMessage, slots: { ...(ctx.slots || {}) } });
  }
}
