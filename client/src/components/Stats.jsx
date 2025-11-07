import React from 'react';

const Stats = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
      <div className="flex flex-1 flex-col gap-2 rounded-xl p-6 light-card">
        <p className="text-text-secondary text-base font-medium leading-normal">Payment Success Rate</p>
        <p className="text-primary tracking-light text-3xl font-bold leading-tight">85%</p>
      </div>
      <div className="flex flex-1 flex-col gap-2 rounded-xl p-6 light-card">
        <p className="text-text-secondary text-base font-medium leading-normal">Verified Freelancers</p>
        <p className="text-primary tracking-light text-3xl font-bold leading-tight">200K+</p>
      </div>
      <div className="flex flex-1 flex-col gap-2 rounded-xl p-6 light-card">
        <p className="text-text-secondary text-base font-medium leading-normal">Successful Projects</p>
        <p className="text-primary tracking-light text-3xl font-bold leading-tight">500K+</p>
      </div>
      <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl p-6 light-card items-center justify-center text-center">
        <div className="nft-badge flex h-20 w-20 items-center justify-center rounded-full">
          <span className="material-symbols-outlined text-4xl text-primary scale-110">verified_user</span>
        </div>
        <p className="text-text-primary text-base font-bold leading-normal mt-2">Reputation NFT Badge System</p>
      </div>
    </div>
  );
};

export default Stats;