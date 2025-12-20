export default function ClientLogos() {
  const logos = [
    { name: "Slotera", url: "#" },
    { name: "Sport Club DEGO", url: "#" },
    { name: "Holias", url: "#" },
    { name: "Tecka", url: "#" }
  ];

  return (
    <section className="bg-black py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 items-center justify-items-center">
          {logos.map((logo, index) => (
            <div key={index} className="opacity-60 hover:opacity-100 transition-opacity duration-300">
              <div className="text-white text-xl font-bold">
                {logo.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
