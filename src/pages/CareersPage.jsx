import { useState } from "react";

const jobs = [
  {
    id: 1,
    title: "iOS Developer",
    description: "We are looking for an iOS Developer responsible for developing applications for devices powered by Apple's iOS operating system.",
    requirements: [
      "2+ years of experience",
      "Proficiency in Swift and Objective-C",
      "Experience with iOS frameworks",
      "Knowledge of RESTful APIs"
    ]
  },
  {
    id: 2,
    title: "Android Developer",
    description: "We are seeking an Android Developer to help us build functional mobile applications.",
    requirements: [
      "2+ years of experience",
      "Proficiency in Java and Kotlin",
      "Experience with Android SDK",
      "Knowledge of Material Design principles"
    ]
  },
  {
    id: 3,
    title: "HR Assistant",
    description: "We are looking for an HR Assistant to provide administrative support to our HR department.",
    requirements: [
      "1+ years of experience",
      "Excellent organizational skills",
      "Knowledge of HR practices",
      "Strong communication abilities"
    ]
  },
  {
    id: 4,
    title: "Receptionist",
    description: "We are looking for a Receptionist to be responsible for greeting clients and visitors to our office.",
    requirements: [
      "1 years of experience",
      "Communication skills",
      "Multi-tasking abilities"
    ]
  },
  {
    id: 5,
    title: "Customer Support Specialist",
    description: "We are looking for a customer-oriented service representative to provide excellent customer support.",
    requirements: [
      "2+ years of experience",
      "Excellent communication skills",
      "Problem-solving abilities",
      "Patience and empathy"
    ]
  }
];

const benefits = [
  { id: 1, icon: "📅", title: "Flexible day-off system" },
  { id: 2, icon: "🏋️", title: "Gym reimbursement" },
  { id: 3, icon: "📋", title: "Health and disability insurance" },
  { id: 4, icon: "🍪", title: "Free snacks" },
  { id: 5, icon: "🎄", title: "Paid vacations, holidays or sick leave" },
  { id: 6, icon: "🌐", title: "Language clubs" }
];

export default function CareersPage() {
  const [openJob, setOpenJob] = useState(null);

  const toggleJob = (jobId) => {
    setOpenJob(openJob === jobId ? null : jobId);
  };

  return (
    <div className="bg-black min-h-screen">
      {/* Hero Section */}
      <section
        className="relative min-h-screen flex items-center justify-center"
        style={{
          backgroundImage: "url('https://hosting.renderforestsites.com/5699226/485304/media/060e3235fe326d6520bea4db5b429e16.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-black/85"></div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-20">
          <p className="text-gray-400 uppercase tracking-widest text-sm mb-8">Careers</p>
          
          <div className="mb-10">
            <span className="text-7xl">👋</span>
          </div>
          
          <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            We are always looking for people with great potential and enthusiasm to join our team.
          </h1>
        </div>
      </section>

      {/* Job Listings Section */}
      <section className="relative bg-black py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-white text-4xl md:text-5xl font-bold mb-4">Hiring now</h2>
            <p className="text-gray-300 text-lg md:text-xl">
              If you are one of them, send your CV to hr@Badri Digital Solutions.com.
            </p>
          </div>

          <div className="space-y-4">
            {jobs.map((job) => (
              <div key={job.id} className="bg-white rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleJob(job.id)}
                  className="w-full flex justify-between items-center px-8 py-6 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="text-gray-700 text-xl md:text-2xl font-medium">
                    {job.title}
                  </span>
                  <svg
                    className={`w-6 h-6 text-gray-400 transition-transform duration-300 flex-shrink-0 ${
                      openJob === job.id ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {openJob === job.id && (
                  <div className="px-8 py-6 bg-gray-50 border-t">
                    <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                      {job.description}
                    </p>
                    
                    <h3 className="text-gray-800 font-bold text-xl mb-4">
                      REQUIREMENTS
                    </h3>
                    
                    <ul className="space-y-2">
                      {job.requirements.map((req, index) => (
                        <li key={index} className="flex items-start gap-3 text-gray-600">
                          <span className="text-green-600 mt-1 text-lg">✓</span>
                          <span className="text-lg">{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section (White) */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center">
              <div className="text-6xl mb-4">☀️</div>
              <h3 className="text-3xl font-bold text-gray-800 mb-1">Warm</h3>
              <p className="text-gray-600 text-lg">Atmosphere</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-6xl mb-4">👔</div>
              <h3 className="text-3xl font-bold text-gray-800 mb-1">Friendly</h3>
              <p className="text-gray-600 text-lg">Team</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-6xl mb-4">🎁</div>
              <h3 className="text-3xl font-bold text-gray-800 mb-1">Constant</h3>
              <p className="text-gray-600 text-lg">Benefits</p>
            </div>
          </div>
        </div>
      </section>

      {/* Employee Benefits Section - MATCHING ORIGINAL TEMPLATE */}
      <section className="bg-black py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-white text-4xl md:text-5xl font-bold text-center mb-20">
            Our employee benefits
          </h2>

          {/* Top Row - 4 Benefits */}
          <div className="relative mb-20">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
              {benefits.slice(0, 4).map((benefit) => (
                <div key={benefit.id} className="flex flex-col items-center text-center relative z-10">
                  <div className="w-20 h-20 bg-gray-700 rounded-md flex items-center justify-center mb-6 shadow-md">
                    <span className="text-3xl filter grayscale">{benefit.icon}</span>
                  </div>
                  <h3 className="text-white text-base font-bold leading-tight px-2">
                    {benefit.title}
                  </h3>
                </div>
              ))}
            </div>
            
            <div className="absolute top-10 left-0 right-0 h-px bg-gray-600 hidden md:block"></div>
            <div className="absolute top-10 left-10 right-10 flex justify-between hidden md:flex">
              <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
              <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
              <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
              <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
            </div>
          </div>

          {/* Bottom Row - 2 Benefits */}
          <div className="relative max-w-2xl mx-auto">
            <div className="grid grid-cols-2 gap-8 md:gap-12">
              {benefits.slice(4, 6).map((benefit) => (
                <div key={benefit.id} className="flex flex-col items-center text-center relative z-10">
                  <div className="w-20 h-20 bg-gray-700 rounded-md flex items-center justify-center mb-6 shadow-md">
                    <span className="text-3xl filter grayscale">{benefit.icon}</span>
                  </div>
                  <h3 className="text-white text-base font-bold leading-tight px-2">
                    {benefit.title}
                  </h3>
                </div>
              ))}
            </div>
            
            <div className="absolute top-10 left-0 right-0 h-px bg-gray-600 hidden md:block"></div>
            <div className="absolute top-10 left-0 right-0 flex justify-between px-24 hidden md:flex">
              <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
              <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}




// 2nd ongoing
// import { useState } from "react";

// const jobs = [
//   {
//     id: 1,
//     title: "iOS Developer",
//     description: "We are looking for an iOS Developer responsible for developing applications for devices powered by Apple's iOS operating system.",
//     requirements: [
//       "2+ years of experience",
//       "Proficiency in Swift and Objective-C",
//       "Experience with iOS frameworks",
//       "Knowledge of RESTful APIs"
//     ]
//   },
//   {
//     id: 2,
//     title: "Android Developer",
//     description: "We are seeking an Android Developer to help us build functional mobile applications.",
//     requirements: [
//       "2+ years of experience",
//       "Proficiency in Java and Kotlin",
//       "Experience with Android SDK",
//       "Knowledge of Material Design principles"
//     ]
//   },
//   {
//     id: 3,
//     title: "HR Assistant",
//     description: "We are looking for an HR Assistant to provide administrative support to our HR department.",
//     requirements: [
//       "1+ years of experience",
//       "Excellent organizational skills",
//       "Knowledge of HR practices",
//       "Strong communication abilities"
//     ]
//   },
//   {
//     id: 4,
//     title: "Receptionist",
//     description: "We are looking for a Receptionist to be responsible for greeting clients and visitors to our office.",
//     requirements: [
//       "1 years of experience",
//       "Communication skills",
//       "Multi-tasking abilities"
//     ]
//   },
//   {
//     id: 5,
//     title: "Customer Support Specialist",
//     description: "We are looking for a customer-oriented service representative to provide excellent customer support.",
//     requirements: [
//       "2+ years of experience",
//       "Excellent communication skills",
//       "Problem-solving abilities",
//       "Patience and empathy"
//     ]
//   }
// ];

// const benefits = [
//   { id: 1, icon: "📅", title: "Flexible day-off system" },
//   { id: 2, icon: "🏋️", title: "Gym reimbursement" },
//   { id: 3, icon: "📋", title: "Health and disability insurance" },
//   { id: 4, icon: "🍪", title: "Free snacks" },
//   { id: 5, icon: "🎄", title: "Paid vacations, holidays or sick leave" },
//   { id: 6, icon: "🌐", title: "Language clubs" }
// ];

// export default function CareersPage() {
//   const [openJob, setOpenJob] = useState(null);

//   const toggleJob = (jobId) => {
//     setOpenJob(openJob === jobId ? null : jobId);
//   };

//   return (
//     <div className="bg-black min-h-screen">
//       {/* Hero Section */}
//       <section
//         className="relative min-h-screen flex items-center justify-center"
//         style={{
//           backgroundImage: "url('https://hosting.renderforestsites.com/5699226/485304/media/060e3235fe326d6520bea4db5b429e16.jpg')",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           backgroundAttachment: "fixed",
//         }}
//       >
//         <div className="absolute inset-0 bg-black/85"></div>
        
//         <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-20">
//           <p className="text-gray-400 uppercase tracking-widest text-sm mb-8">Careers</p>
          
//           <div className="mb-10">
//             <span className="text-7xl">👋</span>
//           </div>
          
//           <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
//             We are always looking for people with great potential and enthusiasm to join our team.
//           </h1>
//         </div>
//       </section>

//       {/* Job Listings Section */}
//       <section className="relative bg-black py-20">
//         <div className="max-w-5xl mx-auto px-6">
//           <div className="text-center mb-16">
//             <h2 className="text-white text-4xl md:text-5xl font-bold mb-4">Hiring now</h2>
//             <p className="text-gray-300 text-lg md:text-xl">
//               If you are one of them, send your CV to hr@Badri Digital Solutions.com.
//             </p>
//           </div>

//           <div className="space-y-4">
//             {jobs.map((job) => (
//               <div key={job.id} className="bg-white rounded-lg overflow-hidden">
//                 <button
//                   onClick={() => toggleJob(job.id)}
//                   className="w-full flex justify-between items-center px-8 py-6 text-left hover:bg-gray-50 transition-colors"
//                 >
//                   <span className="text-gray-700 text-xl md:text-2xl font-medium">
//                     {job.title}
//                   </span>
//                   <svg
//                     className={`w-6 h-6 text-gray-400 transition-transform duration-300 flex-shrink-0 ${
//                       openJob === job.id ? "rotate-180" : ""
//                     }`}
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M19 9l-7 7-7-7"
//                     />
//                   </svg>
//                 </button>

//                 {openJob === job.id && (
//                   <div className="px-8 py-6 bg-gray-50 border-t">
//                     <p className="text-gray-700 text-lg mb-6 leading-relaxed">
//                       {job.description}
//                     </p>
                    
//                     <h3 className="text-gray-800 font-bold text-xl mb-4">
//                       REQUIREMENTS
//                     </h3>
                    
//                     <ul className="space-y-2">
//                       {job.requirements.map((req, index) => (
//                         <li key={index} className="flex items-start gap-3 text-gray-600">
//                           <span className="text-green-600 mt-1 text-lg">✓</span>
//                           <span className="text-lg">{req}</span>
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Benefits Section (White) */}
//       <section className="bg-white py-16">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="grid md:grid-cols-3 gap-12 text-center">
//             <div className="flex flex-col items-center">
//               <div className="text-6xl mb-4">☀️</div>
//               <h3 className="text-3xl font-bold text-gray-800 mb-1">Warm</h3>
//               <p className="text-gray-600 text-lg">Atmosphere</p>
//             </div>
//             <div className="flex flex-col items-center">
//               <div className="text-6xl mb-4">👔</div>
//               <h3 className="text-3xl font-bold text-gray-800 mb-1">Friendly</h3>
//               <p className="text-gray-600 text-lg">Team</p>
//             </div>
//             <div className="flex flex-col items-center">
//               <div className="text-6xl mb-4">🎁</div>
//               <h3 className="text-3xl font-bold text-gray-800 mb-1">Constant</h3>
//               <p className="text-gray-600 text-lg">Benefits</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Employee Benefits Section - MATCHING ORIGINAL TEMPLATE */}
//       <section className="bg-black py-24">
//         <div className="max-w-7xl mx-auto px-6">
//           <h2 className="text-white text-4xl md:text-5xl font-bold text-center mb-20">
//             Our employee benefits
//           </h2>

//           {/* Top Row - 4 Benefits */}
//           <div className="relative mb-20">
//             <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
//               {benefits.slice(0, 4).map((benefit) => (
//                 <div key={benefit.id} className="flex flex-col items-center text-center relative z-10">
//                   <div className="w-20 h-20 bg-gray-700 rounded-md flex items-center justify-center mb-6 shadow-md">
//                     <span className="text-3xl filter grayscale">{benefit.icon}</span>
//                   </div>
//                   <h3 className="text-white text-base font-bold leading-tight px-2">
//                     {benefit.title}
//                   </h3>
//                 </div>
//               ))}
//             </div>
            
//             <div className="absolute top-10 left-0 right-0 h-px bg-gray-600 hidden md:block"></div>
//             <div className="absolute top-10 left-10 right-10 flex justify-between hidden md:flex">
//               <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
//               <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
//               <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
//               <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
//             </div>
//           </div>

//           {/* Bottom Row - 2 Benefits */}
//           <div className="relative max-w-2xl mx-auto">
//             <div className="grid grid-cols-2 gap-8 md:gap-12">
//               {benefits.slice(4, 6).map((benefit) => (
//                 <div key={benefit.id} className="flex flex-col items-center text-center relative z-10">
//                   <div className="w-20 h-20 bg-gray-700 rounded-md flex items-center justify-center mb-6 shadow-md">
//                     <span className="text-3xl filter grayscale">{benefit.icon}</span>
//                   </div>
//                   <h3 className="text-white text-base font-bold leading-tight px-2">
//                     {benefit.title}
//                   </h3>
//                 </div>
//               ))}
//             </div>
            
//             <div className="absolute top-10 left-0 right-0 h-px bg-gray-600 hidden md:block"></div>
//             <div className="absolute top-10 left-0 right-0 flex justify-between px-24 hidden md:flex">
//               <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
//               <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }















// Running code & Design bhi best hai

// import { useState } from "react";

// const jobs = [
//   {
//     id: 1,
//     title: "iOS Developer",
//     description: "We are looking for an iOS Developer responsible for developing applications for devices powered by Apple's iOS operating system.",
//     requirements: [
//       "2+ years of experience",
//       "Proficiency in Swift and Objective-C",
//       "Experience with iOS frameworks",
//       "Knowledge of RESTful APIs"
//     ]
//   },
//   {
//     id: 2,
//     title: "Android Developer",
//     description: "We are seeking an Android Developer to help us build functional mobile applications.",
//     requirements: [
//       "2+ years of experience",
//       "Proficiency in Java and Kotlin",
//       "Experience with Android SDK",
//       "Knowledge of Material Design principles"
//     ]
//   },
//   {
//     id: 3,
//     title: "HR Assistant",
//     description: "We are looking for an HR Assistant to provide administrative support to our HR department.",
//     requirements: [
//       "1+ years of experience",
//       "Excellent organizational skills",
//       "Knowledge of HR practices",
//       "Strong communication abilities"
//     ]
//   },
//   {
//     id: 4,
//     title: "Receptionist",
//     description: "We are looking for a Receptionist to be responsible for greeting clients and visitors to our office.",
//     requirements: [
//       "1 years of experience",
//       "Communication skills",
//       "Multi-tasking abilities"
//     ]
//   },
//   {
//     id: 5,
//     title: "Customer Support Specialist",
//     description: "We are looking for a customer-oriented service representative to provide excellent customer support.",
//     requirements: [
//       "2+ years of experience",
//       "Excellent communication skills",
//       "Problem-solving abilities",
//       "Patience and empathy"
//     ]
//   }
// ];

// const benefits = [
//   { id: 1, icon: "📅", title: "Flexible day-off system" },
//   { id: 2, icon: "🏋️", title: "Gym reimbursement" },
//   { id: 3, icon: "📋", title: "Health and disability insurance" },
//   { id: 4, icon: "🍪", title: "Free snacks" },
//   { id: 5, icon: "🎄", title: "Paid vacations, holidays or sick leave" },
//   { id: 6, icon: "🌐", title: "Language clubs" }
// ];

// export default function CareersPage() {
//   const [openJob, setOpenJob] = useState(null);

//   const toggleJob = (jobId) => {
//     setOpenJob(openJob === jobId ? null : jobId);
//   };

//   return (
//     <div className="bg-black min-h-screen">
//       {/* Hero Section */}
//       <section
//         className="relative min-h-screen flex items-center justify-center"
//         style={{
//           backgroundImage: "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&q=80')",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           backgroundAttachment: "fixed",
//         }}
//       >
//         <div className="absolute inset-0 bg-black/85"></div>
        
//         <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-20">
//           <p className="text-gray-400 uppercase tracking-widest text-sm mb-8">Careers</p>
          
//           <div className="mb-10">
//             <span className="text-7xl">👋</span>
//           </div>
          
//           <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
//             We are always looking for people with great potential and enthusiasm to join our team.
//           </h1>
//         </div>
//       </section>

//       {/* Job Listings Section */}
//       <section className="relative bg-black py-20">
//         <div className="max-w-5xl mx-auto px-6">
//           <div className="text-center mb-16">
//             <h2 className="text-white text-4xl md:text-5xl font-bold mb-4">Hiring now</h2>
//             <p className="text-gray-300 text-lg md:text-xl">
//               If you are one of them, send your CV to hr@Badri Digital Solutions.com.
//             </p>
//           </div>

//           <div className="space-y-4">
//             {jobs.map((job) => (
//               <div key={job.id} className="bg-white rounded-lg overflow-hidden">
//                 <button
//                   onClick={() => toggleJob(job.id)}
//                   className="w-full flex justify-between items-center px-8 py-6 text-left hover:bg-gray-50 transition-colors"
//                 >
//                   <span className="text-gray-700 text-xl md:text-2xl font-medium">
//                     {job.title}
//                   </span>
//                   <svg
//                     className={`w-6 h-6 text-gray-400 transition-transform duration-300 flex-shrink-0 ${
//                       openJob === job.id ? "rotate-180" : ""
//                     }`}
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M19 9l-7 7-7-7"
//                     />
//                   </svg>
//                 </button>

//                 {openJob === job.id && (
//                   <div className="px-8 py-6 bg-gray-50 border-t">
//                     <p className="text-gray-700 text-lg mb-6 leading-relaxed">
//                       {job.description}
//                     </p>
                    
//                     <h3 className="text-gray-800 font-bold text-xl mb-4">
//                       REQUIREMENTS
//                     </h3>
                    
//                     <ul className="space-y-2">
//                       {job.requirements.map((req, index) => (
//                         <li key={index} className="flex items-start gap-3 text-gray-600">
//                           <span className="text-green-600 mt-1 text-lg">✓</span>
//                           <span className="text-lg">{req}</span>
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Benefits Section (White) */}
//       <section className="bg-white py-16">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="grid md:grid-cols-3 gap-12 text-center">
//             <div className="flex flex-col items-center">
//               <div className="text-6xl mb-4">☀️</div>
//               <h3 className="text-3xl font-bold text-gray-800 mb-1">Warm</h3>
//               <p className="text-gray-600 text-lg">Atmosphere</p>
//             </div>
//             <div className="flex flex-col items-center">
//               <div className="text-6xl mb-4">👔</div>
//               <h3 className="text-3xl font-bold text-gray-800 mb-1">Friendly</h3>
//               <p className="text-gray-600 text-lg">Team</p>
//             </div>
//             <div className="flex flex-col items-center">
//               <div className="text-6xl mb-4">🎁</div>
//               <h3 className="text-3xl font-bold text-gray-800 mb-1">Constant</h3>
//               <p className="text-gray-600 text-lg">Benefits</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Employee Benefits Section - ORIGINAL DESIGN */}
//       <section className="bg-black py-20">
//         <div className="max-w-7xl mx-auto px-6">
//           <h2 className="text-white text-4xl md:text-5xl font-bold text-center mb-16">
//             Our employee benefits
//           </h2>

//           {/* Benefits Grid - All in ONE ROW */}
//           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
//             {benefits.map((benefit) => (
//               <div key={benefit.id} className="flex flex-col items-center text-center">
//                 {/* Icon Box */}
//                 <div className="w-24 h-24 bg-gray-700 rounded-lg flex items-center justify-center mb-4">
//                   <span className="text-4xl">{benefit.icon}</span>
//                 </div>
                
//                 {/* Horizontal Line */}
//                 <div className="h-px bg-gray-600 w-full mb-4"></div>
                
//                 {/* Title */}
//                 <h3 className="text-white text-base font-bold leading-tight px-2">
//                   {benefit.title}
//                 </h3>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }
