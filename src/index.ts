import { Elysia } from "elysia";
import { healthRoutes } from "./routes/health";
import { usersRoutes } from "./routes/users-route";

const port = Number(process.env.PORT ?? 3000);

export const app = new Elysia()
  .get("/", () => "Hello World")
  .use(healthRoutes)
  .use(usersRoutes)
  .listen(port);

console.log(
  `🦊 Elysia is running at http://${app.server?.hostname}:${app.server?.port}`
);
