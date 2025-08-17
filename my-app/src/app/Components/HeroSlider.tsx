"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

interface Slide {
  id: number;
  title: string;
  subtitle: string;
  buttonText: string;
  background: string;
}

const slides: Slide[] = [
  {
    id: 1,
    title: "Smart Event Seating",
    subtitle: "Plan Perfect Events Effortlessly",
    buttonText: "Get Started",
    background: "/birth.jpg", 
  },
  {
    id: 2,
    title: "AI-Optimized Arrangements",
    subtitle: "Your Guests, Seated With Care",
    buttonText: "Get Started",
    background: "/wedding.png",
  },
  {
    id: 3,
    title: "From Guest List to Perfect Map",
    subtitle: "Seating Has Never Been This Easy",
    buttonText: "Get Started",
    background: "/Engage.jpg",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-[100vh] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <Image
            src={slide.background}
            alt={slide.title}
            fill
            priority={index === 0}
            className="object-cover"
          />
         
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(133,99,78,0.8)_0%,rgba(255,227,150,0.8)_100%)]"></div>


        

          
          <div className="relative z-20 flex flex-col items-center justify-center h-full text-center text-white px-4">
            <h2 className="text-4xl md:text-6xl font-extrabold mb-4 [text-shadow:_4px_4px_8px_rgba(0,0,0,0.4)]">
              {slide.title}
            </h2>
            <p className="text-lg md:text-xl mb-6">{slide.subtitle}</p>
            <Link href={'/signin'}>
              <button className="bg-white cursor-pointer text-[#845331] font-semibold px-6 py-3 rounded-full hover:bg-gray-700 hover:text-white transition duration-300">
                {slide.buttonText}
              </button>
            </Link>
          </div>
        </div>
      ))}


      <div className="absolute bottom-6 w-full flex justify-center gap-2 z-30">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              current === i ? "bg-white" : "bg-white/50"
            }`}
            onClick={() => setCurrent(i)}
          ></button>
        ))}
      </div>
    </section>
  );
}
