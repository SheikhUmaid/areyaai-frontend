import React from 'react';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import FeatureSection from './FeatureSection';
import BrowseCategorySection from './BrowseCategorySection';
import CommunityGenerations from './CommunityGenerations';
import Testimonials from './Testimonials';
import Footer from './Footer';

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-[#FDFDFD] font-sans text-stone-900 selection:bg-blue-600 selection:text-white">
            <Navbar />
            <HeroSection />
            <FeatureSection />
            <BrowseCategorySection />
            <CommunityGenerations />
            <Testimonials />
            <Footer />
        </div>
    );
}
