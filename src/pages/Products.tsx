import React from "react";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";

const Products = () => {
  const products = [
  {
    title: "Current Transformer",
    description: "Tailored for measuring high currents in industrial systems.",
    features: ["Custom specifications", "High accuracy", "Compact design", "Robust housing"],
    image: "/images/products/2gen - Copy.png"
  },
  {
    title: "Line Core Filter Transformer",
    description: "Minimizes electrical noise and EMI in power systems.",
    features: ["EMI suppression", "Optimized for switching", "High reliability", "Compact footprint"],
    image: "/images/products/line_coil.png"
  },
  {
    title: "Drum Core Coil",
    description: "Industrial-grade coils for power supply filtering and energy storage.",
    features: ["High current handling", "Durable construction", "Efficient design", "Custom core material"],
    image: "/images/products/image.png"
  },
  {
    title: "Inverter Coil",
    description: "Optimized for solar and backup inverters requiring stable performance.",
    features: ["PV compatibility", "Thermal stability", "Overvoltage protection", "Compact design"],
    image: "/images/products/inv__trans1.png"
  },
  {
    title: "Simple Induction Coil",
    description: "Basic inductive components for low-power educational or hobbyist use.",
    features: ["Lightweight", "Affordable", "Beginner friendly", "Plug-and-play"],
    image: "/images/products/simple-induction-coil.png"
  },
  {
    title: "Relay Coil",
    description: "Reliable switching components for automation and control systems.",
    features: ["Fast response", "Durable winding", "Noise suppression", "DC & AC versions"],
    image: "/images/products/relay__coil.png"
  },
  {
    title: "Choke Coil",
    description: "Used in power supplies and filters to block high-frequency noise.",
    features: ["Low resistance", "High impedance", "Thermal durability", "Efficient core"],
    image: "/images/products/choke__coil1.png"
  }
];

  return (
    <div className="min-h-screen">
      <SEO
        title="Products"
        description="Explore VVV Electronics' comprehensive range of transformers including step-up, step-down, distribution, power, and isolation transformers. Custom solutions available."
        keywords="transformers, step-up transformers, step-down transformers, distribution transformers, power transformers, isolation transformers, custom transformers"
        ogImage="/images/products-og.jpg"
        ogUrl="https://vvvelectronics.com/products"
        canonical="/products"
      />
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-brand-dark text-white py-20">
        <div className="container mx-auto text-center">
          <h1 className="font-display font-bold mb-6">Our <span className="text-brand-teal">Products</span></h1>
          <p className="text-lg max-w-2xl mx-auto text-gray-300">
            Explore our range of high-quality transformer solutions designed to meet your specific power needs with reliability and efficiency.
          </p>
        </div>
      </section>
      
    <section className="py-16 bg-gradient-to-br from-gray-900 via-black to-gray-950 text-white">
  <div className="max-w-7xl mx-auto px-4">
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {products.map((product, index) => (
        <div
          key={index}
          className="bg-gray-850 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition duration-300 flex flex-col"
        >
          {/* ✅ Fixed Height Image */}
          <div className="h-40 bg-gray-800 overflow-hidden">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* ✅ Product Content */}
          <div className="p-5 flex flex-col flex-grow">
            <h3 className="text-lg font-semibold mb-2">{product.title}</h3>
            <p className="text-sm text-gray-400 line-clamp-2 mb-4">
              {product.description}
            </p>

            {/* ✅ Features (Max 3) */}
            <ul className="text-sm text-gray-300 space-y-1 mt-auto">
              {product.features.slice(0, 3).map((feature, fIndex) => (
                <li key={fIndex} className="flex items-start">
                  <span className="text-emerald-400 mr-2">✓</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>



      
      {/* Custom Solutions */}
      <section className="section bg-gradient-to-br from-brand-dark to-black text-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Customised Step Down Transformer Solutions</h2>
              <p className="mb-6">
                Can't find exactly what you need? We specialize in creating custom transformer solutions tailored to your specific requirements. Our engineering team will work closely with you to design and manufacture transformers that perfectly match your specifications.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="bg-brand-teal rounded-full p-1 mr-3 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Custom specifications and dimensions</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-brand-teal rounded-full p-1 mr-3 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Specialized core materials for specific applications</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-brand-teal rounded-full p-1 mr-3 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Advanced winding techniques for improved efficiency</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-brand-teal rounded-full p-1 mr-3 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Tailored solutions for extreme environments</span>
                </li>
              </ul>
              <div className="mt-8">
                <Link to="/contact" className="btn bg-brand-teal text-white hover:bg-opacity-90">
                  Request Custom Solution
                </Link>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden">              
            </div>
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

export default Products;
