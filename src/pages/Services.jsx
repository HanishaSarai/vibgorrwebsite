import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  Crown,
  Users,
  Mail,
  Palette,
  Music,
  Heart,
  Zap,
  ArrowRight,
} from "lucide-react"
import AOS from "aos";
import "aos/dist/aos.css";
import event1 from "../assets/Services/services1.jpg";
import event2 from "../assets/Services/services2.jpg";
import event3 from "../assets/Services/services3.jpg";
import event4 from "../assets/Services/services4.jpg";
import event5 from "../assets/Services/services5.jpg";
import event6 from "../assets/Services/services6.jpg";
import { FaSearch, FaFilter, FaTimes } from "react-icons/fa"

const Services = () => {

 const [isFilterMenuOpen, setIsFilterMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredServices, setFilteredServices] = useState([]);
  const [filterType, setFilterType] = useState(null); // New state to hold the filter type


  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: true,
      mirror: false,
    });
  }, []);

  const stats = [
    { number: "500+", label: "EVENTS DELIVERED" },
    { number: "15", label: "YEARS EXPERIENCE" },
    { number: "98%", label: "CLIENT SATISFACTION" },
  ];

  const services = [
    {
      id: 1,
      icon: Crown,
      category: "ROYAL CELEBRATIONS",
      title: "Luxury Weddings",
      description:
        "Transform your special day into a timeless masterpiece with our luxury wedding services. Every detail is meticulously crafted to create an unforgettable celebration of love.",
      priceRange: "₹15,00,000 - ₹50,00,000",
      features: [
        "Bespoke venue selection and design",
        "Premium catering with world-class chefs",
        "Custom floral arrangements and decor",
        "Professional photography and videography",
      ],
      gradient: "from-orange-600 to-red-600",
      bgColor: "bg-gradient-to-br from-purple-50 to-pink-50",
      image: event1,
    },
    {
      id: 2,
      icon: Users,
      category: "PROFESSIONAL EXCELLENCE",
      title: "Corporate Events",
      description:
        "Sophisticated corporate gatherings that elevate your brand presence and create lasting business relationships with unparalleled professionalism.",
      priceRange: "₹5,00,000 - ₹25,00,000",
      features: [
        "Strategic event planning and execution",
        "State-of-the-art AV technology",
        "Brand integration and messaging",
        "Professional networking facilitation",
      ],
     gradient: "from-orange-600 to-red-600",
      bgColor: "bg-gradient-to-br from-blue-50 to-cyan-50",
      image: event2,
    },
    {
      id: 3,
      icon: Palette,
      category: "ARTISTIC SHOWCASES",
      title: "Cultural Exhibitions",
      description:
        "Immersive cultural experiences that celebrate art, heritage, and creativity in stunning environments, bringing stories to life through thoughtful curation.",
      priceRange: "₹8,00,000 - ₹35,00,000",
      features: [
        "Expert curatorial services",
        "Interactive display design",
        "Artist coordination and management",
        "Cultural programming and workshops",
      ],
      gradient: "from-orange-600 to-red-600",
      bgColor: "bg-gradient-to-br from-orange-50 to-red-50",
      image: event3,
    },
    {
      id: 4,
      icon: Music,
      category: "SYMPHONIC EXPERIENCES",
      title: "Musical Concerts",
      description:
        "World-class musical performances with exceptional acoustics and atmospheric staging, creating unforgettable sonic journeys for discerning audiences.",
      priceRange: "₹12,00,000 - ₹40,00,000",
      features: [
        "Professional artist management",
        "State-of-the-art sound engineering",
        "Dynamic stage design and lighting",
        "Audience experience optimization",
      ],
      gradient: "from-orange-600 to-red-600",
      bgColor: "bg-gradient-to-br from-indigo-50 to-purple-50",
      image: event4,
    },
    {
      id: 5,
      icon: Heart,
      category: "INTIMATE GATHERINGS",
      title: "Private Celebrations",
      description:
        "Personalized celebrations that reflect your unique style and create cherished memories, designed with warmth and attention to every meaningful detail.",
      priceRange: "₹3,00,000 - ₹15,00,000",
      features: [
        "Personalized theme development",
        "Intimate venue selection",
        "Custom decoration and styling",
        "Product showcase design",
      ],
      gradient: "from-orange-600 to-red-600",
      bgColor: "bg-gradient-to-br from-pink-50 to-rose-50",
      image: event5,
    },
    {
      id: 6,
      icon: Zap,
      category: "MARKET DEBUTS",
      title: "Brand Launches",
      description:
        "Impactful brand launch events that create buzz and establish market presence with strategic storytelling and memorable experiences.",
      priceRange: "₹10,00,000 - ₹45,00,000",
      features: [
        "Strategic launch planning",
        "Influencer management",
        "Media and PR coordination",
        "Market impact assessment",
      ],
     gradient: "from-orange-600 to-red-600",
      bgColor: "bg-gradient-to-br from-green-50 to-teal-50",
      image: event6,
    },
  ];

// This useEffect will run whenever searchTerm or filterType changes
  useEffect(() => {
    let currentServices = [...services];

    if (filterType) {
      currentServices = currentServices.filter((service) => service.title === filterType);
    } else if (searchTerm) {
      currentServices = currentServices.filter(
        (service) =>
          service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          service.category.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    setFilteredServices(currentServices);
  }, [filterType, searchTerm, services]);

  const handleSearch = (event) => {
    const term = event.target.value;
    setSearchTerm(term);
    setFilterType(null); // Clear category filter when searching
  };

  const handleFilter = (type) => {
    setSearchTerm("");
    setFilterType(type);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-800 to-black text-white">
      {/* Header Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-white-900/20 to-blue-900/20"></div>
        <div className="relative max-w-7xl mx-auto px-6 py-16" >
          
          {/* Back to Home Button */}
          <button
            className="group flex items-center gap-2 text-gray-300 hover:text-white transition-colors duration-300 mb-12"
            data-aos="fade-right"
          >
            {/* <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" />
                        <span className="text-sm font-medium tracking-wide">BACK TO HOME</span> */}
          </button>

        

          {/* Main Title */}
          <div className="text-center mb-10 md:mb-16">
            <h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl tracking-tight mb-9 sm:mb-6 md:mb-8 mb-15"
              data-aos="fade-up"
              data-aos-delay="50"
            >
              <span className="bg-gradient-to-r from-[#C87C38] to-[#a07e7e] font-serif bg-clip-text text-transparent ">
                SERVICES
              </span>
            </h1>
                            {/* Search and Filter Buttons */}
       <button
  onClick={() => setIsFilterMenuOpen(true)}
  className="flex items-center space-x-2 bg-gray-800/50 backdrop-blur-sm text-white font-medium py-2 px-10 rounded-full shadow-md hover:bg-[gray] hover:text-gray-900 transition-colors duration-300 mt-2 sm:mt-0 ml-auto"
>
  <span>Search & Filter</span>
</button>


            
            <p
              className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 max-w-xs sm:max-w-md md:max-w-2xl lg:max-w-4xl mx-auto leading-relaxed px-4"
              data-aos="fade-up"
              data-aos-delay="150"
            >
              Crafting extraordinary experiences across every spectrum of
              celebration and sophistication
            </p>


          </div>
          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center group"
                data-aos="fade-up"
                data-aos-delay={200 + index * 100}
              >
                <div className="text-4xl md:text-5xl lg:text-6xl mb-2 bg-gradient-to-r from-[#C87C38] to-[#a07e7e] bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-sm font-medium tracking-widest text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      

       {/* Filter/Search Menu (Conditional Rendering) */}
        {isFilterMenuOpen && (
          <div className="fixed top-0 right-0 h-full w-full sm:w-1/3 bg-gray-950/90 backdrop-blur-md z-50 transition-transform duration-300 ease-in-out">
            <div className="relative p-6 h-full flex flex-col">
              <div className="flex justify-between items-center mb-6 border-b border-gray-700 pb-4">
                <h3 className="text-xl font-bold text-white">
                  Search & Filter Events
                </h3>
                <FaTimes
                  className="w-6 h-6 text-white cursor-pointer hover:text-[#d4af37] transition-colors"
                  onClick={() => setIsFilterMenuOpen(false)}
                />
              </div>

              {/* Search Input */}
              <div className="mb-6">
                <label
                  htmlFor="search"
                  className="block text-gray-400 mb-2 font-medium"
                >
                  Search by Title or Description
                </label>
                <input
                  type="text"
                  id="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="e.g., Luxury Weddings, Corporate Events"
                  className="w-full p-3 rounded-md bg-gray-800 text-white placeholder-gray-500 border border-gray-700 focus:outline-none focus:ring-1 focus:ring-[#d4af37]"
                />
              </div>

              {/* Filter Buttons Section */}
            <div className="flex flex-wrap gap-2 justify-center">
              <button
                onClick={() => handleFilter(null)}
                className={`py-2 px-4 rounded-full text-sm font-medium transition-colors duration-300 ${
                  filterType === null
                    ? "bg-[#d4af37] text-gray-900"
                    : "bg-gray-700 text-white hover:bg-gray-600"
                }`}
              >
                All Services
              </button>
              {services.map((service) => (
                <button
                  key={service.id}
                  onClick={() => handleFilter(service.title)}
                  className={`py-2 px-4 rounded-full text-sm font-medium transition-colors duration-300 ${
                    filterType === service.title
                      ? "bg-[#d4af37] text-gray-900"
                      : "bg-gray-700 text-white hover:bg-gray-600"
                  }`}
                >
                  {service.title}
                </button>
              ))}
            </div>

              <div className="flex-1"></div>
              {/* Reset Button */}
              <div className="mt-auto pt-4 border-t border-gray-700">
                <button
                  onClick={() => {
                    setSearchTerm("")
                    setFilterType("All")
                    setIsFilterMenuOpen(false)
                  }}
                  className="w-full bg-gradient-to-r from-gray-700 to-gray-800 text-white font-semibold py-3 rounded-md hover:opacity-90 transition-opacity"
                >
                  Clear Filters
                </button>
              </div>
            </div>
          </div>
        )}


      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                className="group relative"
                data-aos="fade-up"
                data-aos-delay={index % 2 === 0 ? 100 : 200}
              >
                {/* Service Image Container */}
                <div
                  className={`relative h-[450px] rounded-2xl overflow-hidden group-hover:scale-105 transition-transform duration-500`}
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                    data-aos="zoom-in"
                    data-aos-delay={index % 2 === 0 ? 150 : 250}
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent"></div>
                  <div className="absolute top-6 left-6">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-r ${service.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                      data-aos="fade-right"
                      data-aos-delay={index % 2 === 0 ? 200 : 300}
                    >
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-6 right-6"></div>
                  {/* Price Badge */}
                  <div
                    className="absolute bottom-6 left-6 bg-black/80 backdrop-blur-sm rounded-full px-4 py-2"
                    data-aos="fade-up"
                    data-aos-delay={index % 2 === 0 ? 250 : 350}
                  >
                    {/* <span className="text-white text-sm font-medium">
                      {service.priceRange}
                    </span> */}
                  </div>
                </div>

                {/* Service Details */}
                <div className="p-8 mt-6 space-y-6">
                  <div
                    data-aos="fade-up"
                    data-aos-delay={index % 2 === 0 ? 300 : 400}
                  >
                    <div
                      className={`text-xs font-bold tracking-widest mb-3 bg-gradient-to-r ${service.gradient} bg-clip-text text-transparent`}
                    >
                      {service.category}
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-4 hover:text-[#B89433]">
                      {service.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed text-lg">
                      {service.description}
                    </p>
                  </div>

                  <div
                    className="space-y-3"
                    data-aos="fade-up"
                    data-aos-delay={index % 2 === 0 ? 350 : 450}
                  >
                    {service.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 text-gray-400 group-hover:text-gray-300 transition-colors duration-300"
                      >
                        <div
                          className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.gradient} mt-2 flex-shrink-0`}
                        ></div>
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* <div 
                                        className="flex items-center gap-3 text-gray-400 hover:text-[#b89433] transition-colors duration-300 cursor-pointer"
                                        data-aos="fade-up"
                                        data-aos-delay={index % 2 === 0 ? 400 : 500}
                                    >
                                        <span className="font-medium">LEARN MORE</span>
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                                    </div> */}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Services;
