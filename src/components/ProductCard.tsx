
import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface ProductCardProps {
  title: string;
  description: string;
  image?: string;
  link?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({
  title,
  description,
  image,
  link = "#",
}) => {
  return (
    <div className="card group hover:border-[#ffaa33] hover:border-l-4 transition-all">
      {image && (
        <div className="mb-6 overflow-hidden rounded-xl">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      <div className="power-line w-1/3 mb-4"></div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-brand-gray mb-4">{description}</p>
      {link && (
        <Link 
          to={link} 
          className="inline-flex items-center text-[#ffaa33] hover:text-[#00bfff] transition-colors"
        >
          Learn more 
          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
};

export default ProductCard;
