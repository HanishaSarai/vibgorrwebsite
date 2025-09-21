"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import { Calendar, Grid, List, MapPin, Search, Image as ImageIcon } from "react-feather"
import AOS from "aos"
import "aos/dist/aos.css"

export default function Gallery() {
  const [events, setEvents] = useState([])
  const [selectedCollection, setSelectedCollection] = useState(null)
  const [activeCategory, setActiveCategory] = useState("All")
  const [searchTerm, setSearchTerm] = useState("")
  const [viewMode, setViewMode] = useState("grid")

  // Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    })
  }, [])

  // Fetch events
  useEffect(() => {
    axios
      .get("https://vibgyorbackend.onrender.com/api/events")
      .then((res) => setEvents(res.data))
      .catch((err) => console.error("Failed to fetch events:", err))
  }, [])

  const categories = ["All", "Wedding", "Launches", "Conferences", "Exhibitions", "Awards"]

  const categoryCounts = {
    All: events.length,
    Wedding: events.filter((e) => e.category === "Wedding").length,
    Launches: events.filter((e) => e.category === "Launches").length,
    Conferences: events.filter((e) => e.category === "Conferences").length,
    Exhibitions: events.filter((e) => e.category === "Exhibitions").length,
    Awards: events.filter((e) => e.category === "Awards").length,
  }

  const filteredCollections = events.filter((collection) => {
    const matchesCategory = activeCategory === "All" || collection.category === activeCategory
    const matchesSearch =
      searchTerm === "" ||
      (collection.title && collection.title.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (collection.description && collection.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (collection.location && collection.location.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (collection.client && collection.client.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const handleSearchChange = (e) => setSearchTerm(e.target.value)

  const getGridItemClass = (index) => {
    const patterns = [
      "col-span-1 row-span-1",
      "col-span-2 row-span-1",
      "col-span-1 row-span-2",
      "col-span-2 row-span-2",
      "col-span-1 row-span-1",
      "col-span-1 row-span-1",
    ]
    return patterns[index % patterns.length]
  }

  return (
    <>
      {/* Hero */}
      <div className="mt-[70px] bg-[#F8F8F8] px-4 sm:px-6 py-8" data-aos="fade-down">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl text-transparent bg-clip-text bg-gradient-to-r from-[#C87C38] to-[#a07e7e] mb-6 font-serif tracking-tight">
            GALLERY
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-[#666666] font-light max-w-3xl mx-auto">
            A curated collection of our finest moments, captured in timeless elegance.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="min-h-screen bg-[#F6F6F6] p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between gap-4 mb-8" data-aos="fade-up" data-aos-delay="100">
            <div className="flex flex-wrap gap-2">
              {categories.map((category, index) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full text-md transition ${activeCategory === category
                    ? "bg-gradient-to-r from-[#C87C38] to-[#a07e7e] text-white"
                    : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-100"
                    }`}
                  data-aos="fade-up"
                  data-aos-delay={100 + (index * 50)}
                >
                  {category} ({categoryCounts[category]})
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative w-full sm:w-64" data-aos="fade-up" data-aos-delay="200">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={handleSearchChange}
                  placeholder="Search collections..."
                  className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div className="flex border rounded-lg overflow-hidden" data-aos="fade-up" data-aos-delay="250">
                <button
                  className={`p-2 ${viewMode === "grid" ? "bg-gradient-to-r from-[#C87C38] to-[#a07e7e] text-white" : "text-gray-600"}`}
                  onClick={() => setViewMode("grid")}
                >
                  <Grid size={16} />
                </button>
                <button
                  className={`p-2 ${viewMode === "list" ? "bg-gradient-to-r from-[#C87C38] to-[#a07e7e] text-white" : "text-gray-600"}`}
                  onClick={() => setViewMode("list")}
                >
                  <List size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Gallery Display */}
          {filteredCollections.length > 0 ? (
            viewMode === "grid" ? (
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 auto-rows-[200px] gap-4">
                {filteredCollections.map((collection, index) => (
                  <div
                    key={collection._id}
                    className={`group cursor-pointer relative overflow-hidden rounded-lg ${activeCategory === "All"
                      ? getGridItemClass(index)
                      : "col-span-1 row-span-1"
                      }`}
                    data-aos="zoom-in"
                    data-aos-delay={index % 6 * 100}
                  >
                    <div className="relative w-full h-full">
                      <img
                        src={`https://vibgyorbackend.onrender.com/uploads/Event/${collection.image}`}
                        alt={collection.title}
                        className={`object-cover transition-transform duration-300 group-hover:scale-110 ${
                          activeCategory === "All" ? "w-full h-full" : "w-full h-[250px]"
                        }`}
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-70 transition-all duration-300 flex items-end opacity-0 group-hover:opacity-100">
                        <div className="p-4 text-white w-full">
                          <h3 className="text-lg font-semibold mb-2 line-clamp-2">{collection.title}</h3>
                          <div className="flex flex-col gap-1 text-xs">
                            <div className="flex items-center">
                              <Calendar size={12} className="mr-2 flex-shrink-0" />
                              <span className="truncate">{collection.date}</span>
                            </div>
                            <div className="flex items-center">
                              <MapPin size={12} className="mr-2 flex-shrink-0" />
                              <span className="truncate">{collection.location}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-6">
                {filteredCollections.map((collection, index) => {
                  const animations = ["fade-up", "fade-down", "fade-right", "fade-left", "zoom-in", "flip-left"]
                  const animation = animations[index % animations.length]
                  const delay = (index % 6) * 100

                  return (
                    <div
                      key={collection._id}
                      className="bg-white flex flex-col md:flex-row gap-6 p-4 rounded shadow hover:shadow-lg transition transform hover:scale-[1.03]"
                      data-aos={animation}
                      data-aos-delay={delay}
                      data-aos-easing="ease-in-out"
                      data-aos-duration="800"
                    >
                      <img
                        src={`https://vibgyorbackend.onrender.com/uploads/Event/${collection.image}`}
                        alt={collection.title}
                        className="w-full md:w-[300px] h-[200px] object-cover rounded"
                      />
                      <div>
                        <h3 className="text-2xl font-semibold">{collection.title}</h3>
                        <p className="text-gray-600 mt-2">{collection.description}</p>
                        <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-600">
                          <span className="flex items-center">
                            <Calendar size={14} className="mr-2" />
                            {collection.date}
                          </span>
                          <span className="flex items-center">
                            <MapPin size={14} className="mr-2" />
                            {collection.location}
                          </span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )
          ) : (
            <div className="text-center py-20" data-aos="fade-up">
              <ImageIcon className="mx-auto w-12 h-12 text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold">No collections found</h3>
              <p className="text-gray-500">
                {searchTerm ? `No collections match "${searchTerm}".` : "No collections available in this category."}
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
