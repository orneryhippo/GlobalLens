
import React from 'react';
import { Loader2, X, AlertCircle } from 'lucide-react';
import { CountryInsight, Category } from '../types';

interface InfoPanelProps {
  insight: CountryInsight | null;
  isLoading: boolean;
  error: string | null;
  onClose: () => void;
  selectedCategory: Category;
}

const InfoPanel: React.FC<InfoPanelProps> = ({ insight, isLoading, error, onClose, selectedCategory }) => {
  if (!insight && !isLoading && !error) return null;

  return (
    <div className="absolute top-4 right-4 bottom-4 w-full max-w-md glass rounded-3xl overflow-hidden flex flex-col shadow-2xl z-50 animate-in slide-in-from-right duration-500">
      <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            {isLoading ? 'Fetching Data...' : insight?.countryName}
          </h2>
          <p className="text-blue-400 text-sm font-medium tracking-widest uppercase mt-1">
            {selectedCategory} Overview
          </p>
        </div>
        <button 
          onClick={onClose}
          className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/50 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 hide-scrollbar">
        {isLoading ? (
          <div className="h-full flex flex-col items-center justify-center space-y-4">
            <Loader2 className="w-10 h-10 text-blue-500 animate-spin" />
            <p className="text-white/40 animate-pulse font-light italic">Scanning global database...</p>
          </div>
        ) : error ? (
          <div className="p-6 bg-red-500/10 border border-red-500/20 rounded-2xl flex flex-col items-center text-center space-y-3">
            <AlertCircle className="w-12 h-12 text-red-400" />
            <p className="text-white font-medium">{error}</p>
            <button 
              onClick={onClose}
              className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-200 rounded-lg text-sm transition-all"
            >
              Dismiss
            </button>
          </div>
        ) : insight ? (
          <>
            <section className="space-y-3">
              <h3 className="text-xs font-bold text-white/30 uppercase tracking-[0.2em]">Context</h3>
              <p className="text-white/80 leading-relaxed font-light text-lg">
                {insight.summary}
              </p>
            </section>

            <section className="space-y-4">
              <h3 className="text-xs font-bold text-white/30 uppercase tracking-[0.2em]">Key Indicators</h3>
              <div className="grid gap-4">
                {insight.details.map((detail, idx) => (
                  <div key={idx} className="p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-all group">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-white/40 text-sm font-medium">{detail.label}</span>
                      <span className="text-blue-400 font-mono text-lg font-bold group-hover:scale-105 transition-transform">{detail.value}</span>
                    </div>
                    {detail.description && (
                      <p className="text-white/60 text-sm leading-relaxed border-t border-white/5 pt-2 mt-2">
                        {detail.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </>
        ) : null}
      </div>

      <div className="p-4 bg-black/40 border-t border-white/5 text-[10px] text-white/20 text-center uppercase tracking-widest">
        Powered by Gemini Pro Vision AI • 2024
      </div>
    </div>
  );
};

export default InfoPanel;
