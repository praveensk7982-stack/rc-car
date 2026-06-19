import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import Products from './components/Products';
import OfferBanner from './components/OfferBanner';
import Reviews from './components/Reviews';
import Brands from './components/Brands';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  return (
    <CartProvider>
      <div className="min-h-screen bg-carbon-950 text-slate-100 flex flex-col justify-between">
        {/* Navigation Bar */}
        <Navbar 
          searchQuery={searchQuery} 
          setSearchQuery={setSearchQuery} 
          setActiveCategory={setActiveCategory}
        />
        
        {/* Main Content */}
        <main className="flex-grow">
          <Hero />
          
          <Categories 
            activeCategory={activeCategory} 
            setActiveCategory={setActiveCategory} 
          />
          
          <Products 
            searchQuery={searchQuery} 
            activeCategory={activeCategory} 
            setActiveCategory={setActiveCategory}
            setSearchQuery={setSearchQuery}
          />
          
          <OfferBanner />
          
          <Reviews />
          
          <Brands />
          <Newsletter />
        </main>
        
        {/* Footer */}
        <Footer />

        {/* Global Cart Slide Drawer */}
        <CartDrawer />
      </div>
    </CartProvider>
  );
}

export default App;
