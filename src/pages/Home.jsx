import Hero from "../components/Hero";
import WhyUs from "../components/WhyUs";
import AboutUs from "../components/AboutUs";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";

export default function Home() {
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
    <div>
      {/* 1. Hero Section */}
      <Hero />


{/* 2. Exceptional Services - Smooth overlap effect */}
<section 
  className="relative bg-black overflow-hidden -mt-20"
  style={{
    backgroundImage: "url('https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1920&q=80')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed"
  }}
>
  <div className="absolute inset-0 bg-black/85"></div>

  <div className="relative z-10">
    <div className="max-w-6xl mx-auto px-6 text-center pt-24 pb-12 md:pt-32 md:pb-16">
      <div className="mb-6">
        <span className="text-5xl">👇🏼</span>
      </div>
      
      <h2 className="text-white text-3xl md:text-4xl font-bold leading-snug px-4">
        Exceptional services in the fields of web and mobile development
      </h2>
    </div>

    <div className="max-w-7xl mx-auto px-6 pb-20 md:pb-28">
      <div className="grid md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-lg hover:bg-gray-700/60 transition-all duration-300"
          >
            <div className="text-4xl mb-4">{service.icon}</div>
            
            <h3 className="text-5xl font-bold text-gray-500 mb-2">
              {service.title}
            </h3>
            
            <h4 className="text-xl font-normal mb-5 text-white opacity-80">
              {service.subtitle}
            </h4>
            
            <p className="text-gray-400 mb-6 leading-relaxed text-base">
              {service.description}
            </p>
            
            <a
              href="/services"
              className="text-gray-400 hover:text-white transition inline-flex items-center gap-2 text-base"
            >
              Learn more →
            </a>
          </div>
        ))}
      </div>
    </div>
  </div>
</section>


      {/* 3. What makes us special */}
      <WhyUs />

      {/* 4. About the company + Stats */}
      <AboutUs />

      {/* 5. Testimonials */}
      <Testimonials />

      {/* 6. CTA */}
      <CTA />
    </div>
  );
}








// import Hero from "../components/Hero";
// import WhyUs from "../components/WhyUs";
// import AboutUs from "../components/AboutUs";
// import Testimonials from "../components/Testimonials";
// import CTA from "../components/CTA";


// export default function Home() {
//   const services = [
//     {
//       title: "Web",
//       subtitle: "Development",
//       description:
//         "Having a responsive and mobile-friendly website will be a step forward for your business. Let your customers learn more about your products and services through a functional website. Our professionals will ensure the best user experience, considering your business goals.",
//       icon: "💻",
//     },
//     {
//       title: "Mobile",
//       subtitle: "Development",
//       description:
//         "Simple, user-friendly, and interactive – this is how our mobile apps are characterized. We create the best native iOS and Android applications for the most commonly used mobile devices to give your business a boost in this mobile-first age. Your best mobile experience is guaranteed.",
//       icon: "📱",
//     },
//     {
//       title: "Ongoing",
//       subtitle: "Support",
//       description:
//         "Our skilled specialists will provide ongoing support to ensure that the systems are operating correctly, to solve any issue you have and answer your queries in no time. Our team will be at your disposal whenever you need support or have sudden questions and issues.",
//       icon: "🔧",
//     },
//   ];

//   return (
//     <div>
//       {/* 1. Hero */}
//       <Hero />

//       {/* 2. Exceptional Services */}
//       <section 
//         className="relative bg-black overflow-hidden"
//         style={{
//           backgroundImage: "url('https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1920&q=80')",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           backgroundAttachment: "fixed"
//         }}
//       >
//         <div className="absolute inset-0 bg-black/85"></div>

//         <div className="relative z-10">
//           <div className="max-w-6xl mx-auto px-6 text-center pt-12 pb-8 md:pt-16 md:pb-10">
//             <div className="mb-4">
//               <span className="text-4xl">👇🏼</span>
//             </div>
            
//             <h2 className="text-white text-2xl md:text-3xl font-bold leading-snug px-4">
//               Exceptional services in the fields of web and mobile development
//             </h2>
//           </div>

//           <div className="max-w-7xl mx-auto px-6 pb-16 md:pb-20">
//             <div className="grid md:grid-cols-3 gap-8">
//               {services.map((service, index) => (
//                 <div
//                   key={index}
//                   className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg hover:bg-gray-700/50 transition-all duration-300"
//                 >
//                   <div className="text-3xl mb-3">{service.icon}</div>
//                   <h3 className="text-4xl font-bold text-gray-500 mb-1">
//                     {service.title}
//                   </h3>
//                   <h4 className="text-lg font-normal mb-4 text-white opacity-80">
//                     {service.subtitle}
//                   </h4>
//                   <p className="text-gray-400 mb-5 leading-relaxed text-sm">
//                     {service.description}
//                   </p>
//                   <a
//                     href="/services"
//                     className="text-gray-500 hover:text-white transition inline-flex items-center gap-1 text-sm"
//                   >
//                     Learn more →
//                   </a>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* 3. What makes us special */}
//       <WhyUs />

//       {/* 4. About the company + Stats */}
//       <AboutUs />

//       {/* 5. Testimonials */}
//       <Testimonials />

//       {/* 6. CTA */}
//       <CTA />
//     </div>
//   );
// }



// // import Hero from "../components/Hero";
// // import WhyUs from "../components/WhyUs";
// // import Testimonials from "../components/Testimonials";
// // import CTA from "../components/CTA";

// // export default function Home() {
// //   const services = [
// //     {
// //       title: "Web",
// //       subtitle: "Development",
// //       description:
// //         "Having a responsive and mobile-friendly website will be a step forward for your business. Let your customers learn more about your products and services through a functional website. Our professionals will ensure the best user experience, considering your business goals.",
// //       icon: "💻",
// //     },
// //     {
// //       title: "Mobile",
// //       subtitle: "Development",
// //       description:
// //         "Simple, user-friendly, and interactive – this is how our mobile apps are characterized. We create the best native iOS and Android applications for the most commonly used mobile devices to give your business a boost in this mobile-first age. Your best mobile experience is guaranteed.",
// //       icon: "📱",
// //     },
// //     {
// //       title: "Ongoing",
// //       subtitle: "Support",
// //       description:
// //         "Our skilled specialists will provide ongoing support to ensure that the systems are operating correctly, to solve any issue you have and answer your queries in no time. Our team will be at your disposal whenever you need support or have sudden questions and issues.",
// //       icon: "🔧",
// //     },
// //   ];

// //   return (
// //     <div>
// //       {/* 1. Hero Section */}
// //       <Hero />

// //       {/* 2. Exceptional Services + Cards */}
// //       <section 
// //         className="relative bg-black overflow-hidden"
// //         style={{
// //           backgroundImage: "url('https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1920&q=80')",
// //           backgroundSize: "cover",
// //           backgroundPosition: "center",
// //           backgroundAttachment: "fixed"
// //         }}
// //       >
// //         <div className="absolute inset-0 bg-black/85"></div>

// //         <div className="relative z-10">
// //           <div className="max-w-6xl mx-auto px-6 text-center pt-12 pb-8 md:pt-16 md:pb-10">
// //             <div className="mb-4">
// //               <span className="text-4xl">👇🏼</span>
// //             </div>
            
// //             <h2 className="text-white text-2xl md:text-3xl font-bold leading-snug px-4">
// //               Exceptional services in the fields of web and mobile development
// //             </h2>
// //           </div>

// //           <div className="max-w-7xl mx-auto px-6 pb-16 md:pb-20">
// //             <div className="grid md:grid-cols-3 gap-8">
// //               {services.map((service, index) => (
// //                 <div
// //                   key={index}
// //                   className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg hover:bg-gray-700/50 transition-all duration-300"
// //                 >
// //                   <div className="text-3xl mb-3">{service.icon}</div>

// //                   <h3 className="text-4xl font-bold text-gray-500 mb-1">
// //                     {service.title}
// //                   </h3>
                  
// //                   <h4 className="text-lg font-normal mb-4 text-white opacity-80">
// //                     {service.subtitle}
// //                   </h4>

// //                   <p className="text-gray-400 mb-5 leading-relaxed text-sm">
// //                     {service.description}
// //                   </p>

// //                   <a
// //                     href="/services"
// //                     className="text-gray-500 hover:text-white transition inline-flex items-center gap-1 text-sm"
// //                   >
// //                     Learn more →
// //                   </a>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* 3. WhyUs (Image + About + Stats) */}
// //       <WhyUs />

// //       {/* 4. Testimonials */}
// //       <Testimonials />

// //       {/* 5. CTA (Call to Action) */}
// //       <CTA />
// //     </div>
// //   );
// // }




// // import Hero from "../components/Hero";
// // import WhyUs from "../components/WhyUs";
// // import AboutCompany from "../components/AboutCompany";
// // import ClientLogos from "../components/ClientLogos";
// // import Testimonials from "../components/Testimonials";

// // export default function Home() {
// //   const services = [
// //     {
// //       title: "Web",
// //       subtitle: "Development",
// //       description:
// //         "Having a responsive and mobile-friendly website will be a step forward for your business. Let your customers learn more about your products and services through a functional website. Our professionals will ensure the best user experience, considering your business goals.",
// //       icon: "💻",
// //     },
// //     {
// //       title: "Mobile",
// //       subtitle: "Development",
// //       description:
// //         "Simple, user-friendly, and interactive – this is how our mobile apps are characterized. We create the best native iOS and Android applications for the most commonly used mobile devices to give your business a boost in this mobile-first age. Your best mobile experience is guaranteed.",
// //       icon: "📱",
// //     },
// //     {
// //       title: "Ongoing",
// //       subtitle: "Support",
// //       description:
// //         "Our skilled specialists will provide ongoing support to ensure that the systems are operating correctly, to solve any issue you have and answer your queries in no time. Our team will be at your disposal whenever you need support or have sudden questions and issues.",
// //       icon: "🔧",
// //     },
// //   ];

// //   return (
// //     <div>
// //       {/* 1. Hero Section */}
// //       <Hero />

// //       {/* 2. Exceptional Services + Cards */}
// //       <section 
// //         className="relative bg-black overflow-hidden"
// //         style={{
// //           backgroundImage: "url('https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1920&q=80')",
// //           backgroundSize: "cover",
// //           backgroundPosition: "center",
// //           backgroundAttachment: "fixed"
// //         }}
// //       >
// //         <div className="absolute inset-0 bg-black/85"></div>

// //         <div className="relative z-10">
// //           <div className="max-w-6xl mx-auto px-6 text-center pt-12 pb-8 md:pt-16 md:pb-10">
// //             <div className="mb-4">
// //               <span className="text-4xl">👇🏼</span>
// //             </div>
            
// //             <h2 className="text-white text-2xl md:text-3xl font-bold leading-snug px-4">
// //               Exceptional services in the fields of web and mobile development
// //             </h2>
// //           </div>

// //           <div className="max-w-7xl mx-auto px-6 pb-16 md:pb-20">
// //             <div className="grid md:grid-cols-3 gap-8">
// //               {services.map((service, index) => (
// //                 <div
// //                   key={index}
// //                   className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg hover:bg-gray-700/50 transition-all duration-300"
// //                 >
// //                   <div className="text-3xl mb-3">{service.icon}</div>

// //                   <h3 className="text-4xl font-bold text-gray-500 mb-1">
// //                     {service.title}
// //                   </h3>
                  
// //                   <h4 className="text-lg font-normal mb-4 text-white opacity-80">
// //                     {service.subtitle}
// //                   </h4>

// //                   <p className="text-gray-400 mb-5 leading-relaxed text-sm">
// //                     {service.description}
// //                   </p>

// //                   <a
// //                     href="#"
// //                     className="text-gray-500 hover:text-white transition inline-flex items-center gap-1 text-sm"
// //                   >
// //                     Learn more →
// //                   </a>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* 3. What Makes Us Special (WHITE) */}
// //       <WhyUs />

// //       {/* 4. About the Company (BLACK + Stats) */}
// //       <AboutCompany />

// //       {/* 5. Client Logos (BLACK) */}
// //       <ClientLogos />

// //       {/* 6. Testimonials (WHITE) */}
// //       <Testimonials />
// //     </div>
// //   );
// // }
