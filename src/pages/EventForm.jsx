"use client"

import React, { useRef, useEffect, useState } from "react"
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaUser, FaLock, FaCalendarAlt, FaCrown, FaMapMarkerAlt, FaEnvelope, FaClock, FaTicketAlt, FaBriefcase, FaGlassCheers, FaUsers, FaTag } from "react-icons/fa"
import { gsap } from "gsap"
import { Power3, Back } from "gsap"
import axios from "axios"

const EventForm = () => {
  const containerRef = useRef()
  const formContentRef = useRef()
  const iconsRef = useRef([])
  iconsRef.current = []
  const [errors, setErrors] = useState({})
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    FullName: "",
    email: "",
    phone_number: "",
    EventName: "",
    EventType: "",
    PreferredDate: "",
    city: "",
    GuestCount: "",
    BudgetRange: "",
    SpecificRequests: "",
    VenuePreferences: "",
    ThemeInspiration: "",
    subject: "",
    message: "",
  })
  const [bookedDates, setBookedDates] = useState([])
  const [otp, setOtp] = useState("");
    const [isOtpSent, setIsOtpSent] = useState(false);
    const [loading, setLoading] = useState(false);

     const handleSendOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Endpoint to send the OTP (match with your backend)
      const response = await axios.post("https://vibgyorbackend.onrender.com/api/auth/send-otp", {
        email: formData.email,
        phone_number: formData.phone_number
      });
      
      // Handle success
      setIsOtpSent(true);
      toast.success(response.data.message);
    } catch (error) {
      // Handle error
      toast.error(error.response?.data?.message || "Failed to send OTP.");
    } finally {
      setLoading(false);
    }
  };

   const handleVerifyOtpAndSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Endpoint to verify the OTP (match with your backend)
      const response = await axios.post("https://vibgyorbackend.onrender.com/api/auth/verify-otp", {
        email: formData.email,
        otp
      });
       // If OTP is verified, submit the full form
      if (response.status === 200) {
        await axios.post("https://vibgyorbackend.onrender.com/api/eventsform/book", formData); // Replace with your actual consultation form submission route
        toast.success("Booking submitted successfully.");
        // Reset the form
        setFormData({
            FullName: "",
            email: "",
            phone_number: "",
            EventType: "",
            BudgetRange: "",
            AdditionalRequirements: "",
            PreferredDate: "",
            city: "",
            GuestCount: "",
            subject: "",
            message: "",
        });
        setIsOtpSent(false); // Go back to the initial form view
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "OTP verification failed.");
    } finally {
      setLoading(false);
    }
  };
  

  // Fetch booked dates from the backend
  useEffect(() => {
    const fetchBookedDates = async () => {
      try {
        const response = await axios.get("https://vibgyorbackend.onrender.com/api/eventsform/dates")
        const dates = response.data.map((date) => new Date(date))
        setBookedDates(dates)
      } catch (error) {
        console.error("Error fetching booked dates:", error)
      }
    }
    fetchBookedDates()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

   // 👇 ADD THIS NEW FUNCTION HERE
const handleDateChange = (e) => {
  const { name, value } = e.target;
  const selectedDate = new Date(value);

  const isBooked = bookedDates.some(
    (date) => new Date(date).toDateString() === selectedDate.toDateString()
  );

  if (isBooked) {
    toast.error("❌ This date is already booked. Please choose another one.");
    e.target.value = "";
    setErrors((prev) => ({
      ...prev,
      PreferredDate: "This date is already booked.",
    }));
  } else {
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, PreferredDate: "" }));
  }
};



  useEffect(() => {
    gsap.fromTo(
      containerRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: Power3.easeOut, delay: 0.2 },
    )
    gsap.fromTo(
      iconsRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: Back.easeOut.config(1.7), delay: 0.5 },
    )
  }, [])

  useEffect(() => {
    gsap.fromTo(
      formContentRef.current.children,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.7, ease: Power3.easeOut, stagger: 0.1 },
    )
  }, [currentStep])

const handleNext = async () => {
const newErrors = {};

 

    // ✅ Step 1 Validation
  if (currentStep === 1) {
    const { FullName, email, phone_number } = formData
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!FullName.trim()) newErrors.FullName = "Full Name is required"
    if (!email.trim()) newErrors.email = "Email is required"
    else if (!emailRegex.test(email)) newErrors.email = "Enter a valid email address"
    if (!phone_number.trim()) newErrors.phone_number = "Phone number is required"
    else if (phone_number.length < 10) newErrors.phone_number = "Must be at least 10 digits"

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    // ✅ If Step 1 passes → send OTP automatically
    try {
      await axios.post("https://vibgyorbackend.onrender.com/api/auth/send-otp", { email: formData.email })
      alert("OTP has been sent to your email")
      setErrors({})
      setCurrentStep(2)
      return
    } catch (error) {
      console.error("Error sending OTP:", error)
      alert("Failed to send OTP. Please try again.")
      return
    }
  }

  // ✅ Step 2 (OTP Verification)
  else if (currentStep === 2) {
    if (!otp || otp.trim() === "") {
      newErrors.otp = "OTP is required"
    } else if (!/^\d{6}$/.test(otp)) {
      newErrors.otp = "OTP must be a 6-digit number"
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    try {
      const res =  await axios.post("https://vibgyorbackend.onrender.com/api/auth/verify-otp", {
  email: formData.email,
  otp: otp, // the value user typed
});

     if (res.data.success) {
  alert(res.data.message);
  setErrors({});
  setCurrentStep(3);
} else {
  setErrors({ otp: res.data.message || "Invalid OTP. Please try again." });
}
    } catch (error) {
      console.error("Error verifying OTP:", error)
      alert("OTP verification failed. Try again.")
    }
    return
  }

    if (currentStep === 3) {
      const { EventName, EventType, PreferredDate } = formData;
      if (!EventName.trim()) newErrors.EventName = "Event Name is required";
      if (!EventType) newErrors.EventType = "Please select event type";
      if (!PreferredDate) newErrors.PreferredDate = "Date is required";
    }

    if (currentStep === 4) {
      const { GuestCount, city, BudgetRange } = formData;
      if (!GuestCount) newErrors.GuestCount = "Please select guest count";
      if (!city.trim()) newErrors.city = "City is required";
      if (!BudgetRange) newErrors.BudgetRange = "Budget is required";
    }

    if (currentStep === 5) {
      const { VenuePreferences, ThemeInspiration, SpecificRequests } = formData;
      if (!VenuePreferences.trim()) newErrors.VenuePreferences = "This field is required";
      if (!ThemeInspiration.trim()) newErrors.ThemeInspiration = "This field is required";
      if (!SpecificRequests.trim()) newErrors.SpecificRequests = "This field is required";
    }

    if (currentStep === 6) {
      const { subject, message } = formData;
      if (!subject.trim()) newErrors.subject = "Subject is required";
      if (!message.trim()) newErrors.message = "Message is required";

      // Final check for all errors including those from date validation
      const allErrors = { ...newErrors, ...errors }; // Merge local errors with state errors
      if (Object.keys(allErrors).length > 0) {
          setErrors(allErrors);
          return;
      }

      try {
        const response = await axios.post("https://vibgyorbackend.onrender.com/api/eventsform/book", formData);
        console.log("Submitted:", response.data);
        alert("Your event booking has been submitted!");
        setFormData({
          FullName: "",
          email: "",
          phone_number: "",
          EventName: "",
          EventType: "",
          PreferredDate: "",
          city: "",
          GuestCount: "",
          BudgetRange: "",
          SpecificRequests: "",
          VenuePreferences: "",
          ThemeInspiration: "",
          subject: "",
          message: "",
        });
        setCurrentStep(1);
        setErrors({});
      } catch (error) {
        console.error("Error submitting form:", error);
        alert(error.response.data.message || "Something went wrong. Please try again.");
      }
      return;
    }

    // This block is now the single point of failure
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setCurrentStep((prev) => prev + 1);
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1)
      setErrors({})
    }
  }

  const addToIconsRef = (el) => {
    if (el && !iconsRef.current.includes(el)) {
      iconsRef.current.push(el)
    }
  }

  const renderFormFields = () => {
    switch (currentStep) {
      case 1:
        return (
          <>
            <div className="flex flex-col">
              <label htmlFor="FullName" className="mb-2 text-lg font-medium text-white/90">
                Full Name
              </label>
              <input
                type="text"
                id="FullName"
                name="FullName"
                placeholder="Enter your full name"
                value={formData.FullName}
                onChange={handleChange}
                className={`bg-white/10 px-5 py-3 rounded-md border text-white placeholder-white/60 focus:outline-none focus:ring-1 transition-all duration-300 ${
                  errors.FullName
                    ? "border-red-400 focus:ring-red-400 focus:border-red-400"
                    : "border-white/20 focus:ring-yellow-400 focus:border-yellow-400"
                }`} required
              />
              {errors.FullName && <span className="text-red-400 text-sm mt-1">{errors.FullName}</span>}
            </div>
            <div className="flex flex-col">
              <label htmlFor="email" className="mb-2 text-lg font-medium text-white/90">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
                required
                className={`bg-white/10 px-5 py-3 rounded-md border text-white placeholder-white/60 focus:outline-none focus:ring-1 transition-all duration-300 ${
                  errors.email
                    ? "border-red-400 focus:ring-red-400 focus:border-red-400"
                    : "border-white/20 focus:ring-yellow-400 focus:border-yellow-400"
                }`}
              />
              {errors.email && <span className="text-red-400 text-sm mt-1">{errors.email}</span>}
            </div>
            <div className="flex flex-col sm:col-span-2">
              <label htmlFor="phone_number" className="mb-2 text-lg font-medium text-white/90">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone_number"
                name="phone_number"
                placeholder="+91 (555) 123-4567"
                value={formData.phone_number}
                onChange={handleChange}
                className={`bg-white/10 px-5 py-3 rounded-md border text-white placeholder-white/60 focus:outline-none focus:ring-1 transition-all duration-300 ${
                  errors.phone_number
                    ? "border-red-400 focus:ring-red-400 focus:border-red-400"
                    : "border-white/20 focus:ring-yellow-400 focus:border-yellow-400"
                }`}
              />
              {errors.phone_number && <span className="text-red-400 text-sm mt-1">{errors.phone_number}</span>}
            </div>
          </>
        )

      case 2:
               return (
            <>
              <div className="flex flex-col sm:col-span-2">
                <label
                  htmlFor="otp"
                  className="mb-2 text-lg font-medium text-white/90 flex items-center gap-2"
                >
                  <FaLock className="text-yellow-400" />
                  Enter OTP
                </label>
                <input
          type="text"
          id="otp"
          name="otp"
          placeholder="Enter the 6-digit OTP"
          value={otp}
          onChange={(e) => {
            const value = e.target.value
            if (/^\d{0,6}$/.test(value)) {
              setOtp(value)
            }
          }}
          maxLength={6}
          inputMode="numeric"
          pattern="\d{6}"
          className={`bg-white/10 px-5 py-3 rounded-md border text-white placeholder-white/60 focus:outline-none focus:ring-1 transition-all duration-300 ${
            errors.otp
              ? "border-red-400 focus:ring-red-400 focus:border-red-400"
              : "border-white/20 focus:ring-yellow-400 focus:border-yellow-400"
          }`}
        />
                {errors.otp && (
                  <span className="text-red-400 text-sm mt-1 flex items-center">
                    <FaLock className="mr-1" /> {errors.otp}
                  </span>
                )}
                 {loading && (
                  <p className="text-yellow-400 font-medium mt-2">Sending OTP...</p>
                )}
              </div>
            </>
          )
      case 3:
        return (
          <>
            <div className="flex flex-col">
              <label htmlFor="EventName" className="mb-2 text-lg font-medium text-white/90">
                Event Name
              </label>
              <input
                type="text"
                id="EventName"
                name="EventName"
                placeholder="e.g., Jane & John's Wedding"
                value={formData.EventName}
                onChange={handleChange}
                className={`bg-white/10 px-5 py-3 rounded-md border text-white placeholder-white/60 focus:outline-none focus:ring-1 transition-all duration-300 ${
                  errors.EventName
                    ? "border-red-400 focus:ring-red-400 focus:border-red-400"
                    : "border-white/20 focus:ring-yellow-400 focus:border-yellow-400"
                }`}
              />
              {errors.EventName && <span className="text-red-400 text-sm mt-1">{errors.EventName}</span>}
            </div>
            <div className="flex flex-col">
              <label htmlFor="EventType" className="mb-2 text-lg font-medium text-white/90">
                Event Type
              </label>
              <select
                id="EventType"
                name="EventType"
                value={formData.EventType}
                onChange={handleChange}
                className={`bg-white/10 px-5 py-3 rounded-md border text-white placeholder-white/60 focus:outline-none focus:ring-1 transition-all duration-300 appearance-none custom-select-arrow ${
                  errors.EventType
                    ? "border-red-400 focus:ring-red-400 focus:border-red-400"
                    : "border-white/20 focus:ring-yellow-400 focus:border-yellow-400"
                }`}
              >
                <option value="" className="text-black font-bold">
                  Select event type
                </option>
                <option value="Wedding" className="text-black">
                  Wedding
                </option>
                <option value="Corporate Event" className="text-black">
                  Corporate Event
                </option>
                <option value="Private Party" className="text-black">
                  Private Party
                </option>
                <option value="Birthday" className="text-black">
                  Birthday Celebration
                </option>
                <option value="Anniversary" className="text-black">
                  Anniversary
                </option>
                <option value="Other" className="text-black">
                  Other
                </option>
              </select>
              {errors.EventType && <span className="text-red-400 text-sm mt-1">{errors.EventType}</span>}
            </div>
           <div className="flex flex-col sm:col-span-2">
            <label htmlFor="PreferredDate" className="mb-2 text-lg font-medium text-white/90">
              Preferred Date
            </label>
            <input
              type="date"
              id="PreferredDate"
              name="PreferredDate"
              value={formData.PreferredDate}
              // ❗ CHANGE THIS LINE
              onChange={handleDateChange}
              min={new Date().toISOString().split("T")[0]}
              className={`bg-white/10 px-5 py-3 rounded-md border text-white placeholder-white/60 focus:outline-none focus:ring-1 transition-all duration-300 date-input ${
                errors.PreferredDate
                  ? "border-red-400 focus:ring-red-400 focus:border-red-400"
                  : "border-white/20 focus:ring-yellow-400 focus:border-yellow-400"
              }`}
            />
            {errors.PreferredDate && <span className="text-red-400 text-sm mt-1">{errors.PreferredDate}</span>}
            {/* <p className="text-white/60 text-sm mt-2">
              Note: Dates marked in gray are unavailable.
            </p> */}
          </div>
          </>
        )
      case 4:
        return (
          <>
            <div className="flex flex-col">
              <label htmlFor="GuestCount" className="mb-2 text-lg font-medium text-white/90">
                Guest Count
              </label>
              <select
                id="GuestCount"
                name="GuestCount"
                value={formData.GuestCount}
                onChange={handleChange}
                className={`bg-white/10 px-5 py-3 rounded-md border text-white placeholder-white/60 focus:outline-none focus:ring-1 transition-all duration-300 appearance-none custom-select-arrow ${
                  errors.GuestCount
                    ? "border-red-400 focus:ring-red-400 focus:border-red-400"
                    : "border-white/20 focus:ring-yellow-400 focus:border-yellow-400"
                }`}
              >
                <option value="" className="text-black font-bold">
                  Number of guests
                </option>
                <option value="1-50" className="text-black">
                  1-50
                </option>
                <option value="51-100" className="text-black">
                  51-100
                </option>
                <option value="101-200" className="text-black">
                  101-200
                </option>
                <option value="201-500" className="text-black">
                  201-500
                </option>
                <option value="500+" className="text-black">
                  500+
                </option>
              </select>
              {errors.GuestCount && <span className="text-red-400 text-sm mt-1">{errors.GuestCount}</span>}
            </div>
            <div className="flex flex-col">
              <label htmlFor="city" className="mb-2 text-lg font-medium text-white/90">
                Event City
              </label>
              <input
                type="text"
                id="city"
                name="city"
                placeholder="City, State/Country"
                value={formData.city}
                onChange={handleChange}
                className={`bg-white/10 px-5 py-3 rounded-md border text-white placeholder-white/60 focus:outline-none focus:ring-1 transition-all duration-300 ${
                  errors.city
                    ? "border-red-400 focus:ring-red-400 focus:border-red-400"
                    : "border-white/20 focus:ring-yellow-400 focus:border-yellow-400"
                }`}
              />
              {errors.city && <span className="text-red-400 text-sm mt-1">{errors.city}</span>}
            </div>
            <div className="flex flex-col sm:col-span-2">
              <label htmlFor="BudgetRange" className="mb-2 text-lg font-medium text-white/90">
                Budget Range
              </label>
              <select
                id="BudgetRange"
                name="BudgetRange"
                value={formData.BudgetRange}
                onChange={handleChange}
                className={`bg-white/10 px-5 py-3 rounded-md border text-white placeholder-white/60 focus:outline-none focus:ring-1 transition-all duration-300 appearance-none custom-select-arrow ${
                  errors.BudgetRange
                    ? "border-red-400 focus:ring-red-400 focus:border-red-400"
                    : "border-white/20 focus:ring-yellow-400 focus:border-yellow-400"
                }`}
              >
                <option value="" className="text-black font-bold">
                  Select budget range
                </option>
                <option value="Under 10,000" className="text-black">
                  Under 10,000
                </option>
                <option value="10,000 - 25,000" className="text-black">
                  10,000 - 25,000
                </option>
                <option value="25,000 - 50,000" className="text-black">
                  25,000 - 50,000
                </option>
                <option value="50,000 - 100,000" className="text-black">
                  50,000 - 100,000
                </option>
                <option value="Over 100,000" className="text-black">
                  Over 100,000
                </option>
              </select>
              {errors.BudgetRange && <span className="text-red-400 text-sm mt-1">{errors.BudgetRange}</span>}
            </div>
          </>
        )
      case 5:
        return (
          <>
            <div className="flex flex-col sm:col-span-2">
              <label htmlFor="VenuePreferences" className="mb-2 text-lg font-medium text-white/90">
                Venue Preferences
              </label>
              <textarea
                id="VenuePreferences"
                name="VenuePreferences"
                placeholder="Describe your ideal venue (e.g., beachfront resort, elegant ballroom, rustic barn)..."
                rows="3"
                value={formData.VenuePreferences}
                onChange={handleChange}
                className={`bg-white/10 px-5 py-3 rounded-md border text-white placeholder-white/60 focus:outline-none focus:ring-1 transition-all duration-300 ${
                  errors.VenuePreferences
                    ? "border-red-400 focus:ring-red-400 focus:border-red-400"
                    : "border-white/20 focus:ring-yellow-400 focus:border-yellow-400"
                }`}
              ></textarea>
              {errors.VenuePreferences && <span className="text-red-400 text-sm mt-1">{errors.VenuePreferences}</span>}
            </div>
            <div className="flex flex-col sm:col-span-2">
              <label htmlFor="ThemeInspiration" className="mb-2 text-lg font-medium text-white/90">
                Theme & Inspiration
              </label>
              <textarea
                id="ThemeInspiration"
                name="ThemeInspiration"
                placeholder="Share your theme ideas (e.g., 'Modern Elegance,' 'Bohemian Garden Party') or link to a Pinterest board..."
                rows="3"
                value={formData.ThemeInspiration}
                onChange={handleChange}
                className={`bg-white/10 px-5 py-3 rounded-md border text-white placeholder-white/60 focus:outline-none focus:ring-1 transition-all duration-300 ${
                  errors.ThemeInspiration
                    ? "border-red-400 focus:ring-red-400 focus:border-red-400"
                    : "border-white/20 focus:ring-yellow-400 focus:border-yellow-400"
                }`}
              ></textarea>
              {errors.ThemeInspiration && <span className="text-red-400 text-sm mt-1">{errors.ThemeInspiration}</span>}
            </div>
            <div className="flex flex-col sm:col-span-2">
              <label htmlFor="SpecificRequests" className="mb-2 text-lg font-medium text-white/90">
                Specific Service Requests
              </label>
              <textarea
                id="SpecificRequests"
                name="SpecificRequests"
                placeholder="Mention any specific services you require, such as catering, photography, entertainment, decor, etc."
                rows="3"
                value={formData.SpecificRequests}
                onChange={handleChange}
                className={`bg-white/10 px-5 py-3 rounded-md border text-white placeholder-white/60 focus:outline-none focus:ring-1 transition-all duration-300 ${
                  errors.SpecificRequests
                    ? "border-red-400 focus:ring-red-400 focus:border-red-400"
                    : "border-white/20 focus:ring-yellow-400 focus:border-yellow-400"
                }`}
              ></textarea>
              {errors.SpecificRequests && <span className="text-red-400 text-sm mt-1">{errors.SpecificRequests}</span>}
            </div>
          </>
        )
      case 6:
        return (
          <>
            <div className="flex flex-col sm:col-span-2">
              <label htmlFor="subject" className="mb-2 text-lg font-medium text-white/90">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="Brief subject for your event booking"
                value={formData.subject}
                onChange={handleChange}
                className={`bg-white/10 px-5 py-3 rounded-md border text-white placeholder-white/60 focus:outline-none focus:ring-1 transition-all duration-300 ${
                  errors.subject
                    ? "border-red-400 focus:ring-red-400 focus:border-red-400"
                    : "border-white/20 focus:ring-yellow-400 focus:border-yellow-400"
                }`}
              />
              {errors.subject && <span className="text-red-400 text-sm mt-1">{errors.subject}</span>}
            </div>
            <div className="flex flex-col sm:col-span-2">
              <label htmlFor="message" className="mb-2 text-lg font-medium text-white/90">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                placeholder="Tell us more about your event vision and requirements..."
                rows="6"
                value={formData.message}
                onChange={handleChange}
                className={`bg-white/10 px-5 py-3 rounded-md border text-white placeholder-white/60 focus:outline-none focus:ring-1 transition-all duration-300 ${
                  errors.message
                    ? "border-red-400 focus:ring-red-400 focus:border-red-400"
                    : "border-white/20 focus:ring-yellow-400 focus:border-yellow-400"
                }`}
              ></textarea>
              {errors.message && <span className="text-red-400 text-sm mt-1">{errors.message}</span>}
            </div>
            <div className="sm:col-span-2 text-center py-8">
              <FaTicketAlt className="text-yellow-400 text-7xl mx-auto mb-6" />
              <h3 className="text-3xl font-extrabold text-white mb-4">You're All Set!</h3>
              <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
                We've received your booking request and will be in touch shortly to finalize the details and begin the magic.
              </p>
              <div className="bg-white/10 p-8 rounded-xl text-left max-w-xl mx-auto border border-white/20">
                <h4 className="text-xl font-semibold mb-4 text-white">What Happens Next:</h4>
                <ul className="list-disc list-inside text-white/90 space-y-2 text-base">
                  <li>Our team will review your request and confirm the date's availability.</li>
                  <li>You will receive a detailed proposal tailored to your needs.</li>
                  <li>We'll schedule a call to discuss your vision and next steps.</li>
                  <li>Your dedicated event planner will be assigned to guide you through the process.</li>
                </ul>
              </div>
            </div>
          </>
        )
      default:
        return null
    }
  }

  const getStepIcons = () => {
    return [FaUser, FaLock, FaCalendarAlt, FaBriefcase, FaGlassCheers, FaTag]
  }

  const isDateDisabled = (date) => {
    return bookedDates.some((bookedDate) => new Date(bookedDate).toDateString() === new Date(date).toDateString())
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-[#49392f] via-[#3a2a1f] to-[#382d26] overflow-hidden flex flex-col items-center py-10 px-4 font-sans">
      <div className="absolute inset-0 -z-10">
        {[...Array(80)].map((_, i) => (
          <div
            key={i}
            className="w-[6px] h-[6px] bg-white/10 absolute animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDuration: `${3 + Math.random() * 5}s`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          ></div>
        ))}
      </div>

      <div
        ref={containerRef}
        className="container mx-auto py-20 px-6 text-center text-white z-10 w-full lg:px-12 xl:px-24"
      >
        <FaTicketAlt className="text-light text-6xl mx-auto mb-6" />
        <h1 className="text-[6.5vw] sm:text-[5vw] md:text-[4vw] lg:text-[3.2vw] xl:text-[3vw] font-extrabold bg-gradient-to-r from-[#C87C38] to-[#a07e7e] text-transparent bg-clip-text mb-4 whitespace-nowrap">
          Plan Your Dream Event
        </h1>
        <p className="text-white/80 text-lg sm:text-xl font-medium max-w-3xl mx-auto leading-relaxed">
          Tell us about your event vision, and our team will craft an unforgettable experience tailored just for you.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16 items-start">
          <div className="lg:col-span-2 bg-white/10 backdrop-blur-md rounded-xl p-10 border border-white/20">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-semibold">Event Booking Form</h2>
              <span className="text-sm bg-gradient-to-r from-[#C87C38] to-[#a07e7e] rounded-full px-4 py-1 font-medium">
                Step {currentStep} of 6
              </span>
            </div>

            <div className="flex justify-around items-center mb-10 relative">
              <div
                className="absolute top-1/2 left-0 right-0 h-[2px] bg-white/30 z-0 mx-auto transform -translate-y-1/2"
                style={{ width: "calc(100% - 2.5rem)" }}
              ></div>
              {getStepIcons().map((Icon, i) => (
                <React.Fragment key={i}>
                  <div
                    ref={addToIconsRef}
                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-xl sm:text-2xl shadow-lg relative z-10 transition-colors duration-300
                      ${i + 1 <= currentStep ? "bg-[#B89433] text-black" : "bg-white/20 text-white"}`}
                  >
                    <Icon className={i + 1 === currentStep ? "text-black" : ""} />
                  </div>
                  {i < getStepIcons().length - 1 && (
                    <div
                      className={`h-[2px] absolute transition-all duration-500 ease-in-out z-0`}
                      style={{
                        left: `calc(${(i / (getStepIcons().length - 1)) * 100}% + 1.5rem)`,
                        width: `calc(100% / ${getStepIcons().length - 1} - 2.5rem)`,
                        background: i + 1 < currentStep ? "linear-gradient(to right, #facc15, #f472b6)" : "transparent",
                        transformOrigin: "left",
                        transform: `scaleX(${i + 1 <= currentStep ? 1 : 0})`,
                      }}
                    ></div>
                  )}
                </React.Fragment>
              ))}
            </div>

            <form className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-base" ref={formContentRef}>
              {renderFormFields()}
            </form>

            <div className="sm:col-span-2 flex justify-between mt-8">
              <button
                onClick={handlePrevious}
                className={`bg-white/10 text-white border border-white/30 px-6 py-3 rounded-md font-medium hover:bg-white/20 transition-colors ${currentStep === 1 ? "opacity-50 cursor-not-allowed" : ""}`}
                disabled={currentStep === 1}
              >
                Previous
              </button>
              <button
                onClick={handleNext}
                className="bg-gradient-to-r from-[#C87C38] to-[#a07e7e] text-black px-8 py-3 rounded-md font-semibold text-lg shadow-md hover:opacity-90 transition-all duration-300"
              >
                {currentStep === 5 ? "Submit Booking" : "Next Step"}
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 space-y-5">
              <h3 className="text-xl font-semibold">Contact Information</h3>
              {[
                { Icon: FaEnvelope, text: "ibgyor.ec@gmail.com" },
                { Icon: FaClock, text: "Mon‑Fri: 9 AM – 7 PM EST" },
                { Icon: FaMapMarkerAlt, text: "707, Safal Prelude, Corporate Rd, Prahlad Nagar, Ahmedabad, Gujarat 380015" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-base text-white/90 text-start">
                  <item.Icon className="text-[#B89433] text-lg" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 space-y-5">
              <h3 className="text-xl font-semibold">Our Commitment</h3>
              {[
                { Icon: FaCrown, title: "Unmatched Expertise", desc: "Dedicated team of professional event planners." },
                { Icon: FaUsers, title: "Personalized Planning", desc: "Every detail crafted to your unique vision." },
                { Icon: FaTag, title: "Transparent Pricing", desc: "Clear, upfront cost breakdowns." },
              ].map((item, idx) => (
                <div key={idx} className="flex items-start text-start gap-3">
                  <item.Icon className="text-[#B89433] mt-1 text-lg" />
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <p className="text-white/60 text-base">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

         {/* New Payment Information Box */}
        <div className="lg:col-span-2 bg-white/10 backdrop-blur-md rounded-xl p-10 border border-white/20 mt-10 ">
          <h3 className="text-xl font-bold mb-2 text-white">Payment Policy</h3>
          <p className="text-white/60 text-sm">
            We believe in creating your perfect celebration first. Payment is taken at the end of the event, ensuring your complete satisfaction after we have brought your dream event to life. Your trust is our priority.
          </p>
        </div>
<ToastContainer position="top-center" className="top-20" autoClose={3000} />
      </div>
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(180deg); }
          100% { transform: translateY(0px) rotate(360deg); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .custom-select-arrow {
          background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='%23ffffff' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'%3e%3cpath d='M6 9l6 6 6-6'%3e%3c/path%3e%3c/svg%3e");
          background-repeat: no-repeat;
          background-position: right 0.7rem center;
          background-size: 1.5em 1.5em;
          padding-right: 2.5rem;
        }
        .date-input::-webkit-calendar-picker-indicator {
          filter: invert(1);
          cursor: pointer;
        }
        .date-input::-webkit-datetime-edit-day-field,
        .date-input::-webkit-datetime-edit-month-field,
        .date-input::-webkit-datetime-edit-year-field {
          color: white;
        }
        .date-input::-webkit-datetime-edit-text {
          color: white;
        }
        .date-input::-webkit-input-placeholder {
          color: rgba(255, 255, 255, 0.6);
        }
      `}</style>
    </div>
  )
}

export default EventForm