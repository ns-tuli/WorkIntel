import { motion } from "framer-motion";
import React, { useState, useEffect } from "react";
const Hero = () => {
  return (
    <div className="relative min-h-screen flex items-center bg-gradient-to-b from-slate-50 via-white to-slate-100 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(15,23,42,0.05),transparent_60%)]"></div>
      <div className="relative max-w-7xl mx-auto px-6 py-32 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          

          <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-slate-900 tracking-tight">
            Empower Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-emerald-600">
              Freelancing Journey
            </span>
          </h1>

          <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
            Connect with projects tailored to your skills through AI-powered
            matching. Work smarter, grow faster, and earn more — transparently.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="group px-8 py-3.5 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transition-all duration-200 flex items-center gap-2 shadow-sm">
              Find Work
              <svg
                className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </button>
            <button className="px-8 py-3.5 bg-white text-slate-900 rounded-lg font-semibold border border-slate-300 hover:bg-slate-50 transition-all duration-200 shadow-sm">
              Hire Talent
            </button>
          </div>

          <div className="flex flex-wrap gap-8 pt-4 border-t border-slate-200">
            {["Verified Talents", "24/7 Support", "Secure Payments"].map(
              (text, i) => (
                <div key={i} className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-emerald-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="text-slate-700 text-sm font-medium">
                    {text}
                  </span>
                </div>
              )
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-white/80 backdrop-blur-md">
            <img
              src="/public/ok.avif"
              alt="Freelancer"
              className="w-full h-[600px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero