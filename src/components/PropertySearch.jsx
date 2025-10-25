import React, { useState } from "react";

const options = {
  types: [
    "Type",
    "Commercial",
    "- Office",
    "Residential",
    "Villa",
    "Condominium",
    "Apartment",
  ],
  statuses: ["Type", "Rent", "Sale"],
  prices: [
    "$5,000",
    "$10,000",
    "$50,000",
    "$100,000",
    "$200,000",
    "$300,000",
    "$400,000",
    "$500,000",
    "$600,000",
    "$700,000",
    "$800,000",
    "$900,000",
    "$1,000,000",
    "$2,000,000",
  ],
};

export default function PropertySearch() {
  const [typeOpen, setTypeOpen] = useState(false);
  const [statusOpen, setStatusOpen] = useState(false);
  const [priceOpen, setPriceOpen] = useState(false);

  const [selectedType, setSelectedType] = useState("Type");
  const [selectedStatus, setSelectedStatus] = useState("Type");
  const [selectedPrice, setSelectedPrice] = useState(options.prices[0]);
  return (
    <section className="relative w-full -mt-10">
      {/* top faded header bg */}
      <div className="h-16 w-full bg-gradient-to-b from-gray-100 to-transparent"></div>

      {/* search bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 ">
        <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6 items-end">
          {/* Location */}
          <div className="mb-8 sm:col-span-2 lg:col-span-1">
            <label className="block text-gray-800 mb-2 text-sm sm:text-base font-medium">Location</label>
            <div className="relative">
              <input
                type="text"
                placeholder="City/Locality Name"
                className="w-full h-12 rounded-lg border border-gray-300 px-4 text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3 border border-gray-400"></span>
            </div>
          </div>

          {/* Property Type (custom dropdown opens on hover/click) */}
          <div className="mb-8 sm:col-span-1 lg:col-span-1">
            <label className="block text-gray-800 mb-2 text-sm sm:text-base font-medium">Property Type</label>
            <div
              className="relative"
              onMouseEnter={() => setTypeOpen(true)}
              onMouseLeave={() => setTypeOpen(false)}
            >
              <button
                type="button"
                onClick={() => setTypeOpen((v) => !v)}
                className="w-full h-12 rounded-lg border border-gray-300 px-4 text-left text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
                aria-haspopup="listbox"
                aria-expanded={typeOpen}
              >
                {selectedType}
              </button>
              {typeOpen && (
                <ul
                  role="listbox"
                  className="absolute z-20 mt-1 w-full max-h-56 overflow-auto rounded-md border border-gray-200 bg-white shadow-lg top-full left-0"
                >
                  {options.types.map((o) => (
                    <li
                      key={o}
                      role="option"
                      className={`${selectedType === o ? "bg-blue-600 text-white" : "text-gray-700"} px-4 py-2 hover:bg-gray-100 cursor-pointer`}
                      onClick={() => {
                        setSelectedType(o);
                        setTypeOpen(false);
                      }}
                    >
                      {o}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Property Status (same custom dropdown) */}
          <div className="mb-8 sm:col-span-1 lg:col-span-1">
            <label className="block text-gray-800 mb-2 text-sm sm:text-base font-medium">Property Status</label>
            <div
              className="relative"
              onMouseEnter={() => setStatusOpen(true)}
              onMouseLeave={() => setStatusOpen(false)}
            >
              <button
                type="button"
                onClick={() => setStatusOpen((v) => !v)}
                className="w-full h-12 rounded-md border border-gray-300 px-4 text-left text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-gray-300"
                aria-haspopup="listbox"
                aria-expanded={statusOpen}
              >
                {selectedStatus}
              </button>

              {statusOpen && (
                <ul
                  role="listbox"
                  className="absolute z-20 mt-1 w-full max-h-56 overflow-auto rounded-md border border-gray-200 bg-white shadow-lg top-full left-0"
                >
                  {options.statuses.map((o) => (
                    <li
                      key={o}
                      role="option"
                      className={`${selectedStatus === o ? "bg-blue-600 text-white" : "text-gray-700"} px-4 py-2 hover:bg-gray-100 cursor-pointer`}
                      onClick={() => {
                        setSelectedStatus(o);
                        setStatusOpen(false);
                      }}
                    >
                      {o}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Price Limit (same custom dropdown) */}
          <div className="mb-8 sm:col-span-1 lg:col-span-1">
            <label className="block text-gray-800 mb-2 text-sm sm:text-base font-medium">Price Limit</label>
            <div
              className="relative"
              onMouseEnter={() => setPriceOpen(true)}
              onMouseLeave={() => setPriceOpen(false)}
            >
              <button
                type="button"
                onClick={() => setPriceOpen((v) => !v)}
                className="w-full h-12 rounded-md border border-gray-300 px-4 text-left text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-gray-300"
                aria-haspopup="listbox"
                aria-expanded={priceOpen}
              >
                {selectedPrice}
              </button>

              {priceOpen && (
                <ul
                  role="listbox"
                  className="absolute z-20 mt-1 w-full max-h-56 overflow-auto rounded-md border border-gray-200 bg-white shadow-lg top-full left-0"
                >
                  {options.prices.map((o) => (
                    <li
                      key={o}
                      role="option"
                      className={`${selectedPrice === o ? "bg-blue-600 text-white" : "text-gray-700"} px-4 py-2 hover:bg-gray-100 cursor-pointer`}
                      onClick={() => {
                        setSelectedPrice(o);
                        setPriceOpen(false);
                      }}
                    >
                      {o}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Button */}
          <div className="sm:col-span-2 lg:col-span-1 md:pt-8 mb-8">
            <button className="w-full h-12 rounded-lg bg-[#d6cb74] text-white font-semibold hover:bg-[#c4b85f] transition-all duration-300 transform hover:scale-105 shadow-lg">
              Search Property
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
