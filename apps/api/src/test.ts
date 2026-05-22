import { handleMessage } from "./runner";

async function chat() {
  const userId = "u1";

  console.log("\nUser: Tôi đi chơi");
  console.log(await handleMessage(userId, "Tôi đi chơi"));

  console.log("\nUser: Tôi đi Đà Lạt");
  console.log(await handleMessage(userId, "Tôi đi Đà Lạt"));

  console.log("\nUser: có rẻ hơn không");
  console.log(await handleMessage(userId, "có rẻ hơn không"));
}

chat();