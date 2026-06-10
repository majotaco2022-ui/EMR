/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, User, Mail, Phone, ShieldCheck, CheckCircle, Loader2 } from 'lucide-react';
import { UserProfile } from '../types';

interface PersonalDetailProps {
  profile: UserProfile;
  onGoBack: () => void;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
}

export default function PersonalDetail({ profile, onGoBack, onUpdateProfile }: PersonalDetailProps) {
  const [fullName, setFullName] = useState(profile.fullName);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [saving, setSaving] = useState(false);
  const [toastText, setToastText] = useState<string | null>(null);

  const triggerToast = (text: string) => {
    setToastText(text);
    setTimeout(() => setToastText(null), 3000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim()) return;

    setSaving(true);
    
    // Simulate API delay
    setTimeout(() => {
      onUpdateProfile({ fullName, email, phone });
      setSaving(false);
      triggerToast('Cambios guardados con éxito');
    }, 1200);
  };

  return (
    <div id="personal-detail-view" className="px-4 pb-28 max-w-md mx-auto space-y-6">
      {/* Toast feedback */}
      <AnimatePresence>
        {toastText && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-indigo-900 text-white py-3 px-6 rounded-full text-xs font-black z-50 flex items-center gap-2 shadow-xl border border-white/10 uppercase tracking-wider"
          >
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            <span>{toastText}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex items-center gap-3 pt-4">
        <button 
          onClick={onGoBack}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-indigo-50 border border-indigo-100 text-indigo-650 hover:bg-indigo-100 transition-all active:scale-95 duration-150"
        >
          <ArrowLeft className="w-5 h-5 font-black" />
        </button>
        <h1 className="font-sans font-black text-2xl text-indigo-900 tracking-tight">
          Info Personal
        </h1>
      </div>

      {/* Profile Photo Block */}
      <section className="flex flex-col items-center pt-2">
        <div className="relative group">
          <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-white shadow-xl ring-2 ring-pink-500">
            <img 
              src={profile.avatarUrl} 
              alt="Profile avatar edit view" 
              className="w-full h-full object-cover"
              style={{
                filter: `brightness(${100 + (profile.brightness || 0)}%) contrast(${100 + (profile.contrast || 0)}%)`,
              }}
            />
          </div>
        </div>
        <p className="mt-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
          Foto de Perfil
        </p>
      </section>

      {/* Form editing block */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Full Name Input */}
        <div className="flex flex-col gap-2">
          <label htmlFor="full-name" className="text-xs font-black text-indigo-950/60 uppercase tracking-widest px-1">
            Nombre Completo
          </label>
          <div className="relative">
            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-indigo-500 w-5 h-5 pointer-events-none" />
            <input
              id="full-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Ingresa tu nombre"
              required
              className="w-full pl-11 pr-4 py-3.5 bg-indigo-50/50 border-2 border-indigo-100/65 rounded-[20px] text-sm font-semibold focus:outline-none focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600 transition-all text-slate-800 placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* Email Input */}
        <div className="flex flex-col gap-2">
          <label htmlFor="email-input" className="text-xs font-black text-indigo-950/60 uppercase tracking-widest px-1">
            Correo Electrónico
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-indigo-500 w-5 h-5 pointer-events-none" />
            <input
              id="email-input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@correo.com"
              required
              className="w-full pl-11 pr-4 py-3.5 bg-indigo-50/50 border-2 border-indigo-100/65 rounded-[20px] text-sm font-semibold focus:outline-none focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600 transition-all text-slate-800 placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* Phone Input */}
        <div className="flex flex-col gap-2">
          <label htmlFor="phone-input" className="text-xs font-black text-indigo-950/60 uppercase tracking-widest px-1">
            Teléfono
          </label>
          <div className="relative flex gap-2">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-indigo-500 w-5 h-5 pointer-events-none">
              <Phone className="w-5 h-5" />
            </div>
            <input
              id="phone-input"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+1 234 567 890"
              required
              className="w-full pl-11 pr-4 py-3.5 bg-indigo-50/50 border-2 border-indigo-100/65 rounded-[20px] text-sm font-semibold focus:outline-none focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600 transition-all text-slate-800 placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* Privacy verification card info */}
        <div className="bg-indigo-50/55 p-5 rounded-[24px] flex gap-3.5 items-start border border-indigo-100">
          <ShieldCheck className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
          <p className="text-xs text-indigo-950 font-medium leading-relaxed">
            Tu información está protegida. Solo se utiliza para coordinar tus servicios de manera segura dentro de la plataforma.
          </p>
        </div>

        {/* Submit */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={saving}
            className="w-full bg-pink-500 hover:bg-pink-400 text-white font-sans font-black py-4 rounded-2xl shadow-lg shadow-pink-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer text-xs uppercase tracking-wider"
          >
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin animate-fade-in" />
                <span>Guardando...</span>
              </>
            ) : (
              <span>Guardar Cambios</span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
