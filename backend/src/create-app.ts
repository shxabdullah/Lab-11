import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { assignRequestId } from "./request-pipeline/request-pipeline";

export async function createApp() {
  const app = await NestFactory.create(AppModule);
  app.use(assignRequestId);
  app.enableCors({
    origin: process.env.FRONTEND_ORIGIN ?? "http://localhost:5173",
    exposedHeaders: ["X-Request-Id", "Server-Timing"],
  });
  return app;
}
