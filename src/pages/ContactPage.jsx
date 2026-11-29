// new code -
export default function ContactPage() {
  return (
    <div className="bg-black min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-gray-400 uppercase tracking-widest text-sm mb-8">Contact us</p>
          
          <div className="mb-10">
            <span className="text-7xl">📧</span>
          </div>
          
          <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            We are only a message away from you.
          </h1>
        </div>
      </section>

      {/* Contact Form + Info Section */}
      <section className="relative bg-black py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Left Side - Contact Info */}
            <div className="text-white">
              <h2 className="text-4xl md:text-5xl font-bold mb-12">Message us</h2>
              
              <div className="space-y-6 mb-12">
                <div>
                  <h3 className="text-gray-400 text-sm mb-2">Address</h3>
                  <p className="text-xl">Greatar Patna, Patna Bihar India 800011</p>
                </div>
                
                <div>
                  <h3 className="text-gray-400 text-sm mb-2">Phone</h3>
                  <p className="text-xl">+91 808 349 4469</p>
                </div>
                
                <div>
                  <h3 className="text-gray-400 text-sm mb-2">Email</h3>
                  <p className="text-xl">support@badridigitalsolutions.com</p>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-6">Follow us:</h3>
                <div className="flex gap-6">
                  <a href="#" className="text-white hover:text-gray-300 transition">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                  <a href="#" className="text-white hover:text-gray-300 transition">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                    </svg>
                  </a>
                  <a href="#" className="text-white hover:text-gray-300 transition">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Side - Contact Form */}
            <div>
              <form className="space-y-6">
                <div>
                  <input
                    type="text"
                    placeholder="Name*"
                    required
                    className="w-full px-6 py-4 bg-white border-none rounded-md text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-400"
                  />
                </div>
                
                <div>
                  <input
                    type="email"
                    placeholder="Email*"
                    required
                    className="w-full px-6 py-4 bg-white border-none rounded-md text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-400"
                  />
                </div>
                
                <div>
                  <textarea
                    placeholder="Type your message here..."
                    rows="6"
                    className="w-full px-6 py-4 bg-white border-none rounded-md text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-400 resize-none"
                  ></textarea>
                </div>
                
                <div className="text-right">
                  <button
                    type="submit"
                    className="px-12 py-4 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-md transition-colors duration-300"
                  >
                    SUBMIT
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Google Map Section */}
      <section className="relative h-96">
        <iframe
          // src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3044.0156250345873!2d-74.65984892404584!3d40.28234797147845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c3e3c5f5555555%3A0x5555555555555555!2sPrinceton%2C%20NJ!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
          src= "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115132.99409841871!2d85.14304295!3d25.608037449999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f29937c52d4f05%3A0x831a0e05f607b270!2sPatna%2C%20Bihar!5e0!3m2!1sen!2sin!4v1766182046848!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </div>
  );
}





// export default function ContactPage() {
//   return (
//     <div className="bg-black min-h-screen pt-20">
//       {/* Hero Section */}
//       <section className="relative py-20 bg-gradient-to-b from-black to-gray-900">
//         <div className="max-w-7xl mx-auto px-6 text-center">
//           <p className="text-gray-400 uppercase tracking-widest text-sm mb-8">Contact us</p>
          
//           <div className="mb-10">
//             <span className="text-7xl">📧</span>
//           </div>
          
//           <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
//             We are only a message away from you.
//           </h1>
//         </div>
//       </section>

//       {/* Contact Form + Info Section */}
//       <section className="relative bg-black py-20">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="grid md:grid-cols-2 gap-16">
//             {/* Left Side - Contact Info */}
//             <div className="text-white">
//               <h2 className="text-4xl md:text-5xl font-bold mb-12">Message us</h2>
              
//               <div className="space-y-6 mb-12">
//                 <div>
//                   <h3 className="text-gray-400 text-sm mb-2">Address</h3>
//                   <p className="text-xl">1201 Dark Hollow Road, Princeton, New Jersey</p>
//                 </div>
                
//                 <div>
//                   <h3 className="text-gray-400 text-sm mb-2">Phone</h3>
//                   <p className="text-xl">+609-937-5666</p>
//                 </div>
                
//                 <div>
//                   <h3 className="text-gray-400 text-sm mb-2">Email</h3>
//                   <p className="text-xl">contact@Badri Digital Solutions.com</p>
//                 </div>
//               </div>

//               <div className="mb-8">
//                 <h3 className="text-2xl font-bold mb-6">Follow us:</h3>
//                 <div className="flex gap-6">
//                   <a href="#" className="text-white hover:text-gray-300 transition">
//                     <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
//                       <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
//                     </svg>
//                   </a>
//                   <a href="#" className="text-white hover:text-gray-300 transition">
//                     <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
//                       <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
//                     </svg>
//                   </a>
//                   <a href="#" className="text-white hover:text-gray-300 transition">
//                     <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
//                       <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
//                     </svg>
//                   </a>
//                 </div>
//               </div>
//             </div>

//             {/* Right Side - Contact Form */}
//             <div>
//               <form className="space-y-6">
//                 <div>
//                   <input
//                     type="text"
//                     placeholder="Name*"
//                     required
//                     className="w-full px-6 py-4 bg-white border-none rounded-md text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-400"
//                   />
//                 </div>
                
//                 <div>
//                   <input
//                     type="email"
//                     placeholder="Email*"
//                     required
//                     className="w-full px-6 py-4 bg-white border-none rounded-md text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-400"
//                   />
//                 </div>
                
//                 <div>
//                   <textarea
//                     placeholder="Type your message here..."
//                     rows="6"
//                     className="w-full px-6 py-4 bg-white border-none rounded-md text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-400 resize-none"
//                   ></textarea>
//                 </div>
                
//                 <div className="text-right">
//                   <button
//                     type="submit"
//                     className="px-12 py-4 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-md transition-colors duration-300"
//                   >
//                     SUBMIT
//                   </button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Google Map Section */}
//       <section className="relative h-96">
//         <iframe
//           src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3044.0156250345873!2d-74.65984892404584!3d40.28234797147845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c3e3c5f5555555%3A0x5555555555555555!2sPrinceton%2C%20NJ!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
//           width="100%"
//           height="100%"
//           style={{ border: 0 }}
//           allowFullScreen=""
//           loading="lazy"
//           referrerPolicy="no-referrer-when-downgrade"
//         ></iframe>
//       </section>
//     </div>
//   );
// }
