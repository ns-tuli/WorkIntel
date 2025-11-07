import React from 'react';

const Header = () => {
  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-border-color px-4 sm:px-10 py-4">
      <div className="flex items-center gap-4">
        <div className="size-6 text-primary">
          <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <path clipRule="evenodd" d="M12.0799 24L4 19.2479L9.95537 8.75216L18.04 13.4961L18.0446 4H29.9554L29.96 13.4961L38.0446 8.75216L44 19.2479L35.92 24L44 28.7521L38.0446 39.2479L29.96 34.5039L29.9554 44H18.0446L18.04 34.5039L9.95537 39.2479L4 28.7521L12.0799 24Z" fill="currentColor" fillRule="evenodd" />
          </svg>
        </div>
        <h2 className="text-text-primary text-xl font-bold leading-tight tracking-[-0.015em]">WorkIntel</h2>
      </div>
      
      <div className="hidden md:flex flex-1 justify-end gap-8">
        <div className="flex items-center gap-9">
          <a className="text-text-secondary text-sm font-medium leading-normal hover:text-primary transition-colors" href="#">How it Works</a>
          <a className="text-text-secondary text-sm font-medium leading-normal hover:text-primary transition-colors" href="#">About</a>
          <a className="text-text-secondary text-sm font-medium leading-normal hover:text-primary transition-colors" href="#">Login</a>
        </div>
        <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-opacity-90 transition-opacity">
          <span className="truncate">Sign Up</span>
        </button>
      </div>

      <div className="md:hidden">
        <button className="text-text-primary">
          <span className="material-symbols-outlined text-3xl">menu</span>
        </button>
      </div>
    </header>
  );
};

export default Header;