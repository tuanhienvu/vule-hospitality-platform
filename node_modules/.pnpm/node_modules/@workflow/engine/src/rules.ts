import type { Context } from './types.js';

export type RuleFn = (ctx: Context) => boolean;

// A small, explicit registry of allowed conditions (guardrails).
export const RULES: Record<string, RuleFn> = {
  missing_information: (ctx) => {
    const s = ctx.slots || {};
    return !s.location || !s.checkin || !s.checkout || !s.guests;
  },
  no_results: (ctx) => {
    const a = ctx.results?.accommodations;
    return Array.isArray(a) && a.length === 0;
  },
  unavailable: (ctx) => {
    return Boolean(ctx.flags?.unavailable);
  },
  critical_complaint: (ctx) => {
    return Boolean(ctx.flags?.criticalComplaint);
  },
  family: (ctx) => ctx.slots?.travelType === 'family',
  couple: (ctx) => ctx.slots?.travelType === 'couple',
  high_budget_user: (ctx) => ['high', 'luxury'].includes(String(ctx.slots?.budget || '')),
  budget_user: (ctx) => ctx.slots?.budget === 'low',
};
