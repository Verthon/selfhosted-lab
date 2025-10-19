export interface PerformanceMetrics {
  speedImprovement: string;
  satisfactionRate: string;
  loadTimeReduction: string;
}

export interface CompanyStats {
  yearsInBusiness: number;
  projectsCompleted: number;
}

export class Homepage {
  readonly title: string;
  readonly headline: string;
  readonly description: string;
  readonly coreServices: ReadonlyArray<string>;
  readonly performanceMetrics: PerformanceMetrics;
  readonly keyBenefits: ReadonlyArray<string>;
  readonly technologiesUsed: ReadonlyArray<string>;
  readonly companyStats: CompanyStats;
  readonly ctaText: string;

  constructor(data: {
    title: string;
    headline: string;
    description: string;
    coreServices: string[];
    performanceMetrics: PerformanceMetrics;
    keyBenefits: string[];
    technologiesUsed: string[];
    companyStats: CompanyStats;
    ctaText: string;
  }) {
    this.title = data.title;
    this.headline = data.headline;
    this.description = data.description;
    this.coreServices = Object.freeze([...data.coreServices]);
    this.performanceMetrics = data.performanceMetrics;
    this.keyBenefits = Object.freeze([...data.keyBenefits]);
    this.technologiesUsed = Object.freeze([...data.technologiesUsed]);
    this.companyStats = data.companyStats;
    this.ctaText = data.ctaText;
  }

  static fromApiResponse(apiData: HomepageApiResponse): Homepage {
    const attrs = apiData.data.attributes;

    return new Homepage({
      title: attrs.title,
      headline: attrs.headline,
      description: attrs.description,
      coreServices: attrs.coreServices,
      performanceMetrics: {
        speedImprovement: attrs.performanceMetrics.averageSpeedImprovement,
        satisfactionRate: attrs.performanceMetrics.clientsSatisfactionRate,
        loadTimeReduction: attrs.performanceMetrics.averageLoadTimeReduction,
      },
      keyBenefits: attrs.keyBenefits,
      technologiesUsed: attrs.technologiesUsed,
      companyStats: {
        yearsInBusiness: attrs.yearsInBusiness,
        projectsCompleted: attrs.projectsCompleted,
      },
      ctaText: attrs.ctaText,
    });
  }

  hasServices(): boolean {
    return this.coreServices.length > 0;
  }

  hasBenefits(): boolean {
    return this.keyBenefits.length > 0;
  }

  hasTechnologies(): boolean {
    return this.technologiesUsed.length > 0;
  }
}

export interface HomepageApiResponse {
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
