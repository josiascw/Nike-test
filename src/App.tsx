/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ShoppingBag, Heart, Menu, X, ChevronRight } from 'lucide-react';

const NikeLogo = ({ className = "w-16 h-16" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M21 8.719L7.836 14.303C6.74 14.768 5.818 15 5.075 15c-.836 0-1.445-.295-1.819-.884-.485-.76-.273-1.982.559-3.272.494-.754 1.122-1.446 1.734-2.108-.144.234-1.415 2.349-.025 3.345.275.2.666.298 1.147.298.386 0 .829-.063 1.316-.19L21 8.719z" />
  </svg>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ["New & Featured", "Men", "Women", "Kids", "Sale", "SNKRS"];

  return (
    <>
      {/* Top micro-bar */}
      <div className="bg-[#f5f5f5] text-black text-xs font-medium py-2 px-6 flex justify-between items-center hidden md:flex">
        <span>Jordan</span>
        <div className="flex gap-4">
          <a href="#" className="hover:text-gray-500">Find a Store</a>
          <span>|</span>
          <a href="#" className="hover:text-gray-500">Help</a>
          <span>|</span>
          <a href="#" className="hover:text-gray-500">Join Us</a>
          <span>|</span>
          <a href="#" className="hover:text-gray-500">Sign In</a>
        </div>
      </div>

      {/* Main Navbar */}
      <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${isScrolled ? 'bg-white shadow-sm' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="scale-150 origin-left hover:opacity-70 transition-opacity">
            <NikeLogo className="w-12 h-12" />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex flex-1 justify-center max-w-2xl px-8 ml-8">
            <ul className="flex items-center space-x-6 whitespace-nowrap">
              {navLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-[15px] font-medium border-b-2 border-transparent hover:border-black pb-1 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-2 hover:bg-gray-200 transition-colors cursor-text group">
              <Search className="w-5 h-5 text-gray-500 group-hover:text-black transition-colors" />
              <input 
                type="text" 
                placeholder="Search" 
                className="bg-transparent border-none outline-none text-sm font-medium ml-3 w-32 focus:w-48 transition-all"
              />
            </div>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors hidden sm:block">
              <Heart className="w-6 h-6" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <ShoppingBag className="w-6 h-6" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors lg:hidden" onClick={() => setIsMobileMenuOpen(true)}>
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-50 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div 
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: "tween", duration: 0.3 }}
              className="fixed inset-y-0 right-0 w-80 bg-white z-50 p-6 flex flex-col shadow-2xl lg:hidden"
            >
              <div className="flex justify-end mb-8">
                <button className="p-2 hover:bg-gray-100 rounded-full" onClick={() => setIsMobileMenuOpen(false)}>
                  <X className="w-6 h-6" />
                </button>
              </div>
              <ul className="flex flex-col space-y-6 text-2xl font-medium">
                {navLinks.map((link) => (
                  <li key={link}>
                    <a href="#" className="flex justify-between items-center group">
                      {link}
                      <ChevronRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

const HeroImage = () => {
  return (
    <div className="relative w-full h-[60vh] md:h-[85vh] bg-gray-50 flex items-center justify-center overflow-hidden">
      <motion.img 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=2670&ixlib=rb-4.0.3" 
        alt="Hero Running Shoe" 
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      {/* Overlay gradient for text readability */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/40 to-transparent" />
      
      <div className="absolute bottom-10 md:bottom-20 left-6 md:left-12 max-w-3xl">
        <motion.p 
          initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
          className="text-white font-medium tracking-wide mb-2"
        >
          Nike Running
        </motion.p>
        <motion.h1 
          initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }}
          className="text-5xl md:text-8xl lg:text-9xl text-white font-display uppercase tracking-[-0.02em] leading-[0.9]"
        >
          WIN ON AIR
        </motion.h1>
        <motion.div 
          initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6 }}
          className="mt-6 flex gap-4"
        >
          <button className="bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-gray-200 transition-colors">
            Shop By Size
          </button>
          <button className="bg-black/20 text-white backdrop-blur-md px-6 py-3 rounded-full font-medium hover:bg-black/40 transition-colors">
            Explore All Running
          </button>
        </motion.div>
      </div>
    </div>
  );
};

const ProductCard = ({ product }) => (
  <a href="#" className="group block">
    <div className="bg-gray-100 aspect-square overflow-hidden rounded-md mb-3 relative">
      <img 
        src={product.image} 
        alt={product.name} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
    </div>
    <div className="flex justify-between items-start">
      <div>
        <h3 className="font-medium text-[15px]">{product.name}</h3>
        <p className="text-gray-500 text-[15px]">{product.category}</p>
        <p className="text-gray-500 text-[15px] mt-1">{product.colors} Colours</p>
      </div>
      <p className="font-medium text-[15px]">{product.price}</p>
    </div>
  </a>
);

export default function App() {
  const featuredProducts = [
    {
      id: 1,
      name: "Nike Air Max Solo",
      category: "Men's Shoes",
      colors: 2,
      price: "$100",
      image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=1600"
    },
    {
      id: 2,
      name: "Nike Air VaporMax",
      category: "Running Shoes",
      colors: 1,
      price: "$210",
      image: "https://images.unsplash.com/photo-1552346154-21d5981543f9?auto=format&fit=crop&q=80&w=1600"
    },
    {
      id: 3,
      name: "Jordan Stay Loyal",
      category: "Men's Shoes",
      colors: 4,
      price: "$115",
      image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&q=80&w=1600"
    },
    {
      id: 4,
      name: "Nike Air Force 1 '07",
      category: "Men's Shoes",
      colors: 8,
      price: "$115",
      image: "https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&q=80&w=1600"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main>
        {/* Sale Banner */}
        <div className="bg-gray-100 text-center py-3 px-4">
          <p className="text-[13px] font-medium tracking-wide">
            New Styles Added to Sale: Up to 40% Off
          </p>
          <a href="#" className="text-xs underline font-medium hover:text-gray-600 mt-1 inline-block">
            Shop All Our New Markdowns
          </a>
        </div>

        <HeroImage />

        {/* Featured Section */}
        <section className="max-w-screen-2xl mx-auto px-6 py-16">
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-2xl font-medium tracking-tight">Always Iconic</h2>
            <div className="flex gap-2">
              <button className="bg-gray-100 p-3 rounded-full hover:bg-gray-200 transition-colors">
                <ChevronRight className="w-5 h-5 rotate-180" />
              </button>
              <button className="bg-gray-100 p-3 rounded-full hover:bg-gray-200 transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 overflow-x-auto pb-4 snap-x">
            {featuredProducts.map((product) => (
              <div key={product.id} className="min-w-[280px] snap-start">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </section>

        {/* Categories / Trending Section */}
        <section className="max-w-screen-2xl mx-auto px-6 py-10">
          <h2 className="text-2xl font-medium tracking-tight mb-8">Trending</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative h-[600px] group overflow-hidden bg-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&q=80&w=1600" 
                alt="Men's Essentials" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/10 transition-opacity duration-500 group-hover:bg-black/20" />
              <div className="absolute bottom-10 left-10">
                <p className="text-white font-medium mb-1">Workout Essentials</p>
                <h3 className="text-4xl text-white font-medium mb-6">Men's Training</h3>
                <button className="bg-white text-black px-6 py-2.5 rounded-full font-medium hover:bg-gray-200 transition-colors">
                  Shop
               </button>
              </div>
            </div>
            <div className="relative h-[600px] group overflow-hidden bg-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1588117260148-b47818741c74?auto=format&fit=crop&q=80&w=1600" 
                alt="Women's Essentials" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/10 transition-opacity duration-500 group-hover:bg-black/20" />
              <div className="absolute bottom-10 left-10">
                <p className="text-white font-medium mb-1">New Arrivals</p>
                <h3 className="text-4xl text-white font-medium mb-6">Women's Running</h3>
                <button className="bg-white text-black px-6 py-2.5 rounded-full font-medium hover:bg-gray-200 transition-colors">
                  Shop
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-black text-white px-6 pt-12 pb-6 mt-16">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12 font-medium">
            <div className="flex gap-16 md:gap-24 uppercase text-[12px] tracking-wide">
              <ul className="space-y-4">
                <li><a href="#" className="hover:text-gray-300">Find A Store</a></li>
                <li><a href="#" className="hover:text-gray-300">Become A Member</a></li>
                <li><a href="#" className="hover:text-gray-300">Student Discount</a></li>
                <li><a href="#" className="hover:text-gray-300">Send Us Feedback</a></li>
              </ul>
              <ul className="space-y-4 text-gray-400 normal-case">
                <li className="text-white uppercase mb-6 mt-0">Get Help</li>
                <li><a href="#" className="hover:text-white transition-colors">Order Status</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Delivery</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Payment Options</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              </ul>
              <ul className="space-y-4 text-gray-400 normal-case">
                <li className="text-white uppercase mb-6 mt-0">About Nike</li>
                <li><a href="#" className="hover:text-white transition-colors">News</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Investors</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sustainability</a></li>
              </ul>
            </div>
            
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 cursor-pointer transition-colors">
                <span className="sr-only">Twitter</span>
                <svg className="w-4 h-4 fill-current text-white" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </div>
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 cursor-pointer transition-colors">
                <span className="sr-only">Facebook</span>
                <svg className="w-4 h-4 fill-current text-white" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
              </div>
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 cursor-pointer transition-colors">
                <span className="sr-only">Instagram</span>
                <svg className="w-5 h-5 fill-current text-white" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069v-2.163zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </div>
            </div>
          </div>
          
          <div className="max-w-7xl mx-auto mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 font-medium">
            <div className="flex gap-4 items-center mb-4 md:mb-0">
              <span className="text-white flex items-center gap-2">
                <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm-1.637 17.514c-2.457-1.127-3.921-3.626-3.921-6.183 0-3.961 3.12-7.147 7.027-7.147 2.228 0 4.269 1.015 5.568 2.661l-1.391 1.139c-1.028-1.231-2.585-1.956-4.177-1.956-2.825 0-5.111 2.261-5.111 5.303 0 2.001 1.144 3.905 2.946 4.746l-.941 1.437zm6.757-.156l-.888-1.503c1.782-.907 2.871-2.738 2.871-4.704 0-3.042-2.285-5.303-5.111-5.303-1.591 0-3.148.725-4.177 1.956l-1.391-1.139c1.299-1.646 3.34-2.661 5.568-2.661 3.907 0 7.027 3.186 7.027 7.147 0 2.502-1.409 4.965-3.899 6.207z"/></svg>
                United States
              </span>
              <span>© {new Date().getFullYear()} Nexus, Inc. All Rights Reserved</span>
            </div>
            
            <ul className="flex flex-wrap gap-4 md:gap-6 justify-center">
              <li><a href="#" className="hover:text-white transition-colors">Guides</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Sale</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Use</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Nike Privacy Policy</a></li>
            </ul>
          </div>
        </footer>
      </main>
    </div>
  );
}
