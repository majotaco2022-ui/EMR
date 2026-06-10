/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, BellRing, Mail, MessageSquare, CheckCircle, Info } from 'lucide-react';
import { NotificationSettings } from '../types';

interface NotificationSettingsProps {
  settings: NotificationSettings;
  onGoBack: () => void;
  onUpdateSettings: (settings: Partial<NotificationSettings>) => void;
}

export default function NotificationSettingsView({
  settings,
  onGoBack,
  onUpdateSettings,
}: NotificationSettingsProps) {
  const [toastText, setToastText] = useState<string | null>(null);

  const triggerToast = (text: string) => {
    setToastText(text);
    setTimeout(() => setToastText(null), 3000);
  };

  const handleToggle = (key: keyof NotificationSettings, currentVal: boolean) => {
    onUpdateSettings({ [key]: !currentVal });
    triggerToast('Configuración actualizada');
  };
  return (
    <div id="notifications-settings-view" className="px-4 pb-28 max-w-md mx-auto space-y-6">
      {/* Toast alert indicator */}
      <AnimatePresence>
        {toastText && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-indigo-900 text-white py-3 px-6 rounded-full text-xs font-black z-50 flex items-center gap-2 shadow-xl border border-white/10 uppercase tracking-wider"
          >
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            <span>{toastText}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header view elements */}
      <div className="flex items-center gap-3 pt-4">
        <button 
          onClick={onGoBack}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-indigo-50 border border-indigo-100 text-indigo-650 hover:bg-indigo-100 transition-all active:scale-95 duration-150"
        >
          <ArrowLeft className="w-5 h-5 font-black" />
        </button>
        <h1 className="font-sans font-black text-2xl text-indigo-900 tracking-tight">
          Notificaciones
        </h1>
      </div>

      {/* Selector lists */}
      <section className="space-y-4">
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">
          Preferencias de Aviso
        </h3>
        
        <div className="bg-white rounded-[28px] shadow-sm border border-indigo-100/60 overflow-hidden divide-y divide-indigo-50/50">
          
          {/* App Notification Toggle */}
          <div className="flex items-center justify-between p-4.5">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shadow-inner">
                <BellRing className="w-5 h-5" />
              </div>
              <div className="text-left font-sans">
                <p className="font-black text-slate-800 text-sm">Notificaciones Push</p>
                <p className="text-slate-400 text-xs mt-0.5 font-semibold">En el dispositivo móvil</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.appPush}
                onChange={() => handleToggle('appPush', settings.appPush)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-indigo-100/60 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-indigo-200 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pink-500"></div>
            </label>
          </div>

          {/* Email notifications toggle */}
          <div className="flex items-center justify-between p-4.5">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shadow-inner">
                <Mail className="w-5 h-5" />
              </div>
              <div className="text-left font-sans">
                <p className="font-black text-slate-800 text-sm">Alertas por Correo</p>
                <p className="text-slate-400 text-xs mt-0.5 font-semibold">Resúmenes y facturas</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.emailAlerts}
                onChange={() => handleToggle('emailAlerts', settings.emailAlerts)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-indigo-100/60 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-indigo-200 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pink-500"></div>
            </label>
          </div>

          {/* SMS Notification toggle */}
          <div className="flex items-center justify-between p-4.5">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shadow-inner">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div className="text-left font-sans">
                <p className="font-black text-slate-800 text-sm">Mensajes de Texto (SMS)</p>
                <p className="text-slate-400 text-xs mt-0.5 font-semibold">Recordatorios de turnos</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.smsAlerts}
                onChange={() => handleToggle('smsAlerts', settings.smsAlerts)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-indigo-100/60 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-indigo-200 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pink-500"></div>
            </label>
          </div>

        </div>
      </section>

      {/* Explanatory Info Box */}
      <section className="bg-indigo-50/50 border border-indigo-100 rounded-[28px] p-5 flex gap-3.5 text-xs text-indigo-900/85 leading-relaxed">
        <Info className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
        <p className="font-medium leading-relaxed">
          Los recordatorios automáticos se envían 24 horas antes del horario acordado de la cita para dar espacio a cancelaciones sin costo adicional. Puedes optar por apagar cualquiera de estas opciones en cualquier momento.
        </p>
      </section>
    </div>
  );
}
