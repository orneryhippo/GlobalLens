
import React, { useState, useEffect, useCallback } from 'react';
import GlobalVisualizer from './components/GlobalVisualizer';
import InfoPanel from './components/InfoPanel';
import { CATEGORIES } from './constants';
import { Category, CountryInsight } from './types';
import { fetchCountryInsight } from './services/geminiService';

const App: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState<{ name: string; iso: string } | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category>(Category.GEOGRAPHIC);
  const [insight, setInsight] = useState<CountryInsight | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getInsight = useCallback(async (countryName: string, category: Category) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchCountryInsight(countryName, category);
      setInsight(data);
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
      setInsight(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (selectedCountry) {
      getInsight(selectedCountry.name, selectedCategory);
    }
  }, [selectedCountry, selectedCategory, getInsight]);

  const handleCountrySelect = (country: { name: string; iso: string }) => {
    setSelectedCountry(country);
  };

  const handleCategoryChange = (category: Category) => {
    setSelectedCategory(category);
  };

  return (
    <div className="relative w-screen h-screen bg-black overflow-hidden select-none">
      {/* 3D Globe Background */}
      <GlobalVisualizer onCountrySelect={handleCountrySelect} />

      {/* Main UI Overlay */}
      <div className="absolute inset-0 pointer-events-none p-6 flex flex-col justify-between">
        
        {/* Top Header */}
        <header className="flex justify-between items-start pointer-events-auto">
          <div className="glass px-6 py-4 rounded-3xl border-white/10 shadow-2xl">
            <h1 className="text-white text-2xl font-black tracking-tighter italic">GLOBAL<span className="text-blue-500">LENS</span></h1>
            <p className="text-white/40 text-[10px] tracking-[0.3em] font-bold uppercase mt-1">Interplanetary Dataset 01</p>
          </div>

          {!selectedCountry && (
            <div className="glass px-6 py-3 rounded-2xl border-blue-500/20 text-white/60 text-sm animate-pulse">
              Click on a country to explore
            </div>
          )}
        </header>

        {/* Bottom Menu: Category Navigation */}
        <nav className="flex justify-center w-full pointer-events-auto pb-6">
          <div className="glass flex gap-2 p-2 rounded-[2rem] border-white/5 shadow-2xl scale-90 md:scale-100 transition-transform">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`flex items-center gap-3 px-6 py-3 rounded-[1.5rem] transition-all duration-300 font-medium ${
                  selectedCategory === cat.id 
                    ? 'bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)]' 
                    : 'text-white/50 hover:bg-white/10 hover:text-white'
                }`}
              >
                {cat.icon}
                <span className="hidden md:inline">{cat.label}</span>
              </button>
            ))}
          </div>
        </nav>
      </div>

      {/* Side Detail Panel */}
      <InfoPanel 
        insight={insight}
        isLoading={isLoading}
        error={error}
        selectedCategory={selectedCategory}
        onClose={() => {
          setSelectedCountry(null);
          setInsight(null);
        }}
      />

      {/* Decorative Overlays */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black/80 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
      
      {/* Reticle / Compass Effect */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vh] h-[80vh] border border-white/[0.03] rounded-full pointer-events-none" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vh] h-[60vh] border border-white/[0.02] rounded-full pointer-events-none" />
    </div>
  );
};

export default App;
