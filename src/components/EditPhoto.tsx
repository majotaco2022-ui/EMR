/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Sun, Contrast, Crop, Image, Check } from 'lucide-react';
import { UserProfile } from '../types';

interface EditPhotoProps {
  profile: UserProfile;
  onGoBack: () => void;
  onSaveProgress: (brightness: number, contrast: number, scale: number, filter: UserProfile['filter']) => void;
}

type EditTool = 'brightness' | 'contrast' | 'crop' | 'filter';

export default function EditPhoto({ profile, onGoBack, onSaveProgress }: EditPhotoProps) {
  const [activeTool, setActiveTool] = useState<EditTool>('brightness');
  
  // Custom filter values
  const [brightness, setBrightness] = useState<number>(profile.brightness || 0);
  const [contrast, setContrast] = useState<number>(profile.contrast || 0);
  const [scale, setScale] = useState<number>(profile.scale || 0); // represented as percentage increase (0-100)
  const [filterType, setFilterType] = useState<UserProfile['filter']>(profile.filter || 'none');

  const getSliderLabel = () => {
    switch (activeTool) {
      case 'brightness':
        return 'BRILLO';
      case 'contrast':
        return 'CONTRASTE';
      case 'crop':
        return 'ESCALA';
      case 'filter':
        return 'INTENSIDAD';
    }
  };

  const getSliderValueText = () => {
    let val = 0;
    switch (activeTool) {
      case 'brightness':
        val = brightness;
        break;
      case 'contrast':
        val = contrast;
        break;
      case 'crop':
        val = scale;
        break;
      case 'filter':
        return filterType === 'none' ? 'Ninguno' : filterType.toUpperCase();
    }
    return `${val > 0 ? '+' : ''}${val}%`;
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value);
    switch (activeTool) {
      case 'brightness':
        setBrightness(val);
        break;
      case 'contrast':
        setContrast(val);
        break;
      case 'crop':
        setScale(val);
        break;
      case 'filter':
        // Map slider values smoothly to filters
        if (val < -25) setFilterType('mono');
        else if (val >= -25 && val < 0) setFilterType('vintage');
        else if (val >= 0 && val < 25) setFilterType('sepia');
        else setFilterType('none');
        break;
    }
  };

  const getSliderLimits = () => {
    if (activeTool === 'crop') return { min: 0, max: 100 };
    return { min: -50, max: 50 };
  };

  const getSliderValue = () => {
    switch (activeTool) {
      case 'brightness':
        return brightness;
      case 'contrast':
        return contrast;
      case 'crop':
        return scale;
      case 'filter':
        if (filterType === 'mono') return -40;
        if (filterType === 'vintage') return -15;
        if (filterType === 'sepia') return 15;
        return 40;
    }
  };

  const getFilterStyle = () => {
    let filterString = `brightness(${100 + brightness}%) contrast(${100 + contrast}%)`;
    if (filterType === 'mono') filterString += ' grayscale(100%)';
    if (filterType === 'sepia') filterString += ' sepia(100%)';
    if (filterType === 'vintage') filterString += ' sepia(50%) hue-rotate(-30deg) saturate(140%)';
    return filterString;
  };

  const handleSave = () => {
    onSaveProgress(brightness, contrast, scale, filterType);
    onGoBack();
  };

  return (
    <div id="edit-photo-view" className="min-h-screen bg-indigo-50/30 text-slate-800 flex flex-col font-sans relative">
      {/* TopAppBar Navigation */}
      <header className="bg-white/95 backdrop-blur-md sticky top-0 z-50 shadow-sm flex justify-between items-center px-4 py-3.5 border-b border-indigo-100/60 w-full rounded-b-[28px]">
        <button 
          onClick={onGoBack}
          aria-label="Cerrar editor"
          className="w-10 h-10 flex items-center justify-center rounded-full bg-indigo-50 border border-indigo-100 text-indigo-650 hover:bg-indigo-100 transition-all active:scale-95 duration-150"
        >
          <X className="w-5 h-5 font-black" />
        </button>
        <h1 className="font-sans font-black text-lg tracking-tight text-indigo-900">Editar Foto</h1>
        <button 
          onClick={handleSave}
          className="bg-pink-500 hover:bg-pink-400 text-white text-xs font-black px-5 py-2.5 rounded-xl shadow-lg shadow-pink-500/20 cursor-pointer active:scale-95 transition-all duration-150 uppercase tracking-widest"
        >
          Listo
        </button>
      </header>

      {/* Main Editing Canvas Grid */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 space-y-6 overflow-hidden">
        {/* Large Frame Container */}
        <div className="relative w-full max-w-[300px] aspect-square rounded-[32px] overflow-hidden shadow-2xl bg-white border-4 border-indigo-50 ring-2 ring-indigo-100/60 group">
          <img 
            src={profile.avatarUrl} 
            alt="Profile Preview" 
            className="w-full h-full object-cover transition-transform duration-150"
            style={{
              filter: getFilterStyle(),
              transform: `scale(${1 + (scale / 100)})`,
            }}
          />
          
          {/* Rule of Thirds Crop Overlay Indicator (Grid lines) */}
          <div className="absolute inset-0 pointer-events-none border border-white/20 grid grid-cols-3 grid-rows-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="border-r border-b border-white/20"></div>
            <div className="border-r border-b border-white/20"></div>
            <div className="border-b border-white/20"></div>
            <div className="border-r border-b border-white/20"></div>
            <div className="border-r border-b border-white/20"></div>
            <div className="border-b border-white/20"></div>
            <div className="border-r border-white/20"></div>
            <div className="border-r border-white/20"></div>
            <div></div>
          </div>
        </div>

        {/* Dynamic Contextual Slider Control */}
        <div className="w-full max-w-[300px] md:max-w-md flex flex-col justify-center h-16 px-2">
          <div className="flex justify-between items-center mb-1 text-[11px] font-black text-indigo-950/65 uppercase tracking-widest font-sans">
            <span>{getSliderLabel()}</span>
            <span className="text-pink-500 font-extrabold">{getSliderValueText()}</span>
          </div>
          <input
            type="range"
            value={getSliderValue()}
            onChange={handleSliderChange}
            {...getSliderLimits()}
            className="w-full h-1.5 bg-indigo-150 rounded-full appearance-none outline-none cursor-pointer accent-pink-500 border-none shadow-inner"
          />
        </div>
      </main>

      {/* Control Buttons Bottom Bar */}
      <footer className="bg-white border-t border-indigo-100/60 shadow-xl rounded-t-[32px] z-40 sticky bottom-0">
        <div className="flex justify-around items-center px-4 py-4">
          
          {/* Brillo Tool button */}
          <button
            type="button"
            onClick={() => setActiveTool('brightness')}
            className={`flex flex-col items-center justify-center rounded-2xl px-4 py-2 transition-all duration-200 active:scale-90 cursor-pointer ${
              activeTool === 'brightness'
                ? 'bg-pink-50 text-pink-500 font-extrabold'
                : 'text-slate-400 hover:bg-indigo-50/50'
            }`}
          >
            <Sun className="w-5 h-5 mb-1" />
            <span className="text-[10px] font-black tracking-wider font-sans uppercase">Brillo</span>
          </button>

          {/* Contrast Tool button */}
          <button
            type="button"
            onClick={() => setActiveTool('contrast')}
            className={`flex flex-col items-center justify-center rounded-2xl px-4 py-2 transition-all duration-200 active:scale-90 cursor-pointer ${
              activeTool === 'contrast'
                ? 'bg-pink-50 text-pink-500 font-extrabold'
                : 'text-slate-400 hover:bg-indigo-50/50'
            }`}
          >
            <Contrast className="w-5 h-5 mb-1" />
            <span className="text-[10px] font-black tracking-wider font-sans uppercase">Contraste</span>
          </button>

          {/* Crop Tool button */}
          <button
            type="button"
            onClick={() => setActiveTool('crop')}
            className={`flex flex-col items-center justify-center rounded-2xl px-4 py-2 transition-all duration-200 active:scale-[0.93] cursor-pointer ${
              activeTool === 'crop'
                ? 'bg-pink-50 text-pink-500 font-extrabold'
                : 'text-slate-400 hover:bg-indigo-50/50'
            }`}
          >
            <Crop className="w-5 h-5 mb-1" />
            <span className="text-[10px] font-black tracking-wider font-sans uppercase">Recortar</span>
          </button>

          {/* Filters Tool button */}
          <button
            type="button"
            onClick={() => setActiveTool('filter')}
            className={`flex flex-col items-center justify-center rounded-2xl px-4 py-2 transition-all duration-200 active:scale-[0.93] cursor-pointer ${
              activeTool === 'filter'
                ? 'bg-pink-50 text-pink-500 font-extrabold'
                : 'text-slate-400 hover:bg-indigo-50/50'
            }`}
          >
            <Image className="w-5 h-5 mb-1" />
            <span className="text-[10px] font-black tracking-wider font-sans uppercase">Filtro</span>
          </button>

        </div>
      </footer>
    </div>
  );
}
