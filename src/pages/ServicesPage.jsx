import { Link } from "react-router-dom";

export default function ServicesPage() {
  const allServices = [
    {
      id: 1,
      title: "Web Development",
      icon: "💻",
      description: "We're a great choice and flexible to deliver valuable web and mobile models at any sized project within your timetable and your spending plan.",
      features: [
        "Mobile Responsive Layout",
        "Easy-to-Monitor Information",
        "User-Friendly Interface",
        "Security & Responsive Design"
      ],
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80"
    },
    {
      id: 2,
      title: "Mobile Development",
      icon: "📱",
      description: "Create, oversee, and distribute — that is the fundamental goal we take after to deliver creative multi-platform mobile apps.",
      features: [
        "Fast Loading Time",
        "Social Integration",
        "User-Friendly Interface",
        "Advanced Analytics"
      ],
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80"
    },
    {
      id: 3,
      title: "Software Testing",
      icon: "🧪",
      description: "We provide comprehensive software testing services to ensure quality, reliability, and performance of your applications.",
      features: [
        "Automated Testing",
        "Manual QA Testing",
        "Performance Testing",
        "Security Testing"
      ],
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80"
    },
    {
      id: 4,
      title: "Digital Marketing",
      icon: "📈",
      description: "We help businesses grow through strategic digital marketing campaigns that deliver measurable results.",
      features: [
        "Social Media Marketing",
        "Content Marketing",
        "Email Campaigns",
        "Analytics & Reporting"
      ],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
    },
    {
      id: 5,
      title: "SEO Services",
      icon: "🔍",
      description: "Boost your online visibility and drive organic traffic with our comprehensive SEO strategies.",
      features: [
        "Keyword Research",
        "On-Page Optimization",
        "Link Building",
        "Local SEO"
      ],
      image: "https://images.unsplash.com/photo-1571677208737-1e14ad7c94cb?w=800&q=80"
    },
    {
      id: 6,
      title: "Cloud Solutions",
      icon: "☁️",
      description: "We provide scalable and secure cloud infrastructure solutions to power your digital transformation.",
      features: [
        "Cloud Migration",
        "Infrastructure Management",
        "DevOps Solutions",
        "24/7 Support"
      ],
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80"
    }
  ];

  return (
    <div className="bg-black min-h-screen">
      {/* Hero Section */}
      <section
        className="relative min-h-screen flex items-center justify-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-black/80"></div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pt-20">
          <p className="text-gray-400 uppercase tracking-widest text-sm mb-6">SERVICES</p>
          
          <div className="mb-8">
            <span className="text-7xl">👨‍💻</span>
          </div>
          
          <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Providing powerful and innovative solutions to fulfill all your business needs.
          </h1>
        </div>
      </section>

      {/* Services Details Sections */}
      {allServices.map((service, index) => (
        <section key={service.id} className={`relative py-20 md:py-32 ${index % 2 === 0 ? 'bg-black' : 'bg-gray-900'}`}>
          <div className="max-w-7xl mx-auto px-6">
            <div className={`grid md:grid-cols-2 gap-12 lg:gap-20 items-center ${index % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
              {/* Image - Left/Right alternating */}
              <div className={`${index % 2 === 0 ? 'order-2 md:order-1' : 'order-2'}`}>
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full rounded-lg shadow-2xl"
                />
              </div>

              {/* Content - Right/Left alternating */}
              <div className={`text-white ${index % 2 === 0 ? 'order-1 md:order-2' : 'order-1'}`}>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8">
                  {service.title}
                </h2>
                
                <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-10">
                  {service.description}
                </p>

                <ul className="space-y-5 mb-10">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-4">
                      <span className="text-3xl">{service.icon}</span>
                      <span className="text-gray-300 text-lg">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contact"
                  className="inline-block bg-gray-600 hover:bg-gray-700 text-white px-10 py-4 rounded-md transition-all duration-300 text-lg font-medium"
                >
                  Contact us
                </Link>
              </div>
            </div>
          </div>

          {/* White Features Box - After every 2 services */}
          {(index === 1 || index === 3 || index === 5) && (
            <div className="bg-white py-16 md:py-20 mt-20">
              <div className="max-w-7xl mx-auto px-6">
                <div className="grid md:grid-cols-3 gap-12 md:gap-16 text-center">
                  <div>
                    <div className="text-6xl mb-6">👥</div>
                    <h3 className="text-3xl font-bold mb-3 text-gray-800">Reliable</h3>
                    <p className="text-gray-600 text-lg">Collaboration</p>
                  </div>

                  <div>
                    <div className="text-6xl mb-6">💻</div>
                    <h3 className="text-3xl font-bold mb-3 text-gray-800">Quality</h3>
                    <p className="text-gray-600 text-lg">Services</p>
                  </div>

                  <div>
                    <div className="text-6xl mb-6">📈</div>
                    <h3 className="text-3xl font-bold mb-3 text-gray-800">Modern</h3>
                    <p className="text-gray-600 text-lg">Approaches</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
      ))}
    </div>
  );
}








// Chalta hu code h

// import { Link } from "react-router-dom";

// export default function ServicesPage() {
//   const allServices = [
//     {
//       id: 1,
//       title: "Web Development",
//       icon: "💻",
//       description: "We're a great choice and flexible to deliver valuable web and mobile models at any sized project within your timetable and your spending plan.",
//       features: [
//         "Mobile Responsive Layout",
//         "Easy-to-Monitor Information",
//         "User-Friendly Interface",
//         "Security & Responsive Design"
//       ],
//       image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80"
//     },
//     {
//       id: 2,
//       title: "Mobile Development",
//       icon: "📱",
//       description: "Create, oversee, and distribute — that is the fundamental goal we take after to deliver creative multi-platform mobile apps.",
//       features: [
//         "Fast Loading Time",
//         "Social Integration",
//         "User-Friendly Interface",
//         "Advanced Analytics"
//       ],
//       image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80"
//     },
//     {
//       id: 3,
//       title: "Software Testing",
//       icon: "🧪",
//       description: "We provide comprehensive software testing services to ensure quality, reliability, and performance of your applications.",
//       features: [
//         "Automated Testing",
//         "Manual QA Testing",
//         "Performance Testing",
//         "Security Testing"
//       ],
//       image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80"
//     },
//     {
//       id: 4,
//       title: "Digital Marketing",
//       icon: "📈",
//       description: "We help businesses grow through strategic digital marketing campaigns that deliver measurable results.",
//       features: [
//         "Social Media Marketing",
//         "Content Marketing",
//         "Email Campaigns",
//         "Analytics & Reporting"
//       ],
//       image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
//     },
//     {
//       id: 5,
//       title: "SEO Services",
//       icon: "🔍",
//       description: "Boost your online visibility and drive organic traffic with our comprehensive SEO strategies.",
//       features: [
//         "Keyword Research",
//         "On-Page Optimization",
//         "Link Building",
//         "Local SEO"
//       ],
//       image: "https://images.unsplash.com/photo-1571677208737-1e14ad7c94cb?w=800&q=80"
//     },
//     {
//       id: 6,
//       title: "Cloud Solutions",
//       icon: "☁️",
//       description: "We provide scalable and secure cloud infrastructure solutions to power your digital transformation.",
//       features: [
//         "Cloud Migration",
//         "Infrastructure Management",
//         "DevOps Solutions",
//         "24/7 Support"
//       ],
//       image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80"
//     }
//   ];

//   return (
//     <div className="bg-black min-h-screen">
//       {/* Hero Section */}
//       <section
//         className="relative min-h-screen flex items-center justify-center"
//         style={{
//           backgroundImage: "url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1920&q=80')",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           backgroundAttachment: "fixed",
//         }}
//       >
//         <div className="absolute inset-0 bg-black/80"></div>
        
//         <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pt-20">
//           <p className="text-gray-400 uppercase tracking-widest text-sm mb-6">SERVICES</p>
          
//           <div className="mb-8">
//             <span className="text-7xl">👨‍💻</span>
//           </div>
          
//           <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
//             Providing powerful and innovative solutions to fulfill all your business needs.
//           </h1>
//         </div>
//       </section>

//       {/* Services Details Sections */}
//       {allServices.map((service, index) => (
//         <section key={service.id} className={`relative py-20 md:py-32 ${index % 2 === 0 ? 'bg-black' : 'bg-gray-900'}`}>
//           <div className="max-w-7xl mx-auto px-6">
//             <div className={`grid md:grid-cols-2 gap-12 lg:gap-20 items-center ${index % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
//               {/* Image - Left/Right alternating */}
//               <div className={`${index % 2 === 0 ? 'order-2 md:order-1' : 'order-2'}`}>
//                 <img
//                   src={service.image}
//                   alt={service.title}
//                   className="w-full rounded-lg shadow-2xl"
//                 />
//               </div>

//               {/* Content - Right/Left alternating */}
//               <div className={`text-white ${index % 2 === 0 ? 'order-1 md:order-2' : 'order-1'}`}>
//                 <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8">
//                   {service.title}
//                 </h2>
                
//                 <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-10">
//                   {service.description}
//                 </p>

//                 <ul className="space-y-5 mb-10">
//                   {service.features.map((feature, idx) => (
//                     <li key={idx} className="flex items-center gap-4">
//                       <span className="text-3xl">{service.icon}</span>
//                       <span className="text-gray-300 text-lg">{feature}</span>
//                     </li>
//                   ))}
//                 </ul>

//                 <Link
//                   to="/contact"
//                   className="inline-block bg-gray-600 hover:bg-gray-700 text-white px-10 py-4 rounded-md transition-all duration-300 text-lg font-medium"
//                 >
//                   Contact us
//                 </Link>
//               </div>
//             </div>
//           </div>

//           {/* White Features Box - After every 2 services */}
//           {(index === 1 || index === 3 || index === 5) && (
//             <div className="bg-white py-16 md:py-20 mt-20">
//               <div className="max-w-7xl mx-auto px-6">
//                 <div className="grid md:grid-cols-3 gap-12 md:gap-16 text-center">
//                   <div>
//                     <div className="text-6xl mb-6">👥</div>
//                     <h3 className="text-3xl font-bold mb-3 text-gray-800">Reliable</h3>
//                     <p className="text-gray-600 text-lg">Collaboration</p>
//                   </div>

//                   <div>
//                     <div className="text-6xl mb-6">💻</div>
//                     <h3 className="text-3xl font-bold mb-3 text-gray-800">Quality</h3>
//                     <p className="text-gray-600 text-lg">Services</p>
//                   </div>

//                   <div>
//                     <div className="text-6xl mb-6">📈</div>
//                     <h3 className="text-3xl font-bold mb-3 text-gray-800">Modern</h3>
//                     <p className="text-gray-600 text-lg">Approaches</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}
//         </section>
//       ))}
//     </div>
//   );
// }















// import { Link } from "react-router-dom";

// export default function Services() {
//   const services = [
//     {
//       id: 1,
//       icon: "💻",
//       title: "Web Development",
//       description: "We're a great choice and flexible to deliver valuable web and mobile models at any sized project within your timetable and your spending plan. Our main goal is to provide world-class service in an accessible way that encourages long-lasting progress.",
//     },
//     {
//       id: 2,
//       icon: "📱",
//       title: "Mobile Development",
//       description: "Create, oversee, and distribute — that is the fundamental goal we take after to deliver creative multi-platform mobile apps that combine up-to-the-minute technologies and best practices to deliver a best-in-class experience at every step - for every business model a brand — truly, we have built mobile experience a long time.",
//     },
//     {
//       id: 3,
//       icon: "🔧",
//       title: "Ongoing Support",
//       description: "We'd offer both tailor-built and public-driving support to provide the vast majority of clients software components that will support the more reliable and ongoing manner. What was expected was for everybody to have an improved skill for your staff to offer to your future customers, or an altered delivery yet expected support to meet another requirements we dream.",
//     },
//   ];

//   return (
//     <section id="services" className="bg-gray-900 py-20">
//       <div className="max-w-7xl mx-auto px-6">
//         <div className="grid md:grid-cols-3 gap-8">
//           {services.map((service) => (
//             <div
//               key={service.id}
//               className="bg-gray-800 p-8 rounded-lg hover:bg-gray-750 transition-all duration-300"
//             >
//               <div className="text-5xl mb-6">{service.icon}</div>
              
//               <h3 className="text-white text-2xl font-bold mb-4">
//                 {service.title}
//               </h3>
              
//               <p className="text-gray-400 mb-6 leading-relaxed">
//                 {service.description}
//               </p>
              
//               {/* Learn More Button - LINKS TO SERVICES PAGE */}
//               <Link
//                 to="/services"
//                 className="text-white hover:text-gray-300 transition inline-flex items-center gap-2"
//               >
//                 Learn more
//                 <span>→</span>
//               </Link>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }




// // export default function ServicesPage() {
// //   return (
// //     <div className="bg-black min-h-screen">
// //       {/* Hero Section */}
// //       <section
// //         className="relative min-h-screen flex items-center justify-center"
// //         style={{
// //           backgroundImage: "url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1920&q=80')",
// //           backgroundSize: "cover",
// //           backgroundPosition: "center",
// //           backgroundAttachment: "fixed",
// //         }}
// //       >
// //         <div className="absolute inset-0 bg-black/80"></div>
        
// //         <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pt-20">
// //           <p className="text-gray-400 uppercase tracking-widest text-sm mb-6">SERVICES</p>
          
// //           <div className="mb-8">
// //             <span className="text-7xl">👨‍💻</span>
// //           </div>
          
// //           <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
// //             Providing powerful and innovative solutions to fulfill all your business needs.
// //           </h1>
// //         </div>
// //       </section>

// //       {/* Web Development Section */}
// //       <section className="relative bg-black py-20 md:py-32">
// //         <div className="max-w-7xl mx-auto px-6">
// //           <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
// //             <div className="order-2 md:order-1">
// //               <img
// //                 src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80"
// //                 alt="Web Development"
// //                 className="w-full rounded-lg shadow-2xl"
// //               />
// //             </div>

// //             <div className="text-white order-1 md:order-2">
// //               <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8">
// //                 Web Development
// //               </h2>
              
// //               <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-10">
// //                 Your website is often the first thing your potential customers interact with while looking for solutions. No matter whether you provide legal consulting services or have a nice restaurant near the beach, you should absolutely have a website with a killing design that will turn your visitors into loyal customers.
// //               </p>

// //               <ul className="space-y-5 mb-10">
// //                 <li className="flex items-center gap-4">
// //                   <span className="text-3xl">📱</span>
// //                   <span className="text-gray-300 text-lg">Mobile Responsive Layout</span>
// //                 </li>
// //                 <li className="flex items-center gap-4">
// //                   <span className="text-3xl">ℹ️</span>
// //                   <span className="text-gray-300 text-lg">Easy-to-Monitor Information</span>
// //                 </li>
// //                 <li className="flex items-center gap-4">
// //                   <span className="text-3xl">😊</span>
// //                   <span className="text-gray-300 text-lg">User-Friendly Interface</span>
// //                 </li>
// //                 <li className="flex items-center gap-4">
// //                   <span className="text-3xl">🛡️</span>
// //                   <span className="text-gray-300 text-lg">Security & Responsive Design</span>
// //                 </li>
// //               </ul>

// //               <a 
// //                 href="#contact"
// //                 className="inline-block bg-gray-600 hover:bg-gray-700 text-white px-10 py-4 rounded-md transition-all duration-300 text-lg font-medium"
// //               >
// //                 Contact us
// //               </a>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* White Features Box */}
// //       <section className="bg-white py-16 md:py-20">
// //         <div className="max-w-7xl mx-auto px-6">
// //           <div className="grid md:grid-cols-3 gap-12 md:gap-16 text-center">
// //             <div>
// //               <div className="text-6xl mb-6">👥</div>
// //               <h3 className="text-3xl font-bold mb-3 text-gray-800">Reliable</h3>
// //               <p className="text-gray-600 text-lg">Collaboration</p>
// //             </div>

// //             <div>
// //               <div className="text-6xl mb-6">💻</div>
// //               <h3 className="text-3xl font-bold mb-3 text-gray-800">Quality</h3>
// //               <p className="text-gray-600 text-lg">Services</p>
// //             </div>

// //             <div>
// //               <div className="text-6xl mb-6">📈</div>
// //               <h3 className="text-3xl font-bold mb-3 text-gray-800">Modern</h3>
// //               <p className="text-gray-600 text-lg">Approaches</p>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Mobile Development Section */}
// //       <section className="relative bg-black py-20 md:py-32">
// //         <div className="max-w-7xl mx-auto px-6">
// //           <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
// //             <div className="text-white">
// //               <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8">
// //                 Mobile Development
// //               </h2>
              
// //               <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-10">
// //                 Mobile-first approach is being adopted by the leading industry representatives. It's essential to create an app that is simple, easy-to-use, and, at the same time, provides a wide range of functionality to cover all the needs of the users and remain relevant in the highly competitive markets.
// //               </p>

// //               <ul className="space-y-5 mb-10">
// //                 <li className="flex items-center gap-4">
// //                   <span className="text-3xl">⚡</span>
// //                   <span className="text-gray-300 text-lg">Fast Loading Time</span>
// //                 </li>
// //                 <li className="flex items-center gap-4">
// //                   <span className="text-3xl">🔗</span>
// //                   <span className="text-gray-300 text-lg">Social Integration</span>
// //                 </li>
// //                 <li className="flex items-center gap-4">
// //                   <span className="text-3xl">😊</span>
// //                   <span className="text-gray-300 text-lg">User-Friendly Interface</span>
// //                 </li>
// //                 <li className="flex items-center gap-4">
// //                   <span className="text-3xl">📊</span>
// //                   <span className="text-gray-300 text-lg">Advanced Analytics</span>
// //                 </li>
// //               </ul>

// //               <a 
// //                 href="#contact"
// //                 className="inline-block bg-gray-600 hover:bg-gray-700 text-white px-10 py-4 rounded-md transition-all duration-300 text-lg font-medium"
// //               >
// //                 Contact us
// //               </a>
// //             </div>

// //             <div>
// //               <img
// //                 src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80"
// //                 alt="Mobile Development"
// //                 className="w-full rounded-lg shadow-2xl"
// //               />
// //             </div>
// //           </div>
// //         </div>
// //       </section>
// //     </div>
// //   );
// // }
