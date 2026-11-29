export default function Stats() {
  const stats = [
    {
      number: "20+",
      label: "Completed Projects",
      icon: "📊"
    },
    {
      number: "10+",
      label: "Team Members",
      icon: "👥"
    },
    {
      number: "96%",
      label: "Client Satisfaction",
      icon: "⭐"
    },
    {
      number: "3+",
      label: "Years Experience",
      icon: "🏆"
    }
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center transform hover:scale-105 transition-transform duration-300"
            >
              {/* Icon */}
              <div className="text-4xl md:text-5xl mb-3">
                {stat.icon}
              </div>

              {/* Number */}
              <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                {stat.number}
              </div>

              {/* Label */}
              <div className="text-sm md:text-base text-gray-600 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


//Runnning code
// import logo1 from "../photo/L-page-1.png";
// import logo2 from "../photo/L-page-2.png";
// import logo3 from "../photo/L-page-4.png";
// import logo4 from "../photo/L-page-5.png";

// export default function Stats() {
//   const logos = [logo1, logo2, logo3, logo4];

//   return (
//     <section className="py-16 bg-gray-900 -mt-1">
//       <div className="max-w-7xl mx-auto px-6">
//         <div className="flex flex-wrap justify-center gap-16 items-center">
//           {logos.map((logo, index) => (
//             <img
//               key={index}
//               src={logo}
//               alt={`Client logo ${index + 1}`}
//               className="h-16 md:h-20 grayscale hover:grayscale-0 transition-all duration-300"
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
