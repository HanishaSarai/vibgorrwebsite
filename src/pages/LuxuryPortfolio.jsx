"use client"

import { useEffect, useRef, useState } from "react"

const portfolioItems = [
    {
        id: 1,
        title: "The Royal Box",
        description:
            "A lavish hamper designed for grand weddings, featuring premium champagne, artisanal chocolates, bespoke silk scarves, and personalized crystal keepsakes. Perfect for gifting to esteemed guests or as a centerpiece for the bridal party.",
        image:
            "https://img.freepik.com/free-photo/dried-fruits-nuts-packed-plastic-bags-with-wooden-bag_114579-30510.jpg?t=st=1752238358~exp=1752241958~hmac=3a5cee23694dcc54ec75dfb4124014638f698b18c5e6d0f8406c6daec720535e&w=1800",
        imageAlt: "Elegant wedding hampers with golden packaging and luxury items",
        hoverTitle: "Wedding Splendor",
        hoverSubtitle: "Exquisite Bridal Gifts",
    },
    {
        id: 2,
        title: "The Love Keepsake",
        description:
            "A charming wedding hamper blending modern and traditional elements, including gourmet cookies, scented candles, a custom photo album, and a selection of fine teas. A heartfelt token of appreciation for close friends and family.",
        image: "https://www.thegourmetbox.in/cdn/shop/files/20230803_120818.jpg?v=1691052237",
        imageAlt: "Luxury destination wedding gift baskets with premium items",
        hoverTitle: "Cherished Moments",
        hoverSubtitle: "Personalized Wedding Favors",
    },
    {
        id: 3,
        title: "The Executive Touch",
        description:
            "Curated for corporate gifting, this hamper includes premium roasted coffee beans, a sleek leather journal, a high-quality pen, and a selection of gourmet snacks. Ideal for client appreciation or employee recognition.",
        image: "https://betweenboxes.in/cdn/shop/files/EmployeeoftheYearGiftHamper.jpg?v=1716814886&width=1500",
        imageAlt: "Luxurious corporate hampers with premium business items",
        hoverTitle: "Corporate Excellence",
        hoverSubtitle: "Professional Gifting Solutions",
    },
    {
        id: 4,
        title: "The Prestige Pack",
        description:
            "An exclusive corporate hamper featuring a selection of fine wines, imported cheeses, artisanal crackers, and a personalized desk accessory. Designed to impress top-tier clients and partners.",
        image: "https://giftcarnation.com/cdn/shop/products/DSC02442-1.jpg?v=1690740996",
        imageAlt: "Premium corporate gift hampers with luxury accessories",
        hoverTitle: "Elite Business Gifts",
        hoverSubtitle: "Sophisticated Client Appreciation",
    },
]

export default function LuxuryPortfolio() {
    const [scrollY, setScrollY] = useState(0)
    const [windowWidth, setWindowWidth] = useState(typeof window !== "undefined" ? window.innerWidth : 1024)
    const [hoveredIndex, setHoveredIndex] = useState(null)
    const cardRefs = useRef([])
    const textRefs = useRef([])
    const imageRefs = useRef([])

    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY)
        const handleResize = () => setWindowWidth(window.innerWidth)

        window.addEventListener("scroll", handleScroll)
        window.addEventListener("resize", handleResize)

        return () => {
            window.removeEventListener("scroll", handleScroll)
            window.removeEventListener("resize", handleResize)
        }
    }, [])

    useEffect(() => {
        // Add Google Fonts
        const link = document.createElement("link")
        link.href =
            "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap"
        link.rel = "stylesheet"
        document.head.appendChild(link)

        document.body.style.fontFamily = "'Inter', sans-serif"
        document.documentElement.style.scrollBehavior = "smooth"

        const cardObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const index = Number.parseInt(entry.target.getAttribute("data-index") || "0")
                        const card = entry.target

                        // Enhanced card animation
                        setTimeout(() => {
                            card.style.opacity = "1"
                            if (windowWidth >= 1024) {
                                card.style.transform = "translateY(-50%) translateX(0)"
                            } else {
                                card.style.transform = "translateY(0) translateX(0)"
                            }
                            card.style.transition = "all 1.6s cubic-bezier(0.23, 1, 0.32, 1)"
                        }, 200)

                        // Text animation
                        setTimeout(() => {
                            if (textRefs.current[index]) {
                                const textEl = textRefs.current[index]
                                const h2 = textEl.querySelector("h2")
                                const p = textEl.querySelector("p")

                                textEl.style.opacity = "1"
                                textEl.style.transform = "translateY(0)"
                                textEl.style.transition = "all 1.2s cubic-bezier(0.23, 1, 0.32, 1)"

                                if (h2) {
                                    h2.style.transform = "translateY(0)"
                                    h2.style.transition = "all 1s cubic-bezier(0.23, 1, 0.32, 1) 0.2s"
                                }
                                if (p) {
                                    p.style.transform = "translateY(0)"
                                    p.style.transition = "all 1s cubic-bezier(0.23, 1, 0.32, 1) 0.4s"
                                }
                            }
                        }, 800)
                    }
                })
            },
            {
                threshold: 0.1,
                rootMargin: "0px 0px -50px 0px",
            },
        )

        const imageObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const imageEl = entry.target
                        imageEl.style.opacity = "1"
                        imageEl.style.transform = "translateY(0)"
                        imageEl.style.transition = "all 1.8s cubic-bezier(0.23, 1, 0.32, 1)"
                    }
                })
            },
            {
                threshold: 0.05,
                rootMargin: "0px 0px -100px 0px",
            },
        )

        cardRefs.current.forEach((ref, index) => {
            if (ref) {
                ref.setAttribute("data-index", index.toString())
                cardObserver.observe(ref)
            }
        })

        imageRefs.current.forEach((ref) => {
            if (ref) imageObserver.observe(ref)
        })

        return () => {
            cardObserver.disconnect()
            imageObserver.disconnect()
        }
    }, [windowWidth])

    const isMobile = windowWidth < 768
    const isTablet = windowWidth >= 768 && windowWidth < 1024

    const handleCardHover = (index, isHovering) => {
        if (isMobile) return

        setHoveredIndex(isHovering ? index : null)

        // Get the corresponding image container
        const imageContainer = imageRefs.current[index]
        if (imageContainer) {
            const imageWrapper = imageContainer.querySelector(".image-wrapper")
            if (imageWrapper) {
                if (isHovering) {
                    // Apply hover effects to image
                    imageWrapper.style.boxShadow = "0 40px 80px -12px rgba(0, 0, 0, 0.4)"
                    imageWrapper.style.transform = "translateY(-8px)"
                    const img = imageWrapper.querySelector("img")
                    if (img) img.style.transform = "scale(1.1)"

                    const overlays = imageWrapper.querySelectorAll(".overlay")
                    overlays.forEach((overlay) => {
                        overlay.style.opacity = "1"
                    })

                    const content = imageWrapper.querySelector(".overlay-content")
                    if (content) {
                        content.style.opacity = "1"
                        content.style.transform = "translateY(0)"

                        // Animate overlay content elements
                        const h3 = content.querySelector("h3")
                        const p = content.querySelector("p")
                        const divider = content.querySelector("div")

                        // Adjust initial transform for text based on index
                        if (h3) h3.style.transform = "translateX(0)"
                        if (p) p.style.transform = "translateX(0)"
                        if (divider) divider.style.transform = "scaleX(1)"
                    }

                    const cornerAccent = imageWrapper.querySelector(".corner-accent")
                    if (cornerAccent) {
                        cornerAccent.style.transform = "scale(1)"
                    }
                } else {
                    // Remove hover effects from image
                    imageWrapper.style.boxShadow = "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
                    imageWrapper.style.transform = "translateY(0)"
                    const img = imageWrapper.querySelector("img")
                    if (img) img.style.transform = "scale(1)"

                    const overlays = imageWrapper.querySelectorAll(".overlay")
                    overlays.forEach((overlay) => {
                        overlay.style.opacity = "0"
                    })

                    const content = imageWrapper.querySelector(".overlay-content")
                    if (content) {
                        content.style.opacity = "0"
                        content.style.transform = "translateY(48px)"

                        // Reset overlay content elements
                        const h3 = content.querySelector("h3")
                        const p = content.querySelector("p")
                        const divider = content.querySelector("div")

                        // Reset transform for text based on index
                        if (h3) h3.style.transform = index % 2 === 0 ? "translateX(-16px)" : "translateX(16px)"
                        if (p) p.style.transform = index % 2 === 0 ? "translateX(-16px)" : "translateX(16px)"
                        if (divider) divider.style.transform = "scaleX(0)"
                    }

                    const cornerAccent = imageWrapper.querySelector(".corner-accent")
                    if (cornerAccent) {
                        cornerAccent.style.transform = "scale(0)"
                    }
                }
            }
        }
    }

    return (
        <div className="min-h-screen mt-8 bg-gradient-to-br from-white via-white/90 to-white relative overflow-hidden">
            {/* Decorative Background Elements - Hidden on mobile for cleaner look */}
            {!isMobile && (
                <>
                    <div className="absolute top-20 right-20 w-6 h-6 bg-amber-400 rounded-full animate-pulse"></div>
                    <div className="absolute bottom-40 left-16 w-4 h-4 bg-emerald-500 rounded-full animate-bounce"></div>
                    <div className="absolute top-1/2 right-1/3 w-3 h-3 bg-red-400 rounded-full"></div>
                    <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-yellow-300 rounded-full"></div>
                </>
            )}

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
                {/* Header */}
                <div className="text-center mb-16 sm:mb-24 lg:mb-36">
                    <h1
                        className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-8xl p-3 font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#C87C38] to-[#a07e7e] mb-6 sm:mb-8 tracking-wider cursor-pointer transition-transform duration-500 hover:scale-105"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                        Hamper
                    </h1>
                    <p className="text-base sm:text-lg md:text-xl text-gray-500 font-light leading-relaxed max-w-4xl mx-auto mb-6 sm:mb-8 px-4">
                        "Are iski kya jarurat thi but In real we desperate to see what's in it 😅"
                    </p>
                    <p className="text-sm sm:text-base md:text-lg text-gray-500 font-light leading-relaxed max-w-3xl mx-auto px-4">
                        which tempts each of us we work for it very attentively to make everyone desperate for which will make them
                        remember your wedding for years….
                    </p>
                </div>

                {/* Portfolio Sections */}
                <div className="flex flex-col gap-16 sm:gap-24 lg:gap-48">
                    {portfolioItems.map((item, index) => (
                        <section
                            key={item.id}
                            className="relative w-full"
                            style={{
                                height: isMobile ? "auto" : isTablet ? "400px" : "500px",
                                minHeight: isMobile ? "auto" : "400px",
                                transform: !isMobile ? `translateY(${scrollY * 0.015 * (index % 2 === 0 ? 1 : -1)}px)` : "none",
                            }}
                        >
                            {/* Image Container */}
                            <div
                                ref={(el) => {
                                    imageRefs.current[index] = el
                                }}
                                className={`${isMobile ? "relative mb-6" : "absolute inset-0"} w-full opacity-0 z-20`}
                                style={{
                                    height: isMobile ? "250px" : "100%",
                                    transform: isMobile
                                        ? "translateY(16px)"
                                        : `translateY(16px) translateY(${scrollY * 0.03 * (index % 2 === 0 ? -1 : 1)}px)`,
                                    transition: "all 1600ms ease-out",
                                }}
                            >
                                <div
                                    className="image-wrapper relative w-full h-full overflow-hidden rounded-2xl sm:rounded-3xl shadow-2xl transition-all duration-1000 cursor-pointer group"
                                    onMouseEnter={(e) => {
                                        if (!isMobile) {
                                            e.currentTarget.style.boxShadow = "0 40px 80px -12px rgba(0, 0, 0, 0.4)"
                                            const img = e.currentTarget.querySelector("img")
                                            if (img) img.style.transform = "scale(1.1)"

                                            const overlays = e.currentTarget.querySelectorAll(".overlay")
                                            overlays.forEach((overlay) => {
                                                overlay.style.opacity = "1"
                                            })

                                            const content = e.currentTarget.querySelector(".overlay-content")
                                            if (content) {
                                                content.style.opacity = "1"
                                                content.style.transform = "translateY(0)"
                                            }

                                            const cornerAccent = e.currentTarget.querySelector(".corner-accent")
                                            if (cornerAccent) {
                                                cornerAccent.style.transform = "scale(1)"
                                            }
                                        }
                                    }}
                                    onMouseLeave={(e) => {
                                        if (!isMobile) {
                                            e.currentTarget.style.boxShadow = "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
                                            const img = e.currentTarget.querySelector("img")
                                            if (img) img.style.transform = "scale(1)"

                                            const overlays = e.currentTarget.querySelectorAll(".overlay")
                                            overlays.forEach((overlay) => {
                                                overlay.style.opacity = "0"
                                            })

                                            const content = e.currentTarget.querySelector(".overlay-content")
                                            if (content) {
                                                content.style.opacity = "0"
                                                content.style.transform = "translateY(48px)"
                                            }

                                            const cornerAccent = e.currentTarget.querySelector(".corner-accent")
                                            if (cornerAccent) {
                                                cornerAccent.style.transform = "scale(0)"
                                            }
                                        }
                                    }}
                                >
                                    <img
                                        src={item.image || "/placeholder.svg"}
                                        alt={item.imageAlt}
                                        className="w-full h-full object-cover transition-transform duration-1000"
                                    />

                                    {/* Image Overlays - Only show on hover for desktop */}
                                    {!isMobile && (
                                        <>
                                            <div className="overlay absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 transition-opacity duration-1000"></div>
                                            <div className="overlay absolute inset-0 bg-gradient-to-r from-red-600/30 to-orange-600/30 opacity-0 transition-opacity duration-1000"></div>

                                            {/* Overlay Content */}
                                            <div
                                                className={`overlay-content absolute top-0 bottom-0 w-1/2 flex items-center p-8 transition-all duration-1000 text-white ${index % 2 === 0 ? "left-0 text-left" : "right-0 text-right"
                                                    }`}
                                                style={{
                                                    opacity: "0",
                                                    transform: index % 2 === 0 ? "translateX(-48px)" : "translateX(48px)", // Initial transform
                                                }}
                                            >
                                                <div>
                                                    <h3
                                                        className="font-playfair text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-4 sm:mb-6 tracking-wider transition-transform duration-800 delay-300"
                                                        style={{
                                                            transform: index % 2 === 0 ? "translateX(-16px)" : "translateX(16px)", // Initial text transform
                                                        }}
                                                    >
                                                        {item.hoverTitle}
                                                    </h3>
                                                    <p
                                                        className="text-base sm:text-lg md:text-xl font-light opacity-90 mb-4 sm:mb-6 transition-transform duration-800 delay-500"
                                                        style={{
                                                            transform: index % 2 === 0 ? "translateX(-16px)" : "translateX(16px)", // Initial text transform
                                                        }}
                                                    >
                                                        {item.hoverSubtitle}
                                                    </p>
                                                    <div
                                                        className="w-16 sm:w-20 h-0.5 bg-white/80 mx-auto transform scale-x-0 transition-transform duration-600 delay-700"
                                                        style={{
                                                            marginLeft: index % 2 === 0 ? "0" : "auto",
                                                            marginRight: index % 2 === 0 ? "auto" : "0",
                                                        }}
                                                    ></div>
                                                </div>
                                            </div>

                                            {/* Corner Accent */}
                                            <div className="corner-accent absolute top-4 sm:top-6 right-4 sm:right-6 w-6 sm:w-8 h-6 sm:h-8 bg-gradient-to-br from-amber-400 to-orange-600 rounded-full shadow-lg opacity-90 scale-0 transition-transform duration-500"></div>
                                        </>
                                    )}
                                </div>
                            </div>

                            {/* Text Card */}
                            <div
                                className={`${isMobile
                                    ? "relative w-full max-w-sm mx-auto"
                                    : isTablet
                                        ? "absolute top-1/2 transform -translate-y-1/2 z-30 w-80"
                                        : "absolute top-1/2 transform -translate-y-1/2 z-30 w-96"
                                    }`}
                                style={{
                                    left: !isMobile ? (index % 2 === 0 ? "auto" : "1rem") : "auto",
                                    right: !isMobile ? (index % 2 === 0 ? "1rem" : "auto") : "auto",
                                }}
                            >
                                <div
                                    ref={(el) => {
                                        cardRefs.current[index] = el
                                    }}
                                    className="rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-12 shadow-2xl backdrop-blur-sm cursor-pointer relative group transition-all duration-1000"
                                    style={{
                                        background: "linear-gradient(135deg, #c87c38 0%, #A07e7e 100%)",
                                        opacity: "0",
                                        transform: isMobile ? "translateY(20px)" : "translateY(-50%)",
                                    }}
                                    onMouseEnter={() => handleCardHover(index, true)}
                                    onMouseLeave={() => handleCardHover(index, false)}
                                >
                                    <div
                                        ref={(el) => {
                                            textRefs.current[index] = el
                                        }}
                                        className="opacity-0 transform translate-y-8 transition-all duration-1000"
                                    >
                                        <h2
                                            className="font-playfair text-xl sm:text-2xl lg:text-4xl text-amber-900 mb-4 sm:mb-6 lg:mb-8 tracking-wider leading-tight transform translate-y-4 transition-all duration-800"
                                            style={{ fontFamily: "'Playfair Display', serif" }}
                                        >
                                            {item.title}
                                        </h2>
                                        <p className="text-white text-sm sm:text-base leading-relaxed font-light tracking-wide transform translate-y-4 transition-transform duration-800 delay-200">
                                            {item.description}
                                        </p>

                                        {/* Enhanced hover effects */}
                                        <div
                                            className="absolute inset-0 rounded-2xl sm:rounded-3xl pointer-events-none transition-all duration-700"
                                            style={{
                                                background:
                                                    hoveredIndex === index && !isMobile
                                                        ? "linear-gradient(135deg, rgba(212, 136, 63, 0.1) 0%, rgba(176, 138, 138, 0.1) 100%)"
                                                        : "transparent",
                                                transform:
                                                    hoveredIndex === index && !isMobile
                                                        ? "translateY(-12px) scale(1.02)"
                                                        : "translateY(0) scale(1)",
                                            }}
                                        />
                                    </div>

                                    {/* Decorative Elements - Simplified for mobile */}
                                    <div className="absolute top-4 sm:top-6 lg:top-8 right-4 sm:right-6 lg:right-8 w-3 sm:w-4 lg:w-5 h-3 sm:h-4 lg:h-5 bg-white/30 rounded-full shadow-sm"></div>
                                    <div className="absolute bottom-4 sm:bottom-6 lg:bottom-10 left-4 sm:left-6 lg:left-10 w-2 sm:w-3 lg:w-4 h-2 sm:h-3 lg:h-4 bg-white/25 rounded-full shadow-sm"></div>
                                    {!isMobile && (
                                        <>
                                            <div className="absolute top-1/3 right-3 sm:right-6 w-2 sm:w-3 h-2 sm:h-3 bg-white/20 rounded-full"></div>
                                            <div className="absolute bottom-1/3 left-3 sm:left-6 w-1.5 sm:w-2 h-1.5 sm:h-2 bg-white/15 rounded-full"></div>
                                            <div className="absolute top-2/3 right-6 sm:right-12 w-1.5 sm:w-2 h-1.5 sm:h-2 bg-white/10 rounded-full"></div>
                                        </>
                                    )}
                                </div>
                            </div>
                        </section>
                    ))}
                </div>
            </div>
        </div>
    )
} 