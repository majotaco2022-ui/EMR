/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Lock, Fingerprint, Shield, Chrome, Facebook, LogOut, Trash2, ChevronRight, CheckCircle, Info, Key, Check } from 'lucide-react';
import { UserProfile } from '../types';

interface SeguridadViewProps {
  profile: UserProfile;
  onGoBack: () => void;
  onLogout: () => void;
}

export default function SeguridadView({ profile, onGoBack, onLogout }: SeguridadViewProps) {
  const [biometricsChecked, setBiometricsChecked] = useState(true);
  const [facebookConnected, setFacebookChecked] = useState(false);
  const [twoFactorActive, setTwoFactorActive] = useState(true);
  const [toastText, setToastText] = useState<string | null>(null);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [newPassword, setNewPassword] = useState('');

  const triggerToast = (text: string) => {
    setToastText(text);
    setTimeout(() => setToastText(null), 3000);
  };

  const handlePasswordSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      triggerToast('La clave debe tener al menos 6 caracteres');
      return;
    }
    setShowPasswordModal(false);
    setNewPassword('');
    triggerToast('Contraseña cambiada con éxito');
  };  return (
    <div id="seguridad-detail-view" className="px-4 pb-28 max-w-md mx-auto space-y-6">
      {/* Toast Feedback */}
      <AnimatePresence>
        {toastText && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-indigo-900 text-white py-3 px-6 rounded-full text-xs font-black z-50 flex items-center gap-2 shadow-xl border border-white/10 uppercase tracking-wider animate-fade-in"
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
          Cuenta y Acceso
        </h1>
      </div>

      {/* Profile short ID card matching screenshot layout */}
      <section className="bg-white rounded-[28px] p-5 shadow-sm border border-indigo-100/60 flex items-center gap-4">
        <div className="relative">
          <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-indigo-100/65 ring-2 ring-pink-500">
            <img 
              src={profile.avatarUrl} 
              alt="Avatar Security view" 
              className="w-full h-full object-cover"
              style={{
                filter: `brightness(${100 + (profile.brightness || 0)}%) contrast(${100 + (profile.contrast || 0)}%)`,
              }}
            />
          </div>
          <div className="absolute bottom-0 right-0 bg-pink-500 text-white rounded-full p-1 border-2 border-white shadow-sm flex items-center justify-center">
            <Check className="w-2.5 h-2.5 font-black" />
          </div>
        </div>
        <div>
          <h2 className="font-sans font-black text-slate-800 leading-tight">
            {profile.fullName}
          </h2>
          <p className="text-slate-400 text-xs font-semibold mt-1 uppercase tracking-wide">{profile.email}</p>
        </div>
      </section>

      {/* General Security switches block */}
      <section className="space-y-3">
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">
          Seguridad
        </h3>

        <div className="bg-white rounded-[28px] shadow-sm border border-indigo-100/60 overflow-hidden divide-y divide-indigo-50/50">
          
          {/* Contraseña Change */}
          <button
            type="button"
            onClick={() => setShowPasswordModal(true)}
            className="w-full flex items-center justify-between p-4.5 hover:bg-indigo-50/40 transition-colors active:scale-[0.99] duration-150 text-left outline-none cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shadow-inner">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <p className="font-black text-slate-800 text-sm">Contraseña</p>
                <p className="text-slate-400 text-xs mt-0.5 font-semibold">Cambia tu clave de acceso</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-indigo-300" />
          </button>

          {/* Biometrics switch toggle */}
          <div className="flex items-center justify-between p-4.5 font-sans">
            <div className="flex items-center gap-4 col-span-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shadow-inner">
                <Fingerprint className="w-5 h-5" />
              </div>
              <div className="text-left font-sans">
                <p className="font-black text-slate-800 text-sm">Biometría</p>
                <p className="text-slate-400 text-xs mt-0.5 font-semibold">Acceso con huella o rostro</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={biometricsChecked}
                onChange={() => {
                  setBiometricsChecked(!biometricsChecked);
                  triggerToast(biometricsChecked ? 'Acceso biométrico apagado' : 'Acceso biométrico activado');
                }}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-indigo-100/60 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-indigo-200 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pink-500"></div>
            </label>
          </div>

          {/* 2FA Toggle */}
          <div className="flex items-center justify-between p-4.5">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shadow-inner">
                <Shield className="w-5 h-5" />
              </div>
              <div className="text-left font-sans">
                <p className="font-black text-slate-800 text-sm">Doble Factor (2FA)</p>
                <p className="text-slate-400 text-xs mt-0.5 font-semibold">Capa extra de protección</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-black text-pink-500 bg-pink-50 px-2.5 py-1 rounded-full border border-pink-100 tracking-wider">
                ACTIVO
              </span>
              <ChevronRight className="w-5 h-5 text-indigo-300" />
            </div>
          </div>

        </div>
      </section>

      {/* Embedded Linked Accounts */}
      <section className="space-y-3 font-sans">
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest px-1 font-sans">
          Cuentas Vinculadas
        </h3>
        <div className="bg-white rounded-[28px] shadow-sm border border-indigo-100/60 overflow-hidden divide-y divide-indigo-50/50">
          
          <div className="flex items-center justify-between p-4.5">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-50/50 text-slate-700 flex items-center justify-center border border-indigo-100/50">
                <Chrome className="w-5 h-5 text-red-500 fill-current" />
              </div>
              <p className="font-black text-slate-800 text-sm font-sans">Google</p>
            </div>
            <span className="text-[10px] font-extrabold text-indigo-600 tracking-wider">
              VINCULADO
            </span>
          </div>

          <div className="flex items-center justify-between p-4.5">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-50/50 text-slate-700 flex items-center justify-center border border-indigo-100/50">
                <Facebook className="w-5 h-5 text-indigo-600 fill-current" />
              </div>
              <p className="font-black text-slate-800 text-sm font-sans">Facebook</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setFacebookChecked(!facebookConnected);
                triggerToast(facebookConnected ? 'Conexión con Facebook desactivada' : '¡Cuenta de Facebook conectada!');
              }}
              className="text-[10px] font-black text-pink-500 hover:text-pink-600 transition-colors cursor-pointer uppercase tracking-wider"
            >
              {facebookConnected ? 'VINCULADO' : 'CONECTAR'}
            </button>
          </div>

        </div>
      </section>

      {/* Irreversible Critical Zone */}
      <section className="space-y-3 font-sans">
        <h3 className="text-xs font-black text-rose-500/85 uppercase tracking-widest px-1">
          Zona Crítica
        </h3>
        
        <div className="bg-white rounded-[28px] shadow-sm border border-rose-100 overflow-hidden divide-y divide-rose-50/50">
          
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center justify-between p-4.5 bg-rose-50/10 hover:bg-rose-50/30 transition-colors active:scale-[0.99] duration-150 text-left outline-none cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-rose-100/50 text-rose-550 flex items-center justify-center">
                <LogOut className="w-5 h-5" />
              </div>
              <div>
                <p className="font-black text-rose-550 text-sm">Cerrar Sesión</p>
                <p className="text-rose-400 text-xs mt-0.5 font-semibold">Finalizar sesión en este dispositivo</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-rose-400" />
          </button>

          <button
            type="button"
            onClick={() => {
              if (window.confirm('¿Estás seguro de que deseas eliminar tu cuenta permanentemente? Esta acción es irreversible.')) {
                triggerToast('Cuenta eliminada');
                onLogout();
              }
            }}
            className="w-full flex items-center justify-between p-4.5 hover:bg-rose-50/20 hover:border-rose-200 transition-colors text-left outline-none cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-gray-150 text-gray-500 flex items-center justify-center">
                <Trash2 className="w-5 h-5" />
              </div>
              <div>
                <p className="font-black text-slate-800 text-sm">Eliminar Cuenta</p>
                <p className="text-slate-400 text-xs mt-0.5 font-semibold">Esta acción es irreversible</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-rose-400" />
          </button>

        </div>
      </section>

      {/* Change Password Modal */}
      <AnimatePresence>
        {showPasswordModal && (
          <div className="fixed inset-0 bg-indigo-955/40 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-[32px] p-6.5 w-full max-w-sm shadow-2xl border-2 border-indigo-50 space-y-4"
            >
              <h3 className="font-sans font-black text-lg text-indigo-950 flex items-center gap-2">
                <Key className="w-5 h-5 text-indigo-600" />
                Cambiar Contraseña
              </h3>
              <form onSubmit={handlePasswordSave} className="space-y-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-indigo-955/65 uppercase tracking-wide px-0.5">Nueva Clave</label>
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Min 6 caracteres"
                    className="w-full bg-indigo-50/40 focus:bg-white border-2 border-indigo-100/65 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600 rounded-2xl px-4 py-3.5 text-sm font-semibold focus:outline-none placeholder:text-slate-400"
                  />
                </div>
                <div className="pt-2 flex gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-3.5 bg-pink-500 hover:bg-pink-400 text-white rounded-xl font-black text-xs hover:brightness-105 active:scale-95 transition-all cursor-pointer uppercase tracking-wider shadow-md shadow-pink-500/10"
                  >
                    Guardar
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowPasswordModal(false);
                      setNewPassword('');
                    }}
                    className="flex-1 py-3.5 border-2 border-indigo-100 text-indigo-650 rounded-xl font-black text-xs hover:bg-indigo-50/40 active:scale-95 transition-all cursor-pointer uppercase tracking-wider"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
