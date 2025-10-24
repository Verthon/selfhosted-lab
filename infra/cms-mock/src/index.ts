import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { getHomepageData } from "./services/homepage.service.js";
import { getCaseStudiesList, getCaseStudyBySlug } from "./services/case-studies.service.js";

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

app.get("/api/case-studies", (c) => {
  return c.json(getCaseStudiesList());
});

app.get("/api/case-studies/:slug", (c) => {
  const slug = c.req.param("slug");
  const caseStudy = getCaseStudyBySlug(slug);

  if (!caseStudy) {
    return c.json({ error: "Case study not found" }, 404);
  }

  return c.json(caseStudy);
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
