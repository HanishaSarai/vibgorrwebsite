"use client"
import { useRef } from "react"
import { Crown } from "lucide-react"
import "aos/dist/aos.css"
import { useInView } from "react-intersection-observer"
import CountUp from "react-countup"
import { Link } from "react-router-dom"
// import v1 from '../assets/Home/reunion.mp4'

const FadeInStatCards = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section className="relative text-center">
      <div
        ref={ref}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto mt-20"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(60px)",
          transition: "opacity 1s, transform 2s",
        }}
      >
        {[
          { icon: "🤗", end: 10000, label: "Happy Guests" },
          { icon: "🎉", end: 500, label: "Events Crafted" },
          { icon: "🌍", end: 50, label: "Cities Reached" },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-white bg-opacity-5 backdrop-blur-md p-8 rounded-xl border border-white border-opacity-20 text-white transition-all duration-300 transform hover:scale-105"
          >
            <div className="text-4xl mb-5">{item.icon}</div>
            <h3 className="text-3xl font-extrabold inline-block px-3 py-1 rounded">
              {inView ? <CountUp end={item.end} duration={5} separator="," start={0} /> : "0"}+
            </h3>
            <p className="mt-2 text-gray-300 text-lg">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

const UncoverSection = () => {
  const videoRef = useRef(null)
  const contentRef = useRef(null)
  const canvasRef = useRef(null)

  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white font-inter">
      {/* <video  
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover z-0"
        src={v1}
        autoPlay
        loop
        muted
        playsInline
      /> */}

      <div className="absolute inset-0 w-full h-full bg-black opacity-0 z-[1] bg-gradient-to-t from-black/80 to-transparent" />

      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-10"
        style={{ background: "transparent" }}
      />

      <div
        ref={contentRef}
        className="relative z-20 flex flex-col justify-center items-center text-center px-6 pt-10 sm:pt-12 md:pt-14 pb-16 sm:pb-20 md:pb-24 min-h-screen"
      >
        <div className="relative mb-10">
          <div className="w-[85px] h-[85px] rounded-full bg-gradient-to-r from-[#C87C38] to-[#a07e7e] flex items-center justify-center mx-auto shadow-xl animate-pulse-slow">
            <Crown className="w-[30px] h-[30px]" />
          </div>

          <div className="absolute top-0 -left-6 text-yellow-300 text-xl animate-bounce">💎</div>
          <div className="absolute top-0 left-full text-purple-300 text-lg floating-element">✨</div>
          <div className="absolute top-10 right-full text-white text-sm animate-spin">⭐</div>
        </div>

        <h1
          className="text-[3.3rem] sm:text-[4.8rem] md:text-[5.5rem] font-extrabold leading-[1.15] font-playfair"
          data-aos="fade-up"
          data-duration="1000"
        >
          UNCOVER YOUR <br />
          <span className="bg-gradient-to-r from-[#C87C38] to-[#a07e7e] text-transparent bg-clip-text">Next</span>
        </h1>

        <p className="text-gray-300 text-lg mt-9 md:text-xl max-w-5xl font-inter">
          Step into a world where every moment is crafted with precision, every detail tells a story, and every
          experience becomes a cherished memory that transcends time and creates lasting legacies.
        </p>

        <div className="flex flex-col md:flex-row justify-center items-center">
          <Link to={"/book"}>
            <button className="px-8 py-3 mt-12 rounded-full bg-gradient-to-r from-[#C87C38] to-[#a07e7e] font-semibold text-lg shadow-md transition-all duration-300 hover:bg-gray-200 hover:scale-105 btn-shadow focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 font-inter">
              ✨ BOOK EVENT
            </button>
          </Link>
        </div>

        <FadeInStatCards />
      </div>
    </div>
  )
}

export default UncoverSection
