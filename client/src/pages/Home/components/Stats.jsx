import React from "react";

const Stats = () => {
  return (
    <section className="py-20 @container" id="stats">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4">Trusted by Global Talent</h2>
        <p className="text-text-secondary text-lg">
          Join thousands of freelancers and companies building their future with
          WorkIntel
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-4">
        <StatCard
          title="Payment Success Rate"
          value="85%"
          description="Secure and timely payments"
        />
        <StatCard
          title="Verified Freelancers"
          value="200K+"
          description="Skilled professionals"
        />
        <StatCard
          title="Successful Projects"
          value="500K+"
          description="Completed with satisfaction"
        />
        <div className="flex min-w-[200px] flex-1 flex-col gap-4 rounded-xl p-8 light-card items-center justify-center text-center">
          <div className="nft-badge flex h-24 w-24 items-center justify-center rounded-full">
            <span className="material-symbols-outlined text-5xl text-primary">
              verified_user
            </span>
          </div>
          <div>
            <p className="text-text-primary text-lg font-bold leading-normal mb-2">
              NFT Badge System
            </p>
            <p className="text-text-secondary text-sm">
              Blockchain-verified reputation
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

const StatCard = ({ title, value, description }) => (
  <div className="flex flex-1 flex-col gap-3 rounded-xl p-8 light-card">
    <p className="text-text-secondary text-lg font-medium leading-normal">
      {title}
    </p>
    <p className="text-primary text-4xl font-bold leading-tight">{value}</p>
    <p className="text-text-secondary text-sm">{description}</p>
  </div>
);

export default Stats;
