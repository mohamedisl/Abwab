/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OrientationCalculator from './components/OrientationCalculator';
import SpecializationsTabs from './components/SpecializationsTabs';
import HighSchoolsList from './components/HighSchoolsList';
import ComparisonTool from './components/ComparisonTool';
import TipsSection from './components/TipsSection';
import Footer from './components/Footer';
import { Specialization, School } from './types';
import { SPECIALIZATIONS } from './data';

export default function App() {
  const [currentView, setView] = useState<string>('home');
  const [selectedSpecialty, setSelectedSpecialty] = useState<Specialization | null>(null);
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);
  const [preselectedSpecId, setPreselectedSpecId] = useState<string | null>(null);

  const handleCompareSelect = (specId: string) => {
    setPreselectedSpecId(specId);
    setView('compare');
    // Scroll to comparison selector
    setTimeout(() => {
      const el = document.getElementById('specialty-comparison');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleSelectSpecialtyFromCalculator = (spec: Specialization) => {
    setSelectedSpecialty(spec);
    setView('specialties');
    // Scroll to the top of specializations explorer
    setTimeout(() => {
      const el = document.getElementById('specializations-explorer');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleSelectSchoolFromCalculator = (school: School) => {
    setSelectedSchool(school);
    setView('schools');
    // Scroll to high schools portal
    setTimeout(() => {
      const el = document.getElementById('high-schools-portal');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col font-sans select-none" dir="rtl" id="app-root">
      {/* Dynamic Navigation Bar */}
      <Navbar currentView={currentView} setView={setView} />

      {/* Main Container */}
      <main className="flex-grow">
        {currentView === 'home' && (
          <div className="space-y-12 pb-16">
            {/* Dynamic Search & Greeting Header */}
            <Hero 
              setView={setView} 
              setSelectedSpecialty={setSelectedSpecialty} 
              setSelectedSchool={setSelectedSchool} 
            />
            {/* Custom Orientation Recommender */}
            <div className="px-4">
              <OrientationCalculator 
                onSelectSpecialty={handleSelectSpecialtyFromCalculator} 
                onSelectSchool={handleSelectSchoolFromCalculator} 
              />
            </div>
          </div>
        )}

        {currentView === 'specialties' && (
          <div className="pb-16 animate-in fade-in duration-300">
            <SpecializationsTabs 
              selectedSpecialty={selectedSpecialty} 
              setSelectedSpecialty={setSelectedSpecialty} 
              onCompareSelect={handleCompareSelect} 
            />
          </div>
        )}

        {currentView === 'schools' && (
          <div className="pb-16 animate-in fade-in duration-300">
            <HighSchoolsList 
              selectedSchool={selectedSchool} 
              setSelectedSchool={setSelectedSchool} 
            />
          </div>
        )}

        {currentView === 'compare' && (
          <div className="pb-16 animate-in fade-in duration-300">
            <ComparisonTool 
              preselectedSpecId={preselectedSpecId} 
              setPreselectedSpecId={setPreselectedSpecId} 
            />
          </div>
        )}

        {currentView === 'tips' && (
          <div className="pb-16 animate-in fade-in duration-300">
            <TipsSection />
          </div>
        )}
      </main>

      {/* Global Academic Footer */}
      <Footer setView={setView} />
    </div>
  );
}
