import React from 'react';
import { Stop } from '@zustbio-ui/design-tools';
import './Presets.css';

type PresetsProps = {
  onSelectPreset: (stops: Stop[], direction: number) => void;
};

const Presets = ({ onSelectPreset }: PresetsProps) => {
  const presets = [
    {
      name: 'Sunset',
      stops: [
        { id: '1', color: '#ff6b6b', position: 0, opacity: 1 },
        { id: '2', color: '#feca57', position: 100, opacity: 1 }
      ],
      direction: 90
    },
    {
      name: 'Ocean',
      stops: [
        { id: '1', color: '#667eea', position: 0, opacity: 1 },
        { id: '2', color: '#764ba2', position: 100, opacity: 1 }
      ],
      direction: 135
    },
    {
      name: 'Forest',
      stops: [
        { id: '1', color: '#56ab2f', position: 0, opacity: 1 },
        { id: '2', color: '#a8e063', position: 100, opacity: 1 }
      ],
      direction: 90
    },
    {
      name: 'Purple Dream',
      stops: [
        { id: '1', color: '#c471ed', position: 0, opacity: 1 },
        { id: '2', color: '#f64f59', position: 100, opacity: 1 }
      ],
      direction: 45
    },
    {
      name: 'Candy',
      stops: [
        { id: '1', color: '#ff9a9e', position: 0, opacity: 1 },
        { id: '2', color: '#fecfef', position: 100, opacity: 1 }
      ],
      direction: 120
    },
    {
      name: 'Mint',
      stops: [
        { id: '1', color: '#00d2ff', position: 0, opacity: 1 },
        { id: '2', color: '#3a7bd5', position: 100, opacity: 1 }
      ],
      direction: 90
    }
  ];

  return (
    <section className="presets">
      <div className="presets__container">
        <h3 className="presets__title">Popular Gradients</h3>
        <p className="presets__subtitle">Click any preset to load it into the editor</p>
        
        <div className="presets__grid">
          {presets.map((preset, index) => (
            <button
              key={index}
              className="preset-card"
              onClick={() => onSelectPreset(preset.stops, preset.direction)}
              style={{
                background: `linear-gradient(${preset.direction}deg, ${preset.stops[0].color} 0%, ${preset.stops[1].color} 100%)`
              }}
            >
              <span className="preset-card__name">{preset.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Presets;

