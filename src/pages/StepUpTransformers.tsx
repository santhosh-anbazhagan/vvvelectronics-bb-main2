import React from "react";
import Navbar from "@/components/Navbar";
import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";

const faqs = [
  {
    q: "What applications require a step-up transformer?",
    a: "Step-up transformers are essential when equipment requires higher voltage than what's available, such as solar inverters, transmission lines, and certain industrial machinery."  
  },
  {
    q: "Can I use a step-up transformer with renewable energy systems?",
    a: "Yes. Step-up transformers are commonly used to raise the output voltage of solar panels or wind turbines to match grid transmission levels."  
  },
  {
    q: "How do I size a step-up transformer?",
    a: "Determine the load's voltage and current requirements, then choose a transformer with at least a 20% higher power rating to handle surges and ensure longevity."  
  }
];

const StepUpTransformers = () => (
  <div className="min-h-screen">
    <SEO
      title="High-Efficiency Step-Up Transformers"
      description="Explore our range of efficient step-up transformers—single-phase, three-phase, and custom solutions designed to increase voltage safely for industrial and renewable applications."
      keywords="step up transformer, voltage increase transformer, single phase step up, three phase step up transformer"
      ogImage="/images/products/single.png"
      ogUrl="https://vvvelectronics.com/products/step-up-transformers"
      canonical="/products/step-up-transformers"
    />
    <Navbar />

    {/* Hero */}
    <section className="bg-brand-dark text-white py-20">
      <div className="container mx-auto text-center px-4">
        <h1 className="font-display font-bold mb-6 text-4xl md:text-5xl">
          High-Efficiency <span className="text-brand-teal">Step-Up Transformers</span>
        </h1>
        <p className="text-lg max-w-3xl mx-auto text-gray-300">
          Raise voltage levels reliably—from 110 V to 220 V, 11 kV to 33 kV, and beyond—for power transmission, renewable energy, and specialized industrial systems.
        </p>
      </div>
    </section>

    {/* Intro */}
    <section className="section">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-4">What Is a Step-Up Transformer?</h2>
          <p className="mb-4">
            A step-up transformer increases voltage from a lower input to a higher output, making it indispensable for long-distance power transmission and equipment that demands elevated voltage levels.
          </p>
          <p>
            From grid-level substations to small-scale renewable energy projects, our transformers ensure minimal losses and maximum reliability.
          </p>
        </div>
        <div className="rounded-2xl overflow-hidden shadow-card">
          <img src="/images/products/step-up-transformer.png" alt="Step-Up Transformer" className="w-full h-auto" />
        </div>
      </div>
    </section>

    {/* Working Principle */}
    <section className="section bg-brand-light/30">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-center">Working Principle</h2>
        <p className="max-w-3xl mx-auto text-center">
          Similar to step-down units but with more turns on the secondary coil, step-up transformers use electromagnetic induction to elevate voltage while proportionally reducing current, preserving power and enabling efficient transmission.
        </p>
      </div>
    </section>

    {/* Types */}
    <section className="section">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">Types We Offer</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Single-Phase", desc: "Boost voltage for residential and light-industrial setups." },
            { title: "Three-Phase", desc: "Optimized for large-scale industrial grids and substations." },
            { title: "Auto Step-Up", desc: "Cost-effective solution with a single winding structure." },
            { title: "Oil-Cooled", desc: "Enhanced cooling for heavy-duty continuous operation." },
            { title: "Dry-Type", desc: "Safe, environmentally friendly option for indoor use." },
            { title: "Custom High-Voltage", desc: "Tailored to meet unique kV ratings and environmental specs." }
          ].map(({ title, desc }) => (
            <div key={title} className="card">
              <h3 className="text-xl font-semibold mb-2">{title}</h3>
              <p className="text-brand-gray">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Applications */}
    <section className="section bg-gradient-to-br from-brand-dark to-black text-white">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">Applications</h2>
        <p className="max-w-2xl mx-auto mb-12 text-gray-300">
          From power plants to remote project sites—our step-up transformers deliver reliable voltage increases wherever needed.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            "Renewable energy farms feeding electricity into national grids.",
            "Industrial plants requiring high-voltage machinery.",
            "Utility substations stepping up voltage for long-distance lines."
          ].map((item) => (
            <div key={item} className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
              {item}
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
        <h2 className="text-3xl font-bold mb-6">Need a Custom Step-Up Solution?</h2>
        <p className="text-lg mb-8 max-w-lg mx-auto text-brand-gray">
          Speak with our engineers to design a transformer that meets your exact voltage and power requirements.
        </p>
        <Link to="/contact" className="btn btn-primary">
          Contact Us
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

export default StepUpTransformers; 