
import React from "react";

const Testimonials = () => {
  const testimonials = [
    {
      content: "VVV Electronics has been our go-to partner for transformer solutions for years. Their products are reliable, and their customer service is second to none.",
      author: "Mr. Nandha Kumar N",
      position: "Chairman",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      content: "Working with VVV Electronics has been a game-changer for our manufacturing plant. Their custom transformer solutions have optimized our production lines, reduced downtime, and boosted overall efficiency.",
      author: "Mr. Malarkannan",
      position: "Chairman",
      avatar: "https://randomuser.me/api/portraits/men/43.jpg",
    },
  ];

  return (
    <section className="section bg-[#151520] text-white relative">
      <div className="absolute inset-0 bg-industrial opacity-10"></div>
      <div className="container mx-auto relative z-10">
        <h2 className="section-title text-white"><span className="gradient-text glow">What Our Clients Say</span></h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="bg-[#1e1e2f]/50 backdrop-blur-sm p-8 rounded-2xl hover:bg-[#1e1e2f]/80 transition-colors border border-[#3f5dff]/20"
            >
              <div className="mb-6">
                <svg className="w-10 h-10 text-[#00bfff] opacity-50" fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
                  <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                </svg>
              </div>
              <div className="power-line w-1/4 mb-6"></div>
              <p className="text-lg mb-6">{testimonial.content}</p>
              <div className="flex items-center mx-auto">             
                <div>
                  <p className="font-semibold">{testimonial.author}</p>
                  <p className="text-sm text-[#00bfff]">{testimonial.position}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <h3 className="text-2xl mb-6">We're eager to power your projects.</h3>
          <a href="/contact" className="btn btn-secondary">
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
