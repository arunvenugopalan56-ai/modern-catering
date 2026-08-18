import { LenisScrollWrapper } from './components/LenisScrollWrapper';
import { CustomCursor } from './components/CustomCursor';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Introduction } from './components/Introduction';
import { Stats } from './components/Stats';

import { ImageAccordionWidget } from './components/ImageAccordionWidget';

import { FlipBoxCarouselWidget } from './components/FlipBoxCarouselWidget';
import { ScrollMarqueeWidget } from './components/ScrollMarqueeWidget';
import { BackgroundSwitcherWidget } from './components/BackgroundSwitcherWidget';
import { FeaturedEvents } from './components/FeaturedEvents';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { About } from './components/About';
import { FinalCTA } from './components/FinalCTA';
import { EventEnquiry } from './components/EventEnquiry';
import { Footer } from './components/Footer';

export function App() {
  return (
    <LenisScrollWrapper>
      {/* Custom Interactive Desktop Cursor */}
      <CustomCursor />

      {/* Navigation Bar */}
      <Header />

      {/* Main Page Flow (01 - 16) */}
      <main className="relative w-full">
        {/* 01 - Cinematic Hero */}
        <Hero />

        {/* 02 - Introduction */}
        <Introduction />

        {/* 03 - Stats / Brand Proof */}
        <Stats />

       

        {/* 05 - Image Accordion Widget (Unlimited Elements) */}
        <ImageAccordionWidget />

       
       

        {/* 07 - Flip Box Carousel Widget (Unlimited Elements) */}
        <FlipBoxCarouselWidget />

        {/* 08 - Scroll Marquee Widget (Unlimited Elements) */}
        <ScrollMarqueeWidget />

        {/* 09 - Background Switcher Widget (Unlimited Elements) */}
        <BackgroundSwitcherWidget />

        {/* 10 - Featured Events */}
        <FeaturedEvents />

        {/* 11 - Asymmetric Gallery */}
        <Gallery />

        {/* 12 - Testimonials */}
        <Testimonials />

        {/* 13 - About Section */}
        <About />

        {/* 14 - Final CTA Section */}
        <FinalCTA />

        {/* 15 - Event Enquiry Form */}
        <EventEnquiry />
      </main>

      {/* 16 - Footer */}
      <Footer />
    </LenisScrollWrapper>
  );
}

export default App;
