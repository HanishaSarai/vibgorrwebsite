import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import axios from "axios";
import { useState } from "react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  const handleSubscribe = async () => {
    if (!email) {
      setMessageType("error");
      setMessage("Please enter your email.");
      return;
    }

    try {
      const res = await axios.post("https://vibgyorbackend.onrender.com/api/subscribe", { email });
      setMessageType("success");
      setMessage("Subscribed successfully!");
      setEmail("");
    } catch (error) {
      setMessageType("error");
      if (error.response?.data?.message) {
        setMessage(error.response.data.message);
      } else {
        setMessage("Server error. Please try again.");
      }
    }
  };

  return (
    <footer className="bg-gradient-to-b from-[#49392f] via-[#3a2a1f] to-[#382d26] text-[#e8e8e8] font-inter" data-aos="fade-up">
      {/* Newsletter */}
      <div className="w-full max-w-[1300px] mx-auto px-6 sm:px-10 md:px-16 pt-24 pb-20 text-center">
        <h2 className="text-4xl md:text-5xl font-playfair font-light leading-snug mb-4">
          Stay Connected to <span className="text-[#C87C38]">Luxury</span>
        </h2>
        <p className="text-base md:text-lg text-[#b8b8b8] mb-8">
          Be the first to discover our latest masterpieces and exclusive events
        </p>
        <div className="flex justify-center items-center gap-4 max-w-xl mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="bg-[#2a1a0f] text-[#e8e8e8] px-6 py-3 rounded-full w-full text-base border border-[#C87C38]/30 focus:outline-none focus:border-[#C87C38]/70 placeholder-[#b8b8b8]"
          />
          <button
            onClick={handleSubscribe}
            className="bg-gradient-to-r from-[#C87C38] to-[#B89433] text-base font-semibold gap-2 hover:from-[#B89433] hover:to-[#C87C38] text-[#1a120b] px-6 py-3 rounded-full flex items-center space-x-2 transition-all duration-300 shadow-lg hover:shadow-[#C87C38]/30"
          >
            Subscribe <FaArrowUpRightFromSquare size={14} />
          </button>
        </div>

        {message && (
          <p className={`mt-4 text-sm ${messageType === 'error' ? 'text-red-400' : 'text-green-400'}`}>
            {message}
          </p>
        )}
      </div>

      {/* Grid Section */}
      <div className="w-full border-t border-[#3a2a1f]" data-aos="fade-up" data-aos-duration="2000">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 md:px-14 pt-16 pb-12 flex flex-col md:flex-row gap-12 md:gap-24 xl:gap-32 flex-wrap md:flex-nowrap">
          {/* Column 1: Logo + Social */}
          <div className="space-y-6 md:w-[42%]">
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-r from-[#C87C38] to-[#a07e7e] w-14 h-14 flex items-center justify-center rounded-2xl  text-white text-[20px] font-medium font-playfair animate-rotateYOnce text-2xl shadow-md">
                V
              </div>
              <div>
                <h4 className="text-2xl font-semibold bg-gradient-to-r from-[#C87C38] to-[#B89433] bg-clip-text text-transparent font-playfair">
                  Vibgyor Events
                </h4>
                <p className="text-sm text-[#b8b8b8] tracking-wider font-medium mt-0.5 uppercase">
                  Luxury Beyond Imagination
                </p>
              </div>
            </div>

            <p className="text-lg text-[#d8d8d8] leading-relaxed tracking-wide max-w-[580px]">
              Creating extraordinary experiences that transcend the ordinary. Where every
              event becomes a masterpiece of memories, crafted with unparalleled precision
              and artistic vision.
            </p>

            <div className="flex gap-5 mt-5 ">
              {[FaFacebookF, FaInstagram, FaTwitter].map((Icon, idx) => {
                return (
                  <div
                    key={idx}
                    className="group w-12 h-12 rounded-full border border-[#C87C38]/30 flex items-center justify-center hover:bg-[#C87C38]/10 transition duration-300"
                  >
                    <Icon
                      size={18}
                      className="text-[#d8d8d8] transition-colors duration-300 group-hover:text-[#B89433]"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Column 2: Experiences */}
          <div className="md:w-[22%]">
            <h5 className="text-xl font-semibold mb-6 text-[#C87C38] font-playfair">Experiences</h5>
            <ul className="space-y-3 text-base text-[#d8d8d8]">
              <li><Link to="/wedding" className="hover:text-[#B89433] transition">Luxury Weddings</Link></li>
              <li><Link to="/exhibitions" className="hover:text-[#B89433] transition">Cultural Exhibitions</Link></li>
              <li><Link to="/celebration" className="hover:text-[#B89433] transition">Private Celebrations</Link></li>
              <li><Link to="/about" className="hover:text-[#B89433] transition">About</Link></li>
              <li><Link to="/testimonials" className="hover:text-[#B89433] transition">Testimonials</Link></li>
            </ul>
          </div>

          {/* Column 3: Connect */}
          <div className="md:w-[30%]">
            <h5 className="text-xl font-semibold mb-6 text-[#C87C38]  font-playfair">Connect</h5>
            <ul className="space-y-5 text-base text-[#d8d8d8]">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#C87C38] to-[#B89433] hover:from-[#B89433] hover:to-[#C87C38] flex items-center justify-center mt-1">
                  <FaPhoneAlt className="text-[#1a120b]" size={18} />
                </div>
                <div>
                  <a
                    href="tel:+919898224854"
                    className="text-base font-medium text-[#d8d8d8] hover:text-[#C87C38]"
                  >
                    +91 98982 24854
                  </a>
                  <br />
                  <span className="text-sm text-[#b8b8b8]">Available 24/7</span>
                </div>
              </li>


              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#C87C38] to-[#B89433] hover:from-[#B89433] hover:to-[#C87C38] flex items-center justify-center mt-1">
                  <MdEmail className="text-[#1a120b]" size={20} />
                </div>
                <div>
                  <a
                    href="mailto:vibgyor.ec@gmail.com"
                    className="text-base font-medium text-[#d8d8d8] hover:text-[#C87C38]"
                  >
                    vibgyor.ec@gmail.com
                  </a>
                  <br />
                  <span className="text-sm text-[#b8b8b8]">Response within 2 hours</span>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#C87C38] to-[#B89433] hover:from-[#B89433] hover:to-[#C87C38] flex items-center justify-center mt-1">
                  <FaMapMarkerAlt className="text-[#1a120b]" size={18} />
                </div>
                <div>
                  <a
                    href="https://maps.google.com/?q=23.007723,72.503906"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-medium text-[#d8d8d8] hover:text-[#C87C38]"
                  >
                    707, Safal Prelude, Corporate Rd
                  </a>
                  <br />
                  <span className="text-sm text-[#b8b8b8]">
                    Prahlad Nagar, Ahmedabad, Gujarat 380015
                  </span>
                </div>
              </li>

            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-[#3a2a1f] w-full bg-[#1a120b]">
        <div className="w-full max-w-[1300px] mx-auto px-6 sm:px-10 md:px-16 py-6 flex flex-col sm:flex-row justify-between items-center text-[#b8b8b8] text-sm">
          <p>© 2025 Vibgyor Events. Crafted with in India. All rights reserved.</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-[#C87C38] transition">Privacy Policy</a>
            <a href="#" className="hover:text-[#C87C38] transition">Terms of Service</a>
            {/* <a href="#" className="hover:text-[#C87C38] transition">Cookie Policy</a> */}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
