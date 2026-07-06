import React, { useState, useEffect } from 'react';
import { Slider } from 'lucide-react';
import { equalizerPresets, frequencies, type EqualizerSettings } from './equalizer';
import '../../styles/equalizer.css';

const Equalizer: React.FC = () => {
  const [preset, setPreset] = useState<keyof typeof equalizerPresets>('flat');
  const [bands, setBands] = useState<number[]>(equalizerPresets.flat.bands);

  const handleBandChange = (index: number, value: number) => {
    const newBands = [...bands];
    newBands[index] = value;
    setBands(newBands);
  };

  const handlePresetChange = (presetName: keyof typeof equalizerPresets) => {
    setPreset(presetName);
    setBands(equalizerPresets[presetName].bands);
  };

  return (
    <div className="equalizer">
      <div className="equalizer-header">
        <h3>10-Band Equalizer</h3>
        <div className="preset-buttons">
          {Object.entries(equalizerPresets).map(([key, value]) => (
            <button
              key={key}
              className={`preset-btn ${preset === key ? 'active' : ''}`}
              onClick={() => handlePresetChange(key as keyof typeof equalizerPresets)}
            >
              {value.name}
            </button>
          ))}
        </div>
      </div>

      <div className="bands-container">
        {bands.map((value, index) => (
          <div key={index} className="band">
            <input
              type="range"
              min="-12"
              max="12"
              value={value}
              onChange={(e) => handleBandChange(index, Number(e.target.value))}
              className="band-slider"
            />
            <span className="band-label">{frequencies[index]} Hz</span>
            <span className="band-value">{value > 0 ? '+' : ''}{value} dB</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Equalizer;
