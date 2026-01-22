
import React, { useEffect, useRef, useState } from 'react';
import Globe from 'react-globe.gl';
import { GLOBE_CONFIG } from '../constants';

interface GlobalVisualizerProps {
  onCountrySelect: (country: { name: string; iso: string }) => void;
}

const GlobalVisualizer: React.FC<GlobalVisualizerProps> = ({ onCountrySelect }) => {
  const globeEl = useRef<any>();
  const [countries, setCountries] = useState<any>(null);
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);

  useEffect(() => {
    // Load country polygons
    fetch('https://raw.githubusercontent.com/vasturiano/react-globe.gl/master/example/datasets/ne_110m_admin_0_countries.geojson')
      .then(res => res.json())
      .then(data => {
        setCountries(data);
      });
  }, []);

  useEffect(() => {
    if (globeEl.current) {
      // Set initial POV
      globeEl.current.pointOfView({ lat: 20, lng: 0, altitude: 2.5 }, 0);
      
      // Add auto-rotation
      const controls = globeEl.current.controls();
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.5;
      controls.enableDamping = true;
      controls.dampingFactor = 0.1;
    }
  }, []);

  const handlePolygonClick = (polygon: any) => {
    const { NAME: name, ISO_A3: iso } = polygon.properties;
    onCountrySelect({ name, iso });
    
    // Zoom to country
    if (globeEl.current) {
      globeEl.current.pointOfView({
        lat: polygon.bbox ? (polygon.bbox[1] + polygon.bbox[3]) / 2 : 0,
        lng: polygon.bbox ? (polygon.bbox[0] + polygon.bbox[2]) / 2 : 0,
        altitude: 1.8
      }, 1000);
      
      // Stop auto-rotation on interaction
      globeEl.current.controls().autoRotate = false;
    }
  };

  return (
    <div className="w-full h-full cursor-grab active:cursor-grabbing">
      <Globe
        ref={globeEl}
        globeImageUrl={GLOBE_CONFIG.texture}
        bumpImageUrl={GLOBE_CONFIG.bump}
        backgroundImageUrl="https://unpkg.com/three-globe/example/img/night-sky.png"
        lineHoverPrecision={0}
        polygonsData={countries?.features || []}
        polygonAltitude={(d: any) => d === hoveredCountry ? 0.06 : 0.01}
        polygonCapColor={(d: any) => d === hoveredCountry ? 'rgba(59, 130, 246, 0.5)' : 'rgba(255, 255, 255, 0.08)'}
        polygonSideColor={() => 'rgba(0, 0, 0, 0.2)'}
        polygonStrokeColor={() => '#3b82f6'}
        polygonLabel={({ properties: d }: any) => `
          <div class="glass px-3 py-2 rounded-lg text-white font-medium border border-blue-500/30">
            <span class="text-xs text-blue-400 block uppercase tracking-wider">Country</span>
            ${d.NAME}
          </div>
        `}
        onPolygonHover={(d: any) => setHoveredCountry(d)}
        onPolygonClick={handlePolygonClick}
        animateIn={true}
      />
    </div>
  );
};

export default GlobalVisualizer;
