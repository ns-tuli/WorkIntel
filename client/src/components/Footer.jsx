import React from 'react';

const Footer = () => {
  return (
    <footer className="flex flex-col gap-8 px-5 py-10 text-center border-t border-border-color @container">
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 @[480px]:flex-row @[480px]:justify-center">
        <a className="text-text-secondary hover:text-primary text-sm font-normal leading-normal transition-colors" href="#">Terms of Service</a>
        <a className="text-text-secondary hover:text-primary text-sm font-normal leading-normal transition-colors" href="#">Privacy Policy</a>
        <a className="text-text-secondary hover:text-primary text-sm font-normal leading-normal transition-colors" href="#">Contact Us</a>
        <a className="text-text-secondary hover:text-primary text-sm font-normal leading-normal transition-colors" href="#">FAQ</a>
      </div>
      
      <div className="flex flex-wrap justify-center gap-6">
        <SocialLink href="#" icon={TwitterIcon} />
        <SocialLink href="#" icon={LinkedInIcon} />
        <SocialLink href="#" icon={FacebookIcon} />
      </div>
      
      <p className="text-text-secondary/80 text-sm font-normal leading-normal">© 2024 WorkIntel, Inc. All rights reserved.</p>
    </footer>
  );
};

const SocialLink = ({ href, icon: Icon }) => (
  <a className="text-text-secondary hover:text-primary transition-colors" href={href}>
    <Icon />
  </a>
);

const TwitterIcon = () => (
  <svg aria-hidden="true" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
  </svg>
);

const LinkedInIcon = () => (
  <svg aria-hidden="true" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
    <path clipRule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.206v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.225-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-3.096 0 1.548 1.548 0 013.096 0zM6.55 8.026H3.46V16.34h3.09V8.026zM17.835 2H6.165A4.17 4.17 0 002 6.165v11.67A4.17 4.17 0 006.165 22h11.67A4.17 4.17 0 0022 17.835V6.165A4.17 4.17 0 0017.835 2z" fillRule="evenodd" />
  </svg>
);

const FacebookIcon = () => (
  <svg aria-hidden="true" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
    <path clipRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" fillRule="evenodd" />
  </svg>
);

export default Footer;