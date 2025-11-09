import { motion } from "framer-motion";
import React, { useState, useEffect } from "react";
const Features = () => (
  <section id="features" className="py-24 bg-slate-50">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-4xl font-bold text-slate-900">
          Intelligent Features
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Designed to make freelancing faster, fairer, and more transparent
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          {
            title: "AI Matching",
            desc: "Connects you with projects aligned to your unique strengths.",
            
          },
          {
            title: "Fair Pricing",
            desc: "Get AI-driven insights to charge the right rates.",
            
          },
          {
            title: "Analytics",
            desc: "Track your growth with smart, actionable dashboards.",
            
          },
          {
            title: "Transparency",
            desc: "Understand every AI decision that affects your work.",
            
          },
        ].map(({ title, desc}, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.03 }}
            className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-300"
          >
            
            <h3 className="text-xl font-semibold text-slate-900 mb-2">
              {title}
            </h3>
            <p className="text-slate-600 leading-relaxed">{desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);


export default Features