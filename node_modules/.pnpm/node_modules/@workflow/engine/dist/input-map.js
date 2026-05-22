function stripUndefined(obj) {
    const out = {};
    for (const [k, v] of Object.entries(obj)) {
        if (v === undefined)
            continue;
        if (v === null || typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
            out[k] = v;
            continue;
        }
        if (Array.isArray(v)) {
            // chỉ giữ phần tử không undefined
            out[k] = v.filter((x) => x !== undefined);
            continue;
        }
        if (typeof v === 'object') {
            out[k] = stripUndefined(v);
            continue;
        }
    }
    return out;
}
export function buildInput(mapId, userMessage, ctx) {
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
            return stripUndefined({ options: ctx.results?.accommodations || [] });
        case 'rank_candidates':
            return stripUndefined({
                options: ctx.results?.accommodations || [],
                guest_profile: { ...(ctx.slots || {}) },
            });
        case 'booking_request':
            return stripUndefined({
                selected: ctx.results?.best || null,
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
