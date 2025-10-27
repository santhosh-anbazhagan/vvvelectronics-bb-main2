import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import { SEO } from "@/components/SEO";
import { X } from "lucide-react";

const Gallery = () => {
  // Updated gallery data with only Images & Videos
  const galleryItems = [
    // Images
    { id: 1, type: "image", title: "Image 1", category: "Images", src: "/images/gallery/image-1.jpeg" },
    // { id: 2, type: "image", title: "Image 2", category: "Images", src: "/images/gallery/image-2.jpeg" },
    { id: 3, type: "image", title: "Image 3", category: "Images", src: "/images/gallery/image-3.jpeg" },
    { id: 4, type: "image", title: "Image 4", category: "Images", src: "/images/gallery/image-4.jpeg" },
    { id: 5, type: "image", title: "Image 5", category: "Images", src: "/images/gallery/image-5.jpeg" },
    { id: 6, type: "image", title: "Image 6", category: "Images", src: "/images/gallery/image-6.jpeg" },
    { id: 7, type: "image", title: "Image 7", category: "Images", src: "/images/gallery/image-7.jpeg" },
    { id: 8, type: "image", title: "Image 8", category: "Images", src: "/images/gallery/image-8.jpeg" },

    // Videos
    { id: 9, type: "video", title: "Video 1", category: "Videos", src: "/images/gallery/video-1.mp4" },
    { id: 10, type: "video", title: "Video 2", category: "Videos", src: "/images/gallery/video-2.mp4" },
    { id: 11, type: "video", title: "Video 3", category: "Videos", src: "/images/gallery/video-3.mp4" },
    { id: 12, type: "video", title: "Video 4", category: "Videos", src: "/images/gallery/video-4.mp4" },
    { id: 13, type: "video", title: "Video 5", category: "Videos", src: "/images/gallery/video-5.mp4" },
  ];

  const categories = ["All", "Images", "Videos"];
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxMedia, setLightboxMedia] = useState<null | typeof galleryItems[0]>(null);

  const filteredItems =
    selectedCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen">
      <SEO
        title="Gallery"
        description="Browse the VVV Electronics gallery showcasing our products and facilities."
        keywords="transformers gallery, VVV Electronics images, manufacturing photos"
        ogImage="/images/gallery-og.jpg"
        ogUrl="https://vvvelectronics.com/gallery"
        canonical="/gallery"
      />
      <Navbar />

      {/* Page Header */}
      <section className="bg-brand-dark text-white py-20">
        <div className="container mx-auto text-center">
          <h1 className="font-display font-bold mb-6">
            Our <span className="text-brand-teal">Gallery</span>
          </h1>
          <p className="text-lg max-w-2xl mx-auto text-gray-300">
            Explore our product shots, factory floor moments, and installations.
          </p>
        </div>
      </section>

      {/* Category Filters */}
      <section className="section">
        <div className="container mx-auto text-center mb-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat, index) => (
              <button
                key={index}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full border transition-all ${
                  selectedCategory === cat
                    ? "bg-brand-teal text-white border-brand-teal"
                    : "bg-white text-brand-gray border-gray-300 hover:bg-brand-light"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-2xl shadow-card hover:shadow-hover transition-all hover:-translate-y-2 cursor-pointer"
              onClick={() => setLightboxMedia(item)}
            >
              {item.type === "image" ? (
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              ) : (
                <video
                  src={item.src}
                  className="w-full h-64 object-cover"
                  muted
                  loop
                  playsInline
                  onMouseOver={(e) => {
                    (e.currentTarget as HTMLVideoElement).play();
                  }}
                  onMouseOut={(e) => {
                    (e.currentTarget as HTMLVideoElement).pause();
                  }}
                />
              )}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-center p-4 text-white">
                {/* <h3 className="text-lg font-semibold mb-2">{item.title}</h3> */}
                <p className="text-sm">{item.category}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxMedia && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="relative max-w-4xl mx-auto">
            {lightboxMedia.type === "image" ? (
              <img
                src={lightboxMedia.src}
                alt={lightboxMedia.title}
                className="rounded-lg max-h-[80vh]"
              />
            ) : (
              <video
                src={lightboxMedia.src}
                controls
                autoPlay
                className="rounded-lg max-h-[80vh]"
              />
            )}
            <button
              className="absolute top-4 right-4 bg-white rounded-full p-2 shadow hover:bg-brand-light"
              onClick={() => setLightboxMedia(null)}
            >
              <X className="h-6 w-6 text-brand-dark" />
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-brand-dark text-white py-12 mt-12">
        <div className="container mx-auto text-center text-gray-400">
          <p>© 2025 VVV Electronics. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Gallery;
