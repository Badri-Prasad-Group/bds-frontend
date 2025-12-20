import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ServicesPage from "./pages/ServicesPage";
import CareersPage from "./pages/CareersPage";
import ContactPage from "./pages/ContactPage";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;


// Original live code niche wala

// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import Home from "./pages/Home";
// import ServicesPage from "./pages/ServicesPage";
// import CareersPage from "./pages/CareersPage";
// import ContactPage from "./pages/ContactPage";
// import ScrollToTop from "./components/ScrollToTop";  // ← ADD THIS

// function App() {
//   return (
//     <Router>
//       <ScrollToTop />  {ScrollToTop.jsx}
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/services" element={<ServicesPage />} />
//         <Route path="/careers" element={<CareersPage />} />
//         <Route path="/contact" element={<ContactPage />} />
//       </Routes>
//       <Footer />
//     </Router>
//   );
// }

// export default App;




// Running code backup
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import Home from "./pages/Home";
// import ServicesPage from "./pages/ServicesPage";
// import CareersPage from "./pages/CareersPage";
// import ContactPage from "./pages/ContactPage";

// export default function App() {
//   return (
//     <Router>
//       <div className="font-sans">
//         <Navbar />
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/services" element={<ServicesPage />} />
//           <Route path="/careers" element={<CareersPage />} />
//           <Route path="/contact" element={<ContactPage />} />
//         </Routes>
//         <Footer />
//       </div>
//     </Router>
//   );
// }






// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import Home from "./pages/Home";
// import ServicesPage from "./pages/ServicesPage";
// import CareersPage from "./pages/CareersPage";
// import Contact from "./components/Contact";

// function App() {
//   return (
//     <Router>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/services" element={<ServicesPage />} />
//         <Route path="/careers" element={<CareersPage />} />
//         <Route path="/contact" element={<Contact />} />
//       </Routes>
//       <Footer />
//     </Router>
//   );
// }

// export default App;


// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import Home from "./pages/Home";
// import ServicesPage from "./pages/ServicesPage";

// export default function App() {
//   return (
//     <Router>
//       <div className="font-sans">
//         <Navbar />
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/services" element={<ServicesPage />} />
//         </Routes>
//         <Footer />
//       </div>
//     </Router>
//   );
// }







// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import Home from "./pages/Home";

// export default function App() {
//   return (
//     <div className="font-sans">
//       <Navbar />
//       <Home />
//       <Footer />
//     </div>
//   );
// }







// import Navbar from "./components/Navbar";
// import Hero from "./components/Hero";
// import Services from "./components/Services";
// import WhyUs from "./components/WhyUs";
// import About from "./components/About";
// import Stats from "./components/Stats";
// import Testimonials from "./components/Testimonials";
// import Footer from "./components/Footer";

// function App() {
//   return (
//     <>
//       <Navbar />
//       <Hero />
//       <Services />
//       <WhyUs />
//       <About />
//       <Stats />
//       <Testimonials />
//       <Footer />
//     </>
//   );
// }

// export default App;