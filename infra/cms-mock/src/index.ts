import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { getHomepageData } from "./services/homepage.service.js";
import { getCaseStudiesList, getCaseStudyBySlug } from "./services/case-studies.service.js";
import db from "./db/init.js";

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

app.post("/api/admin/update-homepage", async (c) => {
  try {
    const body = await c.req.json<{ id: string; title: string }>();
    
    if (!body.id || !body.title) {
      console.error('❌ Missing required fields:', { id: body.id, title: body.title });
      return c.json({ error: "Missing id or title" }, 400);
    }
    
    console.log(`📝 Updating homepage: ${body.title}`);
    
    const result = db.prepare(`
      UPDATE homepage 
      SET title = ?, changed = ?
      WHERE id = ?
    `).run(body.title, new Date().toISOString(), body.id);
    
    if (result.changes === 0) {
      console.error(`❌ Homepage not found with id: ${body.id}`);
      return c.json({ error: "Homepage not found" }, 404);
    }
    
    console.log(`✅ Homepage updated successfully`);
    return c.json({ success: true, changes: result.changes }, 200);
  } catch (error) {
    console.error('❌ Failed to update homepage:', error);
    return c.json({ error: "Update failed" }, 500);
  }
});

app.post("/api/admin/update-case-study", async (c) => {
  try {
    const body = await c.req.json<{ slug: string; title: string }>();
    
    if (!body.slug || !body.title) {
      console.error('❌ Missing required fields:', { slug: body.slug, title: body.title });
      return c.json({ error: "Missing slug or title" }, 400);
    }
    
    console.log(`📝 Updating case study: ${body.slug}`);
    
    const result = db.prepare(`
      UPDATE case_studies 
      SET title = ?, changed = ?
      WHERE slug = ?
    `).run(body.title, new Date().toISOString(), body.slug);
    
    if (result.changes === 0) {
      console.error(`❌ Case study not found with slug: ${body.slug}`);
      return c.json({ error: "Case study not found" }, 404);
    }
    
    console.log(`✅ Case study updated successfully`);
    return c.json({ success: true, changes: result.changes }, 200);
  } catch (error) {
    console.error('❌ Failed to update case study:', error);
    return c.json({ error: "Update failed" }, 500);
  }
});

app.post("/api/webhook", async (c) => {
  try {
    let body: { path?: string } = {};
    
    try {
      body = await c.req.json<{ path?: string }>();
    } catch (parseError) {
      console.log('⚠️  No JSON body provided, using defaults');
    }
    
    const path = body.path || '/';
    console.log(`🔔 Purging cache for: ${path}`);
    
    const response = await fetch(`http://nginx${path}`, {
      headers: { 'X-Purge-Cache': '1' }
    });
    
    if (!response.ok) {
      console.error(`❌ Failed to purge ${path}: ${response.status} ${response.statusText}`);
      return c.json({ 
        error: "Purge failed", 
        path, 
        nginxStatus: response.status 
      }, 502);
    }
    
    console.log(`✅ Cache purged successfully: ${path}`);
    return c.json({ success: true, path }, 200);
  } catch (error) {
    console.error('❌ Webhook error:', error);
    return c.json({ error: "Internal error" }, 500);
  }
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
