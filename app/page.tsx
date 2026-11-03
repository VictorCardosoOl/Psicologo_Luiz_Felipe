/**
 * @author Victor Cardoso <https://github.com/VictorCardosoOl>
 * @provenance vc_f7d89e2a_cunyha_77440146
 * @brand BRASIL █ ARTE
 */

import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Footer from '../components/Footer';
import ChatWidget from '../components/ChatWidget';
import SmoothScrollLayout from '../components/SmoothScrollLayout';
import CommonDisorders from '../components/CommonDisorders';
import Methodology from '../components/Methodology';
import About from '../components/About';
import Services from '../components/Services';
import FAQ from '../components/FAQ';
import { ModalProvider } from '../src/context/ModalContext';

export default function Home() {
  return (
    <ModalProvider>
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
    </ModalProvider>
  );
}

