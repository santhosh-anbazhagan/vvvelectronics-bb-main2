import React from "react";
import Navbar from "@/components/Navbar";
import ContactForm from "@/components/ContactForm";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { SEO } from "@/components/SEO";

const Contact = () => {
  return (
    <div className="min-h-screen">
      <SEO
        title="Contact Us"
        description="Get in touch with VVV Electronics for expert transformer solutions. Contact our team for quotes, technical support, and consultation on your electrical projects."
        keywords="contact VVV Electronics, transformer consultation, electrical support, get quote, technical assistance"
        ogImage="/images/contact-og.jpg"
        ogUrl="https://vvvelectronics.com/contact"
        canonical="/contact"
      />
      <Navbar />

      {/* Hero Section */}
      <section className="bg-brand-dark text-white py-20">
        <div className="container mx-auto text-center">
          <h1 className="font-display font-bold mb-6">
            Contact <span className="text-brand-teal">Us</span>
          </h1>
          <p className="text-lg max-w-2xl mx-auto text-gray-300">
            Have questions about our transformer solutions? We're here to help.
            Reach out to our team for expert assistance.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <ContactForm />
            </div>

            <div className="space-y-6">
              <div className="card">
                <h3 className="text-xl font-semibold mb-6">
                  Contact Information
                </h3>

                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="bg-brand-blue/10 p-3 rounded-full mr-4">
                      <Phone className="h-6 w-6 text-brand-blue" />
                    </div>
                    <div>
                      <p className="text-sm text-brand-gray">Phone</p>
                      <a
                        href="tel:+919176301745"
                        className="font-medium hover:text-brand-blue transition-colors"
                      >
                        +91 91763 01745
                      </a>
                      <a
                        href="tel:+919444801700"
                        className="font-medium hover:text-brand-blue transition-colors block"
                      >
                        +91 94448 01700
                      </a>
                      <p className="text-sm text-brand-gray mt-1">
                        Monday – Friday
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-brand-blue/10 p-3 rounded-full mr-4">
                      <Mail className="h-6 w-6 text-brand-blue" />
                    </div>
                    <div>
                      <p className="text-sm text-brand-gray">Email</p>
                      <a
                        href="mailto:info@vvvelectronics.com"
                        className="font-medium hover:text-brand-blue transition-colors"
                      >
                        info@vvvelectronics.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-brand-blue/10 p-3 rounded-full mr-4">
                      <MapPin className="h-6 w-6 text-brand-blue" />
                    </div>
                    <div>
                      <p className="text-sm text-brand-gray">Address</p>
                      <address className="not-italic font-medium">
                        VVV Electronics, No. 19, 2nd St, Annex,
                        <br />
                        North Jagannatha Nagar, Villivakkam,
                        <br />
                        Chennai, Tamil Nadu 600049
                      </address>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-brand-blue/10 p-3 rounded-full mr-4">
                      <Clock className="h-6 w-6 text-brand-blue" />
                    </div>
                    <div>
                      <p className="text-sm text-brand-gray">Business Hours</p>
                      <p className="font-medium">Monday - Friday: 9am - 5pm</p>
                      <p className="font-medium">Saturday: 9am - 1pm</p>
                      <p className="font-medium">Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card bg-brand-blue text-white">
                <h3 className="text-xl font-semibold mb-4">Connect With Us</h3>
                <p className="mb-6">
                  Follow us on social media for the latest updates, product
                  announcements, and industry insights.
                </p>
                <div className="flex space-x-4">
                  <a
                    href="#"
                    className="bg-white/20 hover:bg-white/30 rounded-full p-3 transition-colors"
                  >
                    <svg
                      className="h-5 w-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                    </svg>
                  </a>
                  <a
                    href="https://www.instagram.com/vvv_electronics?igsh=Y2tqMWF4NHNzam40"
                    className="bg-white/20 hover:bg-white/30 rounded-full p-3 transition-colors"
                  >
                    <svg
                      className="h-5 w-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
                    </svg>
                  </a>
                  <a
                    href="#"
                    className="bg-white/20 hover:bg-white/30 rounded-full p-3 transition-colors"
                  >
                    <svg
                      className="h-5 w-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                    </svg>
                  </a>
                  <a
                    href="#"
                    className="bg-white/20 hover:bg-white/30 rounded-full p-3 transition-colors"
                  >
                    <svg
                      className="h-5 w-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                </div>
              </div>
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
              Founded in 2005, VVV Electronics has grown from a small startup to
              a leading manufacturer of transformers. With a commitment to
              quality and innovation, we have built a reputation for excellence
              in the industry.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  to="/products/step-up-transformers"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Step-Up Transformers
                </Link>
              </li>
              <li>
                <Link
                  to="/products/step-down-transformers"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Step-Down Transformers
                </Link>
              </li>
              <li>
                <Link
                  to="/products/distribution-transformers"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Distribution Transformers
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <address className="not-italic font-medium">
              VVV Electronics, No. 19, 2nd St, Annex,
              <br />
              North Jagannatha Nagar, Villivakkam,
              <br />
              Chennai, Tamil Nadu 600049
            </address>
          </div>
        </div>

        <div className="container mx-auto mt-8 pt-8 border-t border-white/20 text-center text-gray-400">
          <p>© 2025 VVV Electronics. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Contact;
