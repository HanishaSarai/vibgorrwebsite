import { ArrowRight } from "lucide-react"
import { useState, useRef, useEffect } from "react"
import AOS from "aos"
import "aos/dist/aos.css"
import TM from "../assets/Home/TM.jpg"
import { Link } from "react-router-dom";

export default function Testim() {
  const [showTestimonials, setShowTestimonials] = useState(false)
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const titleRef = useRef(null)
  const subTitleRef = useRef(null)
  const gridRef = useRef(null)

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    })
  }, [])

  return (
    <div className="relative min-h-screen bg-white text-white font-inter overflow-hidden">
      {/* Main content with particle background */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-4 py-1 mb-20">
        {/* Header Section */}
        <section
          ref={sectionRef}
          className="text-center relative z-10 w-full py-20 flex flex-col justify-center items-center overflow-hidden"
        >
          <canvas
            ref={canvasRef}
            className="absolute inset-0 pointer-events-none z-0"
            style={{ background: "transparent" }}
          />

          <div className="relative z-10">
            <h1
              ref={titleRef}
              style={{ fontFamily: "Playfair Display, serif" }}
              className="text-5xl text-[#000000] md:text-7xl lg:text-8xl font-serif  mb-2 md:mb-4 leading-tight tracking-widest"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              TESTIMONIAL
            </h1>

            <h2
              ref={subTitleRef}
              className="text-4xl md:text-6xl lg:text-7xl font-sans font-semibold mb-6 md:mb-8 tracking-widest"
              data-aos="fade-up"
              data-aos-duration="1500"
              style={{
                background: "linear-gradient(to right,rgb(234, 133, 46),rgb(88, 57, 41),rgb(132, 115, 115))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontFamily: "Playfair Display, serif",
              }}
            >
              CREATING MEMORIES
            </h2>
          </div>
        </section>

        {/* Testimonial Section - Left/Right Layout */}
        <section
          style={{ fontFamily: "Inter, sans-serif" }}
          className="relative z-10 px-4 text-center mb-20 w-full max-w-7xl mx-auto"
        >
          <div
            ref={gridRef}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            data-aos="zoom-out-up"
            data-aos-duration="2000">
            {/* Left Side - Image */}
            <div className="relative overflow-hidden rounded-3xl shadow-2xl order-2 lg:order-1">
              <img
                src={TM || "/placeholder.svg"}
                alt="Event planning"
                className="w-full h-auto lg:h-[500px] object-cover transform hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

              {/* Image Overlay Text */}
              <div className="absolute bottom-6 left-6 text-white">
              </div>
            </div>

            {/* Right Side - Description */}
            <div className="text-left order-1 lg:order-2 space-y-6">
              {/* Section Title */}
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-6">What Our Clients Say</h3>

              {/* Testimonial Quote */}
              <blockquote className="text-gray-600 text-lg md:text-xl leading-relaxed italic border-l-4 border-[#c87c38] pl-6">
                "Working with this incredible team transformed our wedding into a magical experience that exceeded all
                our expectations. Their attention to detail, creative vision, and seamless execution made our special
                day absolutely perfect. From the initial consultation to the final dance, every moment was carefully
                crafted with love and professionalism."
              </blockquote>


              {/* View More Button */}
              <Link
                to="/testimonials"
                onClick={() => {
                  setTimeout(() => {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }, 0); 
                }}
                className="mt-8 inline-flex items-center bg-gradient-to-r from-[#C87C38] to-[#a07e7e] hover:from-[#a07e7e] hover:to-[#C87C38] text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
              >
                View More Testimonials
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

