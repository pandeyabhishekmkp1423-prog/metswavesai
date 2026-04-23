/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/home/Hero';
import { FeatureCards } from './components/home/FeatureCards';
import { AboutSection } from './components/home/AboutSection';
import { StatsStrip } from './components/home/StatsStrip';
import { CoursesGrid } from './components/home/CoursesGrid';
import { VideoSection } from './components/home/VideoSection';
import { TeachersSection } from './components/home/TeachersSection';
import { WhyChooseUs } from './components/home/WhyChooseUs';
import { GallerySection } from './components/home/GallerySection';
import { PromoBanner } from './components/home/PromoBanner';
import { EventsSection } from './components/home/EventsSection';
import { ContactSection } from './components/home/ContactSection';
import { DepartmentsSection } from './components/home/DepartmentsSection';
import { TestimonialsSection } from './components/home/TestimonialsSection';
import { BlogSection } from './components/home/BlogSection';
import { Footer } from './components/layout/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <FeatureCards />
        <AboutSection />
        <StatsStrip />
        <CoursesGrid />
        <VideoSection />
        <TeachersSection />
        <WhyChooseUs />
        <GallerySection />
        <PromoBanner />
        <EventsSection />
        <ContactSection />
        <DepartmentsSection />
        <TestimonialsSection />
        <BlogSection />
      </main>
      <Footer />
    </div>
  );
}
