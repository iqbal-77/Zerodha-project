import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './index.css'
import HomePage from './landing_page/home/HomePage.jsx'
import SignUp from "./landing_page/signup/Signup.jsx"
import PricingPage from './landing_page/pricing/PricingPage.jsx';
import ProductPage from "./landing_page/products/ProductPage.jsx"
import AboutPage from "./landing_page/about/AboutPage.jsx"
import SupportPage from "./landing_page/support/SupportPage.jsx"
import Navbar from './landing_page/Navbar.jsx';
import Footer from './landing_page/Footer.jsx';
import NotFound from './landing_page/NotFound.jsx';
import { ToastContainer, toast } from 'react-toastify';
import  Login  from "./landing_page/Login/Login.jsx"
import  Signup  from "./landing_page/signup/Signup.jsx"



createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Navbar/>
  <Routes>
    <Route path="/" element={<HomePage/>} />
    <Route path="/signup" element={<SignUp/>} />
    <Route path="pricing" element={<PricingPage />} />
    <Route path="/product" element={<ProductPage />} />
    <Route path="/support" element={<SupportPage />} />
    <Route path="/about" element={<AboutPage />} />
    <Route path="*" element={<NotFound />} />
    <Route path="/login" element={<Login />} />
    <Route path="/signup" element={<Signup />} />
  </Routes>
  <Footer/>
  </BrowserRouter>
)
