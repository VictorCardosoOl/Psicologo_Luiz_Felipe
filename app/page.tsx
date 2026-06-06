"use client";

import React, { Suspense, lazy } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Footer from '../components/Footer';
import ChatWidget from '../components/ChatWidget';
import SmoothScrollLayout from '../components/SmoothScrollLayout';

const CommonDisorders = lazy(() => import('../components/CommonDisorders'));
const Methodology = lazy(() => import('../components/Methodology'));
const About = lazy(() => import('../components/About'));
const Services = lazy(() => import('../components/Services'));
const FAQ = lazy(() => import('../components/FAQ'));

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900 transition-all duration-300 selection:bg-primary-100 selection:text-primary-900">
      <Navbar />

      <SmoothScrollLayout>
        <main className="relative">
          <Hero />

          <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-stone-500">Carregando conteúdo...</div>}>
            <CommonDisorders />
            <Methodology />
            <About />
            <Services />
            <FAQ />
          </Suspense>
        </main>
        <Footer />
      </SmoothScrollLayout>

      <ChatWidget />
    </div>
  );
}
