import type { Route } from "./+types/home";
import { isRouteErrorResponse } from "react-router";
import { Welcome } from "../welcome/welcome";
import { getHomepageData } from "../homepage/service";
import { Homepage } from "../homepage/models";

export async function loader() {
  const homepage = await getHomepageData();
  // Return plain object for JSON serialization
  return {
    title: homepage.title,
    headline: homepage.headline,
    description: homepage.description,
    coreServices: [...homepage.coreServices],
    performanceMetrics: homepage.performanceMetrics,
    keyBenefits: [...homepage.keyBenefits],
    technologiesUsed: [...homepage.technologiesUsed],
    companyStats: homepage.companyStats,
    ctaText: homepage.ctaText,
  };
}

export function meta({ loaderData }: Route.MetaArgs) {
  const title = loaderData?.title || "New React Router App";
  const description = loaderData?.description || "Welcome to React Router!";

  return [
    { title },
    { name: "description", content: description },
  ];
}

export default function Home({ loaderData }: Route.ComponentProps) {
  // Rehydrate the plain object into a Homepage instance
  const homepage = new Homepage(loaderData);
  return <Welcome homepage={homepage} />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let errorMessage: string;
  let errorStatus: number | undefined;

  if (isRouteErrorResponse(error)) {
    errorMessage = error.data?.message || error.statusText;
    errorStatus = error.status;
  } else if (error instanceof Error) {
    errorMessage = error.message;
  } else {
    errorMessage = "An unexpected error occurred";
  }

  return (
    <main className="flex items-center justify-center pt-16 pb-4">
      <div className="max-w-4xl px-4">
        <h1 className="text-3xl font-bold text-red-600 mb-4">
          {errorStatus ? `Error ${errorStatus}` : "Error"}
        </h1>
        <p className="text-gray-700 mb-4">{errorMessage}</p>
        <p className="text-gray-500 text-sm">
          Unable to load homepage data. Please check if the CMS API is running.
        </p>
        <button
          onClick={() => globalThis.location.reload()}
          className="mt-6 px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Retry
        </button>
      </div>
    </main>
  );
}
