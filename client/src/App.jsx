//App.jsx
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Features from './components/Features';
import Footer from './components/Footer';
import './App.css';

const App = () => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <div className="flex flex-1 justify-center px-4 md:px-10 lg:px-20 xl:px-40 py-5">
          <div className="layout-content-container flex w-full flex-col max-w-[1100px] flex-1">
            <Header />
            <main className="flex-grow">
              <Hero />
              <Stats />
              <Features />
            </main>
            <Footer />
          </div>
        </div>
      </div>

      {/* AI Assistant Button */}
      <button className="fixed bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg hover:bg-opacity-90 transition-all">
        <span className="material-symbols-outlined text-3xl">smart_toy</span>
      </button>
    </div>
  );
};

export default App;