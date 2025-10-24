import type { Homepage } from "../homepage/models";
import { Link } from "react-router";

interface WelcomeProps {
  homepage: Homepage;
}

export function Welcome({ homepage }: WelcomeProps) {
  return (
    <main className="flex items-center justify-center pt-16 pb-4">
      <div className="max-w-4xl px-4">
        <h1 className="text-4xl font-bold mb-4">{homepage.title}</h1>
        <h2 className="text-2xl mb-4">{homepage.headline}</h2>
        <p className="mb-6">{homepage.description}</p>

        {homepage.hasServices() && (
          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-2">Core Services</h3>
            <ul className="list-disc list-inside space-y-1">
              {homepage.coreServices.map((service, index) => (
                <li key={index}>{service}</li>
              ))}
            </ul>
          </section>
        )}

        <section className="mb-8">
          <h3 className="text-xl font-semibold mb-2">Performance Metrics</h3>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="font-bold">{homepage.performanceMetrics.speedImprovement}</p>
              <p className="text-sm">Speed Improvement</p>
            </div>
            <div>
              <p className="font-bold">{homepage.performanceMetrics.satisfactionRate}</p>
              <p className="text-sm">Client Satisfaction</p>
            </div>
            <div>
              <p className="font-bold">{homepage.performanceMetrics.loadTimeReduction}</p>
              <p className="text-sm">Load Time Reduction</p>
            </div>
          </div>
        </section>

        {homepage.hasBenefits() && (
          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-2">Key Benefits</h3>
            <ul className="list-disc list-inside space-y-1">
              {homepage.keyBenefits.map((benefit, index) => (
                <li key={index}>{benefit}</li>
              ))}
            </ul>
          </section>
        )}

        {homepage.hasTechnologies() && (
          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-2">Technologies</h3>
            <div className="flex flex-wrap gap-2">
              {homepage.technologiesUsed.map((tech, index) => (
                <span key={index} className="px-3 py-1 bg-gray-200 rounded">
                  {tech}
                </span>
              ))}
            </div>
          </section>
        )}

        <section className="mb-8">
          <p className="mb-2">
            <strong>{homepage.companyStats.yearsInBusiness}</strong> years in business
          </p>
          <p>
            <strong>{homepage.companyStats.projectsCompleted}</strong> projects completed
          </p>
        </section>

        <section className="mb-8">
          <h3 className="text-xl font-semibold mb-3">Featured Case Studies</h3>
          <div className="space-y-2 mb-4">
            <Link
              to="/case-studies/eternal-scream-festival-ticket-meltdown"
              className="block p-3 bg-gray-100 rounded hover:bg-gray-200 transition-colors"
            >
              <span className="font-semibold">🤘 Festival Ticket Chaos:</span> 50,000 Metalheads, 8 Minutes, Zero Downtime
            </Link>
            <Link
              to="/case-studies/iron-destiny-streaming-apocalypse"
              className="block p-3 bg-gray-100 rounded hover:bg-gray-200 transition-colors"
            >
              <span className="font-semibold">🎸 4K Metal Streaming:</span> 500K Concurrent Streams Without Melting Servers
            </Link>
          </div>
          <Link
            to="/case-studies"
            className="inline-block px-6 py-3 bg-green-600 text-white rounded hover:bg-green-700 mr-4"
          >
            View All Case Studies →
          </Link>
          <button className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700">
            {homepage.ctaText}
          </button>
        </section>
      </div>
    </main>
  );
}
