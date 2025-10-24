import { createApiClient } from "../services/api-client";
import {
  CaseStudy,
  CaseStudyListItem,
  CaseStudyApiResponse,
  CaseStudyListItemApiResponse,
} from "./models";

const CMS_API_BASE_URL = process.env.CMS_API_BASE_URL || 'http://localhost:3000';

export class CaseStudyService {
  private readonly apiClient;

  constructor(baseUrl: string) {
    this.apiClient = createApiClient(baseUrl);
  }

  async getCaseStudies(): Promise<CaseStudyListItem[]> {
    const response =
      await this.apiClient.get<CaseStudyListItemApiResponse>(
        "/api/case-studies"
      );

    return response.data.data.map(CaseStudyListItem.fromApiResponse);
  }

  async getCaseStudyBySlug(slug: string): Promise<CaseStudy> {
    const response = await this.apiClient.get<CaseStudyApiResponse>(
      `/api/case-studies/${slug}`
    );

    return CaseStudy.fromApiResponse(response.data);
  }
}

export function createCaseStudyService(baseUrl?: string): CaseStudyService {
  if (!baseUrl && !CMS_API_BASE_URL) {
    throw new Error('CaseStudy service error: missing baseUrl');
  }
  return new CaseStudyService(baseUrl || CMS_API_BASE_URL);
}

export async function getCaseStudies(): Promise<CaseStudyListItem[]> {
  const service = createCaseStudyService();
  return service.getCaseStudies();
}

export async function getCaseStudyBySlug(slug: string): Promise<CaseStudy> {
  const service = createCaseStudyService();
  return service.getCaseStudyBySlug(slug);
}
