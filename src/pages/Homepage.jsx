"use client";
import { useRef, useState, useEffect } from "react";
import axios from "axios";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaPlay } from "react-icons/fa";
import { Crown, MapPin, Eye } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";
import { Sparkles } from "lucide-react";

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Assets
// import videoSrc from "../assets/Home/vibgyor4.mp4";
import ImageRef from "../assets/Home/fashion.jpg";
import { Link } from "react-router-dom";
import Visionary from "./Visionary";
import E1 from "../assets/Home/E1.jpg";
import E2 from "../assets/Home/E2.jpg";
import E3 from "../assets/Home/E3.jpg";
import E4 from "../assets/Home/E4.webp";
import E5 from "../assets/Home/E5.jpg";
import appreciation from "../assets/Home/appreciation.jpg";
import Vivah from "./Vivah";
import Testim from "./Testim";
import UncoverSection from "./UncoverSection";
import LuxuryPortfolio from "./LuxuryPortfolio";
import { ImageGallery } from "./ImageGallery";
import HeroSection from "./HeroSection";

const FadeInStatCards = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  return (
    <section className="relative z-20 py-16 px-6 text-center">
      <div
        ref={ref}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto mt-20"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(60px)",
          transition: "opacity 1s, transform 1s",
        }}
      >
        {[
          { icon: "👥", end: 100000, label: "Happy Guests" },
          { icon: "🎭", end: 500, label: "Events Crafted" },
          { icon: "🌍", end: 50, label: "Cities Reached" },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-white bg-opacity-5 backdrop-blur-md p-8 rounded-xl border border-white border-opacity-20 text-white
                       transition-all duration-300 transform hover:scale-105"
          >
            <div className="text-4xl mb-4">{item.icon}</div>
            <h3 className="text-3xl font-extrabold bg-black inline-block px-3 py-1 rounded">
              <CountUp end={item.end} duration={2.5} separator="," />+
            </h3>
            <p className="mt-2 text-gray-300 text-lg">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const testimonials = [
  {
    quote:
      "Vibgyor Events transformed our wedding into a fairy tale beyond our wildest dreams. Every detail was executed with precision and artistry that left our guests speechless. The level of luxury and attention to detail was simply extraordinary.",
    author: "Priya & Arjun Sharma",
    position: "Luxury Wedding Clients",
    location: "Udaipur Palace Wedding",
    image:
      "https://plus.unsplash.com/premium_photo-1713720662526-ac4f14abf84b?q=80&w=716&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    video: "../assets/video/luxury-cta-bg.mp4",
    rating: 5,
    event: "Royal Palace Wedding",
    year: "2024",
    luxury: true,
    bgImage:
      "https://images.unsplash.com/flagged/photo-1572392640988-ba48d1a74457?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Wedding",
  },
  {
    quote:
      "The corporate gala they organized for our company was nothing short of spectacular. The seamless blend of professionalism and creativity created an atmosphere that impressed all our stakeholders and clients.",
    author: "Rajesh Kumar",
    position: "CEO, TechCorp Industries",
    location: "Mumbai Convention Center",
    image:
      "https://plus.unsplash.com/premium_photo-1713720662526-ac4f14abf84b?q=80&w=716&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    video: "/video/luxury-cta-bg.mp4",
    rating: 5,
    event: "Annual Corporate Gala",
    year: "2024",
    luxury: false,
    bgImage:
      "https://images.unsplash.com/flagged/photo-1572392640988-ba48d1a74457?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Corporate",
  },
  {
    quote:
      "Working with Vibgyor Events was a revelation. They didn't just organize an event; they created an experience that our guests are still talking about months later. Truly exceptional service and unmatched creativity.",
    author: "Kavya Desai",
    position: "Art Gallery Director",
    location: "Delhi Art District",
    image:
      "https://plus.unsplash.com/premium_photo-1713720662526-ac4f14abf84b?q=80&w=716&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    video: "/testimonial-3.mp4",
    rating: 5,
    event: "Contemporary Art Exhibition",
    year: "2024",
    luxury: true,
    bgImage:
      "https://images.unsplash.com/flagged/photo-1572392640988-ba48d1a74457?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Cultural",
  },
  {
    quote:
      "The attention to detail and creative vision exceeded all our expectations. Every moment was crafted with such care and precision that our celebration became a masterpiece of memories.",
    author: "Michael & Emma Chen",
    position: "Private Celebration Clients",
    location: "Goa Beach Resort",
    image:
      "https://plus.unsplash.com/premium_photo-1713720662526-ac4f14abf84b?q=80&w=716&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    video: "/video/luxury-cta-bg.mp4",
    rating: 5,
    event: "Anniversary Celebration",
    year: "2024",
    luxury: true,
    bgImage:
      "https://images.unsplash.com/flagged/photo-1572392640988-ba48d1a74457?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Private",
  },
];

// Venue Section Component with Backend Integration

const VenueSection = () => {
  const [venues, setVenues] = useState([]);
  const [error, setError] = useState(null);
  const [selectedVenue, setSelectedVenue] = useState(null);
  const [showFull, setShowFull] = useState(false);

  const fetchVenueData = async () => {
    try {
      const response = await axios.get("https://vibgyorbackend.onrender.com/api/venue");
      setVenues(response.data);
    } catch (error) {
      setError(
        "Failed to load venues. Please check your connection and try again."
      );
    }
  };

  useEffect(() => {
    fetchVenueData();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this venue?"
    );
    if (!confirmed) return;
    try {
      await axios.delete(`https://vibgyorbackend.onrender.com/api/venue/${id}`);
      fetchVenueData();
    } catch (error) {
      alert("Failed to delete venue");
    }
  };

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setSelectedVenue(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  // Lock scroll on modal open
  useEffect(() => {
    document.body.style.overflow = selectedVenue ? "hidden" : "auto";
  }, [selectedVenue]);

  if (error) {
    return (
      <div className="min-h-screen bg-[#FFFFFF] flex flex-col items-center justify-center py-8 px-4">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={fetchVenueData}
            className="bg-[#b89433] hover:bg-[#a07e7e] text-white px-6 py-2 rounded"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFFFF] flex flex-col items-center py-8 px-4">
      {/* Title and Description */}
      <div
        className="text-center mb-16 w-full max-w-4xl"
        data-aos="fade-up"
        data-aos-duration="1500"
      >
        {/* Label */}
        <div className="flex items-center justify-center mb-6">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent" />
          <span className="text-sm tracking-widest font-medium text-gray-600 mx-4 font-sans uppercase">
            Venues
          </span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent" />
        </div>

        {/* Main Heading */}
        <h1
          className="text-6xl sm:text-7xl md:text-8xl lg:text-8xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-[#C87C38] to-[#a07e7e] font-semibold mb-2 tracking-tight"
          data-aos="fade-up"
          data-aos-duration="1400"
        >
          DISTINCTIVE
        </h1>

        {/* Sub Heading */}
        <h2
          className="text-2xl sm:text-3xl md:text-4xl font-serif text-gray-700 font-light tracking-wider"
          data-aos="fade-up"
          data-aos-duration="1600"
        >
          VENUE SPACES
        </h2>

        {/* Description */}
        <p
          className="text-gray-700 mt-4 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed text-center"
          data-aos="fade-up"
          data-aos-duration="2000"
        >
          Discover luxurious and versatile venues designed to elevate every
          celebration — from intimate gatherings to <br /> grand banquets.
        </p>
      </div>

      {/* Venues Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl">
        {venues.slice(0, 6).map((venue) => (
          <div
            key={venue._id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
          >
            <div
              className="relative h-60 cursor-pointer group"
              onClick={() => {
                setSelectedVenue(venue);
                setShowFull(false);
              }}
            >
              <img
                src={`https://vibgyorbackend.onrender.com/uploads/venue/${venue.image}`}
                alt={venue.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                onError={(e) =>
                (e.target.src =
                  "https://via.placeholder.com/400x300?text=No+Image")
                }
              />
            </div>

            <div className="p-5">
              <h3 className="text-2xl font-semibold text-[#333333] mb-2 font-serif">
                {venue.title}
              </h3>
              <div className="text-sm text-gray-600 flex items-center mb-4">
                <MapPin className="w-4 h-4 mr-2 text-[#C87C38]" />
                {venue.location}
              </div>
            </div>
          </div>
        ))}

        {/* View More Button */}
        {venues.length > 6 && (
          <div className="col-span-full flex justify-center mt-4">
            <Link
              to="/venues"
              onClick={() =>
                window.scrollTo({ top: 0, behavior: "smooth" })
              }
              className="px-6 py-3 bg-gradient-to-r from-[#C87C38] to-[#a07e7e] hover:from-[#a07e7e] hover:to-[#C87C38] text-white rounded-full font-semibold transition duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              View More Venues
            </Link>
          </div>
        )}
      </div>

      {/* Venue Modal */}
      {selectedVenue && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-center items-center p-4"
          onClick={() => setSelectedVenue(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden animate-fade-in-up font-serif"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedVenue(null)}
              className="absolute top-4 right-4 z-10 bg-gradient-to-r from-[#C87C38] to-[#a07e7e] text-white hover:opacity-90 rounded-full w-10 h-10 flex items-center justify-center shadow-md transition-all"
              title="Close"
            >
              <span className="text-xl font-bold">×</span>
            </button>

            {/* Image */}
            <div className="relative h-80 sm:h-[420px] md:h-[460px]">
              <img
                src={`https://vibgyorbackend.onrender.com/uploads/venue/${selectedVenue.image}`}
                alt={selectedVenue.title}
                className="w-full h-full object-cover"
                onError={(e) =>
                (e.target.src =
                  "https://via.placeholder.com/800x400?text=No+Image")
                }
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <h2 className="text-3xl sm:text-4xl font-bold drop-shadow-lg font-playfair">
                  {selectedVenue.title}
                </h2>
                <p className="mt-2 flex items-center text-sm drop-shadow-sm font-normal">
                  <MapPin className="w-5 h-5 mr-2" />
                  {selectedVenue.location}
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="p-6 sm:p-8 bg-white relative z-10">
              <div className="mb-6">
                <h3 className="text-xl sm:text-2xl font-semibold text-[#C87C38] mb-3 font-playfair border-b-2 border-[#C87C38] inline-block pb-1">
                  About This Venue
                </h3>
                <p className="text-gray-700 text-base sm:text-lg leading-relaxed whitespace-pre-line tracking-wide font-normal">
                  {selectedVenue.description.length > 250 && !showFull
                    ? selectedVenue.description.slice(0, 250) + "..."
                    : selectedVenue.description}
                </p>
                {selectedVenue.description.length > 250 && (
                  <button
                    onClick={() => setShowFull(!showFull)}
                    className="mt-2 text-[#C87C38] font-medium hover:underline transition"
                  >
                    {showFull ? "Read Less" : "Read More"}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Creating User Panel Component
const CreatingUserPanel = () => {
  const [creatings, setCreatings] = useState([]);
  const cardsRef = useRef([]);
  const API = "https://vibgyorbackend.onrender.com/api/creating";

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await axios.get(API);
      setCreatings(res.data);
    } catch (err) {
      console.error("Failed to fetch creating data", err);
    }
  };

  return (
    <main className="py-12">
      <div className="relative z-10">
        <div className="flex items-center space-x-4 mb-4 md:mb-6 justify-center">
          <hr className="w-12 border-t border-gray-600" />
          <p className="text-md uppercase tracking-widest text-gray-600 font-semibold">
            EVENT JOURNEY
          </p>
          <hr className="w-12 border-t border-gray-600" />
        </div>
        <h1
          className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-2 md:mb-4 leading-tight tracking-widest text-center text-transparent bg-clip-text bg-gradient-to-r from-[#C87C38] to-[#a07e7e]"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          PLANNING MOMENTS
        </h1>
        {/* <h2
          className="text-4xl md:text-6xl lg:text-7xl font-sans font-semibold mb-6 md:mb-8 tracking-widest text-center"
          style={{
            background: "linear-gradient(to right, #c87c38, #b77c5d, #A07e7e)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontFamily: "Playfair Display, serif",
          }}
        >
          CREATING MEMORIES
        </h2> */}
        <p className="text-md md:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-4 text-center">
          Each creation tells a story of uncompromising excellence and artistic
          vision
        </p>
      </div>

      <section className="relative z-10 mt-20 px-4 text-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
          {creatings.map((item, index) => {
            const images = [];

            if (item.image) {
              images.push(item.image);
            }

            if (item.images) {
              if (Array.isArray(item.images)) {
                images.push(...item.images);
              } else if (typeof item.images === "string") {
                images.push(item.images);
              }
            }

            if (images.length === 0) {
              images.push("");
            }

            const defaultImage = images[0];
            const hoverImage = images.length > 1 ? images[1] : images[0];

            return (
              <div
                key={item._id}
                className="relative group overflow-hidden shadow-2xl bg-gradient-to-br from-[#232526] to-[#414345] flex flex-col justify-end p-8 h-96 w-full transition-all duration-300 hover:scale-105 hover:shadow-gold"
              >
                <Link to={`/creating/${item._id}`}>
                  {/* Default Image - fades out on hover */}
                  <img
                    src={`https://vibgyorbackend.onrender.com/uploads/creating/${defaultImage}`}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-0 transition-opacity duration-700 z-0"
                    onError={(e) => {
                      e.target.src = "/placeholder.svg?height=384&width=400";
                    }}
                  />

                  {/* Hover Image - fades in on hover */}
                  <img
                    src={`https://vibgyorbackend.onrender.com/uploads/creating/${hoverImage}`}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-60 transition-opacity duration-700 z-0"
                    onError={(e) => {
                      e.target.src = "/placeholder.svg?height=384&width=400";
                    }}
                  />

                  {/* Title overlay (visible when not hovered) */}
                  <div className="relative z-20 text-left w-full mt-auto transition-opacity duration-500 group-hover:opacity-0">
                    <h4 className="text-4xl font-bold text-white mb-2 font-['Playfair_Display',serif] tracking-wide">
                      {item.title}
                    </h4>

                  </div>
                </Link>
                {/* View More Button Overlay (appears on hover at bottom-left) */}
                <div className="absolute bottom-0 left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-30 p-8">
                  <Link
                    to={`/creating/${item._id}`}
                    className="px-6 py-3 text-white font-bold rounded-full flex items-center space-x-2 transition-colors duration-300"
                  >
                    <span>View More</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      stroke="currentColor"
                      className="w-5 h-5 ml-1"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
};

const Homepage = () => {
  const cardRefs = useRef([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying] = useState(true);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  // Philosophy section refs
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const headingRef = useRef(null);
  const subheadingRef = useRef(null);
  const paragraphsRef = useRef([]);
  const clientSectionRef = useRef(null);
  const discoverButtonRef = useRef(null);
  const canvasRef = useRef(null);
  const titleRef = useRef(null);
  const subTitleRef = useRef(null);
  const paragraphRef = useRef(null);
  const cardsRef = useRef([]);
  const gridRef = useRef(null);
  const videoRef = useRef(null);
  const contentRef = useRef(null);
  const testimonialRef = useRef(null);
  const [showFilm, setShowFilm] = useState(false);

  const addToParagraphsRef = (el) => {
    if (el && !paragraphsRef.current.includes(el)) {
      paragraphsRef.current.push(el);
    }
  };

  const clientNumbers = [1, 2, 3, 4, 5];

  // Hamper data and scroll logic
  const [isScrolling, setIsScrolling] = useState(false);
  const [allImagesViewed, setAllImagesViewed] = useState(false);
  const containerRef = useRef(null);
  const lastScrollTime = useRef(0);

  const hamperData = [
    {
      id: 1,
      image: E1,
      title: "Premium Corporate Hamper",
      description:
        "Luxury gift hamper with premium items for corporate events.",
    },
    {
      id: 2,
      image: E2,
      title: "Wedding Celebration Hamper",
      description: "Elegant hamper collection for wedding ceremonies.",
    },
    {
      id: 3,
      image: E3,
      title: "Festival Special Hamper",
      description: "Festive collection with traditional and modern items.",
    },
    {
      id: 4,
      image: E4,
      title: "Bridal Hamper",
      description: "Special bridal hamper with personalized touches.",
    },
    {
      id: 5,
      image: E5,
      title: "Executive Business Hamper",
      description: "Professional hamper for business meetings.",
    },
  ];

  // GSAP animations
  useEffect(() => {
    AOS.init({
      duration: 1200,
      offset: 100,
      once: true,
      easing: "ease-out",
    });

    // Only run GSAP animations on client side
    if (typeof window !== "undefined") {
      const ctx = gsap.context(() => {
        const title = sectionRef.current?.querySelector(".spectrum-title");
        if (title) {
          gsap.fromTo(
            title,
            {
              opacity: 0,
              y: 200,
              rotationX: 45,
              scale: 0.7,
              filter: "blur(20px)",
            },
            {
              opacity: 1,
              y: 0,
              rotationX: 0,
              scale: 1,
              filter: "blur(0px)",
              duration: 2.5,
              ease: "power4.out",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 70%",
                toggleActions: "play none none reset",
              },
            }
          );
        }

        cardRefs.current.forEach((card, index) => {
          if (card) {
            gsap.fromTo(
              card,
              {
                opacity: 0,
                y: 150,
                scale: 0.7,
                rotationY: 90,
                rotationX: 45,
                z: -200,
              },
              {
                opacity: 1,
                y: 0,
                scale: 1,
                rotationY: 0,
                rotationX: 0,
                z: 0,
                duration: 2,
                ease: "back.out(1.5)",
                scrollTrigger: {
                  trigger: card,
                  start: "top bottom",
                  toggleActions: "play none none reset",
                },
                delay: index * 0.2,
              }
            );
          }
        });
      }, sectionRef);

      return () => ctx.revert();
    }
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  // Hamper scroll effects
  useEffect(() => {
    const handleWheel = (e) => {
      const now = Date.now();
      if (now - lastScrollTime.current < 800 || isScrolling) return;
      lastScrollTime.current = now;
      setIsScrolling(true);

      if (e.deltaY > 0) {
        if (!allImagesViewed) {
          e.preventDefault();
          const newIndex = currentIndex + 1;
          if (newIndex < hamperData.length) {
            setCurrentIndex(newIndex);
            if (newIndex === hamperData.length - 1) {
              setAllImagesViewed(true);
            }
          }
        }
      } else {
        e.preventDefault();
        if (allImagesViewed) {
          setAllImagesViewed(false);
          setCurrentIndex(hamperData.length - 1);
        } else if (currentIndex > 0) {
          setCurrentIndex((prev) => prev - 1);
        }
      }
      setTimeout(() => setIsScrolling(false), 800);
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("wheel", handleWheel, { passive: false });
    }
    return () => {
      if (container) {
        container.removeEventListener("wheel", handleWheel);
      }
    };
  }, [isScrolling, currentIndex, hamperData.length, allImagesViewed]);

  return (
    <>
      {/* Hero section */}
      <section className="relative w-full h-screen overflow-hidden font-inter xs:min-w-0 xs:px-2 sm:px-4 md:px-8">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
        >
          <source src="https://vibgyorbackend.onrender.com/assets/vibgyor4-CBo-m9CH.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <div className="absolute top-0 left-0 w-full h-full bg-black/20 z-20"></div>

        <div className="relative z-20 flex flex-col items-center justify-center h-full text-center text-white px-4 xs:px-2 sm:px-4 md:px-8">
          <h1
            className="font-playfair font-light tracking-tight leading-none flex gap-2 justify-center
            text-[2.5rem] xs:text-[2.5rem] sm:text-[4rem] md:text-[8rem] lg:text-[12.5rem] xl:text-[15rem]
            xs:gap-1 sm:gap-2"
          >
            {["V", "I", "B", "G", "Y", "O", "R"].map((char, idx) => (
              <span
                key={idx}
                data-aos="fade-up"
                data-aos-delay={idx * 150}
                className="inline-block"
              >
                {char}
              </span>
            ))}
          </h1>

          <div
            className="font-inter font-[200] tracking-wide text-white mt-8
            xs:text-lg xs:mt-4
            sm:text-2xl sm:mt-6
            md:text-3xl md:mt-8
            lg:text-[3rem] lg:mt-10"
          >
            <h2>Welcome to V.E.C</h2>
            <h3 className="mt-6">Vibgyor Events and Concepts</h3>
          </div>

          <div className="mt-12 flex flex-col md:flex-row gap-6 items-center xs:mt-4 xs:gap-2 sm:mt-6 sm:gap-4">
            <Link to={"about"}>
              <button
                className="backdrop-blur-lg bg-white/10 text-white rounded-sm font-light uppercase shadow-md border border-white
                  px-4 py-2 text-xs
                  sm:px-6 sm:py-3 sm:text-sm
                  md:px-8 md:py-4 md:text-base
                  lg:px-12 lg:py-5 lg:text-lg
                  tracking-[0.2em]
                  hover:bg-gradient-to-r from-[#C87C38] to-[#a07e7e] transform transition-transform hover:scale-105 duration-200"
                data-aos="flip-left"
                data-aos-delay="1000"
                data-aos-duration="1000"
              >
                EXPLORE COLLECTION
              </button>
            </Link>

            <button
              onClick={() => {
                setShowFilm(true);
                if (videoRef.current) {
                  videoRef.current.muted = false;
                  videoRef.current.play();
                }
              }}
              className="flex items-center gap-3 border border-white rounded-sm font-light uppercase text-white
                px-4 py-2 text-xs
                sm:px-6 sm:py-3 sm:text-sm
                md:px-8 md:py-4 md:text-base
                lg:px-10 lg:py-5 lg:text-lg
                tracking-[0.2em]
                hover:bg-white hover:text-black transform hover:scale-105 transition-transform duration-300"
              data-aos="flip-left"
              data-aos-delay="1000"
              data-aos-duration="1500"
            >
              <FaPlay size={14} />
              WATCH FILM
            </button>

            {showFilm && (
              <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[100]">
                <div className="relative bg-black rounded-lg overflow-hidden shadow-2xl w-[90%] sm:w-[600px] h-[340px] sm:h-[360px]">
                  <video
                    ref={videoRef}
                    className="w-full h-full object-cover"
                    autoPlay
                    muted={false}
                    controls
                  >
                    <source src={videoSrc} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                  <button
                    onClick={() => {
                      setShowFilm(false);
                      if (videoRef.current) {
                        videoRef.current.pause();
                        videoRef.current.currentTime = 0;
                      }
                    }}
                    className="absolute top-2 right-2 text-white bg-black/60 hover:bg-black/80 rounded-full text-xl px-2"
                  >
                    &times;
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>



      {/* Philosophy section */}
      <div
        ref={sectionRef}
        className="relative bg-[#FFFFFF] text-gray-900 py-32 px-6 overflow-hidden"
        data-aos="fade-up"
      >
        <div className="absolute top-1/4 -left-40 w-96 h-96 animate-pulse-slow" />
        <div className="absolute bottom-1/4 -right-40 w-80 h-80 bg-gradient-to-br from-[#8A2BE2]/15 to-[#FFD700]/15 rounded-full blur-3xl opacity-50 animate-float" />

        <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center z-10">
          <div className="w-full lg:-ml-12 px-[-2px]">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-0.5 w-full max-w-[100px] bg-[#b89433]"></div>
              <p
                ref={subheadingRef}
                className="text-[#b89433] tracking-[0.3em] text-md font-semibold uppercase"
              >
                Our Philosophy
              </p>
            </div>

            <h2
              ref={headingRef}
              className="text-5xl md:text-8xl font-playfair tracking-tight leading-tight mb-10"
            >
              <span className="block text-black">CRAFTING</span>
              <span className="block bg-gradient-to-r from-[#C87C38] to-[#a07e7e] text-transparent bg-clip-text">
                PERFECTION
              </span>
            </h2>

            <p
              ref={addToParagraphsRef}
              className="text-xl leading-relaxed max-w-2xl text-black/85 mb-6 font-inter"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              At Vibgyor Events, we don't merely organize gatherings—we
              architect experiences that transcend the boundaries of imagination
              and reality.
            </p>
            <p
              ref={addToParagraphsRef}
              className="text-base leading-relaxed max-w-2xl text-black/70 mb-6 font-inter"
              data-aos="fade-up"
              data-aos-duration="2000"
            >
              Each celebration becomes a masterpiece, meticulously crafted with
              the precision of a Swiss timepiece and the artistry of a
              Renaissance painting. Our philosophy centers on the belief that
              luxury lies not in excess, but in the perfect harmony of every
              detail.
            </p>
            <p
              ref={addToParagraphsRef}
              className="text-base leading-relaxed max-w-2xl text-black/70 mb-6 font-inter"
              data-aos="fade-up"
              data-aos-duration="2500"
            >
              From intimate soirées to grand spectacles, we orchestrate moments
              that resonate through time, creating legacies that span
              generations. Your vision becomes our obsession, your dreams our
              blueprint for excellence.
            </p>

            <div
              ref={clientSectionRef}
              className="flex flex-col md:flex-row items-center justify-center lg:justify-start gap-6 mb-12"
            >
              <div
                className="flex -space-x-3"
                data-aos="fade-up"
                data-aos-delay="500"
              >
                {clientNumbers.map((num) => (
                  <div
                    key={num}
                    className="w-12 h-12 rounded-full bg-gradient-to-r from-[#C87C38] to-[#a07e7e] flex items-center justify-center text-white font-semibold text-lg border-2 border-white shadow-lg hover:scale-110 transition-transform duration-300 font-inter"
                  >
                    {num}
                  </div>
                ))}
              </div>

              <div
                className="text-center md:text-left mt-6 md:mt-0 md:ml-6"
                data-aos="fade-up"
                data-aos-delay="500"
              >
                <p className="text-gray-900 font-semibold text-md tracking-wide font-inter">
                  TRUSTED BY 500+ DISCERNING CLIENTS
                </p>
                <p className="text-gray-600 text-sm uppercase tracking-wide font-inter">
                  EXCELLENCE IN EVERY DETAIL
                </p>
              </div>
            </div>

            <div
              ref={discoverButtonRef}
              className="mt-8 flex justify-center lg:justify-start"
            >
              <Link to={"/testimonials"}>
                <button
                  className="relative px-8 py-4 bg-black text-white uppercase tracking-widest text-sm font-medium border border-transparent hover:border-[#6A1B9A] bg-gradient-to-r from-[#C87C38] to-[#a07e7e] transition-all duration-300 group overflow-hidden font-inter"
                  data-aos="fade-up"
                  data-aos-delay="300"
                >
                  <span className="relative z-10">DISCOVER OUR LEGACY</span>
                  <span className="absolute inset-0 bg-gradient-to-r from-[#C87C38] to-[#a07e7e] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                </button>
              </Link>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="relative group">
              <img
                ref={imageRef}
                src={ImageRef || "/placeholder.svg"}
                alt="Crafting Perfection at Vibgyor Events"
                className="shadow-2xl w-full h-[780px] object-cover transform transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              <div className="absolute -bottom-6 -right-5 bg-gradient-to-r from-[#C87C38] to-[#a07e7e] w-24 h-24 rounded-full flex items-center justify-center text-white font-bold text-xs transform rotate-12 shadow-lg z-20 text-center leading-tight">
                LUXURY
                <br />
                EVENTS
              </div>
            </div>
          </div>
        </div>
      </div>

      <HeroSection />

      <Visionary />

      {/* Replace the old Portfolio section with your new CreatingUserPanel */}
      <CreatingUserPanel />

      {/* Venue Section with Backend Integration */}
      <VenueSection />



      {/* Video section */}
      <div className="relative min-h-screen overflow-hidden bg-black text-white font-inter">
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover z-0"
          src="src/assets/Home/reunion.mp4"
          autoPlay
          loop
          muted
          playsInline
        />

        <div className="absolute inset-0 w-full h-full bg-black opacity-70 z-[1] bg-gradient-to-t from-black/80 to-transparent" />

        <canvas
          ref={canvasRef}
          className="fixed inset-0 pointer-events-none z-10"
          style={{ background: "transparent" }}
        />

        <UncoverSection />
      </div>

      {/* Hamper section */}
      {/* <div className="w-full">
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[#FFFFFF]"></div>
          <div className="relative max-w-7xl mx-auto px-6 py-16">
            <div className="text-center mb-16">
              <h1 className="text-6xl md:text-7xl lg:text-8xl tracking-tight mb-8">
                <span className="bg-gradient-to-r from-[#C87C38] to-[#a07e7e] font-serif text-[128px] bg-clip-text text-transparent">
                  HAMPERS
                </span>
              </h1>
              <p
                className="text-3xl md:text-4xl text-gray-900 max-w-4xl mx-auto leading-relaxed tracking-wide italic"
                style={{
                  fontFamily: "'Dancing Script', cursive",
                  textShadow: "1px 1px 2px rgba(0,0,0,0.2)",
                }}
              >
                "Are iski kya jarut thi but <br /> In real we desperate to see
                what's in it"
              </p>
            </div>
          </div>
        </div>

        <div
          ref={containerRef}
          className={`h-screen w-full relative bg-black ${allImagesViewed ? "overflow-hidden" : "overflow-hidden"
            }`}
        >
          <div className="relative h-full w-full">
            {hamperData.map((hamper, index) => (
              <div
                key={hamper.id}
                className={`absolute inset-0 transition-all duration-1000 ease-in-out transform group cursor-pointer ${index === currentIndex
                  ? "opacity-100 scale-100 z-10"
                  : index ===
                    (currentIndex - 1 + hamperData.length) % hamperData.length
                    ? "opacity-0 scale-95 -translate-x-full z-0"
                    : index === (currentIndex + 1) % hamperData.length
                      ? "opacity-0 scale-95 translate-x-full z-0"
                      : "opacity-0 scale-90 z-0"
                  }`}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('${hamper.image}')`,
                    filter: "brightness(0.9)",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/40" />
                <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                  <div className="text-white text-center px-8 max-w-4xl transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                    <h2
                      className="text-5xl md:text-7xl font-bold mb-8 tracking-wide"
                      style={{ color: "#B89433" }}
                    >
                      {hamper.title}
                    </h2>
                    <p className="text-xl md:text-2xl leading-relaxed opacity-90 font-light">
                      {hamper.description}
                    </p>
                    <Link
                      to="/hamperdetail"
                      onClick={() =>
                        window.scrollTo({ top: 0, behavior: "smooth" })
                      }
                      className="inline-block bg-[#B89433] hover:bg-[#a27d2a] text-black font-medium mt-5 px-6 py-3 rounded-lg shadow-md transition-colors duration-300"
                    >
                      View More
                    </Link>
                  </div>
                </div>
                <div className="absolute bottom-12 left-12 text-white z-20">
                  <h3 className="text-3xl md:text-4xl font-bold tracking-wide mb-2">
                    {hamper.title}
                  </h3>
                  <div
                    className="w-20 h-1"
                    style={{ backgroundColor: "#B89433" }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex space-x-4 z-30">
            {hamperData.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  if (!isScrolling) {
                    setIsScrolling(true);
                    setCurrentIndex(index);
                    if (index === hamperData.length - 1)
                      setAllImagesViewed(true);
                    else setAllImagesViewed(false);
                    setTimeout(() => setIsScrolling(false), 800);
                  }
                }}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentIndex
                  ? "w-12 opacity-100"
                  : "opacity-50 hover:opacity-80"
                  }`}
                style={{ backgroundColor: "#B89433" }}
              />
            ))}
          </div>

          {!allImagesViewed && (
            <div className="absolute right-8 top-1/2 transform -translate-y-1/2 z-30">
              <div className="flex flex-col items-center space-y-4 text-white opacity-60">
                <div className="text-sm tracking-widest transform rotate-90 origin-center whitespace-nowrap">
                  SCROLL
                </div>
                <div className="w-px h-16 bg-white opacity-40" />
                <div
                  className="w-2 h-2 rounded-full animate-bounce"
                  style={{ backgroundColor: "#B89433" }}
                />
              </div>
            </div>
          )}

          <div className="absolute top-12 left-12 z-30">
            <h1 className="text-2xl md:text-3xl font-bold text-white tracking-wider">
              PREMIUM <span style={{ color: "#B89433" }}>HAMPERS</span>
            </h1>
          </div>
        </div>
      </div> */}

      <section className="relative bg-gradient-to-br from-[#fff8f0] to-[#f9f3ec] py-16 px-4 overflow-hidden">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#C87C38] font-serif mb-6 relative inline-block">
            Curated Wedding Hampers
            <Sparkles className="inline-block ml-2 w-8 h-8 text-[#c4a76c]" />
          </h2>
          <p className="text-lg text-[#5c5c5c] max-w-3xl mx-auto mb-10 leading-relaxed">
            Dive into our bespoke collection of luxury wedding hampers—specially crafted to express elegance, tradition, and personalized charm. Whether it's for your guests or loved ones, every hamper tells a story of celebration and class.
          </p>

          <Link
            to="/luxury-portfolio"
            className="inline-block px-8 py-4 bg-gradient-to-r from-[#C87C38] to-[#a07e7e] hover:from-[#a07e7e] hover:to-[#C87C38] text-white text-lg font-semibold rounded-full shadow-lg transition-all duration-300 hover:scale-105"
          >
            Unwrap Elegance
          </Link>
        </div>
      </section>

      {/* <LuxuryPortfolio /> */}

      <ImageGallery />
      <Vivah />


      <Testim />

      {/* Creative Appreciation Section */}
      <section
        className="relative w-full min-h-[500px] bg-cover bg-center bg-no-repeat overflow-hidden"
        style={{
          backgroundImage: `url(${appreciation})`,
        }}
        data-aos="fade-up"
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#C87C38]/20 via-transparent to-[#b89433]/20"></div>

        <div className="absolute top-10 left-10 w-4 h-4 bg-[#b89433] rounded-full animate-pulse opacity-60"></div>
        <div className="absolute top-20 right-20 w-6 h-6 border-2 border-[#b89433] rounded-full animate-spin-slow opacity-40"></div>
        <div className="absolute bottom-20 left-1/4 w-3 h-3 bg-[#C87C38] rounded-full animate-bounce opacity-70"></div>
        <div className="absolute bottom-10 right-1/3 w-5 h-5 border border-[#b89433] rotate-45 animate-pulse opacity-50"></div>

        <div className="relative z-10 flex items-center justify-center min-h-[500px] px-6 py-16">
          <div className="max-w-5xl mx-auto text-center">


            <div className="flex flex-wrap items-center justify-center gap-4 text-center mb-8 md:mb-12 px-4">
              <div className="h-1 w-12 sm:w-16 bg-gradient-to-r from-[#C87C38] to-[#a07e7e] rounded-full"></div>

              <h2 className="text-[2.2rem] sm:text-[3rem] md:text-[4.5rem] lg:text-[5.5rem] font-bold text-white uppercase tracking-[0.15em] font-['Playfair_Display',serif] drop-shadow-lg">
                Appreciation
              </h2>

              <div className="h-1 w-12 sm:w-16 bg-gradient-to-r from-[#C87C38] to-[#a07e7e] rounded-full"></div>
            </div>

            <div className="relative backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-8 md:p-12 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-r from-[#C87C38]/10 to-[#b89433]/10 rounded-2xl"></div>

              <div className="relative z-10">
                <p className="text-xl md:text-2xl text-white leading-relaxed font-['Georgia',serif] italic drop-shadow-md">
                  <span className="not-italic font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#C87C38] to-[#C87C38] drop-shadow-lg">
                    Vibgyor
                  </span>{" "}
                  will never fail to astonish you — every time, making you think
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C87C38] to-[#C87C38] font-semibold">
                    {" "}
                    "Wow, we didn't expect this to be so huge and detailed!"
                  </span>
                  It's your appreciation, your words, your smiles that fuel us.
                  We treasure your lovely faces and keep them forever in our
                  hearts — as our true rewards.
                </p>
              </div>

              <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-[#b89433] rounded-tl-lg"></div>
              <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-[#b89433] rounded-tr-lg"></div>
              <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-[#b89433] rounded-bl-lg"></div>
              <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-[#b89433] rounded-br-lg"></div>
            </div>

            <div className="mt-8 flex items-center justify-center">
              <div className="h-px w-24 bg-gradient-to-r from-transparent via-[#b89433] to-transparent"></div>
              <span className="mx-4 mt-5 text-white text-md uppercase tracking-widest font-semibold">
                With Gratitude
              </span>
              <div className="h-px w-24 bg-gradient-to-r from-transparent via-[#b89433] to-transparent"></div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/20 to-transparent"></div>
      </section>
    </>
  );
};

// Step Components
function Step1({ formData, handleChange, nextStep }) {
  return (
    <>
      <h3 className="text-xl font-semibold font-serif mb-4 text-left">
        Step 1: Personal Info
      </h3>
      <input
        name="fullName"
        placeholder="Full Name"
        value={formData.fullName}
        onChange={handleChange}
        className="mb-4 p-2 w-full rounded text-black"
      />
      <input
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        className="mb-4 p-2 w-full rounded text-black"
      />
      <input
        name="phone"
        placeholder="Phone Number"
        value={formData.phone}
        onChange={handleChange}
        className="mb-6 p-2 w-full rounded text-black"
      />
      <button
        onClick={nextStep}
        className="bg-gradient-to-r from-[#C87C38] to-[#a07e7e] px-6 py-2 rounded text-white"
      >
        Next
      </button>
    </>
  );
}

function Step2({ formData, handleChange, nextStep, prevStep }) {
  return (
    <>
      <h3 className="text-xl font-semibold font-serif mb-4 text-left">
        Step 2: Event Info
      </h3>
      <input
        name="eventType"
        placeholder="Event Type"
        value={formData.eventType}
        onChange={handleChange}
        className="mb-4 p-2 w-full rounded text-black"
      />
      <input
        name="eventDate"
        type="date"
        value={formData.eventDate}
        onChange={handleChange}
        className="mb-4 p-2 w-full rounded text-black"
      />
      <input
        name="guestCount"
        placeholder="Guest Count"
        value={formData.guestCount}
        onChange={handleChange}
        className="mb-4 p-2 w-full rounded text-black"
      />
      <input
        name="budget"
        placeholder="Budget"
        value={formData.budget}
        onChange={handleChange}
        className="mb-4 p-2 w-full rounded text-black"
      />
      <input
        name="location"
        placeholder="Location"
        value={formData.location}
        onChange={handleChange}
        className="mb-6 p-2 w-full rounded text-black"
      />
      <div className="flex gap-4">
        <button
          onClick={prevStep}
          className="bg-gray-600 px-6 py-2 rounded text-white"
        >
          Back
        </button>
        <button
          onClick={nextStep}
          className="bg-gradient-to-r from-[#C87C38] to-[#a07e7e] px-6 py-2 rounded text-white"
        >
          Next
        </button>
      </div>
    </>
  );
}

function Step3({ formData, handleChange, prevStep, handleSubmit }) {
  return (
    <>
      <h3 className="text-xl font-semibold font-serif mb-4 text-left">
        Step 3: Vision
      </h3>
      <textarea
        name="vision"
        placeholder="Tell us about your vision..."
        value={formData.vision}
        onChange={handleChange}
        className="mb-6 p-2 w-full h-32 rounded text-black"
      />
      <div className="flex gap-4">
        <button
          onClick={prevStep}
          className="bg-gray-600 px-6 py-2 rounded text-white"
        >
          Back
        </button>
        <button
          onClick={handleSubmit}
          className="bg-gradient-to-r from-[#C87C38] to-[#a07e7e] px-6 py-2 rounded text-white"
        >
          Submit
        </button>
      </div>
    </>
  );
}

export default Homepage;
