export default function AboutCompany() {
  return (
    <section className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left: About Text */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              About the company
            </h2>
            <p className="text-gray-300 leading-relaxed text-base">
              Badri Digital Solutions is an IT company that operates in the fields of web and mobile development. For over 15 years, we have worked with a wide range of companies being a great alternative to the in-house development department. Our vision is to have a marketplace where every business has equal opportunities to grow through our services and products. And, we all share the same mission - to have our loyal clients happy and satisfied with their fully-functioning products.
            </p>
          </div>

          {/* Right: Stats Grid (2x2) */}
          <div className="grid grid-cols-2 gap-x-12 gap-y-8">
            {/* Stat 1: Projects */}
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-gray-500 mb-2">
                20+
              </div>
              <div className="text-sm md:text-base text-white font-medium">
                Projects
              </div>
            </div>

            {/* Stat 2: Employers */}
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-gray-500 mb-2">
                10+
              </div>
              <div className="text-sm md:text-base text-white font-medium">
                Employers
              </div>
            </div>

            {/* Stat 3: Clients */}
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-gray-500 mb-2">
                15+
              </div>
              <div className="text-sm md:text-base text-white font-medium">
                Clients
              </div>
            </div>

            {/* Stat 4: Offices */}
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-gray-500 mb-2">
                2
              </div>
              <div className="text-sm md:text-base text-white font-medium">
                Offices
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
