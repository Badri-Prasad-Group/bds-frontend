export default function About() {
  const stats = [
    { number: "450", label: "Projects" },
    { number: "94", label: "Employees" },
    { number: "320", label: "Clients" },
    { number: "6", label: "Offices" },
  ];

  return (
    <section className="py-24 bg-gray-900 text-white -mt-1">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 mb-20">
          {/* About Text */}
          <div>
            <h2 className="text-4xl font-bold mb-6">About the company</h2>
            <p className="text-gray-400 leading-relaxed text-lg">
              Badri Digital Solutions is an IT company that operates in the fields of web and mobile
              development. For over 15 years, we have worked with a wide range of
              companies being a great alternative to the in-house development
              department. Our vision is to have a marketplace where every business
              has equal opportunities to grow through our services and products. And,
              we all share the same mission - to have our loyal clients happy and
              satisfied with their fully-functioning products.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <h3 className="text-6xl font-bold text-gray-300 mb-2">
                  {stat.number}
                </h3>
                <p className="text-gray-500 text-lg">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
