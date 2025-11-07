import React from "react";

const CTASection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-primary/5"></div>
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl backdrop-blur-sm bg-opacity-80">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-bold mb-6 text-text-primary">
                Ready to Transform Your Freelancing Career?
              </h2>
              <p className="text-xl text-text-secondary mb-8">
                Join thousands of successful freelancers who have taken control
                of their careers with WorkIntel's AI-powered platform.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="flex items-center justify-center h-14 px-8 bg-primary hover:bg-primary/90 text-white rounded-lg text-lg font-semibold transition-all transform hover:scale-105">
                  Get Started Now
                  <span className="material-symbols-outlined ml-2">
                    arrow_forward
                  </span>
                </button>
                <button className="flex items-center justify-center h-14 px-8 border-2 border-primary text-primary hover:bg-primary/5 rounded-lg text-lg font-semibold transition-all">
                  Schedule a Demo
                </button>
              </div>

              {/* Trust Badges */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <p className="text-sm text-text-secondary mb-4">
                  Trusted by leading companies
                </p>
                <div className="flex flex-wrap gap-8 items-center opacity-60">
                  {/* Add company logos here */}
                  <div className="h-8 w-24 bg-text-secondary/20 rounded"></div>
                  <div className="h-8 w-24 bg-text-secondary/20 rounded"></div>
                  <div className="h-8 w-24 bg-text-secondary/20 rounded"></div>
                </div>
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-6">
              <FeatureCard
                icon="workspace_premium"
                title="AI-Powered Matching"
                description="Find the perfect projects that match your skills and experience"
              />
              <FeatureCard
                icon="trending_up"
                title="Growth Analytics"
                description="Track your progress and identify areas for improvement"
              />
              <FeatureCard
                icon="verified"
                title="Verified Projects"
                description="Work with confidence on pre-vetted opportunities"
              />
              <FeatureCard
                icon="payments"
                title="Secure Payments"
                description="Get paid on time, every time with escrow protection"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FeatureCard = ({ icon, title, description }) => (
  <div className="p-4 rounded-xl bg-primary/5 hover:bg-primary/10 transition-colors">
    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
      <span className="material-symbols-outlined text-primary">{icon}</span>
    </div>
    <h3 className="font-semibold text-text-primary mb-1">{title}</h3>
    <p className="text-sm text-text-secondary">{description}</p>
  </div>
);

export default CTASection;
