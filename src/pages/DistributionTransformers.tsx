import React from "react";
import Navbar from "@/components/Navbar";
import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";

const faqs = [
  {
    q: "What is a distribution transformer?",
    a: "A distribution transformer steps down voltage from transmission levels to levels suitable for consumer use—typically 11 kV to 415/240 V."  
  },
  {
    q: "What is the difference between power and distribution transformers?",
    a: "Power transformers operate at high loads with minimal variation (transmission), while distribution transformers handle lower loads closer to end users and experience load fluctuations."  
  },
  {
    q: "Do your distribution transformers comply with BIS/IEC standards?",
    a: "Yes. All our units adhere to relevant BIS, IEC, and ISO quality standards ensuring safety and efficiency."  
  }
];

const DistributionTransformers = () => (
  <div className="min-h-screen">
    <SEO
      title="Robust Distribution Transformers"
      description="Discover our distribution transformers—oil-cooled, dry-type, pole-mounted & pad-mounted—engineered for reliable power delivery in utilities and commercial facilities."
      keywords="distribution transformer, pole mounted transformer, pad mounted transformer, oil cooled distribution transformer"
      ogImage="/images/products/distribution-transformer.png"
      ogUrl="https://vvvelectronics.com/products/distribution-transformers"
      canonical="/products/distribution-transformers"
    />
    <Navbar />

    {/* Hero */}
    <section className="bg-brand-dark text-white py-20">
      <div className="container mx-auto text-center px-4">
        <h1 className="font-display font-bold mb-6 text-4xl md:text-5xl">
          Reliable <span className="text-brand-teal">Distribution Transformers</span>
        </h1>
        <p className="text-lg max-w-3xl mx-auto text-gray-300">
          Engineered for dependable power delivery in utilities, commercial complexes, and industrial parks—our distribution transformers ensure minimal losses and long service life.
        </p>
      </div>
    </section>

    {/* Intro */}
    <section className="section">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-4">Why Choose Our Distribution Transformers?</h2>
          <p className="mb-4">
            Built with premium-grade core steel and advanced cooling techniques, our transformers guarantee high efficiency, low noise, and robust performance—even in harsh outdoor environments.
          </p>
          <p>
            Tailored options include pole-mounted, pad-mounted, dry-type, and oil-cooled configurations to meet diverse infrastructure requirements.
          </p>
        </div>
        <div className="rounded-2xl overflow-hidden shadow-card">
          <img src="/images/products/distribution-transformer.png" alt="Distribution Transformer" className="w-full h-auto" />
        </div>
      </div>
    </section>

    {/* Specifications */}
    <section className="section bg-brand-light/30">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-center">Key Specifications</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            "Rating: 25 kVA – 2,500 kVA",
            "Voltage Class: Up to 33 kV",
            "Cooling: ONAN / ONAF / Dry-Type",
            "Efficiency: IS1180 Level-2 compliant",
            "Tap Changer: Off-circuit / On-load available",
            "Mounting: Pole, Pad, or Indoor enclosure"
          ].map((spec) => (
            <div key={spec} className="card text-center py-6">
              {spec}
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Applications */}
    <section className="section">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">Applications</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            "Utility distribution networks",
            "Commercial buildings & malls",
            "Industrial estates & manufacturing plants"
          ].map((app) => (
            <div key={app} className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
              {app}
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* FAQ */}
    <section className="section">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
        <div className="space-y-6 max-w-4xl mx-auto">
          {faqs.map((f) => (
            <details key={f.q} className="p-4 border rounded-lg">
              <summary className="font-medium cursor-pointer">{f.q}</summary>
              <p className="mt-2 text-brand-gray leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="section bg-brand-light text-center">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-6">Request a Quote Today</h2>
        <p className="text-lg mb-8 max-w-lg mx-auto text-brand-gray">
          Connect with our sales team for pricing, lead times, and technical support.
        </p>
        <Link to="/contact" className="btn btn-primary">
          Get a Quote
        </Link>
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
            <li><Link to="/products/step-up-transformers" className="text-gray-300 hover:text-white transition-colors">Step-Up Transformers</Link></li>
            <li><Link to="/products/step-down-transformers" className="text-gray-300 hover:text-white transition-colors">Step-Down Transformers</Link></li>
            <li><Link to="/products/distribution-transformers" className="text-gray-300 hover:text-white transition-colors">Distribution Transformers</Link></li>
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

export default DistributionTransformers; 