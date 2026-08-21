import React, { useState } from "react";

const items = [
  { id: 1, icon: "🏠", title: "Property Listing", desc: "List residential and commercial properties with professional details and media." },
  { id: 2, icon: "🤝", title: "Buyer Consultation", desc: "Personalized guidance to help buyers shortlist properties that match goals." },
  { id: 3, icon: "💰", title: "Mortgage Assistance", desc: "Connect with lenders, compare rates, and manage loan pre-approval easily." },
  { id: 4, icon: "🎥", title: "Virtual Tours", desc: "High-quality 3D/virtual walkthroughs for remote viewings and faster decisions." },
  { id: 5, icon: "📈", title: "Home Valuation", desc: "Accurate, data-driven valuation reports for selling and refinancing decisions." },
  { id: 6, icon: "📄", title: "Legal Documentation", desc: "Transparent paperwork, title checks, and closing coordination end-to-end." },
];

export default function ServicesSection() {
  const [activeId, setActiveId] = useState(1);

  const Card = ({ item }) => {
    const isActive = activeId === item.id;
    return (
      <div
        onMouseEnter={() => setActiveId(item.id)}
        className={`group text-left rounded-2xl p-8 shadow-[0_10px_40px_rgba(0,0,0,0.06)] transition bg-white relative overflow-hidden border transform ${
          isActive ? "border-emerald-400 scale-[1.02]" : "border-transparent hover:scale-[1.02]"
        }`}
      >
        <div className={`w-20 h-20 rounded-full flex items-center justify-center text-3xl mb-6 ${
          isActive ? "bg-emerald-500 text-white" : "bg-emerald-100 text-emerald-600"
        }`}>
          {item.icon}
        </div>
        <h3 className="text-2xl md:text-3xl font-semibold mb-3 text-gray-900">{item.title}</h3>
        <p className="text-gray-600 leading-relaxed">{item.desc}</p>
        {/* green underline accent like screenshot */}
        <span className={`absolute left-0 bottom-0 h-2 rounded-b-2xl ${
          isActive ? "w-full bg-emerald-400" : "w-0 bg-transparent"
        } transition-all duration-300`}></span>
      </div>
    );
  };

  return (
    <section className="relative py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 pb-8">Our Services</h2>
          <p className="text-gray-500 mt-3">From dream homes 🏡 to smart investments 💰, we make every real estate journey seamless and rewarding. <br /> Whether it’s buying, selling, leasing, or managing — our team delivers trust, transparency, and top value every time 💼.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {items.slice(0,3).map((it) => (
            <Card key={it.id} item={it} />
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-8">
          {items.slice(3).map((it) => (
            <Card key={it.id} item={it} />
          ))}
        </div>
      </div>
    </section>
  );
}
