export default function AboutUs() {
  return (
    <section className="bg-black text-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-20 items-start mb-20">
          
          {/* Left: About the company */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              About the company
            </h2>
            <p className="text-gray-300 leading-relaxed text-lg">
              Badri Digital Solutions is an IT company that operates in the fields of web and mobile development. 
              For over 15 years, we have worked with a wide range of companies being a great 
              alternative to the in-house development department. Our vision is to have a 
              marketplace where every business has equal opportunities to grow through our 
              services and products. And, we all share the same mission - to have our loyal 
              clients happy and satisfied with their fully-functioning products.
            </p>
          </div>

          {/* Right: Stats Grid (2x2) */}
          <div className="grid grid-cols-2 gap-x-16 gap-y-12">
            <div className="text-center">
              <div className="text-6xl md:text-7xl font-bold text-gray-600 mb-3">
                20
              </div>
              <div className="text-lg md:text-xl text-white font-medium">
                Projects
              </div>
            </div>

            <div className="text-center">
              <div className="text-6xl md:text-7xl font-bold text-gray-600 mb-3">
                15
              </div>
              <div className="text-lg md:text-xl text-white font-medium">
                Employers
              </div>
            </div>

            <div className="text-center">
              <div className="text-6xl md:text-7xl font-bold text-gray-600 mb-3">
                18
              </div>
              <div className="text-lg md:text-xl text-white font-medium">
                Clients
              </div>
            </div>

            <div className="text-center">
              <div className="text-6xl md:text-7xl font-bold text-gray-600 mb-3">
                2
              </div>
              <div className="text-lg md:text-xl text-white font-medium">
                Offices
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Company Logos */}
      {/* <div className="max-w-7xl mx-auto px-6 pt-12 border-t border-gray-800">
        <div className="flex justify-center items-center gap-16 md:gap-20 flex-wrap opacity-60">
          <div className="text-white text-2xl md:text-3xl font-bold">Slotera</div>
          <div className="text-white text-2xl md:text-3xl font-bold">DEGO</div>
          <div className="text-white text-2xl md:text-3xl font-bold">HOLIAS</div>
          <div className="text-white text-2xl md:text-3xl font-bold">Tecka</div>
        </div>
      </div> */}
    </section>
  );
}


// export default function AboutUs() {
//   return (
//     <section className="bg-white">
//       {/* Top: Team Image (Full width) */}
//       <div className="relative">
//         <img
//           src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&q=80"
//           alt="Team collaboration"
//           className="w-full h-[400px] md:h-[550px] object-cover"
//         />
//       </div>

//       {/* Bottom: About + Stats (Black background) */}
//       <div className="bg-black text-white py-20 md:py-28">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="grid md:grid-cols-2 gap-20 items-start mb-20">
            
//             {/* Left: About the company */}
//             <div>
//               <h2 className="text-4xl md:text-5xl font-bold mb-8">
//                 About the company
//               </h2>
//               <p className="text-gray-300 leading-relaxed text-lg">
//                 Badri Digital Solutions is an IT company that operates in the fields of web and mobile development. 
//                 For over 15 years, we have worked with a wide range of companies being a great 
//                 alternative to the in-house development department. Our vision is to have a 
//                 marketplace where every business has equal opportunities to grow through our 
//                 services and products. And, we all share the same mission - to have our loyal 
//                 clients happy and satisfied with their fully-functioning products.
//               </p>
//             </div>

//             {/* Right: Stats Grid (2x2) */}
//             <div className="grid grid-cols-2 gap-x-16 gap-y-12">
//               <div className="text-center">
//                 <div className="text-6xl md:text-7xl font-bold text-gray-600 mb-3">
//                   450
//                 </div>
//                 <div className="text-lg md:text-xl text-white font-medium">
//                   Projects
//                 </div>
//               </div>

//               <div className="text-center">
//                 <div className="text-6xl md:text-7xl font-bold text-gray-600 mb-3">
//                   94
//                 </div>
//                 <div className="text-lg md:text-xl text-white font-medium">
//                   Employers
//                 </div>
//               </div>

//               <div className="text-center">
//                 <div className="text-6xl md:text-7xl font-bold text-gray-600 mb-3">
//                   320
//                 </div>
//                 <div className="text-lg md:text-xl text-white font-medium">
//                   Clients
//                 </div>
//               </div>

//               <div className="text-center">
//                 <div className="text-6xl md:text-7xl font-bold text-gray-600 mb-3">
//                   6
//                 </div>
//                 <div className="text-lg md:text-xl text-white font-medium">
//                   Offices
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Company Logos */}
//         <div className="max-w-7xl mx-auto px-6 pt-12 border-t border-gray-800">
//           <div className="flex justify-center items-center gap-16 md:gap-20 flex-wrap opacity-60 hover:opacity-80 transition-opacity">
//             <div className="text-white text-2xl md:text-3xl font-bold">Slotera</div>
//             <div className="text-white text-2xl md:text-3xl font-bold">DEGO</div>
//             <div className="text-white text-2xl md:text-3xl font-bold">HOLIAS</div>
//             <div className="text-white text-2xl md:text-3xl font-bold">Tecka</div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


// export default function AboutUs() {
//   return (
//     <section className="bg-white">
//       {/* Top: Team Image (Full width) */}
//       <div className="relative">
//         <img
//           src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&q=80"
//           alt="Team collaboration"
//           className="w-full h-[400px] md:h-[500px] object-cover"
//         />
//       </div>

//       {/* Bottom: About + Stats (Black background) */}
//       <div className="bg-black text-white py-16 md:py-20">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="grid md:grid-cols-2 gap-16 items-start">
            
//             {/* Left: About the company */}
//             <div>
//               <h2 className="text-3xl md:text-4xl font-bold mb-6">
//                 About the company
//               </h2>
//               <p className="text-gray-300 leading-relaxed text-base">
//                 Badri Digital Solutions is an IT company that operates in the fields of web and mobile development. For over 15 years, we have worked with a wide range of companies being a great alternative to the in-house development department. Our vision is to have a marketplace where every business has equal opportunities to grow through our services and products. And, we all share the same mission - to have our loyal clients happy and satisfied with their fully-functioning products.
//               </p>
//             </div>

//             {/* Right: Stats Grid (2x2) */}
//             <div className="grid grid-cols-2 gap-x-12 gap-y-8">
//               <div className="text-center">
//                 <div className="text-5xl md:text-6xl font-bold text-gray-500 mb-2">
//                   450
//                 </div>
//                 <div className="text-sm md:text-base text-white font-medium">
//                   Projects
//                 </div>
//               </div>

//               <div className="text-center">
//                 <div className="text-5xl md:text-6xl font-bold text-gray-500 mb-2">
//                   94
//                 </div>
//                 <div className="text-sm md:text-base text-white font-medium">
//                   Employers
//                 </div>
//               </div>

//               <div className="text-center">
//                 <div className="text-5xl md:text-6xl font-bold text-gray-500 mb-2">
//                   320
//                 </div>
//                 <div className="text-sm md:text-base text-white font-medium">
//                   Clients
//                 </div>
//               </div>

//               <div className="text-center">
//                 <div className="text-5xl md:text-6xl font-bold text-gray-500 mb-2">
//                   6
//                 </div>
//                 <div className="text-sm md:text-base text-white font-medium">
//                   Offices
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Company Logos */}
//         <div className="max-w-7xl mx-auto px-6 mt-16">
//           <div className="flex justify-center items-center gap-12 md:gap-16 flex-wrap opacity-70">
//             <div className="text-white text-2xl font-bold">⚡ Stripe</div>
//             <div className="text-white text-2xl font-bold">🔷 Dego</div>
//             <div className="text-white text-2xl font-bold">🏢 Holas</div>
//             <div className="text-white text-2xl font-bold">⚙️ Taska</div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
