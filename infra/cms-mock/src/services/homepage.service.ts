export interface HomepageData {
  jsonapi: {
    version: string;
    meta?: {
      links?: {
        self: {
          href: string;
        };
      };
    };
  };
  data: {
    type: string;
    id: string;
    attributes: {
      title: string;
      headline: string;
      description: string;
      coreServices: string[];
      performanceMetrics: {
        averageSpeedImprovement: string;
        clientsSatisfactionRate: string;
        averageLoadTimeReduction: string;
      };
      keyBenefits: string[];
      technologiesUsed: string[];
      yearsInBusiness: number;
      projectsCompleted: number;
      ctaText: string;
      created: string;
      changed: string;
      status: boolean;
    };
    links?: {
      self: {
        href: string;
      };
    };
  };
  links?: {
    self: {
      href: string;
    };
  };
}

export const getHomepageData = (): HomepageData => {
  const id = "a1b2c3d4-e5f6-7890-abcd-ef1234567890";

  return {
    jsonapi: {
      version: "1.0",
      meta: {
        links: {
          self: {
            href: "http://jsonapi.org/format/1.0/"
          }
        }
      }
    },
    data: {
      type: "node--page",
      id,
      attributes: {
        title: "WebSpeed Pro - Web Performance Optimization Experts",
        headline: "Transform Your Web App Performance",
        description: "We help companies deliver lightning-fast web applications through advanced caching strategies, SSR optimization, and performance engineering.",
        coreServices: [
          "Server-Side Rendering (SSR) Implementation",
          "Static Site Generation (SSG) Setup",
          "Incremental Static Regeneration (ISR)",
          "Nginx Caching Architecture",
          "CDN Configuration & Optimization",
          "Performance Audits & Consulting"
        ],
        performanceMetrics: {
          averageSpeedImprovement: "73%",
          clientsSatisfactionRate: "98%",
          averageLoadTimeReduction: "2.4s"
        },
        keyBenefits: [
          "Reduced server costs through intelligent caching",
          "Improved user experience with faster load times",
          "Better SEO rankings from performance gains",
          "Scalable architecture for growing traffic"
        ],
        technologiesUsed: [
          "React Router",
          "Astro",
          "TanStack Start",
          "Nginx",
          "Docker"
        ],
        yearsInBusiness: 8,
        projectsCompleted: 247,
        ctaText: "Start Optimizing Your Web Performance Today",
        created: "2025-01-15T10:00:00Z",
        changed: new Date().toISOString(),
        status: true
      },
      links: {
        self: {
          href: `/jsonapi/node/page/${id}`
        }
      }
    },
    links: {
      self: {
        href: `/jsonapi/node/page/${id}`
      }
    }
  };
};
