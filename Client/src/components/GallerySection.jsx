import React from "react";
import Gallery1Img from "../assets/gallery1.jpg";
import Gallery2Img from "../assets/gallery2.jpg";
import Gallery3Img from "../assets/gallery3.jpg";
import Gallery4Img from "../assets/gallery4.jpg";
import Gallery5Img from "../assets/gallery5.jpg";
import Gallery6Img from "../assets/gallery6.jpg";
import Gallery7Img from "../assets/gallery7.jpg";
import Gallery8Img from "../assets/gallery8.jpg";

const pics = [
  {
    id: 1,
    img: Gallery1Img,
    title: "Kayak Adventure",
    meta: "5 Days • Outdoor",
    price: "$980",
  },
  {
    id: 2,
    img: Gallery2Img,
    title: "Helicopter Tour",
    meta: "3 Days • Scenic",
    price: "$1,560",
  },
  {
    id: 3,
    img: Gallery3Img,
    title: "Istanbul Explorer",
    meta: "7 Days • Europe",
    price: "$1,250",
  },
  {
    id: 4,
    img: Gallery4Img,
    title: "Mountain Hike",
    meta: "2 Days • Trekking",
    price: "$690",
  },
  {
    id: 5,
    img: Gallery5Img,
    title: "Old City Walk",
    meta: "1 Day • Culture",
    price: "$120",
  },
  {
    id: 6,
    img: Gallery6Img,
    title: "Forest Trail",
    meta: "2 Days • Nature",
    price: "$260",
  },
  {
    id: 7,
    img: Gallery7Img,
    title: "European City",
    meta: "6 Days • Europe",
    price: "$1,560",
  },
  {
    id: 8,
    img: Gallery8Img,
    title: "Piazza Tour",
    meta: "1 Day • City",
    price: "$90",
  },
];

const Card = ({ p }) => (
  <div className="relative group rounded-2xl overflow-hidden shadow hover:shadow-xl transition">
    <img src={p.img} alt={p.title} className="w-full h-72 object-cover" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition" />
    <div className="pointer-events-none absolute inset-0 p-5 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition">
      <div className="flex items-center justify-between text-white text-xs mb-2">
        <span className="bg-emerald-500/90 px-2 py-1 rounded">POPULAR</span>
        <span className="bg-white/90 text-gray-900 px-2 py-1 rounded">{p.price}</span>
      </div>
      <h3 className="text-white text-lg font-semibold">{p.title}</h3>
      <div className="text-gray-200 text-sm mt-1">{p.meta}</div>
      <div className="mt-3 flex items-center gap-2 text-amber-400">
        <span>★ ★ ★ ★ ☆</span>
      </div>
      <button className="mt-4 self-start bg-emerald-600 text-white text-xs font-semibold rounded-full px-3 py-1">EXPLORE TOUR</button>
    </div>
  </div>
);

export default function GallerySection() {
  return (
    <section className="min-h-screen flex items-center bg-white pt-0 pb-16">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="mb-12 text-center">
          <h2 className="text-5xl font-bold text-gray-900">The Gallery</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-4xl mx-auto">Discover the art of fine living through our handpicked gallery, <br /> where every home reflects elegance, comfort, and timeless beauty.</p>
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          {pics.map((p) => (
            <Card key={p.id} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
