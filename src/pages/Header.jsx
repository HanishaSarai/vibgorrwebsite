import React, { useState, useEffect } from "react";
import { FaSearch, FaGlobe, FaBars, FaTimes } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link as LinkIcon } from "lucide-react";
import { Link } from "react-router-dom";

const Header = () => {
  const [showExperience, setShowExperience] = useState(false);
  const [showPortfolio, setShowPortfolio] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header
      className={`w-full px-6 py-4 flex items-center justify-between fixed top-0 left-0 z-50 font-inter font-semibold transition-all duration-500 ${isScrolled
          ? "bg-white text-[#444444]" // Softer dark text when scrolled
          : "bg-transparent backdrop-blur-sm text-white"
        }`}
    >
      {/* Logo */}
      <div className="flex items-center space-x-3">
        <div className="relative group w-14 h-14 rounded-2xl overflow-hidden flex items-center justify-center">
          <div
            className="w-full h-full bg-gradient-to-r from-[#C87C38] to-[#a07e7e] rounded-2xl flex items-center justify-center text-white text-[20px] font-medium font-playfair animate-rotateYOnce"
            data-aos="zoom-in"
          >
            V
          </div>
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20"></div>
        </div>

        <div>
          <Link to="/">
            <h1 className="text-[#B89433] text-[18px] font-semibold -mb-1 tracking-tight font-playfair">
              Vibgyor
            </h1>
          </Link>
          <Link to="/">
            <p className="text-[#999999] text-xs tracking-[0.2em] font-semibold">
              EVENTS
            </p>
          </Link>
        </div>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center space-x-12 text-[17px] font-semibold" data-aos="fade-down">
        {/* Experiences Dropdown */}
        <div
          onMouseEnter={() => setShowExperience(true)}
          onMouseLeave={() => setShowExperience(false)}
          className="relative cursor-pointer"
        >
          {/* <span className="relative group flex items-center space-x-1 text-transparent bg-clip-text bg-gradient-to-r from-[#C87C38] to-[#a07e7e] hover:from-yellow-500 hover:to-black transition">
      <span>Experiences</span>
      <svg
        className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180 text-black"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
      </svg>
      <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-gradient-to-r from-[#C87C38] to-[#a07e7e] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"></span>
    </span>

    {showExperience && (
      <div className="absolute top-6 left-0 bg-white shadow-2xl rounded-2xl py-4 px-3 z-50 w-[260px]">
        {[
          { label: "Luxury Weddings", to: "/wedding" },
          { label: "Cultural Exhibitions", to: "/exhibitions" },
          { label: "Private Celebrations", to: "/celebration" },
        ].map(({ label, to }, idx) => (
          <Link
            key={idx}
            to={to}
            className="group text-[16px] font-semibold text-[#444444] px-4 py-2 my-1 rounded-xl block hover:outline hover:outline-2 hover:outline-yellow-500"
          >
            <span className="transition-all duration-300 group-hover:bg-gradient-to-r group-hover:from-yellow-500 group-hover:to-black group-hover:text-transparent group-hover:bg-clip-text">
              {label}
            </span>
          </Link>
        ))}
      </div>
    )} */}
        </div>

        {/* Other Nav Links */}
        {[
          { label: "About", to: "/about" },
          { label: "Services", to: "/Service" },
          { label: "Gallery", to: "/portfolio" },
          { label: "Testimonials", to: "/testimonials" },
          { label: "Contact", to: "/contact" },
        ].map(({ label, to }, idx) => (
          <Link
            key={idx}
            to={to}
            className="relative group font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#C87C38] to-[#a07e7e] hover:from-yellow-500 hover:to-black transition text-[17px]"
          >
            {label}
            <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-gradient-to-r from-[#C87C38] to-[#a07e7e] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"></span>
          </Link>
        ))}
      </nav>


      {/* Mobile Toggle */}
      <div className="md:hidden flex items-center">
        <button
          onClick={toggleMobileMenu}
          className={`p-2 transition-colors duration-300 ${isScrolled ? "text-[#c87c38]" : "text-white"
            } hover:text-[#c87c38]`}
        >
          {isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {/* CTA Button */}
     <div className="hidden md:flex items-center space-x-4">
  <Link to="/book">
    <button className="bg-gradient-to-r from-[#C87C38] to-[#a07e7e] text-white font-semibold px-5 py-2 rounded-full shadow-md hover:opacity-90 transition">
      Book Consultation
    </button>
  </Link>
  <Link to="/event">
    <button className="bg-gradient-to-r from-[#C87C38] to-[#a07e7e] text-white font-semibold px-5 py-2 rounded-full shadow-md hover:opacity-90 transition">
      Book Event
    </button>
  </Link>
</div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-white shadow-lg py-4 px-6 z-50">
          <div className="flex flex-col space-y-4 font-semibold text-[#444444]">
            {/* Experiences */}
            <div className="relative group">
              <div className="flex items-center justify-between text-[#444444] hover:text-[#c87c38]">
                <span>Experiences</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
              <div className="pl-4 mt-2 space-y-2">
                <Link to="/wedding" className="block hover:text-[#c87c38]" onClick={toggleMobileMenu}>Luxury Weddings</Link>
                <Link to="/exhibitions" className="block hover:text-[#c87c38]" onClick={toggleMobileMenu}>Cultural Exhibitions</Link>
                <Link to="/celebration" className="block hover:text-[#c87c38]" onClick={toggleMobileMenu}>Private Celebrations</Link>
              </div>
            </div>

            {/* Static Links */}
            {[
              { label: "Gallery", to: "/portfolio" },
              { label: "Services", to: "/Service" },
              { label: "About", to: "/about" },
              { label: "Testimonials", to: "/testimonials" },
              { label: "Contact", to: "/contact" },
            ].map(({ label, to }, idx) => (
              <Link key={idx} to={to} className="hover:text-[#c87c38]" onClick={toggleMobileMenu}>
                {label}
              </Link>
            ))}

            {/* Mobile CTA */}
            <Link to="/book" className="mt-4" onClick={toggleMobileMenu}>
              <button className="w-full bg-gradient-to-r from-[#C87C38] to-[#a07e7e] text-white font-semibold px-5 py-2 rounded-full shadow-md hover:opacity-90 transition">
                Book Consultation
              </button>
            </Link>
          </div>
        </div>
      )}
    </header>




  );
};

export default Header;
