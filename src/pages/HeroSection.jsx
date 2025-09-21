import { useState, useEffect } from "react";

export default function HeroSection() {
    const [displayText, setDisplayText] = useState("");
    const [currentIndex, setCurrentIndex] = useState(0);
    const [showCursor, setShowCursor] = useState(true);

    const fullText =
        "Let’s fly towards your dream together,\nTurn it alive, visualise your whole world";

    useEffect(() => {
        if (currentIndex < fullText.length) {
            const timeout = setTimeout(() => {
                setDisplayText((prev) => prev + fullText[currentIndex]);
                setCurrentIndex((prev) => prev + 1);
            }, 80);
            return () => clearTimeout(timeout);
        }
    }, [currentIndex, fullText]);

    useEffect(() => {
        const cursorInterval = setInterval(() => {
            setShowCursor((prev) => !prev);
        }, 500);
        return () => clearInterval(cursorInterval);
    }, []);

    const formatText = (text) => {
        const lines = text.split("\n");
        return lines.map((line, index) => (
            <span key={index}>
                {line}
                {index !== lines.length - 1 && <br />}
            </span>
        ));
    };


    return (
        <div
            className="relative mt-16 mb-16 flex flex-col items-center justify-center text-center border-b-4 pb-16 min-h-[70vh] bg-cover bg-center bg-no-repeat overflow-hidden"
            style={{
                backgroundImage: "url('https://drscdn.500px.org/photo/1004250494/m%3D900/v2?sig=29e752c80a1d6efd40ab6c75fdf0a1d19f367b7da73e0e8973d759505b4595c3",
            }}
        >
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-purple-900/20 to-black/50"></div>

            {/* Floating Particles */}
            <div className="absolute inset-0">
                {[...Array(15)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-2 h-2 bg-white/20 rounded-full animate-float"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${3 + Math.random() * 4}s`,
                        }}
                    ></div>
                ))}
            </div>

            {/* Main Content */}
            <div className="relative z-10 max-w-6xl mx-auto px-4">
                <div className="mb-6 min-h-[160px] md:min-h-[180px] flex items-center justify-center">
                    <h1 className="text-[#FFFFF0] p-1 text-2xl md:text-6xl font-medium font-playfair tracking-normal leading-snug animate-fadeInUp drop-shadow-[0_1px_2px_rgba(255,255,255,0.6)]">
                        “{formatText(displayText)}
                        {showCursor && <span className="text-[#C87C38] animate-pulse">|</span>}”
                    </h1>

                </div>
            </div>

        </div>
    );
}
