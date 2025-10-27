import React from "react";
import { Link } from "react-router-dom";

const FeaturedWork = () => {
  const workItems = [
    // {
    //   title: "Stepup Transformers",
    //   description: "Highly customized Stepup Transformers tailored to your specifications",
    //   image: "/images/products/step-up-transformer.png",
    //   link: "/products/step-up-transformers",
    //   gradient: "from-blue-500 to-cyan-500",
    //   bgColor: "bg-gradient-to-br from-blue-500/10 to-cyan-500/10",
    //   borderColor: "border-blue-500/20",
    //   textColor: "text-blue-600"
    // },
    // You can comment out items here and layout will adjust automatically
    {
      title: "Stepdown Transformers",
      description: "Highly customized Stepdown Transformers for efficient energy conversion",
      image: "/images/products/step-down-transformer.png",
      link: "/products/step-down-transformers",
      gradient: "from-emerald-500 to-teal-500",
      bgColor: "bg-gradient-to-br from-emerald-500/10 to-teal-500/10",
      borderColor: "border-emerald-500/20",
      textColor: "text-emerald-600"
    },
    // {
    //   title: "Distribution Transformers",
    //   description: "Robust distribution transformers for reliable power distribution networks",
    //   image: "/images/products/distribution-transformer.png",
    //   link: "/products/distribution-transformers",
    //   gradient: "from-purple-500 to-indigo-500",
    //   bgColor: "bg-gradient-to-br from-purple-500/10 to-indigo-500/10",
    //   borderColor: "border-purple-500/20",
    //   textColor: "text-purple-600"
    // },
  ];

  return (
    <section className="section">
      <div className="container mx-auto">
        <h2 className="section-title">Featured Work</h2>

        <div className="grid gap-8 grid-cols-1 sm:grid-cols-[repeat(auto-fit,minmax(300px,1fr))]">
          {workItems.map((item, index) => (
            <Link
              key={index}
              to={item.link}
              className={`group rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-3 border ${item.borderColor} ${item.bgColor} hover:scale-105`}
            >
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end`}>
                  <div className="p-6 w-full">
                    <h3 className="text-white font-bold text-xl mb-2 group-hover:text-white transition-colors">
                      {item.title}
                    </h3>
                    <div className={`w-12 h-1 bg-gradient-to-r ${item.gradient} rounded-full mb-3`}></div>
                  </div>
                </div>
                <div className={`absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/30 transition-all duration-300`}>
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
              <div className="p-6 bg-white">
                <p className="text-gray-600 leading-relaxed group-hover:text-gray-800 transition-colors">
                  {item.description}
                </p>
                <div className="mt-4 flex items-center">
                  <span className={`font-semibold ${item.textColor} group-hover:underline transition-all duration-300`}>
                    Learn More
                  </span>
                  <svg className={`w-4 h-4 ml-2 ${item.textColor} transition-transform duration-300 group-hover:translate-x-1`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedWork;
