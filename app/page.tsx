"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Resend } from "resend";
import Contact from "./components/Contact";

const resend = new Resend('re_RD1ac6fL_6mddcys5hXQE1KBBfFna7E4D');
const portfolioImages = [
    { src: "/photos/castle.jpg", alt: "Editorial portrait" },
    { src: "/photos/cruiser.jpg", alt: "Studio lighting" },
    { src: "/photos/plane.jpg", alt: "Aircraft photography" },
    { src: "/photos/Estreet.jpg", alt: "Street photography" },
  ];
export default function Home() {

  return (
    <div className="bg-neutral-50 text-neutral-900 font-sans">
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-10 py-6 z-50 bg-transparent">
        <div className="text-lg tracking-widest">CAPTURE LUX</div>
        <div className="space-x-8 text-sm tracking-wide">
          <a href="#portfolio">Portfolio</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hook */}
        <section className="h-screen flex items-center justify-center relative pt-16">
          
          {/* Background image (slightly shorter, pushed down) */}
          <img
            src="/photos/sunsetice.JPEG"
            alt="Hero"
            className="absolute bottom-0 w-full h-[90%] object-cover"
          />

          {/* Overlay */}
          <div className="absolute bottom-0 w-full h-[90%] bg-black/30" />

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative text-center text-white px-6"
          >
            <h1 className="text-5xl md:text-7xl font-light tracking-wide">
              Welcome to Capture Lux
            </h1>
            <p className="mt-4 text-sm tracking-widest max-w-xl mx-auto">
              Portrait & Editorial Photography that aims to not only reshape your brand but also reshape how you or your company are perceived.
            </p>
          </motion.div>

        </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="px-10 py-32">
        <h2 className="text-2xl mb-12 tracking-wide">Portfolio</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {portfolioImages.map((image, index) => (
            <div key={index} className="overflow-hidden group">
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-[500px] object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="px-10 py-32 grid md:grid-cols-2 gap-16 items-center"
      >
        <img
          src="/photos/1.JPEG"
          className="w-full h-[500px] object-cover"
        />

        <div className="max-w-md">
          <h2 className="text-2xl mb-6 tracking-wide">About</h2>
          <p className="text-sm leading-relaxed text-neutral-700">
            I specialize in high-end portrait and editorial photography,
            capturing moments with precision, emotion, and refined simplicity.
          </p>
        </div>
      </section>
      <Contact />
      {/* FOOTER */}
      <footer className="px-10 py-10 text-xs text-neutral-500">
        © {new Date().getFullYear()} ML Holdings Company, All rights reserved.
      </footer>
    </div>
  );
}
