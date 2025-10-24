import type { Route } from "./+types/case-studies.$slug";
import { getCaseStudyBySlug } from "../case-studies/service";
import { CaseStudy } from "../case-studies/models";
import { Link } from "react-router";

export async function loader({ params }: Route.LoaderArgs) {
  const { slug } = params;

  if (!slug) {
    throw new Response("Not Found", { status: 404 });
  }

  try {
    const caseStudy = await getCaseStudyBySlug(slug);

    // Return plain serializable data
    return {
      slug: caseStudy.slug,
      title: caseStudy.title,
      client: caseStudy.client,
      industry: caseStudy.industry,
      challenge: caseStudy.challenge,
      solution: caseStudy.solution,
      results: caseStudy.results,
      testimonial: caseStudy.testimonial,
      technologies: caseStudy.technologies,
      projectDuration: caseStudy.projectDuration,
    };
  } catch {
    throw new Response("Not Found", { status: 404 });
  }
}

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData) {
    return [{ title: "Case Study Not Found - WebSpeed Pro" }];
  }

  return [
    { title: `${loaderData.title} - WebSpeed Pro` },
    {
      name: "description",
      content: `Case study: ${loaderData.client} - ${loaderData.industry}`,
    },
  ];
}

export default function CaseStudyDetail({ loaderData }: Route.ComponentProps) {
  // Rehydrate data into model instance
  const caseStudy = new CaseStudy(
    loaderData.slug,
    loaderData.title,
    loaderData.client,
    loaderData.industry,
    loaderData.challenge,
    loaderData.solution,
    loaderData.results,
    loaderData.testimonial,
    loaderData.technologies,
    loaderData.projectDuration
  );

  return (
    <div className="font-sans leading-relaxed">
      <div className="max-w-4xl mx-auto px-8 py-8">
        <nav className="mb-8">
          <Link
            to="/case-studies"
            className="text-blue-600 hover:text-blue-700 no-underline text-sm"
          >
            ← Back to Case Studies
          </Link>
        </nav>

        <article>
          {/* Header */}
          <header className="mb-12">
            <h1 className="text-4xl font-bold mb-4 leading-tight">
              {caseStudy.title}
            </h1>

            <div className="flex gap-8 text-sm text-gray-600 mb-4">
              <div>
                <strong className="text-gray-900">Client:</strong>{" "}
                {caseStudy.client}
              </div>
              <div>
                <strong className="text-gray-900">Industry:</strong>{" "}
                {caseStudy.industry}
              </div>
              <div>
                <strong className="text-gray-900">Duration:</strong>{" "}
                {caseStudy.projectDuration}
              </div>
            </div>
          </header>

          {/* Challenge Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4 text-red-600">
              The Challenge
            </h2>
            <p className="text-lg text-gray-800">
              {caseStudy.challenge}
            </p>
          </section>

          {/* Solution Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4 text-blue-600">
              Our Solution
            </h2>
            <p className="text-lg text-gray-800">
              {caseStudy.solution}
            </p>
          </section>

          {/* Results Section */}
          {caseStudy.hasResults() && (
            <section className="mb-12 bg-gray-100 p-8 rounded-lg">
              <h2 className="text-3xl font-bold mb-6 text-green-700">
                The Results
              </h2>
              <div className="grid gap-6 grid-cols-[repeat(auto-fit,minmax(250px,1fr))]">
                {caseStudy.results.map((result, index) => (
                  <div
                    key={index}
                    className="bg-white p-6 rounded border-2 border-green-700"
                  >
                    <div className="text-xs font-semibold text-gray-600 mb-2 uppercase">
                      {result.metric}
                    </div>
                    <div className="text-xl font-bold text-green-700">
                      {result.improvement}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Testimonial Section */}
          <section className="mb-12 bg-blue-50 p-8 rounded-lg border-l-4 border-blue-600">
            <blockquote className="m-0">
              <p className="text-lg italic mb-4 text-gray-800">
                "{caseStudy.testimonial.quote}"
              </p>
              <footer className="text-sm text-gray-600">
                <strong className="text-gray-900">
                  {caseStudy.testimonial.author}
                </strong>
                <br />
                {caseStudy.testimonial.position}
              </footer>
            </blockquote>
          </section>

          {/* Technologies Section */}
          {caseStudy.hasTechnologies() && (
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4">
                Technologies Used
              </h2>
              <div className="flex flex-wrap gap-3">
                {caseStudy.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="bg-gray-200 px-4 py-2 rounded-full text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* CTA */}
          <section className="mt-16 p-8 bg-blue-600 text-white rounded-lg text-center">
            <h3 className="text-2xl font-bold mb-4">
              Want similar results for your project?
            </h3>
            <p className="text-lg mb-6">
              Let's discuss how we can optimize your web performance
            </p>
            <Link
              to="/"
              className="inline-block px-8 py-3 bg-white text-blue-600 no-underline rounded font-semibold hover:bg-gray-100"
            >
              Back to Homepage
            </Link>
          </section>
        </article>
      </div>
    </div>
  );
}

export function ErrorBoundary() {
  return (
    <div className="p-8 font-sans max-w-4xl mx-auto">
      <h1 className="text-red-600 text-3xl font-bold mb-4">
        Case Study Not Found
      </h1>
      <p className="text-lg mb-8">
        Sorry, we couldn't find the case study you're looking for.
      </p>
      <Link
        to="/case-studies"
        className="text-blue-600 hover:text-blue-700 no-underline font-medium"
      >
        ← Back to Case Studies
      </Link>
    </div>
  );
}
