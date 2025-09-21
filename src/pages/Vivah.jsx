import React, { useState, useEffect } from "react";
import AOS from "aos"; // Import AOS
import "aos/dist/aos.css"; // Import AOS CSS
import {
    Heart,
    Calendar,
    MapPin,
    Clock,
    Users,
    Gift,
    Camera,
    Music,
    Utensils,
    Phone,
    Mail,
    Star,
    Sparkles,
} from "lucide-react";
import { TbCalendarHeart } from "react-icons/tb";
import section1 from "../assets/section1.jpg";
import eng1 from "../assets/v1(1).jpg";
import eng2 from "../assets/v1(2).jpg";
import mehndi1 from "../assets/v2(1).jpg";
import mehndi2 from "../assets/v2(2).jpg";
import haldi1 from "../assets/v3(1).jpg";
import haldi2 from "../assets/v3(2).jpg";
import dance1 from "../assets/v4(1).jpg";
import dance2 from "../assets/v4(2).jpg";
import wedding1 from "../assets/v5(1).jpg";
import wedding2 from "../assets/v5(2).jpg";
import rec1 from "../assets/v6(1).jpg";
import rec2 from "../assets/v6(2).jpg";
import sec1 from "../assets/v7(1).jpg";
import sec2 from "../assets/v7(2).jpg";
import section3 from "../assets/section3.jpg";
import section4 from "../assets/section4.jpg";
// import background from '../assets/background.jpg';
import { Link } from "react-router-dom";

function Vivah() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
        AOS.init({
            duration: 1000, // Animation duration
            once: true, // Whether animation should happen only once - default
            easing: "ease-out-cubic", // Easing function
        });
        AOS.refresh(); // Recalculate positions on component mount
    }, []);
    const imageItems = [
        {
            title: "Nourishment and Prosperity",
            description: [
                "The groom says: With this first step, we promise to provide for each other and our family. I will earn and share food and necessities.",
                "The bride replies: I promise to support you and take care of the household and family.",
            ],
            image1: eng1,
            image2: eng2,
        },
        {
            title: "Strength and Support",
            description: [
                "The groom says: “With this second step, we promise to grow together in strength – physical, mental, and spiritual.”",
                "The bride replies: “I will stand by your side in all times – joy and sorrow, success and failure.”",
            ],
            image1: mehndi1,
            image2: mehndi2,
        },
        {
            title: "Wealth and Prosperity",
            description: [
                "The groom says: “With this third step, let us promise to earn a righteous living and share our happiness and sorrows.”",
                "The bride replies: “I promise to stay devoted and always walk on the path of honesty and love with you.”",
            ],
            image1: haldi1,
            image2: haldi2,
        },
        {
            title: "Love and Respect",
            description: [
                "The groom says: “With this fourth step, let us build love, trust, and respect for each other.”",
                "The bride replies: “I will cherish and respect you throughout our journey together.”",
            ],
            image1: dance1,
            image2: dance2,
        },
        {
            title: "Children and Family",
            description: [
                "The groom says: “With this fifth step, let us pray for noble and healthy children, and their happiness.”",
                "The bride replies: “I promise to raise them with love, care, and strong values.”",
            ],
            image1: wedding1,
            image2: wedding2,
        },
        {
            title: "Health and Harmony",
            description: [
                "The groom says: “With this sixth step, let us promise to live a healthy, long, and peaceful life together.”",
                "The bride replies: “I will walk beside you through all stages of life, with joy and contentment.”",
            ],
            image1: rec1,
            image2: rec2,
        },
        {
            title: "Lifelong Loyalty",
            description: [
                "The groom says: “With this final step, let us become lifelong friends, soulmates, and remain loyal forever.”",
                "The bride replies: “I promise to remain devoted to you, today and always – in this life and beyond.”",
            ],
            image1: sec1,
            image2: sec2,
        },
    ];

    return (
        <div className="min-h-screen">



            {/* Section 2: 7 Vows - 7 Dreams - 7 Colors */}
            <section className="py-16 md:py-24 px-4 sm:px-8 bg-gradient-to-b from-[#faf6f2] to-white">
                <div className="max-w-6xl mx-auto">
                    {/* Header Section */}
                    <div className="text-center mb-16 md:mb-20" data-aos="fade-up">
                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-[#c87c38] to-[#b89433] mb-6">
                            The Seven Sacred Promises
                        </h1>

                        <div
                            className="w-32 h-1 bg-gradient-to-r from-[#c87c38] to-[#b89433] mx-auto mb-8"
                            data-aos="zoom-in"
                            data-aos-delay="200"
                        ></div>

                        <p
                            className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto font-light leading-relaxed"
                            data-aos="fade-up"
                            data-aos-delay="400"
                        >
                            Two souls united through{" "}
                            <span className="font-medium text-[#c87c38]">
                                seven sacred vows
                            </span>
                            , forging an eternal bond blessed by the divine
                        </p>
                    </div>

                    {/* Cards Grid - Centered when less than 4 items */}
                    <div className="flex flex-wrap justify-center gap-8 px-4">
                        {imageItems.map((item, index) => (
                            <div
                                key={index}
                                className={`group relative ${imageItems.length % 4 === 3 && index >= imageItems.length - 3
                                    ? "sm:mx-auto lg:mx-0"
                                    : ""
                                    }`}
                                data-aos="fade-up"
                                data-aos-delay={index * 100}
                                style={{
                                    width: "calc(25% - 24px)",
                                    minWidth: "250px",
                                    maxWidth: "280px",
                                }}
                            >
                                {/* Image Container */}
                                <div className="relative overflow-hidden rounded-2xl shadow-lg h-80">
                                    <img
                                        src={item.image1}
                                        alt={item.title}
                                        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
                                    />
                                    <img
                                        src={item.image2}
                                        alt={item.title}
                                        className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                    />

                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>

                                    {/* Title */}
                                    <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
                                        <h3 className="text-xl font-serif text-white group-hover:text-[#f8d8b0] transition-colors">
                                            {item.title}
                                        </h3>
                                    </div>
                                </div>

                                {/* Number Badge */}
                                <div className="absolute -top-4 -right-4 w-10 h-10 flex items-center justify-center bg-[#c87c38] text-white font-serif text-lg rounded-full shadow-md">
                                    {index + 1}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* View More Button - Now properly visible */}
                    <div
                        className="text-center mt-16"
                        data-aos="fade-up"
                        data-aos-delay="200"
                    >
                        <Link
                            to="/promises"
                            className="inline-flex items-center px-8 py-3 bg-[#c87c38] hover:bg-[#b56d2d] text-white font-medium rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
                        >
                            View More Vows
                            <svg
                                className="w-4 h-4 ml-2"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M9 5l7 7-7 7"
                                ></path>
                            </svg>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Marquee (VIBGYOR) - Centered Version */}
            {/* <div className="flex justify-center mb-10" data-aos="fade-right">
                <div className="bg-[#76685a] backdrop-blur-sm rounded-full py-3 px-6 overflow-hidden border-2 border-[#c87c38]/30 shadow-lg inline-flex items-center">
                    <div className="w-3 h-3 rounded-full bg-[#c87c38] mr-3"></div>
                    <marquee
                        behavior="scroll"
                        direction="left"
                        scrollamount="6"
                        className="text-[#5a4a3a] text-sm sm:text-base font-medium tracking-wider uppercase"
                    >
                        VIBGYOR | ON YOUR MARKS | VIBGYOR | ON YOUR MARKS | VIBGYOR | ON
                        YOUR MARKS
                    </marquee>
                    <div className="w-3 h-3 rounded-full bg-[#c87c38] ml-3"></div>
                </div>
            </div> */}



            {/* Section 3: Nuptial Wedding */}
            <section className="bg-gradient-to-br from-white to-white">
                <div className="max-w-6xl mx-auto">
                    {/* ===== Heading on Top ===== */}
                    <div
                        className="text-center mb-12 md:mb-20"
                        data-aos="fade-down"
                        data-aos-duration="1000"
                    >
                        <h2 className="text-4xl sm:text-4xl md:text-5xl lg:text-6xl p-1 font-serif text-transparent bg-clip-text bg-gradient-to-r from-[#c87c38] to-[#A07e7e] mb-4">
                            Nuptial Wedding
                        </h2>
                        <div className="w-20 md:w-24 h-1 bg-[#b89433] mx-auto"></div>
                    </div>

                    {/* ===== Content Grid ===== */}
                    <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-stretch">
                        {/* Left: Image */}
                        <div
                            className="relative h-[560px] min-h-[300px] md:min-h-[300px]"
                            data-aos="fade-right"
                            data-aos-duration="1000"
                        >
                            <img
                                src={section3}
                                alt="Nuptial Wedding"
                                className="rounded-2xl md:rounded-3xl shadow-xl md:shadow-2xl w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                            />
                        </div>

                        {/* Right: Text & Cards */}
                        <div className="flex flex-col h-full">
                            <div className="space-y-4 md:space-y-6 h-full flex flex-col">
                                {/* 🟡 Section Title */}

                                <div
                                    className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl flex-grow"
                                    data-aos="fade-left"
                                    data-aos-delay="200"
                                >
                                    {/* Title */}
                                    <h3
                                        className="text-2xl sm:text-3xl md:text-4xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-[#a6672f] to-[#c87c38] mb-8 sm:mb-10"
                                        data-aos="fade-left"
                                        data-aos-delay="100"
                                    >
                                        Wedding Moments
                                    </h3>

                                    {/* Paragraph 1 */}
                                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-4 sm:mb-6">
                                        A celebration of love that transcends time and space. Where
                                        two hearts become one, and two families unite in joy and
                                        harmony. This sacred ceremony marks the beginning of a
                                        beautiful journey filled with love, laughter, and endless
                                        possibilities.
                                    </p>

                                    {/* Paragraph 2 */}
                                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-6 sm:mb-8">
                                        A wedding is a beautiful celebration of love and commitment,
                                        marking the union of two individuals and often their
                                        families. It's a day filled with joyous traditions,
                                        heartfelt vows, and shared moments of happiness.
                                    </p>

                                    {/* Icon Cards */}
                                    <div className="grid grid-cols-2 gap-4 mt-6 sm:mt-8">
                                        <div
                                            className="text-center p-4 bg-pink-50 rounded-xl shadow-sm"
                                            data-aos="zoom-in"
                                            data-aos-delay="800"
                                        >
                                            <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-[#c87c38] mx-auto mb-2" />
                                            <p className="text-sm font-semibold text-[#c87c38]">
                                                Eternal Love
                                            </p>
                                        </div>
                                        <div
                                            className="text-center p-4 bg-rose-50 rounded-xl shadow-sm"
                                            data-aos="zoom-in"
                                            data-aos-delay="900"
                                        >
                                            <Users className="w-6 h-6 sm:w-8 sm:h-8 text-[#c87c38] mx-auto mb-2" />
                                            <p className="text-sm font-semibold text-[#c87c38]">
                                                Unity
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 4: A Day to Celebrate */}
            <section className="py-16 md:py-24 lg:py-32 px-4 sm:px-6 md:px-8 lg:px-1">
                <div
                    className="text-center mb-12 md:mb-20"
                    data-aos="fade-down"
                    data-aos-duration="1000"
                >
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl p-1 font-serif text-transparent bg-clip-text bg-gradient-to-r from-[#c87c38] to-[#A07e7e] mb-4">
                        A day of celebrate
                    </h2>
                    <div className="w-20 md:w-24 h-1 bg-[#b89433] mx-auto"></div>
                </div>
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-14 lg:gap-16 items-center">
                        {/* Left Content */}
                        <div
                            className="space-y-6 md:space-y-8 shadow-lg p-5 order-2 lg:order-1"
                            data-aos="fade-right"
                        >
                            {/* 🔸 New Section Title */}
                            <h3
                                className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#c87c38] mb-4"
                                data-aos="fade-right"
                                data-aos-delay="100"
                            >
                                Wedding Reflections
                            </h3>

                            <p
                                className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed"
                                data-aos="fade-up"
                                data-aos-delay="800"
                            >
                                This is more than just a wedding day – it's the culmination of a
                                beautiful love story and the beginning of an even more
                                magnificent chapter. Every detail has been carefully crafted to
                                honor the sacred bond being formed, creating memories that will
                                be treasured for generations to come.
                            </p>

                            <p
                                className="text-base sm:text-lg text-gray-600 leading-relaxed"
                                data-aos="fade-up"
                                data-aos-delay="900"
                            >
                                From the first light of dawn to the last dance under the stars,
                                this celebration encompasses the joy, tradition, and hope that
                                define this momentous occasion. It's a day where love takes
                                center stage and every heart is filled with happiness.
                            </p>

                            <div
                                className="pt-4 sm:pt-6"
                                data-aos="fade-up"
                                data-aos-delay="1000"
                            >
                                <div className="inline-flex items-center space-x-2 text-amber-600 font-medium">
                                    <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
                                    <span className="text-sm sm:text-base">
                                        A celebration of eternal love
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Right Image with Centered Title Above */}
                        <div
                            className="relative order-1 lg:order-2"
                            data-aos="fade-left"
                            data-aos-duration="1000"
                        >
                            {/* 🔸 Title Centered Above Image */}

                            <div className="relative overflow-hidden rounded-2xl md:rounded-3xl shadow-xl md:shadow-2xl">
                                <img
                                    src={section4}
                                    alt="Wedding Celebration"
                                    className="w-full h-64 sm:h-80 md:h-96 lg:h-[500px] object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Vivah;