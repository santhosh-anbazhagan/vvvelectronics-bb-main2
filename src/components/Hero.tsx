import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Zap } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden pt-10">
      <div className="absolute inset-0 bg-industrial opacity-10"></div>
      
      {/* Animated electricity waves background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-full h-full">
          {/* Wave 1 - Top */}
          <div className="absolute top-[20%] left-0 w-full h-2 bg-gradient-to-r from-[#ffaa33] to-[#00bfff] opacity-60 blur-sm animate-wave-1"></div>
          
          {/* Wave 2 - Middle */}
          <div className="absolute top-[50%] left-0 w-full h-2 bg-gradient-to-r from-[#00bfff] to-[#ffaa33] opacity-60 blur-sm animate-wave-2"></div>
          
          {/* Wave 3 - Bottom */}
          <div className="absolute top-[80%] left-0 w-full h-2 bg-gradient-to-r from-[#ffaa33] to-[#00bfff] opacity-60 blur-sm animate-wave-3"></div>
          
          {/* Pulsing glow spots */}
          <div className="absolute top-[30%] left-[20%] w-32 h-32 rounded-full bg-[#ffaa33] opacity-20 blur-2xl animate-pulse-slow"></div>
          <div className="absolute top-[60%] left-[70%] w-40 h-40 rounded-full bg-[#00bfff] opacity-20 blur-2xl animate-pulse-medium"></div>
          <div className="absolute top-[10%] left-[60%] w-24 h-24 rounded-full bg-[#ffaa33] opacity-15 blur-2xl animate-pulse-fast"></div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-16 md:py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in relative z-10">
            <div className="flex items-center mb-4">
              <Zap className="text-[#ffaa33] h-6 w-6 mr-2 animate-pulse-glow" />
              <span className="text-[#ffaa33] text-lg">Powering Innovation</span>
            </div>
            <h1 className="font-display font-bold text-foreground mb-6">
              Transforming Energy with{" "}
              <span className="gradient-text glow">Superior Solutions</span>
            </h1>
            <div className="power-line w-1/2 mb-6"></div>
            <p className="text-lg text-brand-gray mb-8 max-w-lg">
              Your trusted partner in high-quality transformers. Specializing in step-down transformers, we deliver innovative solutions to meet your power needs.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/products" className="btn btn-primary">
                Explore Products
              </Link>
              <Link to="/contact" className="btn btn-outline group">
                Contact Us{" "}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-card animate-fade-in">
            <div className="aspect-video bg-gradient-to-br from-[#1e1e2f] to-[#0a0a15] opacity-90 rounded-2xl flex items-center justify-center relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="absolute w-full h-full">
                  <div className="absolute top-1/4 left-0 w-full h-1 bg-gradient-to-r from-[#ffaa33] to-[#00bfff] opacity-60 blur-sm"></div>
                  <div className="absolute top-2/4 left-0 w-full h-1 bg-gradient-to-r from-[#00bfff] to-[#ffaa33] opacity-60 blur-sm"></div>
                  <div className="absolute top-3/4 left-0 w-full h-1 bg-gradient-to-r from-[#ffaa33] to-[#00bfff] opacity-60 blur-sm"></div>
                </div>
                <img 
                  src="/images/hero/transformer-hero.png"
                  alt="Industrial Transformer"
                  className="w-full h-auto"
                />
                {/* <span className="relative z-10 text-4xl font-bold text-white font-display glow">
                  VVV Electronics
                </span> */}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  );
};

export default Hero;
