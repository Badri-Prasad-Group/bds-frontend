import { Link } from "react-router-dom";

export default function CTA() {
  return (
    <section className="bg-gradient-to-br from-gray-800 to-gray-900 text-white py-16 md:py-20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Let's Build Something Great Together
        </h2>
        
        <p className="text-gray-300 text-lg mb-10">
          Have a project in mind? We're here to help you turn your vision into reality.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            to="/contact"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg font-semibold rounded transition-all duration-300 min-w-[180px]"
          >
            Start a Project
          </Link>

          <Link
            to="/careers"
            className="bg-transparent border-2 border-white hover:bg-white hover:text-gray-900 text-white px-8 py-3 text-lg font-semibold rounded transition-all duration-300 min-w-[180px]"
          >
            Join Our Team
          </Link>
        </div>
      </div>
    </section>
  );
}
