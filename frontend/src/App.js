import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from "./components/ui/toaster";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import ServicesBasePage from "./pages/ServicesBasePage";
import ServicesPremiumPage from "./pages/ServicesPremiumPage";
import ContactPage from "./pages/ContactPage";
import BlogPage from "./pages/BlogPage";
import ColorPalettePage from "./pages/ColorPalettePage";
import BrandMockupPage from "./pages/BrandMockupPage";
import "./App.css";

function App() {
  return (
    <HelmetProvider>
      <div className="App">
        <BrowserRouter>
          <Header />
          <main className="min-h-screen">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/services-base" element={<ServicesBasePage />} />
              <Route path="/services-premium" element={<ServicesPremiumPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/palette-couleurs" element={<ColorPalettePage />} />
              <Route path="/mockup-brand" element={<BrandMockupPage />} />
            </Routes>
          </main>
          <Footer />
          <Toaster />
        </BrowserRouter>
      </div>
    </HelmetProvider>
  );
}

export default App;