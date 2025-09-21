"use client"

import { useEffect, useState } from "react"
import {
  Crown,
  Star,
  Sparkles,
  Phone,
  Mail,
  MapPin,
  Send,
  AlertCircle,
} from "lucide-react"
import AOS from "aos"
import "aos/dist/aos.css"

function Contact() {
  useEffect(() => {
    AOS.init({ once: true, duration: 1000 })
  }, [])

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = "Name is required"
    else if (formData.name.trim().length < 2) newErrors.name = "Name must be at least 2 characters long"

    if (!formData.email.trim()) newErrors.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) newErrors.email = "Invalid email address"

    if (!formData.subject.trim()) newErrors.subject = "Subject is required"
    else if (formData.subject.trim().length < 3) newErrors.subject = "Subject must be at least 3 characters"

    if (!formData.message.trim()) newErrors.message = "Message is required"
    else if (formData.message.trim().length < 10) newErrors.message = "Message must be at least 10 characters"

    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setIsSubmitting(true)
    try {
      const res = await fetch("https://vibgyorbackend.onrender.com/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      const data = await res.json()
      if (res.ok) {
        alert("✅ Message sent successfully!")
        setFormData({ name: "", email: "", subject: "", message: "" })
        setErrors({})
      } else {
        if (data.errors) {
          const backendErrors = {}
          Object.keys(data.errors).forEach((field) => {
            backendErrors[field] = data.errors[field].message
          })
          setErrors(backendErrors)
        } else {
          alert("❌ Failed: " + (data.message || "Unknown error"))
        }
      }
    } catch (error) {
      alert("❌ Server error. Try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background Icons */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <Crown className="absolute top-20 left-16 w-8 h-8 text-[#C87C38]/20 animate-pulse" />
        <Star className="absolute top-32 right-16 w-9 h-9 text-[#C87C38]/20 animate-pulse" />
        <Sparkles className="absolute bottom-20 left-1/2 w-7 h-7 text-[#C87C38]/20 animate-pulse" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 pt-20">
        <div className="text-center pb-20 mt-10" data-aos="fade-up">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-[#C87C38]/10 rounded-full border border-[#C87C38]/30 backdrop-blur-sm mb-8">
            <Crown className="w-5 h-5 text-white" />
            <span className="text-white font-medium tracking-wide">Royal Consultation</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-serif text-white mb-8">Get In Touch</h1>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Ready to create something <span className="text-[#C87C38] font-semibold">extraordinary</span>?<br />
            Let's bring your dream to life with <span className="text-[#C87C38] font-semibold">royal elegance</span>.
          </p>
        </div>

        {/* Form and Contact Info */}
        <div className="max-w-7xl mx-auto px-6 pb-6 flex flex-col lg:flex-row gap-10" data-aos="fade-up">
          {/* Contact Form */}
          <div className="lg:w-1/2 bg-[#111111] backdrop-blur-sm rounded-2xl p-8 border border-[#333]">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-[#C87C38] to-[#a07e7e] rounded-xl flex items-center justify-center">
                <Send className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-4xl font-serif text-white">Send us a Message</h2>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6">
                {/* Name */}
                <InputField
                  name="name"
                  label="Full Name *"
                  placeholder="Your royal name"
                  value={formData.name}
                  error={errors.name}
                  onChange={handleChange}
                />

                {/* Email */}
                <InputField
                  name="email"
                  label="Email Address *"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  error={errors.email}
                  onChange={handleChange}
                />
              </div>

              {/* Subject */}
              <InputField
                name="subject"
                label="Subject *"
                placeholder="What's this about?"
                value={formData.subject}
                error={errors.subject}
                onChange={handleChange}
              />

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="6"
                  placeholder="Tell us about your royal event..."
                  className={`w-full bg-[#111111] border ${errors.message ? "border-red-500" : "border-[#333]"
                    } rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#C87C38] resize-none transition-all duration-300`}
                ></textarea>
                {errors.message && (
                  <div className="flex items-center gap-1 mt-1">
                    <AlertCircle className="w-4 h-4 text-red-400" />
                    <p className="text-red-400 text-sm">{errors.message}</p>
                  </div>
                )}
              </div>

              <div className="text-right">
                <span className={`text-sm ${formData.message.length < 10 ? "text-gray-400" : "text-green-400"}`}>
                  {formData.message.length}/10 minimum characters
                </span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full bg-gradient-to-r from-[#C87C38] to-[#a07e7e] text-white font-semibold py-4 px-8 rounded-lg hover:from-[#C87C38] hover:to-[#9a5a5a] transition-all duration-300 flex items-center justify-center gap-2 ${isSubmitting ? "opacity-70 cursor-not-allowed" : ""
                  }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Royal Message</span>
                    <Sparkles className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="lg:w-1/2 space-y-6" data-aos="fade-left">
            {[
              {
                icon: <Phone className="w-6 h-6 text-white" />,
                title: "Royal Hotline",
                lines: ["+91 98982 24854"],
              },
              {
                icon: <Mail className="w-6 h-6 text-white" />,
                title: "Royal Mail",
                lines: ["vibgyor.ec@gmail.com"],
              },
              {
                icon: <MapPin className="w-6 h-6 text-white" />,
                title: "Royal Palace",
                lines: ["707, Safal Prelude, Corporate Rd", "Prahlad Nagar, Ahmedabad, Gujarat 380015"],
              },
            ].map((info, idx) => (
              <div
                key={idx}
                className="bg-[#111111] rounded-2xl p-6 border border-[#333] hover:shadow-md transition"
              >
                <div className="flex items-start gap-5">
                  {/* Icon Container */}
                  <div className="min-w-[52px] min-h-[52px] flex items-center justify-center rounded-xl bg-gradient-to-r from-[#C87C38] to-[#a07e7e]">
                    <span className="text-[#1a120b] text-xl">{info.icon}</span>
                  </div>

                  {/* Text Content */}
                  <div className="flex-1">
                    <h3 className="text-white font-semibold text-lg mb-1">{info.title}</h3>
                    {info.lines.map((line, i) => (
                      <p key={i} className="text-white text-sm leading-relaxed">{line}</p>
                    ))}
                  </div>
                </div>
              </div>

            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

const InputField = ({ name, label, placeholder, value, error, onChange }) => (
  <div>
    <label className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
    <input
      name={name}
      value={value}
      onChange={onChange}
      type="text"
      placeholder={placeholder}
      className={`w-full bg-[#111111] border ${error ? "border-red-500" : "border-[#333]"
        } rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#C87C38] transition-all duration-300`}
    />
    {error && (
      <div className="flex items-center gap-1 mt-1">
        <AlertCircle className="w-4 h-4 text-red-400" />
        <p className="text-red-400 text-sm">{error}</p>
      </div>
    )}
  </div>
)

export default Contact
