import React, { useState } from 'react';
import Header from './components/Header/Header';
import Presets from './components/Presets/Presets';
import Guide from './components/Guide/Guide';
import Footer from './components/Footer/Footer';
import Toast from './components/Toast/Toast';
import GradientEditor from './components/GradientEditor';
import CodeDisplay from './components/GradientEditor/features/CodeDisplay';
import { getCssCode, getTailwindCode } from './components/GradientEditor/codeGenerators';
import { Stop } from './components/GradientEditor/types';
import './App.css';

export default function App() {
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [presetStops, setPresetStops] = useState<Stop[] | undefined>(undefined);
  const [presetDirection, setPresetDirection] = useState<number | undefined>(undefined);
  const [gradientState, setGradientState] = useState<{stops: Stop[], direction: number} | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2000);
  };

  const handlePresetSelect = (stops: Stop[], direction: number) => {
    setPresetStops(stops);
    setPresetDirection(direction);
    
    // Scroll to editor
    setTimeout(() => {
      const editor = document.getElementById('gradient-editor');
      editor?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
    
    showToast('Preset loaded!');
  };

  return (
    <div className="app">
      <Header />
      
      <section id="gradient-editor" className="editor-section">
        <div className="editor-section__container">
          <div className="gradient-editor-layout">
            <GradientEditor
              initialStops={presetStops}
              initialDirection={presetDirection}
              onChange={(state) => {
                setGradientState(state);
                console.log('Gradient updated:', state);
              }}
            />
            {gradientState && (
              <CodeDisplay
                cssCode={getCssCode(gradientState.stops, gradientState.direction)}
                tailwindCode={getTailwindCode(gradientState.stops, gradientState.direction)}
                onCopy={() => showToast('CSS copied to clipboard!')}
              />
            )}
          </div>
        </div>
      </section>

      <Presets onSelectPreset={handlePresetSelect} />
      <Guide />
      <Footer />
      <Toast message={toastMessage} visible={toastVisible} />
    </div>
  );
}
