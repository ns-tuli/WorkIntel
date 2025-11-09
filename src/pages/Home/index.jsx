import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Features from "./components/Features";
import Footer from "../../components/common/Footer";

const Home = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      {/* Main Container */}
      <div className="flex flex-col flex-1 w-full">
        {/* Remove inner padding/margin for full width */}
        <div className="flex flex-col flex-1 w-full">
          {/* Header */}
          <Header />
          {/* Main Content */}
          <main className="flex flex-col flex-1 w-full">
            <Hero />
            <Stats />
            <Features />
          </main>
          {/* Footer */}
          <Footer />
        </div>
      </div>

      {/* AI Assistant Button */}
      <button className="fixed bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg hover:bg-opacity-90 transition-all">
        <span className="material-symbols-outlined text-3xl">smart_toy</span>
      </button>
    </div>
  );
};

export default Home;
