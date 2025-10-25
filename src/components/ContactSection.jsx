import React from "react";

export default function ContactSection() {
  return (
    <section className="pt-8 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900">We Would Love to Hear From You</h2>
        <p className="mt-8 text-xl text-gray-800 max-w-6xl">
          We’ll get to know you to understand your selling goals, explain the selling process so you know what to expect.
        </p>

        {/* Form */}
        <div className="mt-10 grid md:grid-cols-2 gap-6">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Name:</label>
              <input type="text" placeholder="Your name" className="mt-2 w-full h-12 rounded-md border border-gray-300 px-4 focus:outline-none focus:ring-2 focus:ring-emerald-300" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Phone number:</label>
              <input type="text" placeholder="Your phone number" className="mt-2 w-full h-12 rounded-md border border-gray-300 px-4 focus:outline-none focus:ring-2 focus:ring-emerald-300" />
            </div>
          </div>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Email:</label>
              <input type="email" placeholder="Email" className="mt-2 w-full h-12 rounded-md border border-gray-300 px-4 focus:outline-none focus:ring-2 focus:ring-emerald-300" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">What are you interested in?</label>
              <select className="mt-2 w-full h-12 rounded-md border border-gray-300 px-4 focus:outline-none focus:ring-2 focus:ring-emerald-300">
                <option>Select</option>
                <option>Location</option>
                <option>Rent</option>
                <option>Sale</option>
                <option>Utilities</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700">Your Message:</label>
          <textarea placeholder="Message" className="mt-2 w-full min-h-[150px] rounded-md border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-300"></textarea>
        </div>

        <button className="mt-6 px-6 h-12 rounded-full bg-emerald-600 text-white font-semibold hover:bg-emerald-700">Contact our experts</button>
      </div>

      {/* Info block below */}
      <div className="mt-16 bg-[#232526] text-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-5 gap-10">
          <div>
            <h3 className="text-xl font-semibold mb-5">About us</h3>
            <ul className="space-y-3 text-gray-300">
              <li>Contact</li>
              <li>Why choose us?</li>
              <li>Customer reviews</li>
              <li>Our team</li>
              <li>Careers with realty</li>
              <li>Work with us</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-5">Popular house</h3>
            <ul className="space-y-3 text-gray-300">
              <li>#Penthouses</li>
              <li>#Villa</li>
              <li>#Smart home</li>
              <li>#Apartments</li>
              <li>#Office</li>
              <li>#Bungalow</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-5">Quick links</h3>
            <ul className="space-y-3 text-gray-300">
              <li>Terms of use</li>
              <li>Privacy policy</li>
              <li>Our services</li>
              <li>Contact support</li>
              <li>Pricing plans</li>
              <li>FAQs</li>
            </ul>
          </div>
          {/* New column: About Apartment details */}
          <div>
            <h3 className="text-xl font-semibold mb-5">About Apartment</h3>
            <ul className="space-y-5 text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-emerald-400 text-xl">📍</span>
                <span>Address</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-emerald-400 text-xl">📱</span>
                <span>+01 1234567890</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-emerald-400 text-xl">✉️</span>
                <span>demo@gmail.com</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-5">Newsletter</h3>
            <p className="text-gray-400">Sign up to receive the latest articles</p>
            <div className="mt-4 flex items-stretch">
              <input type="email" placeholder="Your email address" className="flex-1 h-12 rounded-l-md px-4 text-white bg-gray-700 border border-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500" />
              <button className="h-12 px-5 rounded-r-md bg-orange-500 text-white font-semibold whitespace-nowrap">Subscribe</button>
            </div>
            <div className="mt-4 text-xs text-gray-400 flex items-center gap-2">
              <input type="checkbox" /> I have read and agree to the terms & conditions
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
