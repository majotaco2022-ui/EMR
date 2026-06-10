/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Lightbulb, Scale, Laptop, Bell, ArrowRight, Star, Bolt } from 'lucide-react';
import { Service, UserProfile } from '../types';

interface HomeProps {
  services: Service[];
  profile: UserProfile;
  onNavigate: (view: any) => void;
  onSelectService: (service: Service) => void;
}

export default function Home({ services, profile, onNavigate, onSelectService }: HomeProps) {
  // Map icons to lucide equivalent
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'lightbulb':
        return <Lightbulb className="w-6 h-6" />;
      case 'balance':
        return <Scale className="w-6 h-6" />;
      case 'computer':
        return <Laptop className="w-6 h-6" />;
      default:
        return <Lightbulb className="w-6 h-6" />;
    }
  };

  return (
    <div id="home-view" className="space-y-6">
      {/* Header (TopAppBar) */}
      <header className="bg-white/90 backdrop-blur-md sticky top-0 z-40 flex justify-between items-center px-5 py-4 border-b border-indigo-100/60 rounded-b-[32px] shadow-sm">
        <div 
          onClick={() => onNavigate('profile')} 
          className="flex items-center gap-2 hover:bg-indigo-50 p-1 rounded-full cursor-pointer transition-all active:scale-95 duration-150"
        >
          <div className="w-10 h-10 rounded-full overflow-hidden bg-indigo-50 border-2 border-pink-500 shadow-md animate-pulse-subtle">
            <img 
              src={profile.avatarUrl} 
              alt="Profile Avatar" 
              className="w-full h-full object-cover"
              style={{
                filter: `brightness(${100 + (profile.brightness || 0)}%) contrast(${100 + (profile.contrast || 0)}%)`,
              }}
            />
          </div>
        </div>
        <h1 
          onClick={() => onNavigate('home')} 
          className="font-sans font-black text-2xl tracking-tight text-indigo-900 text-center flex-1 cursor-pointer flex items-center justify-center gap-2"
        >
          <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center shadow-md">
            <div className="w-3.5 h-3.5 bg-white rounded-md rotate-45"></div>
          </div>
          <span className="italic uppercase tracking-tighter">Vibrance</span>
        </h1>
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-indigo-50 hover:bg-indigo-100 transition-all active:scale-90 text-indigo-600 relative border border-indigo-100/50">
          <Bell className="w-5 h-5 font-bold" />
          <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-pink-500 rounded-full border-2 border-white"></span>
        </button>
      </header>

      {/* Hero Banner Bento Card */}
      <section className="px-4">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-[32px] p-7 relative overflow-hidden text-white shadow-xl hover:shadow-indigo-500/20 transition-all duration-300 border border-white/10"
        >
          {/* Background Decorative Circles */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-pink-400/25 rounded-full -mr-12 -mt-12 pointer-events-none"></div>
          <div className="absolute -bottom-8 -left-8 w-28 h-28 bg-white/5 rounded-full pointer-events-none"></div>
          
          <div className="relative z-10 space-y-4">
            <div className="bg-pink-500/30 border border-pink-400/30 rounded-full px-3 py-1 w-fit text-[10px] font-black uppercase tracking-widest text-pink-200">
              Servicios Premium
            </div>
            <h2 className="font-sans font-black text-2xl md:text-3xl leading-none tracking-tight text-white max-w-sm">
              Encuentra al Experto Ideal
            </h2>
            <p className="text-indigo-100 text-sm max-w-xs font-medium">
              Reserva de consultorías dinámicas e inteligentes con un toque de velocidad.
            </p>
            <motion.button 
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate('assistant')}
              className="bg-pink-500 hover:bg-pink-400 text-white font-bold text-xs px-6 py-3 rounded-xl shadow-lg shadow-pink-500/30 transition-all active:scale-95 inline-flex items-center gap-2 group cursor-pointer uppercase tracking-wider"
            >
              Explorar Ahora
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* Featured Services */}
      <section className="px-4 pb-24">
        <div className="flex justify-between items-center mb-4 px-1">
          <h3 className="font-sans font-black text-xl text-indigo-900 tracking-tight flex items-center gap-2">
            <span className="w-2.5 h-6 bg-indigo-600 rounded-full"></span> Servicios Destacados
          </h3>
          <button 
            onClick={() => onNavigate('assistant')} 
            className="text-pink-600 hover:text-pink-700 text-sm font-black uppercase tracking-tight transition-colors"
          >
            Ver Todos
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              onClick={() => onSelectService(service)}
              className="bg-white rounded-[28px] p-5 shadow-sm border border-indigo-100/50 hover:border-indigo-300 hover:shadow-xl transition-all duration-300 cursor-pointer group active:scale-[0.98] flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-650 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 ease-out transform group-hover:scale-105 shadow-inner flex items-center justify-center">
                  {getIcon(service.icon)}
                </div>
                <div className="space-y-1">
                  <h4 className="font-sans font-black text-base text-slate-900 group-hover:text-indigo-600 transition-colors leading-tight">
                    {service.name}
                  </h4>
                  <p className="text-slate-400 text-xs font-semibold">
                    {service.category}
                  </p>
                  <div className="flex items-center gap-1 mt-1 text-[10px] text-indigo-950 font-black bg-yellow-400 px-2.5 py-0.5 rounded-full w-fit uppercase tracking-tighter">
                    <Star className="w-3 h-3 fill-current stroke-current" />
                    <span>{service.rating.toFixed(1)}</span>
                  </div>
                </div>
              </div>
              
              <div className="text-right flex flex-col justify-center">
                <span className="text-2xl font-black text-pink-500 block leading-none">
                  ${service.price}
                </span>
                <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-widest mt-1">/ hora</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
