import app from "./app";
import { redisClient } from "./lib/redis";

async function server() {
  const port = process.env.PORT || 3000;

  app.listen(port, () => {
    console.log("Server Running");
  });
}

server().catch((error) => {
  redisClient.disconnect();
  console.log("Server Error: ", error);
});
