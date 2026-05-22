export function buildResponse(result: any, ctx: any) {
  if (result.type === "ask") {
    return result.message;
  }

  if (result.type === "inform" && ctx?.results?.accommodations) {
    const list = ctx.results.accommodations;

    if (!list.length) {
      return "Em chưa tìm thấy chỗ phù hợp 😢, anh thử đổi tiêu chí nhé?";
    }
        
const sorted = [...list].sort((a, b) => a.price - b.price);
const top = list.slice(0, 3);

// ✅ pick best (giá thấp nhất)
const best = sorted[0];

let msg = `🏡 Em đã tìm và sắp xếp theo giá rẻ nhất tại ${ctx.slots?.location}:\n\n`;

top.forEach((item: any, i: number) => {
  msg += `${i + 1}. ${item.name}\n`;
msg += `⭐ ${item.rating} | 📍 cách trung tâm ${item.distanceToCenter}km\n`;
msg += `💰 ${formatPrice(item.price)} / đêm\n`;
msg += `👨‍👩‍👧‍👦 ${item.capacity} người\n\n`;
  msg += `💰 ${formatPrice(item.price)} / đêm\n`;
  msg += `👨‍👩‍👧‍👦 ${item.capacity} người\n\n`;
});

// ✅ thêm insight tư vấn
if (best) {
  const pref = ctx.userPreference;

msg += `👉 Em gợi ý "${best.name}" vì:\n`;

if (pref === "budget") {
  msg += "- 💰 Giá rất tốt cho nhu cầu tiết kiệm\n";
}

if (pref === "villa") {
  msg += "- 🏡 Phù hợp nhu cầu villa riêng tư\n";
}

if (pref === "quality") {
  msg += "- ⭐ Chất lượng/rating cao\n";
}

msg += `- 📍 Vị trí hợp lý (${best.distanceToCenter}km)\n\n`;
}

// ✅ thêm logic human-like
msg += "👉 Anh muốn ưu tiên villa riêng tư hay tiết kiệm chi phí hơn ạ?";

return msg;
  }
  
if (result.message === "Workflow completed") {
  result.type = "inform";
}
  return result.message || "Em đã xử lý xong ạ!";
}

function formatPrice(price: number) {
  return (price / 1000).toLocaleString("vi-VN") + "K";
}