import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Footer from '../components/Footer';
import ChatWidget from '../components/ChatWidget';
import SmoothScrollLayout from '../components/SmoothScrollLayout';

const CommonDisorders = dynamic(() => import('../components/CommonDisorders'), {
  loading: () => <div className="min-h-screen flex items-center justify-center text-stone-500">Carregando conteúdo...</div>
});
const Methodology = dynamic(() => import('../components/Methodology'));
const About = dynamic(() => import('../components/About'));
const Services = dynamic(() => import('../components/Services'));
const FAQ = dynamic(() => import('../components/FAQ'));

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans text-stone-900 transition-all duration-300 selection:bg-primary-100 selection:text-primary-900">
      <Navbar />

      <SmoothScrollLayout>
        <main className="relative">
          <Hero />

          <CommonDisorders />
          <Methodology />
          <About />
          <Services />
          <FAQ />
        </main>
        <Footer />
      </SmoothScrollLayout>

      <ChatWidget />
    </div>
  );
}
