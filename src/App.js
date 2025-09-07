/// FILE: src/App.jsx
import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Partners from './components/Partners'
import WhyInvest from './components/WhyInvest'
import About from './components/About'
import ROISection from './components/ROISection'
import EnquiryForm from './components/EnquiryForm'
import Footer from './components/Footer'
import './App.css'

export default function App(){
  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Partners />
        <WhyInvest />
        <About />
        <ROISection />
        <EnquiryForm />
      </main>
      <Footer />
    </div>
  )
};

