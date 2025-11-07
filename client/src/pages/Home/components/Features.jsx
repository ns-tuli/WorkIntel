import React from "react";

const Features = () => {
  return (
    <section
      className="py-20 @container bg-gradient-to-b from-transparent to-primary/5 rounded-3xl"
      id="features"
    >
      <div className="flex flex-col gap-10 px-4">
        <div className="flex flex-col gap-4 max-w-3xl mx-auto text-center">
          <h2 className="text-text-primary text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl">
            Powered by Intelligent Features
          </h2>
          <p className="text-text-secondary text-xl font-normal leading-normal">
            Experience the future of freelancing with our AI-powered platform
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 p-4">
          <FeatureCard
            icon="model_training"
            title="AI Matching"
            description="Our intelligent system connects you with the perfect projects based on your skills and experience"
            gradient="from-blue-500/20 to-primary/20"
          />
          <FeatureCard
            icon="price_check"
            title="Fair Pricing"
            description="Get market-competitive rates with our AI-driven pricing recommendations"
            gradient="from-green-500/20 to-primary/20"
          />
          <FeatureCard
            icon="monitoring"
            title="Growth Analytics"
            description="Track your progress and get personalized recommendations for skill development"
            gradient="from-purple-500/20 to-primary/20"
          />
          <FeatureCard
            icon="psychology"
            title="Explainable AI"
            description="Understand exactly how our AI makes decisions for complete transparency"
            gradient="from-orange-500/20 to-primary/20"
          />
        </div>
      </div>

      <div className="mt-20 px-4">
        <div className="bg-white rounded-2xl p-8 sm:p-12 light-card max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">
                Ready to Transform Your Career?
              </h3>
              <p className="text-text-secondary text-lg mb-8">
                Join thousands of successful freelancers who have taken control
                of their career with WorkIntel
              </p>
              <button className="flex min-w-[200px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-14 px-8 bg-primary text-white text-lg font-bold leading-normal tracking-[0.015em] hover:bg-opacity-90 transition-opacity">
                <span className="truncate">Get Started Now</span>
              </button>
            </div>
            <div className="hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1471&q=80"
                alt="Team collaboration"
                className="rounded-xl w-full h-[300px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FeatureCard = ({ icon, title, description, gradient }) => {
  return (
    <div className="group hover:scale-105 transition-all duration-300">
      <div
        className={`flex flex-1 gap-6 rounded-xl p-8 light-card flex-col relative overflow-hidden`}
      >
        <div
          className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-20 group-hover:opacity-30 transition-opacity`}
        />
        <div className="text-primary">
          <span className="material-symbols-outlined text-4xl">{icon}</span>
        </div>
        <div className="flex flex-col gap-2 relative">
          <h3 className="text-text-primary text-xl font-bold leading-tight">
            {title}
          </h3>
          <p className="text-text-secondary text-base">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default Features;
