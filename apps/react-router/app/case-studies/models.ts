export interface CaseStudyResult {
  metric: string;
  improvement: string;
}

export interface CaseStudyTestimonial {
  quote: string;
  author: string;
  position: string;
}

export interface CaseStudyApiResponse {
  data: {
    id: string;
    attributes: {
      slug: string;
      title: string;
      client: string;
      industry: string;
      challenge: string;
      solution: string;
      results: CaseStudyResult[];
      testimonial: CaseStudyTestimonial;
      technologies: string[];
      projectDuration: string;
    };
  };
}

export interface CaseStudyListItemApiResponse {
  data: Array<{
    id: string;
    attributes: {
      slug: string;
      title: string;
      client: string;
      excerpt: string;
      created: string;
    };
  }>;
}

export class CaseStudy {
  constructor(
    readonly slug: string,
    readonly title: string,
    readonly client: string,
    readonly industry: string,
    readonly challenge: string,
    readonly solution: string,
    readonly results: CaseStudyResult[],
    readonly testimonial: CaseStudyTestimonial,
    readonly technologies: string[],
    readonly projectDuration: string
  ) {}

  static fromApiResponse(data: CaseStudyApiResponse): CaseStudy {
    const attrs = data.data.attributes;
    return new CaseStudy(
      attrs.slug,
      attrs.title,
      attrs.client,
      attrs.industry,
      attrs.challenge,
      attrs.solution,
      attrs.results,
      attrs.testimonial,
      attrs.technologies,
      attrs.projectDuration
    );
  }

  hasResults(): boolean {
    return this.results.length > 0;
  }

  hasTechnologies(): boolean {
    return this.technologies.length > 0;
  }
}

export class CaseStudyListItem {
  constructor(
    readonly slug: string,
    readonly title: string,
    readonly client: string,
    readonly excerpt: string,
    readonly created: string
  ) {}

  static fromApiResponse(item: CaseStudyListItemApiResponse["data"][0]): CaseStudyListItem {
    const attrs = item.attributes;
    return new CaseStudyListItem(
      attrs.slug,
      attrs.title,
      attrs.client,
      attrs.excerpt,
      attrs.created
    );
  }
}
