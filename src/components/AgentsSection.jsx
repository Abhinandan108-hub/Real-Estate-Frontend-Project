import React from "react";
import Person1Img from "../assets/person1.jpg";
import Person2Img from "../assets/person2.jpg";
import Person3Img from "../assets/person3.jpg";
import Person4Img from "../assets/person4.jpg";
import Person5Img from "../assets/person5.jpg";
import Person6Img from "../assets/person6.jpg";

const agents = [
  {
    id: 1,
    name: "Lisa Thompson",
    title: "LUXURY PROPERTY EXPERT",
    img: Person1Img,
    badge: "TOP AGENT",
    stats: [
      { label: "PROPERTIES SOLD", value: "150+" },
      { label: "RATING", value: "4.9" },
    ],
    location: "Miami Beach",
    tags: ["WATERFRONT", "HIGH-RISE"],
  },
  {
    id: 2,
    name: "Robert Chen",
    title: "COMMERCIAL SPECIALIST",
    img: Person2Img,
    badge: "CERTIFIED",
    stats: [
      { label: "COMMERCIAL SALES", value: "90+" },
      { label: "RATING", value: "4.8" },
    ],
    location: "Downtown",
    tags: ["OFFICE SPACE", "RETAIL"],
  },
  {
    id: 3,
    name: "Maria Gonzalez",
    title: "RESIDENTIAL ADVISOR",
    img: Person3Img,
    badge: "RISING STAR",
    stats: [
      { label: "HAPPY FAMILIES", value: "75+" },
      { label: "RATING", value: "4.9" },
    ],
    location: "Suburbs",
    tags: ["FAMILY HOMES", "FIRST-TIME"],
  },
  {
    id: 4,
    name: "Arjun Mehta",
    title: "LUXURY VILLA SPECIALIST",
    img: Person4Img,
    badge: "ELITE",
    stats: [
      { label: "PROPERTIES SOLD", value: "120+" },
      { label: "RATING", value: "4.8" },
    ],
    location: "Beverly Hills",
    tags: ["VILLAS", "ULTRA-LUXE"],
  },
  {
    id: 5,
    name: "Sophia Patel",
    title: "CONDOMINIUM ADVISOR",
    img: Person5Img,
    badge: "PREMIER",
    stats: [
      { label: "HAPPY FAMILIES", value: "95+" },
      { label: "RATING", value: "5.0" },
    ],
    location: "Uptown",
    tags: ["CONDOS", "PENTHOUSES"],
  },
  {
    id: 6,
    name: "Daniel Lee",
    title: "COMMERCIAL LEASING",
    img: Person6Img,
    badge: "PRO",
    stats: [
      { label: "COMMERCIAL SALES", value: "110+" },
      { label: "RATING", value: "4.7" },
    ],
    location: "Financial District",
    tags: ["OFFICES", "RETAIL"],
  },
];

const Badge = ({ text }) => (
  <span className="absolute top-4 right-4 text-xs font-semibold px-3 py-1 rounded-full bg-emerald-200 text-emerald-900 shadow">
    {text}
  </span>
);

const Stat = ({ value, label }) => (
  <div className="flex-1 text-center">
    <div className="text-emerald-700 font-extrabold">{value}</div>
    <div className="text-xs tracking-wide text-gray-500 mt-1">{label}</div>
  </div>
);

const Tag = ({ text }) => (
  <span className="text-xs px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
    {text}
  </span>
);

export default function AgentsSection() {
  const [showAll, setShowAll] = React.useState(false);
  const [animateIn, setAnimateIn] = React.useState(false);

  const handleShowAll = () => {
    if (!showAll) {
      setShowAll(true);
      setTimeout(() => setAnimateIn(true), 20);
    } else {
      // hide only the extra 3 cards
      setAnimateIn(false);
      setShowAll(false);
    }
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 no-underline">OUR AGENTS</h2>
          <div className="mt-3 mx-auto w-16 h-1 bg-emerald-600 rounded"></div>
          <p className="mt-4 text-gray-500 max-w-3xl mx-auto">
           Passionate, trusted, and experienced —  <br />guiding you to the perfect property 🏡 with insight, care, and seamless service 💎.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {agents.slice(0,3).map((a) => (
            <article key={a.id} className="rounded-2xl overflow-hidden bg-white shadow-[0_15px_40px_rgba(0,0,0,0.06)] border border-gray-100">
              <div className="relative">
                <img src={a.img} alt={a.name} className="w-full h-72 object-cover" />
                <Badge text={a.badge} />
              </div>

              <div className="px-8 py-6 text-center">
                <h3 className="text-xl font-semibold text-gray-900">{a.name}</h3>
                <div className="mt-1 text-emerald-700 text-sm tracking-wide">{a.title}</div>

                <div className="mt-6 flex items-center justify-between gap-4 px-2 py-4 rounded-xl border border-gray-200 bg-gray-50">
                  {a.stats.map((s) => (
                    <Stat key={s.label} value={s.value} label={s.label} />
                  ))}
                </div>

                <div className="mt-6 text-sm text-gray-600 flex items-center justify-center gap-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
                  {a.location}
                </div>

                <div className="mt-5 flex items-center justify-center gap-3 flex-wrap">
                  {a.tags.map((t) => (
                    <Tag key={t} text={t} />
                  ))}
                </div>

                <button className="mt-8 w-full h-11 rounded-md bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition">
                  View Full Profile
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* second row revealed on click with left->right transition */}
        <div className={`grid md:grid-cols-3 gap-8 mt-8 overflow-hidden ${showAll ? "max-h-[2000px]" : "max-h-0"} transition-all duration-500`}>
          {agents.slice(3).map((a) => (
            <article
              key={a.id}
              className={`rounded-2xl overflow-hidden bg-white shadow-[0_15px_40px_rgba(0,0,0,0.06)] border border-gray-100 transform transition-all duration-500 ${
                animateIn ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0"
              }`}
            >
              <div className="relative">
                <img src={a.img} alt={a.name} className="w-full h-72 object-cover" />
                <Badge text={a.badge} />
              </div>
              <div className="px-8 py-6 text-center">
                <h3 className="text-xl font-semibold text-gray-900">{a.name}</h3>
                <div className="mt-1 text-emerald-700 text-sm tracking-wide">{a.title}</div>
                <div className="mt-6 flex items-center justify-between gap-4 px-2 py-4 rounded-xl border border-gray-200 bg-gray-50">
                  {a.stats.map((s) => (
                    <Stat key={s.label} value={s.value} label={s.label} />
                  ))}
                </div>
                <div className="mt-6 text-sm text-gray-600 flex items-center justify-center gap-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
                  {a.location}
                </div>
                <div className="mt-5 flex items-center justify-center gap-3 flex-wrap">
                  {a.tags.map((t) => (
                    <Tag key={t} text={t} />
                  ))}
                </div>
                <button className="mt-8 w-full h-11 rounded-md bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition">
                  View Full Profile
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={handleShowAll}
            className={`inline-flex items-center gap-2 px-6 h-11 rounded-full border transition ${
              showAll ? "bg-emerald-600 text-white border-emerald-600" : "border-gray-300 text-gray-700 hover:bg-gray-50"
            }`}
          >
            {showAll ? "Hide Agents" : "Explore All Our Agents"}
            <span className="text-lg">›</span>
          </button>
        </div>
      </div>
    </section>
  );
}
