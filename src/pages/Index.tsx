import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MissionVision from "@/components/MissionVision";
import FeaturedWork from "@/components/FeaturedWork";
import Testimonials from "@/components/Testimonials";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SEO } from "@/components/SEO";

const Index = () => {
  return (
    <div className="min-h-screen">
      <SEO
        title="Home"
        description="VVV Electronics - Leading manufacturer of high-quality transformers and power solutions. Founded in 2005, we provide innovative electrical solutions for businesses worldwide."
        keywords="transformers, power solutions, electrical systems, VVV Electronics, industrial transformers"
        ogImage="/images/og-image.jpg"
        ogUrl="https://vvvelectronics.com"
        canonical="/"
      />
      <Navbar />
      <Hero />
      <MissionVision />
      <FeaturedWork />
      <Testimonials />
      
      {/* Transformer Types Section */}
      {/* <section className="section bg-brand-light/30">
        <div className="container mx-auto">
          <h2 className="section-title text-center">Our Core Transformer Solutions</h2>
          <p className="text-center text-lg mb-12 max-w-3xl mx-auto text-brand-gray">
            Discover our three main transformer types, each designed for specific applications and power requirements.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link 
              to="/products/step-up-transformers"
              className="group bg-white rounded-2xl p-8 shadow-card hover:shadow-hover transition-all hover:-translate-y-2"
            >
              <div className="text-center">
                <div className="bg-brand-blue/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-blue/20 transition-colors">
                  <svg className="w-8 h-8 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-brand-blue transition-colors">Step-Up Transformers</h3>
                <p className="text-brand-gray mb-4">
                  Increase voltage levels efficiently for power transmission, renewable energy, and industrial applications.
                </p>
                <span className="text-brand-blue font-semibold group-hover:underline">Learn More →</span>
              </div>
            </Link>
            
            <Link 
              to="/products/step-down-transformers"
              className="group bg-white rounded-2xl p-8 shadow-card hover:shadow-hover transition-all hover:-translate-y-2"
            >
              <div className="text-center">
                <div className="bg-brand-teal/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-teal/20 transition-colors">
                  <svg className="w-8 h-8 text-brand-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-brand-teal transition-colors">Step-Down Transformers</h3>
                <p className="text-brand-gray mb-4">
                  Safely reduce voltage for residential, commercial, and industrial equipment protection.
                </p>
                <span className="text-brand-teal font-semibold group-hover:underline">Learn More →</span>
              </div>
            </Link>
            
            <Link 
              to="/products/distribution-transformers"
              className="group bg-white rounded-2xl p-8 shadow-card hover:shadow-hover transition-all hover:-translate-y-2"
            >
              <div className="text-center">
                <div className="bg-brand-dark/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-dark/20 transition-colors">
                  <svg className="w-8 h-8 text-brand-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-brand-dark transition-colors">Distribution Transformers</h3>
                <p className="text-brand-gray mb-4">
                  Reliable power distribution for utilities, commercial complexes, and industrial parks.
                </p>
                <span className="text-brand-dark font-semibold group-hover:underline">Learn More →</span>
              </div>
            </Link>
          </div>
        </div>
      </section> */}
      
      {/* CTA Section */}
      <section className="section bg-cta-pattern text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Power Solutions?</h2>
          <p className="text-lg mb-8 max-w-lg mx-auto">
            Contact us today to discuss your transformer requirements and discover how VVV Electronics can elevate your electrical systems.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/products" className="btn bg-white text-brand-blue hover:bg-opacity-90">
              Browse Products
            </Link>
            <Link to="/contact" className="btn border-2 border-white text-white hover:bg-white hover:bg-opacity-20 group">
              Contact Us <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-brand-dark text-white py-12">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <span className="text-2xl font-bold font-display">
              <span className="text-brand-blue">VVV</span>Electronics
            </span>
            <p className="mt-4 text-gray-300 max-w-md">
              Founded in 2005, VVV Electronics has grown from a small startup to a leading manufacturer of transformers. With a commitment to quality and innovation, we have built a reputation for excellence in the industry.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/products" className="text-gray-300 hover:text-white transition-colors">Products</Link></li>
              <li><Link to="/products/step-down-transformers" className="text-gray-300 hover:text-white transition-colors">Step-Down Transformers</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-gray-300">
              <li className="flex flex-col">
                <span className="font-medium text-white mb-1">Call us</span>
                <a href="tel:+919176301745" className="hover:text-white transition-colors">+91 91763 01745</a>
                <a href="tel:+919444801700" className="hover:text-white transition-colors">+91 94448 01700</a>
                <span className="text-sm mt-1">Monday – Friday</span>
              </li>
              <li className="flex flex-col">
                <span className="font-medium text-white mb-1">Email</span>
                <a href="mailto:info@vvvelectronics.com" className="hover:text-white transition-colors">info@vvvelectronics.com</a>
              </li>
              <li className="flex flex-col">
                <span className="font-medium text-white mb-1">Office</span>
                <address className="not-italic">
                  VVV Electronics, No. 19, 2nd St, Annex,<br />
                  North Jagannatha Nagar, Villivakkam,<br />
                  Chennai, Tamil Nadu 600049
                </address>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="container mx-auto mt-8 pt-8 border-t border-white/20 text-center text-gray-400">
          <p>© 2025 VVV Electronics. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
