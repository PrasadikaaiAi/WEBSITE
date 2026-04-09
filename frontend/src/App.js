import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import FAQPage from './pages/FAQPage';
import ContactPage from './pages/ContactPage';
import CareersPage from './pages/CareersPage';
import ServicesPage from './pages/ServicesPage';
import CareerOptionsPage from './pages/CareerOptionsPage';
import JobApplicationPage from './pages/JobApplicationPage';
import ScrollToTop from './components/ScrollToTop';
import { Toaster } from './components/ui/sonner';

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/career-options" element={<CareerOptionsPage />} />
          <Route path="/apply/:slug" element={<JobApplicationPage />} />
        </Routes>
        <Toaster position="top-right" richColors />
      </div>
    </BrowserRouter>
  );
}

export default App;
