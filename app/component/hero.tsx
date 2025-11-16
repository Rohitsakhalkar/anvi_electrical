"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const slides = [
  { src: "/wire.png", title: "Premium Electrical Wires", desc: "Durable, flexible, and safe wiring solutions." },
  { src: "/switch.png", title: "Switches & Boards", desc: "High quality switches for every household." },
  { src: "/pipe.png", title: "PVC & Electrical Pipes", desc: "Strong protection for your wiring.", loading:"eager" },
  { src: "/ledlights.jpg", title: "LED Lights", desc: "Bright, energy-efficient lighting options." },
  { src: "/bulb.png", title: "Bulbs & Holders", desc: "Affordable and long-lasting lighting." },
];

function Hero() {
  const [current, setCurrent] = useState(0);

  
  const autoplayRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    autoplayRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current);
    };
  }, []);

  return (
    <section className="relative w-full bg-gradient-to-b from-[#0f0f0f] to-[#1c1c1c] text-white py-10">
      <div className="max-w-5xl mx-auto">

        <Carousel className="relative w-full max-w-[400px] mx-auto">
          <CarouselContent>

            {slides.map((slide, index) => (
              <CarouselItem
                key={index}
                className={`transition-opacity duration-700 ${
                  current === index ? "opacity-100" : "opacity-0 absolute"
                }`}
              >
                <div className="relative">
                  <Image
                    src={slide.src}
                    alt={slide.title}
                    width={900}
                    height={400}
                    className="mx-auto rounded-2xl shadow-xl hover:scale-[1.02] transition-all duration-500"
                  />

                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center w-full px-4">
                    <h2 className="text-2xl font-bold">{slide.title}</h2>
                    <p className="text-sm opacity-80 mt-1">{slide.desc}</p>
                    <button onClick={()=>window.open("https://wa.me/918722093659","_blank")} className="mt-4 px-6 py-2 bg-white text-black rounded-lg hover:bg-gray-200 transition">
                      Contact Us
                    </button>
                  </div>
                </div>
              </CarouselItem>
            ))}

          </CarouselContent>

         
        </Carousel>

        <div className="flex justify-center mt-6 gap-2">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full transition-all ${
                current === index ? "bg-white" : "bg-white/40"
              }`}
            ></div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Hero;
