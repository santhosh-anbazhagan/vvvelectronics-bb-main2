import React from "react";
import proprietorImage from "../images/proprietor.png";
import mdImage from "../images/md.png";

const TeamSection = () => {
  const teamMembers = [
    {
      name: "Mrs. Sai Priya",
      role: "Proprietor",
      image: proprietorImage,
      social: {
        facebook: "#",
        linkedin: "#",
      },
    },
    {
      name: "Mr. Chandrasekar",
      role: "Managing Director",
      image: mdImage,
      social: {
        facebook: "#",
        linkedin: "#",
      },
    },
  ];

  return (
    <section className="section">
      <div className="container mx-auto">
        <h2 className="section-title">The Leadership Team</h2>
        
        <div className="flex flex-wrap justify-center gap-8">
          {teamMembers.map((member, index) => (
            <div 
              key={index} 
              className="w-full max-w-xs text-center"
            >
              <div className="relative mb-6 mx-auto w-48 h-48 rounded-full overflow-hidden border-4 border-brand-blue shadow-lg">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
              <p className="text-brand-gray mb-4">{member.role}</p>
              <div className="flex justify-center space-x-4">
                <a 
                  href={member.social.facebook}
                  className="text-brand-gray hover:text-brand-blue transition-colors"
                  aria-label={`${member.name}'s Facebook`}
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                </a>
                <a 
                  href={member.social.linkedin}
                  className="text-brand-gray hover:text-brand-blue transition-colors"
                  aria-label={`${member.name}'s LinkedIn`}
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
