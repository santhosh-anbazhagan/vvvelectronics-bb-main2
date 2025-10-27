import React from "react";
import Navbar from "@/components/Navbar";
import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";

const faqs = [
  {
    q: "What is the typical step down transformer price for home and commercial use?",
    a: "The price varies based on wattage, voltage capacity, and application. Household-grade units are less expensive, whereas high-capacity units for appliances like air-conditioners or industrial machinery cost more due to increased capacity and durability."
  },
  {
    q: "Can I use a step down transformer for LED lights and other low-voltage devices?",
    a: "Yes. A low-voltage step-down transformer is ideal for LED lighting and sensitive electronics, ensuring safe voltage conversion and improved energy efficiency."
  },
  {
    q: "How is a step down transformer used in power supply systems?",
    a: "It reduces high incoming voltage to a safer, usable level, ensuring compatibility and preventing overloads in both residential and industrial setups."  
  },
  {
    q: "Is a step down transformer necessary for air conditioners or refrigerators?",
    a: "Absolutely. Using a transformer is crucial when appliances operate on a different voltage standard (e.g. 110 V appliance in a 220 V region)."
  },
  {
    q: "Why is a step down transformer used in mobile chargers and electronic devices?",
    a: "Inside a charger the transformer lowers high AC voltage to the low DC voltage required for safe charging, protecting devices from damage."  
  },
  {
    q: "How do I choose the right 220 V → 110 V step-down transformer?",
    a: "Check your appliance's wattage, then pick a transformer rated at least 20 % higher. Compare models based on price, warranty, and reviews for best value."  
  }
];

const StepDownTransformers = () => {
  return (
    <div className="min-h-screen">
      <SEO
        title="Step Down Transformers | Step Down Power Transformer"
        description="Step Down Transformers,Step Down Power Transformer,Step Down Transformer Price,Electric Step Down Transformer,Ac Step Down Transformer,Insutrial Step Down Transformer,Step Down Voltage Transformer"
        keywords="Step Down Transformers,Step Down Power Transformer,Step Down Transformer Price,Electric Step Down Transformer,Ac Step Down Transformer,Insutrial Step Down Transformer,Step Down Voltage Transformer"
        ogImage="/images/products/step-down-transformer.png"
        ogUrl="https://www.vvvelectronics.com/products/step-down-transformers"
        canonical="/products/step-down-transformers"
        googleSiteVerification="xGMJ1Y4K7ErNAybGCtZ5VtPW-xlyOXfTyHggW6sk1Sc"
        geoPlaceName="chennai, Tamilnadu, India"
        geoRegion="chennai, India"
      />
      <Navbar />

      {/* Hero */}
      <section className="bg-brand-dark text-white py-20">
        <div className="container mx-auto text-center px-4">
          <h1 className="font-display font-bold mb-6 text-4xl md:text-5xl">
            Reliable <span className="text-brand-teal">Step-Down Transformers</span>
          </h1>
          <p className="text-lg max-w-3xl mx-auto text-gray-300">
            Efficiently convert high voltage (220 V / 440 V) to lower, usable levels (110 V / 24 V) with our precision-engineered transformers—ideal for residential, commercial, and industrial applications.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="section">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">What Is a Step-Down Transformer?</h2>
            <p className="mb-4">
              A step-down transformer reduces voltage from a higher input, such as 220 V or 440 V, to a safer lower output like 110 V or 24 V. From travel-sized converters to high-power industrial units, they ensure safe and efficient operation of voltage-sensitive equipment.
            </p>
            <p>
              Whether you need a portable transformer for your gadgets abroad or a heavy-duty solution for manufacturing lines, choosing the right specification is critical for safety and performance.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-card">
            <img src="/images/products/step-down-transformer.png" alt="Step-Down Transformer" className="w-full h-auto" />
          </div>
        </div>
      </section>

      {/* Working Principle */}
      <section className="section bg-brand-light/30">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-6 text-center">Working Principle</h2>
          <p className="max-w-3xl mx-auto text-center">
            Step-down transformers operate on electromagnetic induction. Two coils—primary and secondary—are wound on a magnetic core. When AC flows through the primary coil, it creates a magnetic field which induces a lower voltage in the secondary coil (fewer turns). This simple yet powerful principle makes them indispensable for safely powering low-voltage devices.
          </p>
        </div>
      </section>

      {/* Types */}
      <section className="section">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">Types We Offer</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Single-Phase", desc: "Ideal for household or light commercial use, efficiently converting 220 V to 110 V." },
              { title: "Three-Phase", desc: "Engineered for larger electrical systems in industrial environments." },
              { title: "AC Step-Down", desc: "Built for AC applications, widely used in power distribution." },
              { title: "Electric Step-Down", desc: "General-purpose transformers for electronic devices requiring lower input voltage." },
              { title: "2000 W Step-Down", desc: "Perfect for high-power appliances like kitchen equipment or medical devices." },
              { title: "Portable 220 V → 110 V", desc: "Compact, travel-ready converters for global travelers and field engineers." }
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
            Step-down transformers are vital for safe voltage supply in diverse environments—from residential electronics to industrial equipment.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              "Manufacturing facilities converting 220 V to 110 V for imported machinery.",
              "Residential setups powering U.S. appliances abroad.",
              "Commercial buildings employing high-voltage step-down units for energy efficiency."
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
          <h2 className="text-3xl font-bold mb-6">Need Help Selecting the Right Transformer?</h2>
          <p className="text-lg mb-8 max-w-lg mx-auto text-brand-gray">
            Contact our experts to discuss your voltage requirements and receive a custom recommendation.
          </p>
          <Link to="/contact" className="btn btn-primary">
            Get in Touch
          </Link>
        </div>
      </section>

      {/* Simple footer reuse via existing components? For brevity, we reuse the About page footer markup for consistency. */}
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
};

export default StepDownTransformers; 