import { getContext, updateContext } from "./index";

const userId = "u1";

// lần đầu
const ctx1 = getContext(userId);
console.log("ctx1:", ctx1);

// update
updateContext(userId, {
  slots: {
    location: "Đà Lạt",
  },
});

// lấy lại
const ctx2 = getContext(userId);
console.log("ctx2:", ctx2);
