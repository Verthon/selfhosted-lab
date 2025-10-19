import { createApiClient } from "../services/api-client";
import { Homepage, type HomepageApiResponse } from "./models";

const CMS_API_BASE_URL = process.env.CMS_API_BASE_URL || 'http://localhost:3000';

export class HomepageService {
  private readonly apiClient;

  constructor(baseUrl: string) {
    this.apiClient = createApiClient(baseUrl);
  }

  async getHomepage(): Promise<Homepage> {
    const response = await this.apiClient.get<HomepageApiResponse>("/api/homepage");
    return Homepage.fromApiResponse(response.data);
  }
}

export function createHomepageService(baseUrl?: string): HomepageService {
  if(!baseUrl && !CMS_API_BASE_URL) {
    throw new Error('Homepage service error: missing baseUrl')
  }
  return new HomepageService(baseUrl || CMS_API_BASE_URL);
}

export async function getHomepageData(): Promise<Homepage> {
  const service = createHomepageService();
  return service.getHomepage();
}
