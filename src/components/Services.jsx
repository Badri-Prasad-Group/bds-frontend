export default function Services() {
  const services = [
    {
      title: "Web",
      subtitle: "Development",
      description:
        "Having a responsive and mobile-friendly website will be a step forward for your business. Let your customers learn more about your products and services through a functional website. Our professionals will ensure the best user experience, considering your business goals.",
      icon: "💻",
    },
    {
      title: "Mobile",
      subtitle: "Development",
      description:
        "Simple, user-friendly, and interactive – this is how our mobile apps are characterized. We create the best native iOS and Android applications for the most commonly used mobile devices to give your business a boost in this mobile-first age. Your best mobile experience is guaranteed.",
      icon: "📱",
    },
    {
      title: "Ongoing",
      subtitle: "Support",
      description:
        "Our skilled specialists will provide ongoing support to ensure that the systems are operating correctly, to solve any issue you have and answer your queries in no time. Our team will be at your disposal whenever you need support or have sudden questions and issues.",
      icon: "🔧",
    },
  ];

  return (
    <section id="services" className="py-24 bg-gray-900 text-white -mt-1">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gray-800/60 backdrop-blur-sm p-8 rounded-lg hover:bg-gray-700/60 transition-all duration-300 border border-gray-700/50 hover:border-gray-600 transform hover:scale-105 hover:shadow-2xl"
            >
              <div className="text-4xl mb-4">{service.icon}</div>

              <h3 className="text-5xl font-bold text-gray-400 mb-2">
                {service.title}
              </h3>
              <h4 className="text-xl font-semibold mb-4">{service.subtitle}</h4>

              <p className="text-gray-400 mb-6 leading-relaxed text-sm">
                {service.description}
              </p>

              <a
                href="#"
                className="text-gray-400 hover:text-white transition inline-flex items-center gap-2"
              >
                Learn more →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
