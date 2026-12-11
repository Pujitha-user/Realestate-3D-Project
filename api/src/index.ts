import { cors } from "@elysiajs/cors";
import { Elysia } from "elysia";
import { config } from "./config";

const allowedOrigins =
  config.NODE_ENV === "development"
    ? [...new Set([config.FRONTEND_URL, "http://localhost:3000"])]
    : [config.FRONTEND_URL];

const app = new Elysia()
  .use(
    cors({
      origin: allowedOrigins,
      methods: ["GET", "POST", "OPTIONS"],
      allowedHeaders: ["Content-Type"],
    }),
  )
  .get("/health", () => ({
    status: "ok",
    time: new Date().toISOString(),
  }))
  .group("/api/contact", (contact) =>
    contact.post("/", ({ set }) => {
      set.status = 501;
      return { message: "not implemented yet" };
    }),
  );

app.listen({ port: config.PORT, hostname: "0.0.0.0" });

console.log(`API listening on port ${config.PORT}`);
