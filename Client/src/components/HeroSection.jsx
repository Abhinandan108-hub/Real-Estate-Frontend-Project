import React, { useState } from "react";

const HeroSection = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div
      className="relative w-full min-h-screen bg-cover bg-center flex flex-col overflow-x-hidden"
      style={{
        backgroundImage: "url('/images/hero-bg.jpg')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Navbar */}
      <header className="relative z-10 flex justify-between items-center px-4 md:px-8 lg:px-12 py-6 md:py-10 text-white">
        <div className="flex items-center space-x-2 text-2xl md:text-3xl font-bold">
          <img src="/images/logo.png" alt="" className="h-6 md:h-8" />
          <span>THE PROP</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8 text-lg text-white font-medium">
          <a href="#" className="hover:text-blue-400 transition">Home</a>
          <a href="#" className="hover:text-blue-400 transition">Services</a>
          <a href="#" className="hover:text-blue-400 transition">The Agent</a>
          <a href="#" className="hover:text-blue-400 transition">Gallery</a>
          <a href="#" className="hover:text-blue-400 transition">Testimonials</a>
          <a href="#" className="hover:text-blue-400 transition">Contact</a>
        </nav>

        {/* Desktop Social Icons */}
        <div className="hidden md:flex space-x-6">
          <i className="fa-brands fa-twitter text-white hover:text-blue-400 text-2xl transition"></i>
          <i className="fa-brands fa-facebook text-white hover:text-blue-400 text-2xl transition"></i>
          <i className="fa-brands fa-linkedin text-white hover:text-blue-400 text-2xl transition"></i>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-white text-2xl focus:outline-none"
        >
          <i className={`fa-solid ${isMenuOpen ? "fa-times" : "fa-bars"}`}></i>
        </button>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-sm z-20">
          <nav className="flex flex-col space-y-4 p-6">
            <a href="#" className="text-white hover:text-blue-400 text-lg py-2 transition">Home</a>
            <a href="#" className="text-white hover:text-blue-400 text-lg py-2 transition">Services</a>
            <a href="#" className="text-white hover:text-blue-400 text-lg py-2 transition">The Agent</a>
            <a href="#" className="text-white hover:text-blue-400 text-lg py-2 transition">Gallery</a>
            <a href="#" className="text-white hover:text-blue-400 text-lg py-2 transition">Testimonials</a>
            <a href="#" className="text-white hover:text-blue-400 text-lg py-2 transition">Contact</a>
            <div className="flex space-x-6 pt-4">
              <i className="fa-brands fa-twitter text-white hover:text-blue-400 text-2xl transition"></i>
              <i className="fa-brands fa-facebook text-white hover:text-blue-400 text-2xl transition"></i>
              <i className="fa-brands fa-linkedin text-white hover:text-blue-400 text-2xl transition"></i>
            </div>
          </nav>
        </div>
      )}

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between px-4 md:px-8 lg:px-16 xl:px-24 h-full text-white pb-20 gap-10 lg:gap-16 max-w-full">
        
        {/* Left Section */}
        <div className="w-full lg:max-w-2xl mb-10 lg:mb-0">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Let's Find Your Property <br /> With The PROP
          </h1>
          <p className="mt-4 text-base md:text-lg text-gray-200 max-w-2xl">
            Welcome to RealEstate.com – one of India's top real estate portals
            where you can easily search, buy, sell, or rent your next property.
            We connect buyers, sellers, and agents with trusted listings and
            user-friendly tools, making your property journey smooth and
            enjoyable.
          </p>
          <button className="mt-8 px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full text-white font-semibold hover:text-gray-300 opacity-90 text-lg shadow-lg">
            Know More
          </button>
        </div>

        {/* Right Section (Form Card - Enlarged) */}
        <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-8 md:p-10 w-full max-w-lg border border-white/20 transform hover:scale-[1.02] transition-all duration-300">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-4">
              <i className="fa-solid fa-calendar-check text-white text-xl"></i>
            </div>
            <h3 className="text-gray-800 text-2xl font-bold mb-2">BOOK APPOINTMENT</h3>
            <p className="text-gray-600 text-sm">Book your consultation today</p>
          </div>

          <form className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First Name"
                className="border border-gray-300 rounded-lg px-5 py-3 text-base focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-700 text-black"
              />
              <input
                type="text"
                placeholder="Last Name"
                className="border border-gray-300 rounded-lg px-5 py-3 text-base focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-700 text-black"
              />
            </div>

            <input
              type="email"
              placeholder="Your Email Address"
              className="w-full border border-gray-300 rounded-lg px-5 py-3 text-base focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-700 text-black"
            />

            <input
              type="tel"
              placeholder="Your Phone Number"
              className="w-full border border-gray-300 rounded-lg px-5 py-3 text-base focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-700 text-black"
            />

            <div className="grid grid-cols-2 gap-4">
              <select className="border border-gray-300 rounded-lg px-5 py-3 text-base text-black focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Select Time</option>
                <option>10:00 AM</option>
                <option>12:00 PM</option>
                <option>2:00 PM</option>
                <option>4:00 PM</option>
              </select>
              <select className="border border-gray-300 rounded-lg px-5 py-3 text-base text-black focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Budget Range</option>
                <option>$100K - $500K</option>
                <option>$500K - $1M</option>
                <option>$1M+</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold py-4 rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105 shadow-lg text-lg"
            >
              <i className="fa-solid fa-calendar-plus mr-2"></i>
              Get an Appointment
            </button>

            <p className="text-xs text-gray-500 text-center mt-2">
              By submitting, you agree to our terms and privacy policy
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
