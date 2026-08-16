import {
  deleteCache,
  ensureConnected,
  getCache,
  redisClient,
  setCache,
} from "../../lib/redis";

function generateRandomString(length: number) {
  const chars =
    "QWERTYUIOPASDFGHJKLZXCVBNMqwertyuiopasdfghjklzxcvbnm1234567890";

  let result = "";

  for (let i = 0; i < length; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }

  return result;
}

export async function generateOtp(identifier: string) {
  const otp = generateRandomString(6);

  const key = `otp:${identifier}`;
  await setCache(key, { otp, attempts: 3 }, 120);

  return otp;
}

async function validateOtp(identifier: string, otp: string) {
  const key = `otp:${identifier}`;
  const result = await getCache(key);

  if (result.attempts == 0) throw new Error("You cant verify OTP");

  if (result.otp !== otp) {
    result.attempts -= 1;
    await setCache(key, result, 120);
    throw new Error("Invalid otp");
  }

  await deleteCache(key);

  return;
}

export const otpService = {
  validateOtp,
};
