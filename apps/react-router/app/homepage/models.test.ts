import { describe, it, expect } from "vitest";
import { Homepage, type HomepageApiResponse } from "./models";

describe("Homepage", () => {
  const validApiResponse: HomepageApiResponse = {
    jsonapi: {
      version: "1.0",
      meta: {
        links: {
          self: {
            href: "http://jsonapi.org/format/1.0/",
          },
        },
      },
    },
    data: {
      type: "node--page",
      id: "test-id-123",
      attributes: {
        title: "WebSpeed Pro - Web Performance Optimization Experts",
        headline: "Transform Your Web App Performance",
        description: "We help companies deliver lightning-fast web applications",
        coreServices: [
          "Server-Side Rendering (SSR) Implementation",
          "Static Site Generation (SSG) Setup",
          "Nginx Caching Architecture",
        ],
        performanceMetrics: {
          averageSpeedImprovement: "73%",
          clientsSatisfactionRate: "98%",
          averageLoadTimeReduction: "2.4s",
        },
        keyBenefits: [
          "Reduced server costs through intelligent caching",
          "Improved user experience with faster load times",
        ],
        technologiesUsed: ["React Router", "Astro", "Nginx", "Docker"],
        yearsInBusiness: 8,
        projectsCompleted: 247,
        ctaText: "Start Optimizing Your Web Performance Today",
        created: "2025-01-15T10:00:00Z",
        changed: "2025-01-15T10:00:00Z",
        status: true,
      },
      links: {
        self: {
          href: "/jsonapi/node/page/test-id-123",
        },
      },
    },
    links: {
      self: {
        href: "/jsonapi/node/page/test-id-123",
      },
    },
  };

  describe("constructor", () => {
    it("should create Homepage instance with all properties", () => {
      const homepage = new Homepage({
        title: "Test Title",
        headline: "Test Headline",
        description: "Test Description",
        coreServices: ["Service 1", "Service 2"],
        performanceMetrics: {
          speedImprovement: "50%",
          satisfactionRate: "95%",
          loadTimeReduction: "1.5s",
        },
        keyBenefits: ["Benefit 1", "Benefit 2"],
        technologiesUsed: ["Tech 1", "Tech 2"],
        companyStats: {
          yearsInBusiness: 5,
          projectsCompleted: 100,
        },
        ctaText: "Get Started",
      });

      expect(homepage.title).toBe("Test Title");
      expect(homepage.headline).toBe("Test Headline");
      expect(homepage.description).toBe("Test Description");
      expect(homepage.coreServices).toEqual(["Service 1", "Service 2"]);
      expect(homepage.performanceMetrics.speedImprovement).toBe("50%");
      expect(homepage.keyBenefits).toEqual(["Benefit 1", "Benefit 2"]);
      expect(homepage.technologiesUsed).toEqual(["Tech 1", "Tech 2"]);
      expect(homepage.companyStats.yearsInBusiness).toBe(5);
      expect(homepage.companyStats.projectsCompleted).toBe(100);
      expect(homepage.ctaText).toBe("Get Started");
    });

    it("should freeze arrays to make them immutable", () => {
      const services = ["Service 1"];
      const homepage = new Homepage({
        title: "Test",
        headline: "Test",
        description: "Test",
        coreServices: services,
        performanceMetrics: {
          speedImprovement: "50%",
          satisfactionRate: "95%",
          loadTimeReduction: "1.5s",
        },
        keyBenefits: ["Benefit"],
        technologiesUsed: ["Tech"],
        companyStats: {
          yearsInBusiness: 5,
          projectsCompleted: 100,
        },
        ctaText: "Test",
      });

      expect(Object.isFrozen(homepage.coreServices)).toBe(true);
      expect(Object.isFrozen(homepage.keyBenefits)).toBe(true);
      expect(Object.isFrozen(homepage.technologiesUsed)).toBe(true);
    });
  });

  describe("fromApiResponse", () => {
    it("should transform API response to Homepage model", () => {
      const homepage = Homepage.fromApiResponse(validApiResponse);

      expect(homepage).toBeInstanceOf(Homepage);
      expect(homepage.title).toBe("WebSpeed Pro - Web Performance Optimization Experts");
      expect(homepage.headline).toBe("Transform Your Web App Performance");
      expect(homepage.description).toBe("We help companies deliver lightning-fast web applications");
    });

    it("should correctly transform performance metrics", () => {
      const homepage = Homepage.fromApiResponse(validApiResponse);

      expect(homepage.performanceMetrics.speedImprovement).toBe("73%");
      expect(homepage.performanceMetrics.satisfactionRate).toBe("98%");
      expect(homepage.performanceMetrics.loadTimeReduction).toBe("2.4s");
    });

    it("should correctly transform company stats", () => {
      const homepage = Homepage.fromApiResponse(validApiResponse);

      expect(homepage.companyStats.yearsInBusiness).toBe(8);
      expect(homepage.companyStats.projectsCompleted).toBe(247);
    });

    it("should preserve all services", () => {
      const homepage = Homepage.fromApiResponse(validApiResponse);

      expect(homepage.coreServices).toHaveLength(3);
      expect(homepage.coreServices[0]).toBe("Server-Side Rendering (SSR) Implementation");
      expect(homepage.coreServices[1]).toBe("Static Site Generation (SSG) Setup");
      expect(homepage.coreServices[2]).toBe("Nginx Caching Architecture");
    });

    it("should preserve all benefits", () => {
      const homepage = Homepage.fromApiResponse(validApiResponse);

      expect(homepage.keyBenefits).toHaveLength(2);
      expect(homepage.keyBenefits[0]).toBe("Reduced server costs through intelligent caching");
      expect(homepage.keyBenefits[1]).toBe("Improved user experience with faster load times");
    });

    it("should preserve all technologies", () => {
      const homepage = Homepage.fromApiResponse(validApiResponse);

      expect(homepage.technologiesUsed).toHaveLength(4);
      expect(homepage.technologiesUsed).toContain("React Router");
      expect(homepage.technologiesUsed).toContain("Astro");
      expect(homepage.technologiesUsed).toContain("Nginx");
      expect(homepage.technologiesUsed).toContain("Docker");
    });

    it("should handle empty arrays correctly", () => {
      const emptyResponse: HomepageApiResponse = {
        ...validApiResponse,
        data: {
          ...validApiResponse.data,
          attributes: {
            ...validApiResponse.data.attributes,
            coreServices: [],
            keyBenefits: [],
            technologiesUsed: [],
          },
        },
      };

      const homepage = Homepage.fromApiResponse(emptyResponse);

      expect(homepage.coreServices).toHaveLength(0);
      expect(homepage.keyBenefits).toHaveLength(0);
      expect(homepage.technologiesUsed).toHaveLength(0);
    });
  });

  describe("hasServices", () => {
    it("should return true when services exist", () => {
      const homepage = Homepage.fromApiResponse(validApiResponse);
      expect(homepage.hasServices()).toBe(true);
    });

    it("should return false when services are empty", () => {
      const homepage = new Homepage({
        title: "Test",
        headline: "Test",
        description: "Test",
        coreServices: [],
        performanceMetrics: {
          speedImprovement: "50%",
          satisfactionRate: "95%",
          loadTimeReduction: "1.5s",
        },
        keyBenefits: [],
        technologiesUsed: [],
        companyStats: {
          yearsInBusiness: 5,
          projectsCompleted: 100,
        },
        ctaText: "Test",
      });

      expect(homepage.hasServices()).toBe(false);
    });
  });

  describe("hasBenefits", () => {
    it("should return true when benefits exist", () => {
      const homepage = Homepage.fromApiResponse(validApiResponse);
      expect(homepage.hasBenefits()).toBe(true);
    });

    it("should return false when benefits are empty", () => {
      const homepage = new Homepage({
        title: "Test",
        headline: "Test",
        description: "Test",
        coreServices: ["Service"],
        performanceMetrics: {
          speedImprovement: "50%",
          satisfactionRate: "95%",
          loadTimeReduction: "1.5s",
        },
        keyBenefits: [],
        technologiesUsed: ["Tech"],
        companyStats: {
          yearsInBusiness: 5,
          projectsCompleted: 100,
        },
        ctaText: "Test",
      });

      expect(homepage.hasBenefits()).toBe(false);
    });
  });

  describe("hasTechnologies", () => {
    it("should return true when technologies exist", () => {
      const homepage = Homepage.fromApiResponse(validApiResponse);
      expect(homepage.hasTechnologies()).toBe(true);
    });

    it("should return false when technologies are empty", () => {
      const homepage = new Homepage({
        title: "Test",
        headline: "Test",
        description: "Test",
        coreServices: ["Service"],
        performanceMetrics: {
          speedImprovement: "50%",
          satisfactionRate: "95%",
          loadTimeReduction: "1.5s",
        },
        keyBenefits: ["Benefit"],
        technologiesUsed: [],
        companyStats: {
          yearsInBusiness: 5,
          projectsCompleted: 100,
        },
        ctaText: "Test",
      });

      expect(homepage.hasTechnologies()).toBe(false);
    });
  });
});
