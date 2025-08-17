


"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

interface Testimonial {
  name: string;
  role: string;
  message: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Martin Doe",
    role: "Happy Clubber",
    message:
      "Posuere tellus imperdiet facilisis. Curabitur vitae faucibus tellus, eu semper nunc finiplacer suspendi potenti. Praesent vel sem seming faucibus tellus semper nunc finibus placer vulputate interdum.",
    avatar: "/avatar/martin.jpg",
  },
  {
    name: "Sarah Lee",
    role: "Wedding Planner",
    message:
      "Our event was a huge success thanks to this seating system. The process was fast, easy, and our guests loved the arrangements.",
    avatar: "/avatar/sarah.jpg",
  },
  {
    name: "David Kim",
    role: "Corporate Organizer",
    message:
      "The AI-driven seating plan saved hours of manual work. The export options were also super handy for the event staff.",
    avatar: "/avatar/martin.jpg",
  },
];

export default function Testimonial() {
  const [current, setCurrent] = useState(0);

  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full pt-16 pb-20 bg-gray-100 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        <div className="text-center md:text-left">
          <p className="uppercase text-[#845331] text-lg sm:text-xl font-semibold mb-2">
            Our Testimonials
          </p>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl dm-serif-font mb-6 leading-snug">
            Satisfied Clients Say About Us
          </h2>
        </div>

        
        <div className="relative bg-white flex flex-col justify-between rounded-xl shadow-lg p-6 sm:p-8 h-auto min-h-[22rem]">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <Image
                src={testimonials[current].avatar}
                alt={testimonials[current].name}
                width={60}
                height={60}
                className="rounded-full object-cover"
              />
              <div>
                <h3 className="font-semibold font-sans text-lg sm:text-xl">
                  {testimonials[current].name}
                </h3>
                <p className="text-[#845331] text-sm sm:text-base">
                  {testimonials[current].role}
                </p>
              </div>
            </div>

            <p className="text-gray-700 text-base sm:text-lg lg:text-xl mb-6 font-sans">
              {testimonials[current].message}
            </p>
          </div>


          <div className="flex gap-2 justify-center md:justify-start">
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`w-3 h-3 rounded-full cursor-pointer transition ${
                  i === current ? "bg-[#845331]" : "bg-gray-400"
                }`}
                onClick={() => setCurrent(i)}
              ></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
