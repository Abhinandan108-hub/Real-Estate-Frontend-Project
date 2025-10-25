import React, { useEffect, useMemo, useState } from "react";
import Prop1Img from "../assets/property1.jpg";
import Prop2Img from "../assets/property2.jpg";
import Prop3Img from "../assets/property3.jpg";

const sample = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1600&auto=format&fit=crop",
    size: "2911 Sq Ft.",
    beds: 2,
    baths: 2,
    price: "$570,000",
    addr: "156/10 Sapling Street, Harrison, ACT 2914",
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1600&auto=format&fit=crop",
    size: "2911 Sq Ft.",
    beds: 2,
    baths: 2,
    price: "$1,570,000",
    addr: "156/10 Sapling Street, Harrison, ACT 2914",
  },
  {
    id: 3,
    img: Prop1Img,
    size: "2911 Sq Ft.",
    beds: 2,
    baths: 2,
    price: "$980,000",
    addr: "156/10 Sapling Street, Harrison, ACT 2914",
  },
  {
    id: 4,
    img: "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=1600&auto=format&fit=crop",
    size: "2280 Sq Ft.",
    beds: 3,
    baths: 2,
    price: "$820,000",
    addr: "29 Marble Avenue, Spring, CA",
  },
  {
    id: 5,
    img: Prop3Img,
    size: "1980 Sq Ft.",
    beds: 3,
    baths: 2,
    price: "$630,000",
    addr: "8 River Park, Austin, TX",
  },
  {
    id: 6,
    img: "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1600&auto=format&fit=crop",
    size: "2480 Sq Ft.",
    beds: 4,
    baths: 3,
    price: "$1,120,000",
    addr: "77 Lake View, Denver, CO",
  },
  {
    id: 7,
    img: Prop2Img,
    size: "1680 Sq Ft.",
    beds: 2,
    baths: 2,
    price: "$420,000",
    addr: "10 Ocean Drive, Miami, FL",
  },
  {
    id: 8,
    img: "https://images.unsplash.com/photo-1475855581690-80accde3ae2b?q=80&w=1600&auto=format&fit=crop",
    size: "3120 Sq Ft.",
    beds: 4,
    baths: 3,
    price: "$1,350,000",
    addr: "91 Sunset Blvd, LA, CA",
  },
  {
    id: 9,
    img: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1600&auto=format&fit=crop",
    size: "1320 Sq Ft.",
    beds: 2,
    baths: 1,
    price: "$310,000",
    addr: "5 Garden Street, Portland, OR",
  },
  {
    id: 10,
    img: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1600&auto=format&fit=crop",
    size: "2760 Sq Ft.",
    beds: 3,
    baths: 2,
    price: "$740,000",
    addr: "301 Pine Court, Seattle, WA",
  },
];

export default function PropertiesCarousel() {
  const slides = useMemo(() => {
    // 5 slides, 3 per slide → 15, cycle through list
    const extended = [...sample, ...sample, ...sample];
    const result = [];
    for (let i = 0; i < 5; i++) {
      result.push(extended.slice(i * 3, i * 3 + 3));
    }
    return result;
  }, []);

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 2200); // faster autoplay, consistent for all slides
    return () => clearInterval(id);
  }, [slides.length, paused]);

  return (
    <section className="bg-black py-16">
      <div className="max-w-7xl mx-auto px-6 text-center text-white">
        <h2 className="text-6xl md:text-4xl font-semibold pb-4">LATEST PROPERTIES</h2>
        <p className="mt-3 text-gray-300">
          From modern apartments and elegant villas 🌇 to peaceful farmhouses 🌿 and premium commercial spaces 💼 <br />every property reflects quality, comfort, and value 💎. <br />
          Your dream, your investment, your next great move — all in one place. 🚀
        </p>

        <div className="relative overflow-hidden mt-10 select-none">
          <div
            className="whitespace-nowrap transition-transform duration-700"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {slides.map((group, gi) => (
              <div key={gi} className="inline-block w-full align-top">
                <div className="grid md:grid-cols-3 gap-5 items-stretch">
                  {group.map((p) => (
                    <article
                      key={p.id}
                      onClick={() => setPaused(true)}
                      className="bg-[#1a1a1a] rounded-md overflow-hidden shadow h-full min-h-[520px] flex flex-col cursor-pointer"
                    >
                      <img src={p.img} alt="property" className="h-64 w-full object-cover flex-none" />
                      <div className="p-6 text-left flex flex-col flex-1">
                        <div className="flex items-center gap-6 text-sm text-gray-300">
                          <span>• {p.size}</span>
                          <span>🛏 {p.beds}</span>
                          <span>🛁 {p.baths}</span>
                        </div>
                        <div className="mt-4 text-3xl text-lime-400 font-semibold">{p.price}</div>
                        <div className="mt-4 text-gray-400 mt-auto">📍 {p.addr}</div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-center gap-2">
            {slides.map((_, i) => (
              <span
                key={i}
                className={`h-2 w-2 rounded-full ${index === i ? "bg-white" : "bg-gray-500"}`}
              ></span>
            ))}
          </div>
          {paused && (
            <button
              onClick={() => setPaused(false)}
              className="mt-4 inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white"
            >
              ▶ Resume autoplay
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
