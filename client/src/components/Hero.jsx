import React from 'react';

const Hero = () => {
  return (
    <div className="py-16 sm:py-24 @container">
      <div className="flex flex-col gap-10 px-4 @[864px]:flex-row @[864px]:items-center">
        <div className="flex flex-col gap-8 flex-1 @[864px]:justify-center">
          <div className="flex flex-col gap-4 text-left">
            <h1 className="text-text-primary text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl lg:text-6xl">
              Transparent Freelancing Powered by Explainable AI.
            </h1>
            <h2 className="text-text-secondary text-base font-normal leading-normal @[480px]:text-lg">
              Find reliable projects, get paid fairly, and grow intelligently.
            </h2>
          </div>
          <div className="flex-wrap gap-4 flex">
            <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-opacity-90 transition-opacity">
              <span className="truncate">Find Work</span>
            </button>
            <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-white text-primary text-base font-bold leading-normal tracking-[0.015em] border border-primary hover:bg-primary-light transition-colors">
              <span className="truncate">Hire Talent</span>
            </button>
          </div>
        </div>
        <div 
          className="w-full flex-1 bg-center bg-no-repeat aspect-square bg-cover rounded-xl @[864px]:w-full" 
          data-alt="Abstract visualization of AI network connections with nodes and lines in teal and blue gradients."
          style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB5_wnF_v_WN0GIMW0YeK8z4kL6FiLPvMUlU5W_9DOMD0Gc10mMru1kEFhcqSZYiZHJd83vx_TKlMCca0BdnpezUOwsyrXx9gElKZWZw3ZnTHxBfd7qCT1uTU5VsoIpAQ8nznats-RxdWDXe322Q_bNIFLLAJ8hpojFzWM3pUpHpv0u02zoNM4lZPyx1j3OK3VkCH4Dt2vLOprf74U3yl65p6a2_sHUmRIjJ6BaIlmXcRwB83i4VXq-l5bSI-PsZaGgTaawgBFvfas")'}}
        />
      </div>
    </div>
  );
};

export default Hero;