export async function checkHealth() {
  const redis = globalThis.redisClient;
  const redisOk = !!redis?._connected;
  return { redis: redisOk };
}

