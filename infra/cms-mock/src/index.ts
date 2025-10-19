import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { getHomepageData } from "./services/homepage.service.js";

const app = new Hono();

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

app.get("/api/health", (c) => {
  return c.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    service: "cms-mock",
  });
});

app.get("/api/homepage", (c) => {
  return c.json(getHomepageData());
});

app.post("/webhook", async (c) => {
  const { slug } = await c.req.json<{ slug: string }>();
  console.log(`🔔 CMS webhook: content updated for ${slug}`);
  return c.text("ok");
});

serve(
  {
    fetch: app.fetch,
    port: 3000,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  }
);
