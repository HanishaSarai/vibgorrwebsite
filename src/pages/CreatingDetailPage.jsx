import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaArrowRight } from 'react-icons/fa';

const CreatingDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [creating, setCreating] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Reverted 'contain' content to shorter version as requested
  const stages = [
    {
      title: "IDEATION",
      description: "At VIBGYOR, the first spark of your dream celebration begins with ideation. This is the stage where we listen, understand, and collaborate with you to create a crystal-clear vision. Our creative team sits with you to explore your personalities, preferences, cultural values, and aspirations.",
      contain: "We go beyond just listing requirements — we map out your emotional expectations, your guests’ experiences, and the legacy you want this event to leave. Every detail is visualized, from the vibe and mood to the grand flow of the event. Whether it’s an intimate wedding or a grand affair, IDEATION is about defining what the event should feel like, long before we decide what it should look like.",
      keyFeatures: "Key features of our Ideation phase include in-depth client consultations, mood board creation, and preliminary concept sketching. We use a collaborative approach, ensuring your unique story is woven into the fabric of the event from the very beginning.",
      clientBenefits: "Clients benefit from a clear, shared vision, reduced planning anxiety, and a highly personalized event concept that truly reflects their desires. This initial clarity saves time and resources in later stages."
    },
    {
      title: "DESIGNING",
      description: "Once your dream has been imagined, it’s time to bring it to life visually. Our design phase dives into color palettes, theme layouts, floral artistry, decor elements, lighting blueprints, customized props, and more.",
      contain: "We design not just what people will see, but what they’ll feel. From the first look to the final farewell, our experienced designers blend creativity with culture, technology, and storytelling. Mood boards, 3D visualizations, and style guides ensure you can see your event come together before it even begins.",
      keyFeatures: "In the Designing stage, we focus on detailed blueprints, material selection, and vendor alignment. We produce 2D and 3D renderings, allowing you to visualize every aspect of your event space and decor.",
      clientBenefits: "You gain confidence in the aesthetic outcome, avoid costly last-minute changes, and ensure every visual element aligns perfectly with your established theme and budget. This stage guarantees a stunning and cohesive event look."
    },
    {
      title: "ORIGINATE",
      description: "This is where our planning becomes production. At this stage, VIBGYOR’s team begins creating tangible elements based on your approved designs. Be it customized invitation kits, handcrafted centerpieces, interactive installations, or technology integrations — every component is built with precision.",
      contain: "We coordinate with top vendors, artisans, and technicians to ensure your event is unique and authentically yours. Every detail, from table linen textures to welcome signage font, is reviewed with you to make sure it matches the essence of the original idea. ORIGINATE is the bridge between creativity and execution.",
      keyFeatures: "Originate involves rigorous vendor management, custom fabrication oversight, and procurement of all necessary elements. We meticulously track progress and conduct quality checks to ensure everything is perfect.",
      clientBenefits: "This stage removes the logistical burden from you, guaranteeing timely delivery and installation of all elements. You can trust that every component, no matter how small, meets our high standards of quality and aligns with the design vision."
    },
    {
      title: "EXECUTION",
      description: "On the event day, it’s showtime — and our mission is simple: Perfection without stress. The VIBGYOR team takes over the entire execution, from welcoming guests to coordinating rituals, performances, and vendors.",
      contain: "We work like a silent orchestra in the background — perfectly timed, fully synchronized. Every light, sound, moment, and smile is managed so you can immerse yourself completely in the joy of the moment. We resolve issues before they arise and create memories that feel effortless — because you deserve to enjoy, not worry.",
      keyFeatures: "Execution includes comprehensive on-site management, real-time problem-solving, and seamless coordination of all personnel and events. Our team is present from setup to breakdown, ensuring a flawless flow.",
      clientBenefits: "Experience your event stress-free and fully present, knowing that every detail is being expertly handled. We ensure a memorable and perfectly executed event, allowing you to simply enjoy the celebration with your guests."
    }
  ];

  const defaultBannerImage = "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

  useEffect(() => {
    const fetchCreatingDetails = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`https://vibgyorbackend.onrender.com/api/creating/${id}`);
        setCreating(res.data);
      } catch (err) {
        if (err.response?.status === 404) {
          setError("Event not found. It might have been removed or the link is incorrect.");
        } else if (err.code === 'ERR_NETWORK') {
          setError("Network error: Could not connect to the backend server.");
        } else {
          setError("An unexpected error occurred.");
        }
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchCreatingDetails();
    else {
      setError("No event ID provided.");
      setLoading(false);
    }
  }, [id]);

  if (loading) return <div className="bg-black text-white min-h-screen flex items-center justify-center"><p className="text-xl">Loading event details...</p></div>;
  if (error) return <div className="bg-black text-red-500 min-h-screen flex flex-col items-center justify-center p-4"><p className="text-xl mb-4 text-center">{error}</p><button onClick={() => navigate('/')} className="bg-[#C87C38] text-white px-6 py-3 rounded-full hover:bg-[#A07e7e] transition-colors duration-300">Go to Home</button></div>;
  if (!creating) return <div className="bg-black text-white min-h-screen flex flex-col items-center justify-center p-4"><p className="text-xl mb-4 text-center">No event data available.</p><button onClick={() => navigate('/')} className="bg-[#C87C38] text-white px-6 py-3 rounded-full hover:bg-[#A07e7e] transition-colors duration-300">Go to Home</button></div>;

  const matchedStage = stages.find(stage => stage.title.toUpperCase() === creating.title?.toUpperCase());

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8 animate-fadeIn">
        <h1
  className="text-6xl md:text-7xl lg:text-8xl mt-16 text-[#C87C38] font-bold text-center mb-12"
  style={{
    fontFamily: "Playfair Display, serif",
  }}
>
  {matchedStage?.title || creating.title}
  <span className="block text-2xl md:text-3xl text-transparent bg-clip-text bg-gradient-to-r from-[#C87C38] to-[#a07e7e] mt-2 font-sans font-normal tracking-wide">
    Where Dreams Take Shape
  </span>
</h1>


        <div className="grid grid-cols-1 md:grid-cols-2 items-center mb-16 animate-fadeIn">
          <div className="flex justify-center">
            <img
              src={creating.image ? `http://localhost:5100/uploads/creating/${creating.image}` : defaultBannerImage}
              alt={creating.title}
              class="w-full max-w-xl h-[600px] md:h-[650px] lg:h-[700px] object-cover rounded-lg shadow-xl border border-gray-700"
            />
          </div>
          <div className="max-w-2xl mx-30 mt-8 md:mt-0">
            <h2 className="text-5xl md:text-4xl lg:text-5xl font-bold text-[#C87C38] mb-12 font-['Playfair_Display',serif]">
              About This Stage
            </h2>
            <p className="text-lg leading-relaxed text-justify font-inter mb-6">
              {matchedStage?.description || "No description available for this stage."}
            </p>
            <p className="text-lg leading-relaxed text-justify font-inter mb-6">
              {matchedStage?.contain || ""}
            </p>
            {matchedStage?.keyFeatures && (
              <p className="text-lg leading-relaxed text-justify font-inter mb-6">
                {matchedStage.keyFeatures}
              </p>
            )}
            {matchedStage?.clientBenefits && (
              <p className="text-lg leading-relaxed text-justify font-inter">
                {matchedStage.clientBenefits}
              </p>
            )}
          </div>
        </div>

        {/* The last paragraph section now has the same container properties as the main content grid, leaving the proper space on both sides */}
        <div class="container mx-auto px-4 py-8">
          <p class="text-lg leading-relaxed text-justify font-inter">
            This meticulous four-stage process is our promise to you: an event that is not just planned, but passionately crafted. We believe in a holistic approach, where every phase—from the first conversation to the final moment of your event—is a crucial part of a cohesive journey. Our team is dedicated to transforming an idea into an unforgettable reality, ensuring every step is seamless, every detail is perfect, and your celebration is truly a reflection of you. By focusing on your unique story and aspirations, we create an atmosphere where you and your guests can feel completely at ease and present. We are dedicated to creating moments that leave a lasting impression, long after the last guest has departed.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CreatingDetailPage;