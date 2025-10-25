import React, { useEffect, useState } from "react";
import test1Img from "../assets/test1.jpg";
import test2Img from "../assets/test2.jpg";
import test3Img from "../assets/test3.jpg";
import test4Img from "../assets/test4.jpg";

const items = [
  {
    id: 1,
    name: "Sara Wilsson",
    role: "Designer",
    text:
      "The agent's market knowledge was exceptional. They guided us smoothly through every step and helped us secure our dream home well within our budget.",
    avatar: test1Img,
  },
  {
    id: 2,
    name: "Jhanvi Kapoor",
    role: "Homeowner",
    text:
      "We were truly impressed by their negotiation skills. Not only did they sell our property quickly, but they got us a price higher than we expected.",
    avatar: test2Img,
  },
  {
    id: 3,
    name: "Michael Brown",
    role: "Investor",
    text:
      "The communication was outstanding—prompt, clear, and reliable throughout the entire process. We felt completely confident and trusted their advice implicitly.",
    avatar: test3Img,
  },
  {
    id: 4,
    name: "Aisha Khan",
    role: "Agent",
    text:
      "They went above and beyond our expectations! Their attention to detail made the complex closing process incredibly simple and stress-free for us.",
    avatar: test4Img,
  },
];

export default function TestimonialsSection() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % items.length), 4500);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            What Our Customers Are Saying
          </h2>
        </div>

        {/* slider viewport */}
        <div className="relative overflow-hidden">
          {/* slides track */}
          <div
            className="flex transition-transform duration-700"
            style={{ transform: `translateX(-${i * 100}%)` }}
          >
            {items.map((t) => (
              <div key={t.id} className="w-full flex-shrink-0">
                {/* content grid: left fixed area for text, right fixed area for image */}
                <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-8 md:gap-12">
                  {/* LEFT: text area (spans 7 / 12 on md and above) */}
                  <div className="md:col-span-7 order-2 md:order-1">
                    {/* ensure text width is limited so it won't run under image */}
                    <div className="pl-6 md:pl-8 border-l-4 border-rose-300 max-w-3xl">
                      <div className="text-rose-300 text-5xl leading-none mb-4">“</div>
                      <p className="text-xl md:text-2xl text-gray-700 leading-relaxed">
                        {t.text}
                      </p>
                      <div className="text-rose-300 text-5xl leading-none mt-3">”</div>

                      <div className="mt-8">
                        <div className="text-2xl font-semibold text-gray-900">
                          {t.name}
                        </div>
                        <div className="text-gray-500">{t.role}</div>
                        <div className="mt-3 text-amber-400">★ ★ ★ ★ ★</div>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT: image area (spans 5 / 12) */}
                  <div className="md:col-span-5 order-1 md:order-2 flex justify-center md:justify-end">
                    {/* flex-shrink-0 prevents image from shrinking and ensures it doesn't overlap text */}
                    <div className="flex-shrink-0">
                      <img
                        src={t.avatar}
                        alt={t.name}
                        className="w-96 h-96 md:w-[28rem] md:h-[28rem] object-cover rounded-full shadow-2xl"

                        style={{ display: "block" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* pagination dots */}
          <div className="mt-10 flex items-center justify-center gap-3">
            {items.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-3 w-3 rounded-full transition-colors ${
                  i === idx ? "bg-rose-500" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
