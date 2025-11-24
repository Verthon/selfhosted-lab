import db from '../db/init.js';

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
  const stmt = db.prepare('SELECT * FROM homepage LIMIT 1');
  const row = stmt.get();
  
  if (!row) {
    throw new Error('Homepage data not found');
  }
  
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
      id: row.id as string,
      attributes: {
        title: row.title as string,
        headline: row.headline as string,
        description: row.description as string,
        coreServices: JSON.parse(row.core_services as string),
        performanceMetrics: JSON.parse(row.performance_metrics as string),
        keyBenefits: JSON.parse(row.key_benefits as string),
        technologiesUsed: JSON.parse(row.technologies_used as string),
        yearsInBusiness: row.years_in_business as number,
        projectsCompleted: row.projects_completed as number,
        ctaText: row.cta_text as string,
        created: row.created as string,
        changed: row.changed as string,
        status: Boolean(row.status)
      },
      links: {
        self: {
          href: `/jsonapi/node/page/${row.id}`
        }
      }
    },
    links: {
      self: {
        href: `/jsonapi/node/page/${row.id}`
      }
    }
  };
};