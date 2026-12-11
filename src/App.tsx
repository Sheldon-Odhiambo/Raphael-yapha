import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ConvictionsSection } from './components/ConvictionsSection';
import { MinistryWorkSection } from './components/MinistryWorkSection';
import { TeachingsSection } from './components/TeachingsSection';
import { InviteContactSection, type InquiryType } from './components/InviteContactSection';
import { Footer } from './components/Footer';
import { ScrollProgressBar } from './components/MotionPrimitives';

export default function App() {
  const [selectedInquiryPurpose, setSelectedInquiryPurpose] =
    useState<InquiryType>('Speaking Invitation');

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#061230] text-[#DBEAFE] flex flex-col">
        <ScrollProgressBar />
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <AboutSection />
          <ConvictionsSection />
          <MinistryWorkSection onSelectInquiry={setSelectedInquiryPurpose} />
          <TeachingsSection />
          <InviteContactSection selectedPurpose={selectedInquiryPurpose} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
