import React from "react";
import { motion } from "framer-motion";

const Stats = () => {
  const stats = [
    {
      title: "Payment Success Rate",
      value: "99.2%",
      description: "Secure and timely transactions",
    },
    {
      title: "Verified Freelancers",
      value: "250K+",
      description: "Top-tier skilled professionals",
    },
    {
      title: "Successful Projects",
      value: "600K+",
      description: "Completed with excellence",
    },
  ];

  return (
    <section
      className="relative py-24 bg-gradient-to-b from-white via-slate-50 to-white overflow-hidden"
      id="stats"
    >
      {/* Subtle background accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(15,23,42,0.05),transparent_70%)]" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-bold text-slate-900 tracking-tight">
            Trusted by Global Talent
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Join thousands of freelancers and companies building their future
            with{" "}
            <span className="font-semibold text-slate-900">WorkIntel</span>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Animated stat cards */}
          {stats.map((stat, i) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <StatCard {...stat} />
            </motion.div>
          ))}

          {/* NFT Badge Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="relative flex flex-col items-center justify-center text-center rounded-2xl p-8 bg-gradient-to-br from-slate-900 to-slate-800 shadow-lg border border-slate-700 hover:shadow-xl transition-all duration-300"
          >
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/10 backdrop-blur-md mb-6 border border-slate-700">
              <img src="/public/approved.png"/>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              NFT Badge System
            </h3>
            <p className="text-slate-300 text-sm">
              Blockchain-verified reputation
            </p>

            {/* Decorative glow */}
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-emerald-500/20 to-cyan-400/10 blur-lg opacity-40" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const StatCard = ({ title, value, description }) => (
  <div className="group h-63 flex justify-center items-center relative bg-white border border-slate-200 rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-300">
    <div className="relative space-y-3">
      <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">
        {title}
      </p>
      <h3 className="text-4xl font-bold text-slate-900">{value}</h3>
      <p className="text-slate-600 text-sm">{description}</p>
      <div className="h-1 w-16 bg-emerald-500 rounded-full transform origin-left group-hover:scale-x-125 transition-transform" />
    </div>
  </div>
);

export default Stats;
