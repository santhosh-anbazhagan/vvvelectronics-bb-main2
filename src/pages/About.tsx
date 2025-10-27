import React from "react";
import Navbar from "@/components/Navbar";
import TeamSection from "@/components/TeamSection";
import { Link } from "react-router-dom";
import { Award, Package, Star } from "lucide-react";
import { SEO } from "@/components/SEO";

const About = () => {
  const values = [
    {
      icon: <Package className="h-8 w-8 text-white" />,
      title: "Reliability",
      description: "We prioritize precision and durability in our step-down transformers, ensuring consistent and reliable performance for all your energy needs."
    },
    {
      icon: <Award className="h-8 w-8 text-white" />,
      title: "Innovation",
      description: "Our commitment to continuous research and development drives us to incorporate the latest technology, enhancing efficiency and safety in our transformer solutions."
    },
    {
      icon: <Star className="h-8 w-8 text-white" />,
      title: "Customer-Centricity",
      description: "We focus on understanding and meeting our customers' unique requirements, providing tailored solutions and exceptional support to exceed your expectations."
    }
  ];

  return (
    <div className="min-h-screen">
      <SEO
        title="About Us"
        description="Learn about VVV Electronics - a leading transformer manufacturer since 2005. Discover our journey, team, and commitment to quality and innovation in electrical solutions."
        keywords="VVV Electronics, transformer manufacturer, electrical solutions, about us, company history, team"
        ogImage="/images/about-og.jpg"
        ogUrl="https://vvvelectronics.com/about"
        canonical="/about"
      />
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-brand-dark text-white py-20">
        <div className="container mx-auto text-center">
          <h1 className="font-display font-bold mb-6">About <span className="text-brand-teal">VVV Electronics</span></h1>
          <p className="text-lg max-w-2xl mx-auto text-gray-300">
            Your trusted partner in high-quality transformers since 2005. Learn about our journey, our team, and our commitment to excellence.
          </p>
        </div>
      </section>
      
      {/* About Content */}
      <section className="section">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Welcome to VVV Electronics</h2>
              <p className="mb-4">
                Founded in 2005, VVV Electronics has grown from a small startup to a leading manufacturer of transformers. With a commitment to quality and innovation, we have built a reputation for excellence in the industry.
              </p>
              <p className="mb-4">
                Our team of skilled engineers and technicians brings decades of combined experience to every project. We take pride in understanding our clients' unique needs and delivering custom solutions that exceed expectations.
              </p>
              <p>
                As technology evolves, so do we. Our ongoing investment in research and development ensures that our transformer solutions remain at the cutting edge, incorporating the latest advancements in efficiency, safety, and sustainability.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-card">
              <img 
                src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=800&h=600"
                alt="VVV Electronics Facility"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* Core Values */}
      <section className="section bg-gradient-to-br from-brand-dark to-black text-white py-20">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Our Core Values</h2>
          <p className="text-gray-300 text-center max-w-2xl mx-auto mb-16">
            These fundamental principles guide everything we do, from product development to customer service.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 group hover:scale-105 hover:shadow-2xl hover:shadow-brand-teal/20">
              <div className="bg-brand-teal/20 rounded-xl p-4 w-16 h-16 flex items-center justify-center mb-6 group-hover:bg-brand-teal/30 transition-colors group-hover:scale-110">
                <Package className="h-8 w-8 text-brand-teal" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-brand-teal transition-colors">Reliability</h3>
              <p className="text-gray-300 leading-relaxed">
                We prioritize precision and durability in our step-down transformers, ensuring consistent and reliable performance for all your energy needs. Our commitment to quality means you can trust our products to deliver day after day.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 group hover:scale-105 hover:shadow-2xl hover:shadow-brand-teal/20">
              <div className="bg-brand-teal/20 rounded-xl p-4 w-16 h-16 flex items-center justify-center mb-6 group-hover:bg-brand-teal/30 transition-colors group-hover:scale-110">
                <Award className="h-8 w-8 text-brand-teal" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-brand-teal transition-colors">Innovation</h3>
              <p className="text-gray-300 leading-relaxed">
                Our commitment to continuous research and development drives us to incorporate the latest technology, enhancing efficiency and safety in our transformer solutions. We stay ahead of industry trends to provide cutting-edge solutions.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 group hover:scale-105 hover:shadow-2xl hover:shadow-brand-teal/20">
              <div className="bg-brand-teal/20 rounded-xl p-4 w-16 h-16 flex items-center justify-center mb-6 group-hover:bg-brand-teal/30 transition-colors group-hover:scale-110">
                <Star className="h-8 w-8 text-brand-teal" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-brand-teal transition-colors">Customer-Centricity</h3>
              <p className="text-gray-300 leading-relaxed">
                We focus on understanding and meeting our customers' unique requirements, providing tailored solutions and exceptional support to exceed your expectations. Your success is our priority.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Team Section */}
      <TeamSection />
      
      {/* CTA Section */}
      <section className="section bg-brand-light">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Work With Us?</h2>
          <p className="text-lg mb-8 max-w-lg mx-auto text-brand-gray">
            Book a call with our experts to discuss your transformer requirements and discover how VVV Electronics can help power your success.
          </p>
          <Link to="/contact" className="btn btn-primary">
            Book a Call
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

export default About;
