import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Technology from './pages/Technology'
import CaseStudy from './pages/CaseStudy'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Signup from './pages/Signup'


export default function App() {
return (
<div className="app-root">
<Header />


<main>
<Routes>
<Route path="/" element={<Home />} />
<Route path="/about" element={<About />} />
<Route path="/services" element={<Services />} />
<Route path="/technology" element={<Technology />} />
<Route path="/case-study" element={<CaseStudy />} />
<Route path="/contact" element={<Contact />} />
<Route path="/login" element={<Login />} />
<Route path="/signup" element={<Signup />} />
</Routes>
</main>


<Footer />
</div>
)
}