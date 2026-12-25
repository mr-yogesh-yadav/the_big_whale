import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import FloatingContact from "./Components/FloatingContact";
import ScrollToTop from "./Components/ScrollToTop";

import Hero from "./Components/Hero";
import Statusbar from "./Components/Statusbar";
import OpportunityBar from "./Components/OpportunityBar";
import About from "./Components/About";
import Services from "./Components/Services";
import HowItWorks from "./Components/HowItWorks";
import FundingForm from "./Components/FundingForm";
import Investor from "./Components/Investor";

import AboutUs from "./Pages/AboutUs";
import Opportunities from "./Pages/Opportunities";
import HowItWorksPage from "./Pages/HowItWorksPage";
import ContactPage from "./Pages/Contact";
import Blog from "./Pages/Blog";

import BusinessFundingForm from "./Components/BusinessFundingForm";

import "./App.css";

/* HOME PAGE */
function Home() {
  return (
    <>
      <Hero />
      <Statusbar />
      <OpportunityBar />
      <About />
      <Services />
      <HowItWorks />
      <FundingForm />
      <Investor />
    </>
  );
}

/* BUSINESS FUNDING FORM PAGE */
function FundingFormPage() {
  return (
    <div className="funding-form-page">
      <div className="funding-form-container">
        <BusinessFundingForm />
      </div>
    </div>
  );
}

/* MAIN APP */
function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/about-us" element={<AboutUs />} />

          <Route path="/opportunities" element={<Opportunities />} />

          <Route path="/how-it-works" element={<HowItWorksPage />} />

          <Route path="/contact" element={<ContactPage />} />

          <Route path="/blog" element={<Blog />} />

          <Route path="/form" element={<FundingFormPage />} />
        </Routes>
      </main>

      <Footer />

      <FloatingContact />
    </BrowserRouter>
  );
}

export default App;
