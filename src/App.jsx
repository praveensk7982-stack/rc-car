import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';

// Import Pages
import Home from './pages/Home';
import Collection from './pages/Collection';
import Contact from './pages/Contact';
import CartPage from './pages/CartPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home 
            setCurrentPage={setCurrentPage} 
            setActiveCategory={setActiveCategory} 
          />
        );
      case 'collection':
        return (
          <Collection 
            activeCategory={activeCategory} 
            setActiveCategory={setActiveCategory} 
            searchQuery={searchQuery} 
            setSearchQuery={setSearchQuery} 
          />
        );
      case 'contact':
        return <Contact />;
      case 'cart':
        return (
          <CartPage 
            setCurrentPage={setCurrentPage} 
            setActiveCategory={setActiveCategory} 
          />
        );
      default:
        return (
          <Home 
            setCurrentPage={setCurrentPage} 
            setActiveCategory={setActiveCategory} 
          />
        );
    }
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-carbon-950 text-slate-100 flex flex-col justify-between">
        {/* Navigation Bar */}
        <Navbar 
          searchQuery={searchQuery} 
          setSearchQuery={setSearchQuery} 
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
        
        {/* Main Dynamic Page Content */}
        <main className="flex-grow">
          {renderPage()}
        </main>
        
        {/* Footer (Hidden on Home Page for full-screen immersion) */}
        {currentPage !== 'home' && (
          <Footer 
            setCurrentPage={setCurrentPage} 
            setActiveCategory={setActiveCategory} 
          />
        )}

        {/* Global Cart Slide Drawer */}
        <CartDrawer setCurrentPage={setCurrentPage} />
      </div>
    </CartProvider>
  );
}

export default App;
