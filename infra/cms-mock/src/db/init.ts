import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('./data/content.db');

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS homepage (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    headline TEXT NOT NULL,
    description TEXT NOT NULL,
    core_services TEXT NOT NULL,
    performance_metrics TEXT NOT NULL,
    key_benefits TEXT NOT NULL,
    technologies_used TEXT NOT NULL,
    years_in_business INTEGER NOT NULL,
    projects_completed INTEGER NOT NULL,
    cta_text TEXT NOT NULL,
    created TEXT NOT NULL,
    changed TEXT NOT NULL,
    status INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS case_studies (
    id TEXT PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    client TEXT NOT NULL,
    industry TEXT NOT NULL,
    challenge TEXT NOT NULL,
    solution TEXT NOT NULL,
    results TEXT NOT NULL,
    testimonial TEXT NOT NULL,
    technologies TEXT NOT NULL,
    project_duration TEXT NOT NULL,
    created TEXT NOT NULL,
    changed TEXT NOT NULL,
    status INTEGER NOT NULL
  );
`);

// Seed only if empty
const homepageExists = db.prepare('SELECT COUNT(*) as count FROM homepage').get() as { count: number };

if (homepageExists.count === 0) {
  console.log('📝 Seeding database...');
  
  // Insert homepage
  db.prepare(`
    INSERT INTO homepage VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "WebSpeed Pro - Web Performance Optimization Experts",
    "Transform Your Web App Performance",
    "We help companies deliver lightning-fast web applications through advanced caching strategies, SSR optimization, and performance engineering.",
    JSON.stringify([
      "Server-Side Rendering (SSR) Implementation",
      "Static Site Generation (SSG) Setup",
      "Incremental Static Regeneration (ISR)",
      "Nginx Caching Architecture",
      "CDN Configuration & Optimization",
      "Performance Audits & Consulting"
    ]),
    JSON.stringify({
      averageSpeedImprovement: "73%",
      clientsSatisfactionRate: "98%",
      averageLoadTimeReduction: "2.4s"
    }),
    JSON.stringify([
      "Reduced server costs through intelligent caching",
      "Improved user experience with faster load times",
      "Better SEO rankings from performance gains",
      "Scalable architecture for growing traffic"
    ]),
    JSON.stringify(["React Router", "Astro", "TanStack Start", "Nginx", "Docker"]),
    8,
    247,
    "Start Optimizing Your Web Performance Today",
    "2025-01-15T10:00:00Z",
    new Date().toISOString(),
    1
  );

  // Insert case studies (abbreviated for brevity)
  const caseStudies = [
    {
      slug: "eternal-scream-festival-ticket-meltdown",
      title: "How We Prevented 50,000 Metalheads From Destroying Their Laptops During Ticket Sales",
      client: "Eternal Scream Festival",
      industry: "Heavy Metal Music Events",
      challenge: "Eternal Scream Festival website would crash within 30 seconds...",
      solution: "We deployed a pre-rendering strategy so brutal...",
      results: JSON.stringify([
        { metric: "Time to Purchase", improvement: "From crashed to 2.3 seconds" }
      ]),
      testimonial: JSON.stringify({
        quote: "BROTHERS AND SISTERS OF THE ETERNAL SCREAM!",
        author: "Lars 'The Hammer' Thorenson",
        position: "Festival Founder"
      }),
      technologies: JSON.stringify(["React Router SSG", "Nginx", "Redis"]),
      projectDuration: "5 weeks",
      created: "2024-06-15T10:00:00Z"
    }
  ];

  caseStudies.forEach(cs => {
    db.prepare(`
      INSERT INTO case_studies VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      generateId(cs.slug),
      cs.slug,
      cs.title,
      cs.client,
      cs.industry,
      cs.challenge,
      cs.solution,
      cs.results,
      cs.testimonial,
      cs.technologies,
      cs.projectDuration,
      cs.created,
      new Date().toISOString(),
      1
    );
  });

  console.log('✅ Database seeded');
} else {
  console.log('ℹ️  Database already seeded');
}

function generateId(slug: string): string {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = ((hash << 5) - hash) + slug.charCodeAt(i);
    hash = hash & hash;
  }
  const hashStr = Math.abs(hash).toString(16).padStart(8, '0');
  return `${hashStr.substring(0, 8)}-0000-0000-0000-${hashStr.padEnd(12, '0').substring(0, 12)}`;
}

export default db;