import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1920&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed"
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <h1 className="text-white text-5xl md:text-7xl font-bold mb-12 tracking-wide">
          IT DEVELOPMENT
        </h1>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Link
            to="/contact"
            className="bg-gray-600 hover:bg-gray-700 text-white px-10 py-4 text-lg font-medium transition-all duration-300 min-w-[200px]"
          >
            Contact us
          </Link>

          <Link
            to="/services"
            className="bg-transparent border-2 border-white hover:bg-white hover:text-black text-white px-10 py-4 text-lg font-medium transition-all duration-300 min-w-[200px]"
          >
            Learn more
          </Link>
        </div>
      </div>
    </section>
  );
}



// import { Link } from "react-router-dom";
// import heroBg from "../photo/Land-page-0.jpg";

// export default function Hero() {
//   return (
//     <section
//       id="home"
//       className="relative min-h-screen h-screen flex items-center justify-center overflow-hidden"
//       style={{
//         backgroundImage: `url(${heroBg})`,
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//         backgroundAttachment: "fixed",
//       }}
//     >
//       {/* Dark Overlay */}
//       <div className="absolute inset-0 bg-black/85"></div>

//       {/* Content */}
//       <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
//         <h1 className="text-white text-6xl md:text-7xl font-bold mb-8 tracking-wide">
//           IT DEVELOPMENT
//         </h1>

//         <div className="flex flex-col sm:flex-row gap-4 justify-center">
//           {/* Contact Us Button - NOW LINKS TO /contact PAGE */}
//           <Link
//             to="/contact"
//             className="bg-gray-600 hover:bg-gray-700 text-white px-8 py-4 rounded-md transition-all duration-300 text-lg font-medium"
//           >
//             Contact us
//           </Link>

//           {/* Learn More Button - Scrolls to Services Section */}
//           <a
//             href="#services"
//             className="border-2 border-white text-white hover:bg-white hover:text-black px-8 py-4 rounded-md transition-all duration-300 text-lg font-medium"
//           >
//             Learn more
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// }
