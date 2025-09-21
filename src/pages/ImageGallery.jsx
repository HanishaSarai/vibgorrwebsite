import React from "react"
// import Image from "next/image"

export function ImageGallery() {
    const galleryItems = [
        {
            src: "https://symphonyevents.com.au/wp-content/uploads/2021/08/Wedding-0762-scaled.jpg",
            alt: "Sacred fire ritual during a Vedic Vivah ceremony, symbolizing purity and divine witness.",
            paragraph: `In Vedic Vivah, the sacred fire (Agni) acts as the divine witness to the marriage.
      As mantras are chanted and offerings are made into the flames, the couple pledges their commitment to dharma (duty), artha (prosperity), kama (love), and moksha (liberation).<br /><br />
      This ritual sanctifies the union with spiritual depth and purity.
      The fire represents transformation — burning ego and impurities to bind two souls into one sacred path.`,
        },
        {
            src: "https://www.jaypeehotels.com/blog/wp-content/uploads/2021/01/Wedding-Themes-1024x684.jpg",
            alt: "Traditional mandap beautifully decorated for a Vedic-style wedding, where sacred vows are exchanged.",
            paragraph: `The mandap, a sacred pavilion decorated with flowers, fabrics, and symbols of divinity, serves as the spiritual heart of the Vaidic wedding.
      It is crafted to align with cosmic energies, invoking blessings from the five elements — earth, water, fire, air, and space.<br /><br />
      Here, amidst Vedic chants, the bride and groom exchange vows that go beyond this lifetime.
      Every corner of the mandap carries intention, devotion, and tradition passed through generations.`,
        },
        {
            src: "http://www.nytimes.com/images/2023/05/14/multimedia/FAT-INDIAN-WEDDINGS-01-hptq/FAT-INDIAN-WEDDINGS-01-hptq-superJumbo.jpg",
            alt: "The bride and groom performing the 'Saptapadi' (Seven Steps) around the holy fire in a Vaidic ceremony.",
            paragraph: `Saptapadi, the ritual of taking seven steps around the holy fire, is the cornerstone of Vaidic marriage.
      Each step taken by the couple represents a sacred promise — from nourishment, strength, and prosperity to love, harmony, and spiritual unity.<br /><br />
      These seven steps bind not just two individuals, but two destinies.
      It is believed that once the Saptapadi is completed, the couple is eternally bonded in the eyes of Dharma and Agni.`,
        },
        {
            src: "https://cdn.caratsandcake.com/_images/cache/destination-indian-wedding-weekend-shantha-aneesh-02-218283-1663618274.jpg",
            alt: "A divine moment captured during the 'Kanyadaan' ritual, a key part of the Vaidic Vivah.",
            paragraph: `Kanyadaan is one of the most heartfelt and selfless acts in a Vaidic wedding.
      The bride's parents offer their daughter to the groom, symbolizing trust, love, and letting go.<br /><br />
      It is not just the giving of a hand — it's the offering of a life, a legacy, and a prayer for her well-being.
      This sacred ritual is considered a punya (meritorious act), and is performed with deep emotion, blessings, and humility.`,
        },
    ];

    const [currentIndex, setCurrentIndex] = React.useState(0)

    // Auto-change logic
    React.useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % galleryItems.length)
        }, 5000) // Change every 5 seconds
        return () => clearInterval(interval) // Clean up on component unmount
    }, [galleryItems.length])

    const handleThumbnailClick = (index) => {
        setCurrentIndex(index)
    }

    const currentItem = galleryItems[currentIndex]

    return (

        <div className="w-full px-4 md:px-8 py-10 bg-white">
            {/* 🌟 Introductory Line */}
            <div className="w-full mb-12 mt-5">
                <p className="text-5xl text-center sm:text-3xl md:text-4xl lg:text-5xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-[#C87C38] to-[#a07e7e] font-bold mb-2 tracking-tight"
                    data-aos="fade-up"
                    data-aos-duration="1400">
                    Sacred Fire. Soulful Vows. Eternal Union.
                </p>
            </div>

            <h1
                className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-[#C87C38] to-[#a07e7e] font-bold mb-2 tracking-tight"
                data-aos="fade-up"
                data-aos-duration="1400"
            >

            </h1>

            {/* 🔥 Vedic Vivah Section */}
            <section className="mx-auto flex flex-col md:flex-row items-center gap-6">
                <div className="flex flex-col md:flex-row w-full md:w-3/5 gap-4 md:gap-6">
                 <img
                        src={currentItem.src || "/placeholder.svg"}
                        alt={currentItem.alt}
                        width={870}
                        height={580}
                        className="aspect-[3/2] h-auto w-full md:w-3/4 object-cover"
                        priority
                    />
                    <div className="flex flex-row md:flex-col justify-between gap-4 md:gap-6 overflow-x-auto md:overflow-visible w-full md:w-1/4">
                        {galleryItems.map((item, index) => (
                            <img
                                key={index}
                                src={item.src || "/placeholder.svg"}
                                alt={item.alt}
                                width={387}
                                height={258}
                                className={`aspect-[3/2] h-auto flex-shrink-0 w-[100px] md:w-full object-cover cursor-pointer ${currentIndex === index ? "border-2 border-[#b89433]" : "border-2 border-transparent"
                                    }`}
                                onClick={() => handleThumbnailClick(index)}
                            />
                        ))}
                    </div>
                </div>

                <div className="w-full md:w-2/5">
                    <h1 className="mb-4 text-3xl md:text-4xl lg:text-5xl font-bold text-[#b89433] font-serif">Vedic Vivah</h1>
                    <h2 className="mt-6 md:mt-10 text-xl md:text-2xl lg:text-3xl font-bold text-[#7A7A7A]">{currentItem.alt}</h2>
                    <br /><br />
                    <p
                        className="text-[#3A2F25] leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: currentItem.paragraph }}
                    ></p>
                </div>
            </section>
        </div>

    )
}