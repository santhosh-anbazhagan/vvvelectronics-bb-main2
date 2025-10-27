
import React from "react";
import { Rocket, Star } from "lucide-react";

const MissionVision = () => {
  return (
    <section className="section relative">
      <div className="absolute inset-0 bg-industrial opacity-5"></div>
      <div className="container mx-auto relative z-10">
        <h2 className="section-title gradient-text">Mission & Vision</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="card hover:border-l-4 hover:border-[#ffaa33] transition-all">
            <div className="bg-[#ffaa33] bg-opacity-10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6">
              <Star className="text-[#ffaa33] h-8 w-8" />
            </div>
            <div className="power-line w-1/3 mb-4"></div>
            <h3 className="text-xl md:text-2xl font-semibold mb-4">Our Mission</h3>
            <p className="text-brand-gray">
              Our mission is to provide superior transformer solutions that enhance efficiency and reliability. We envision a future where our products are integral to the success of businesses worldwide.
            </p>
          </div>

          <div className="card hover:border-l-4 hover:border-[#00bfff] transition-all">
            <div className="bg-[#00bfff] bg-opacity-10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6">
              <Rocket className="text-[#00bfff] h-8 w-8" />
            </div>
            <div className="power-line w-1/3 mb-4"></div>
            <h3 className="text-xl md:text-2xl font-semibold mb-4">Our Vision</h3>
            <p className="text-brand-gray">
              To become the most trusted and innovative provider of transformer solutions, powering the future of industries with superior quality and customer-focused excellence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
