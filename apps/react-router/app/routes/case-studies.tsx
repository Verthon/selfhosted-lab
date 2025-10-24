import type { Route } from "./+types/case-studies";
import { getCaseStudies } from "../case-studies/service";
import { CaseStudyListItem } from "../case-studies/models";
import { Link } from "react-router";

export async function loader() {
  const caseStudies = await getCaseStudies();

  // Return plain serializable data
  return {
    caseStudies: caseStudies.map((cs) => ({
      slug: cs.slug,
      title: cs.title,
      client: cs.client,
      excerpt: cs.excerpt,
      created: cs.created,
    })),
  };
}

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Case Studies - WebSpeed Pro" },
    {
      name: "description",
      content:
        "Discover how we've helped companies achieve remarkable web performance improvements through SSR, SSG, and caching optimization.",
    },
  ];
}

export default function CaseStudies({ loaderData }: Route.ComponentProps) {
  // Rehydrate data into model instances
  const caseStudies = loaderData.caseStudies.map(
    (data) =>
      new CaseStudyListItem(
        data.slug,
        data.title,
        data.client,
        data.excerpt,
        data.created
      )
  );

  return (
    <div className="font-sans leading-relaxed">
      <div className="max-w-7xl mx-auto px-8 py-8">
        <header className="mb-12">
          <Link
            to="/"
            className="text-blue-600 hover:text-blue-700 no-underline text-sm"
          >
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold mt-4 mb-2">
            Case Studies
          </h1>
          <p className="text-xl text-gray-600">
            Real stories of web performance transformation (with a twist of
            fiction)
          </p>
        </header>

        <div className="grid gap-8 grid-cols-[repeat(auto-fit,minmax(350px,1fr))]">
          {caseStudies.map((caseStudy) => (
            <article
              key={caseStudy.slug}
              className="border border-gray-300 rounded-lg p-8 bg-white shadow-sm transition-all hover:shadow-md"
            >
              <h2 className="text-2xl font-bold mb-3 leading-tight">
                <Link
                  to={`/case-studies/${caseStudy.slug}`}
                  className="text-gray-900 no-underline hover:text-blue-600"
                >
                  {caseStudy.title}
                </Link>
              </h2>

              <p className="text-sm text-blue-600 font-medium mb-4">
                Client: {caseStudy.client}
              </p>

              <p className="text-base text-gray-700 mb-6">
                {caseStudy.excerpt}
              </p>

              <Link
                to={`/case-studies/${caseStudy.slug}`}
                className="inline-block px-6 py-3 bg-blue-600 text-white no-underline rounded font-medium text-sm hover:bg-blue-700"
              >
                Read Full Story →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  return (
    <div className="p-8 font-sans">
      <h1 className="text-red-600 text-3xl font-bold mb-4">Error Loading Case Studies</h1>
      <p className="mb-4">Sorry, we couldn't load the case studies. Please try again later.</p>
      <pre className="bg-gray-100 p-4 rounded overflow-auto mb-4">
        {error instanceof Error ? error.message : "Unknown error"}
      </pre>
      <Link
        to="/"
        className="text-blue-600 hover:text-blue-700 no-underline"
      >
        ← Back to Home
      </Link>
    </div>
  );
}
