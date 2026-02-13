import cors from "@elysiajs/cors";
import swagger from "@elysiajs/swagger";
import { Elysia } from "elysia";
import { controllers } from "./features/controllers";


const PORT = Number(process.env.PORT) || 4444;
const app = new Elysia()
.use(cors())
.use(swagger({
  path: "/docs",
}))
.use(controllers)
.get("/", () => "Hello Elysia")
.listen(PORT);

console.log(
  `🦊 Elysia is running at http://${app.server?.hostname}:${app.server?.port}/docs`
);