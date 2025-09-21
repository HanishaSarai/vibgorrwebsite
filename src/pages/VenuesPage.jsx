import React, { useEffect, useState } from "react";
import { MapPin } from "lucide-react";

const VenuesPage = () => {
    const [venues, setVenues] = useState([]);
    const [selectedVenue, setSelectedVenue] = useState(null);
    const [showFull, setShowFull] = useState(false);

    useEffect(() => {
        fetch("https://vibgyorbackend.onrender.com/api/venue")
            .then((res) => res.json())
            .then((data) => setVenues(data))
            .catch((err) => console.error(err));
    }, []);

    useEffect(() => {
        document.body.style.overflow = selectedVenue ? "hidden" : "auto";
    }, [selectedVenue]);

    return (
        <div className="px-4 py-8 max-w-7xl mx-auto mt-20">
            <h2 className="text-4xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-[#C87C38] to-[#a07e7e] mb-8">
                All Venues
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {venues.map((venue) => (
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
            </div>

            {/* Modal */}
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

                        {/* Image Section */}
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

export default VenuesPage;
