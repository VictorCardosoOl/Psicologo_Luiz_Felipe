/**
 * @author Victor Cardoso <https://github.com/VictorCardosoOl>
 * @provenance vc_f7d89e2a_cunyha_77440146
 * @brand BRASIL █ ARTE
 */

import React, { Suspense, lazy } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ChatWidget from '../components/ChatWidget';
import SmoothScrollLayout from '../components/SmoothScrollLayout';
import GrainBackground from '../components/GrainBackground';
import ScrollProgress from '../components/ScrollProgress';
import Preloader from '../components/Preloader';
import { PageTransitionProvider } from '../components/PageTransition';
import { ModalProvider } from '../src/context/ModalContext';

// Fast LCP: Keep Navbar & Hero static; lazy-load below-the-fold sections
const CommonDisorders = lazy(() => import('../components/CommonDisorders'));
const Methodology = lazy(() => import('../components/Methodology'));
const About = lazy(() => import('../components/About'));
const Services = lazy(() => import('../components/Services'));
const FAQ = lazy(() => import('../components/FAQ'));
const Footer = lazy(() => import('../components/Footer'));

export default function Home() {
  return (
    <ModalProvider>
      <SmoothScrollLayout>
        <PageTransitionProvider>
          <div className="min-h-screen bg-white font-sans text-stone-900 transition-colors duration-300 selection:bg-stone-200 selection:text-stone-950">
            <Preloader />
            <GrainBackground />
            <ScrollProgress />
            <Navbar />

            <main className="relative z-10">
              <Hero />
              <Suspense
                fallback={
                  <div className="container-custom py-24" aria-hidden="true">
                    <div className="h-px w-full bg-stone-200 animate-pulse" />
                  </div>
                }
              >
                <CommonDisorders />
                <Methodology />
                <About />
                <Services />
                <FAQ />
              </Suspense>
            </main>

            <Suspense fallback={null}>
              <Footer />
            </Suspense>

            <ChatWidget />
          </div>
        </PageTransitionProvider>
      </SmoothScrollLayout>
    </ModalProvider>
  );
}
