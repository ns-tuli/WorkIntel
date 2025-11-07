import React from "react";

const Hero = () => {
  return (
    <div className="py-16 sm:py-24 @container min-h-[90vh] flex items-center">
      <div className="flex flex-col gap-12 px-4 @[864px]:flex-row @[864px]:items-center">
        <div className="flex flex-col gap-10 flex-1 @[864px]:justify-center">
          <div className="flex flex-col gap-6 text-left">
            <h1 className="text-text-primary text-5xl font-black leading-tight tracking-[-0.033em] @[480px]:text-6xl lg:text-7xl max-w-[16ch]">
              Transform Your Freelancing Journey with AI
            </h1>
            <h2 className="text-text-secondary text-xl font-normal leading-normal @[480px]:text-2xl max-w-[40ch]">
              Join the future of work where AI-powered matching connects you
              with perfect opportunities while ensuring transparency and growth.
            </h2>
          </div>
          <div className="flex flex-wrap gap-4">
            <button className="flex min-w-[180px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-14 px-8 bg-primary text-white text-lg font-bold leading-normal tracking-[0.015em] hover:bg-opacity-90 transition-opacity">
              <span className="truncate">Find Work</span>
            </button>
            <button className="flex min-w-[180px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-14 px-8 bg-white text-primary text-lg font-bold leading-normal tracking-[0.015em] border-2 border-primary hover:bg-primary-light transition-colors">
              <span className="truncate">Hire Talent</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-8 items-center text-text-secondary">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">
                verified
              </span>
              <span>Verified Talents</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">
                schedule
              </span>
              <span>24/7 Support</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">
                security
              </span>
              <span>Secure Payments</span>
            </div>
          </div>
        </div>

        <div className="flex-1 relative min-h-[500px] @[864px]:min-h-[600px]">
          <div
            className="w-full h-full absolute inset-0 bg-center bg-no-repeat bg-cover rounded-2xl"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB5_wnF_v_WN0GIMW0YeK8z4kL6FiLPvMUlU5W_9DOMD0Gc10mMru1kEFhcqSZYiZHJd83vx_TKlMCca0BdnpezUOwsyrXx9gElKZWZw3ZnTHxBfd7qCT1uTU5VsoIpAQ8nznats-RxdWDXe322Q_bNIFLLAJ8hpojFzWM3pUpHpv0u02zoNM4lZPyx1j3OK3VkCH4Dt2vLOprf74U3yl65p6a2_sHUmRIjJ6BaIlmXcRwB83i4VXq-l5bSI-PsZaGgTaawgBFvfas")',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent rounded-2xl"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
