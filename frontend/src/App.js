import React, { useCallback, useState } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProductsPage from './pages/ProductsPage';
import ContactPage from './pages/ContactPage';
import ServicesPage from './pages/ServicesPage';
import ScrollToTop from './components/ScrollToTop';
import SplashScreen from './components/SplashScreen';
import WhatsAppChatButton from './components/WhatsAppChatButton';
import { Toaster } from './components/ui/sonner';

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const closeSplash = useCallback(() => setShowSplash(false), []);

  return (
    <BrowserRouter>
      {showSplash && <SplashScreen onComplete={closeSplash} />}
      <ScrollToTop />
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
        <WhatsAppChatButton />
        <Toaster position="top-right" richColors />
      </div>
    </BrowserRouter>
  );
}

export default App;
