import fs from "fs";
import path from "path";

type Context = {
  userId: string;
  slots?: Record<string, any>;
  results?: Record<string, any>;
  intent?: any;
  userPreference?: string;
};

const DATA_DIR = path.resolve("data/context");

function getFile(userId: string) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  return path.join(DATA_DIR, `${userId}.json`);
}

export function getContext(userId: string): Context {
  const file = getFile(userId);

  if (!fs.existsSync(file)) {
    return { userId, slots: {} };
  }

  const data = fs.readFileSync(file, "utf-8");
  return JSON.parse(data);
}

export function updateContext(userId: string, patch: Partial<Context>) {
  const ctx = getContext(userId);

  const newCtx = {
    ...ctx,
    ...patch,
  };

  fs.writeFileSync(
    getFile(userId),
    JSON.stringify(newCtx, null, 2),
    "utf-8"
  );

  return newCtx;
}