import redis from "redis";

export const redisClient = redis.createClient({
  url:
    process.env.REDIS_URL ||
    "redis://default:iuImx4tyeA8yAxCRg0T05fwSXqy24ntT@decorous-megaspeedy-town-80851.db.redis.io:16026",
});

export async function ensureConnected() {
  if (!redisClient.isOpen && !redisClient.isReady) {
    await redisClient.connect();
  }
}

export const setCache = async (
  key: redis.RedisArgument,
  value: any,
  expirationInSeconds: number,
) => {
  try {
    await ensureConnected();
    await redisClient.set(key, JSON.stringify(value), {
      EX: expirationInSeconds,
      //   expiration: {
      //     type: "EX",
      //     value: expirationInSeconds,
      //   },
    });
  } catch (error) {
    console.log("Error setting cache: ", error);
  }
};

export const getCache = async (key: string) => {
  try {
    await ensureConnected();
    const data = await redisClient.get(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.log("Error getting cache: ", error);
  }
};

export const deleteCache = async (key: string) => {
  try {
    await ensureConnected();
    await redisClient.del(key);
  } catch (error) {
    console.log("Error delete cache: ", error);
  }
};
