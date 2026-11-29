import { useState, useEffect } from "react";

export default function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      name: "Abhishek Negi",
      text: "Very satisfied with the service the company provided. I couldn't expect anything better. The team worked just great and even exceeded our expectations.",
    },
    {
      name: "Rohit R.",
      text: "Very satisfied with the service the company provided. I couldn't expect anything better. The team worked just great and even exceeded our expectations.",
    },
     {
      name: "Tusar Tomar",
      text: "Very satisfied with the service the company provided. I couldn't expect anything better. The team worked just great and even exceeded our expectations.",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section className="bg-gray-50 py-16 md:py-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="relative min-h-[280px] flex items-center justify-center">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-700 ${
                index === currentSlide ? "opacity-100" : "opacity-0"
              }`}
            >
              <div className="text-center">
                {/* Avatar */}
                <div className="flex justify-center mb-6">
                  <div className="w-20 h-20 bg-gray-300 rounded-full"></div>
                </div>

                {/* Name */}
                <h4 className="text-gray-800 text-lg font-semibold mb-6">
                  {testimonial.name}
                </h4>

                {/* Testimonial Text */}
                <p className="text-gray-700 text-lg md:text-xl leading-relaxed px-4 max-w-3xl mx-auto">
                  "{testimonial.text}"
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-10">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? "bg-gray-800 w-8" 
                  : "bg-gray-400 w-2"
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
