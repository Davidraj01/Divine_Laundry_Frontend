import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Home from "./pages/Home.jsx";
import Order from "./pages/Order.jsx";
import Pricing from "./pages/Pricing.jsx";
import Service from "./pages/Service.jsx";
import Chatbot from "./components/Chatbot/Chatbot.jsx";
import Footer from "./components/loyouts/Footer.jsx";
import Navbar from "./components/loyouts/Navbar.jsx";
import PageLoader from "./components/loyouts/PageLoader.jsx";

function AppLayout() {
  const location = useLocation();
  const [isPageLoading, setIsPageLoading] = useState(true);

  useEffect(() => {
    setIsPageLoading(true);
    const loadingTimer = window.setTimeout(() => setIsPageLoading(false), 1400);
    return () => window.clearTimeout(loadingTimer);
  }, [location.pathname]);

  useEffect(() => {
    const sections = document.querySelectorAll("main section");
    if (!("IntersectionObserver" in window)) {
      sections.forEach((section) => section.classList.add("scroll-reveal", "is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" },
    );

    sections.forEach((section) => {
      section.classList.add("scroll-reveal");
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/service" element={<Service />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/order" element={<Order />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <Chatbot />
      {isPageLoading && <PageLoader />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
