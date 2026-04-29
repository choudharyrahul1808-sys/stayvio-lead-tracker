"use client";

import { motion } from "framer-motion";

export default function StayvioLanding() {
  return (
    <div className="font-sans text-gray-800">
      
      <div className="flex justify-between items-center p-6 shadow-sm sticky top-0 bg-white z-50">
        <h1 className="text-2xl font-bold">Stayvio</h1>
        <div className="flex gap-4">
          <button>Services</button>
          <button>Dashboard</button>
          <button className="bg-black text-white px-4 py-2 rounded">Book Demo</button>
        </div>
      </div>

      <section className="p-12 text-center bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
        <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-4xl font-bold mb-4">
          Grow Your Hotel Revenue with Smarter OTA Optimization
        </motion.h2>
        <p className="mb-6">
          Stayvio helps hotels dominate OTA platforms, Google listings, and social media.
        </p>
        <button className="bg-white text-black px-6 py-2 rounded">Book a Demo</button>
      </section>

      <section className="p-12 grid md:grid-cols-3 gap-6">
        {["OTA Optimization", "OTA Onboarding", "Google Business", "Social Media", "Meta Platforms", "Training"].map((s) => (
          <div key={s} className="p-6 border rounded-xl shadow">
            <h3 className="font-bold mb-2">{s}</h3>
            <p>Improve visibility and increase bookings.</p>
          </div>
        ))}
      </section>

      <footer className="p-6 text-center text-sm text-gray-500">
        © 2026 Stayvio
      </footer>

    </div>
  );
}