import { Link } from "react-router-dom";

export default function WhyUs() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          {/* Left: Woman Image */}
          <div className="relative">
            <img
              src="/assets/images/woman-photo.jpg"
              alt="Professional woman"
              className="w-full h-[500px] md:h-[600px] object-cover rounded-lg shadow-2xl"
            />
          </div>

          {/* Right: Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              What makes us special
            </h2>

            <p className="text-gray-700 mb-10 text-lg leading-relaxed">
              So many options in the market, but here is why you should choose us.
            </p>

            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <span className="text-3xl">💻</span>
                <p className="text-gray-800 text-lg pt-1">
                  We've been developing applications for over 7 years now.
                </p>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-3xl">👥</span>
                <p className="text-gray-800 text-lg pt-1">
                  We have an incredible team of young professionals.
                </p>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-3xl">🏆</span>
                <p className="text-gray-800 text-lg pt-1">
                  We have been awarded the Top Quality Award for 2019.
                </p>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-3xl">⭐</span>
                <p className="text-gray-800 text-lg pt-1">
                  We are customer oriented and we put your needs first.
                </p>
              </div>
            </div>

            <Link
              to="/careers"
              className="inline-block bg-gray-800 hover:bg-black text-white px-10 py-4 text-lg font-semibold transition-all duration-300"
            >
              Join us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}





// import { Link } from "react-router-dom";

// export default function WhyUs() {
//   return (
//     <section className="bg-white py-20 md:py-28">
//       <div className="max-w-7xl mx-auto px-6">
//         <div className="grid md:grid-cols-2 gap-16 items-center">
          
//           {/* Left: Woman Image - FIXED HEIGHT */}
//           <div className="relative">
//             <img
//               src="/assets/images/woman-photo.jpg"
//               alt="Professional woman"
//               className="w-full h-[500px] md:h-[600px] object-cover rounded-lg shadow-2xl"
//             />
//           </div>

//           {/* Right: Content */}
//           <div>
//             <h2 className="text-4xl md:text-5xl font-bold mb-8">
//               What makes us special
//             </h2>

//             <p className="text-gray-700 mb-10 text-lg leading-relaxed">
//               So many options in the market, but here is why you should choose us.
//             </p>

//             <div className="space-y-6 mb-10">
//               <div className="flex items-start gap-4">
//                 <span className="text-3xl">💻</span>
//                 <p className="text-gray-800 text-lg pt-1">
//                   We've been developing applications for over 7 years now.
//                 </p>
//               </div>

//               <div className="flex items-start gap-4">
//                 <span className="text-3xl">👥</span>
//                 <p className="text-gray-800 text-lg pt-1">
//                   We have an incredible team of young professionals.
//                 </p>
//               </div>

//               <div className="flex items-start gap-4">
//                 <span className="text-3xl">🏆</span>
//                 <p className="text-gray-800 text-lg pt-1">
//                   We have been awarded the Top Quality Award for 2019.
//                 </p>
//               </div>

//               <div className="flex items-start gap-4">
//                 <span className="text-3xl">⭐</span>
//                 <p className="text-gray-800 text-lg pt-1">
//                   We are customer oriented and we put your needs first.
//                 </p>
//               </div>
//             </div>

//             <Link
//               to="/careers"
//               className="inline-block bg-gray-800 hover:bg-black text-white px-10 py-4 text-lg font-semibold transition-all duration-300"
//             >
//               Join us
//             </Link>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }



// import { Link } from "react-router-dom";
// // import womanPhoto from "../assets/image/woman-photo.jpg";

// export default function WhyUs() {
//   return (
//     <section className="bg-white py-20 md:py-28">
//       <div className="max-w-7xl mx-auto px-6">
//         <div className="grid md:grid-cols-2 gap-16 items-center">
          
//           {/* Left: Woman Image */}
//           <div>
//             <img
//               src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80"
//               alt="Professional woman"
//               className="w-full h-auto rounded-lg shadow-2xl object-cover"
//             />
//           </div>

//           {/* Right: Content */}
//           <div>
//             <h2 className="text-4xl md:text-5xl font-bold mb-8">
//               What makes us special
//             </h2>

//             <p className="text-gray-700 mb-10 text-lg leading-relaxed">
//               So many options in the market, but here is why you should choose us.
//             </p>

//             <div className="space-y-6 mb-10">
//               <div className="flex items-start gap-4">
//                 <span className="text-3xl">💻</span>
//                 <p className="text-gray-800 text-lg pt-1">
//                   We've been developing applications for over 7 years now.
//                 </p>
//               </div>

//               <div className="flex items-start gap-4">
//                 <span className="text-3xl">👥</span>
//                 <p className="text-gray-800 text-lg pt-1">
//                   We have an incredible team of young professionals.
//                 </p>
//               </div>

//               <div className="flex items-start gap-4">
//                 <span className="text-3xl">🏆</span>
//                 <p className="text-gray-800 text-lg pt-1">
//                   We have been awarded the Top Quality Award for 2019.
//                 </p>
//               </div>

//               <div className="flex items-start gap-4">
//                 <span className="text-3xl">⭐</span>
//                 <p className="text-gray-800 text-lg pt-1">
//                   We are customer oriented and we put your needs first.
//                 </p>
//               </div>
//             </div>

//             <Link
//               to="/careers"
//               className="inline-block bg-gray-800 hover:bg-black text-white px-10 py-4 text-lg font-semibold transition-all duration-300"
//             >
//               Join us
//             </Link>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }






// import { Link } from "react-router-dom";

// export default function WhyUs() {
//   return (
//     <section className="bg-white py-16">
//       <div className="max-w-7xl mx-auto px-6">
//         <div className="grid md:grid-cols-2 gap-12 items-center">
          
//           {/* Left: Image */}
//           <div>
//             <img
//              // src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80"
//               scr="https://media.istockphoto.com/id/484334030/photo/india-and-united-states-diplomats-agreeing-on-a-deal.webp?a=1&b=1&s=612x612&w=0&k=20&c=JDruh20LyuGy8Rv0nqhCfjQBndJlgvmxkKb-tX6axVg="
//               alt="Professional woman"
//               className="w-full h-auto rounded-lg shadow-lg object-cover"
//             />
//           </div>

//           {/* Right: Content */}
//           <div>
//             <h2 className="text-4xl md:text-5xl font-bold mb-6">
//               What makes us special
//             </h2>

//             <p className="text-gray-700 mb-8 text-lg">
//               So many options in the market, but here is why you should choose us.
//             </p>

//             <div className="space-y-4 mb-8">
//               <div className="flex items-start gap-3">
//                 <span className="text-2xl">💻</span>
//                 <p className="text-gray-800">
//                   We've been developing applications for over 7 years now.
//                 </p>
//               </div>

//               <div className="flex items-start gap-3">
//                 <span className="text-2xl">👥</span>
//                 <p className="text-gray-800">
//                   We have an incredible team of young professionals.
//                 </p>
//               </div>

//               <div className="flex items-start gap-3">
//                 <span className="text-2xl">🏆</span>
//                 <p className="text-gray-800">
//                   We have been awarded the Top Quality Award for 2019.
//                 </p>
//               </div>

//               <div className="flex items-start gap-3">
//                 <span className="text-2xl">⭐</span>
//                 <p className="text-gray-800">
//                   We are customer oriented and we put your needs first.
//                 </p>
//               </div>
//             </div>

//             <Link
//               to="/careers"
//               className="inline-block bg-gray-900 text-white px-8 py-3 rounded font-semibold hover:bg-gray-800 transition-all duration-300"
//             >
//               Join us
//             </Link>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
