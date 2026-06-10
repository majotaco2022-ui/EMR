/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { User, CreditCard, Bell, Shield, LogOut, ChevronRight, Edit2 } from 'lucide-react';
import { UserProfile } from '../types';

interface ProfileProps {
  profile: UserProfile;
  onNavigate: (view: any) => void;
  onLogout: () => void;
}

export default function Profile({ profile, onNavigate, onLogout }: ProfileProps) {
  const menuItems = [
    {
      id: 'personal',
      title: 'Información Personal',
      icon: <User className="w-5 h-5" />,
      view: 'info-personal',
    },
    {
      id: 'payment',
      title: 'Métodos de Pago',
      icon: <CreditCard className="w-5 h-5" />,
      view: 'metodos-pago',
    },
    {
      id: 'notifications',
      title: 'Notificaciones',
      icon: <Bell className="w-5 h-5" />,
      view: 'notificaciones',
    },
    {
      id: 'security',
      title: 'Seguridad',
      icon: <Shield className="w-5 h-5" />,
      view: 'seguridad',
    },
  ];

  return (
    <div id="profile-index" className="px-4 pb-28 max-w-md mx-auto space-y-6">
      {/* Profile Header Block */}
      <section className="flex flex-col items-center justify-center pt-8 text-center">
        <div className="relative group">
          <div className="w-28 h-28 rounded-full overflow-hidden bg-white shadow-xl border-4 border-white ring-2 ring-pink-500">
            <img 
              src={profile.avatarUrl} 
              alt="Alex Mercer Large" 
              className="w-full h-full object-cover transition-all"
              style={{
                filter: `brightness(${100 + (profile.brightness || 0)}%) contrast(${100 + (profile.contrast || 0)}%)`,
              }}
            />
          </div>
          <button 
            type="button"
            onClick={() => onNavigate('edit-photo')}
            className="absolute bottom-0 right-0 bg-pink-500 text-white rounded-full w-9 h-9 flex items-center justify-center shadow-lg active:scale-95 transition-all hover:bg-pink-400 cursor-pointer border-2 border-white"
          >
            <Edit2 className="w-4 h-4" />
          </button>
        </div>
        <h2 className="font-sans font-black text-2xl text-indigo-900 mt-5 leading-tight">
          {profile.fullName}
        </h2>
        <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mt-1 font-sans">{profile.email}</p>
      </section>

      {/* Profile Navigation List */}
      <section className="bg-white rounded-[28px] shadow-sm border border-indigo-100/60 overflow-hidden divide-y divide-indigo-50/50 flex flex-col">
        {menuItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.view)}
            className="flex items-center justify-between px-5 py-4.5 hover:bg-indigo-50/40 transition-colors active:scale-[0.99] duration-150 text-left outline-none cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shadow-inner">
                {item.icon}
              </div>
              <span className="font-sans font-black text-slate-800 text-sm">
                {item.title}
              </span>
            </div>
            <ChevronRight className="w-5 h-5 text-indigo-300" />
          </button>
        ))}
      </section>

      {/* Danger/Access Zone */}
      <section>
        <button
          type="button"
          onClick={onLogout}
          className="w-full bg-white rounded-[28px] shadow-sm border border-rose-100 flex items-center justify-between px-5 py-4.5 hover:bg-rose-50/20 hover:border-rose-200 transition-colors active:scale-[0.99] duration-150 text-left outline-none cursor-pointer"
        >
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center">
              <LogOut className="w-5 h-5" />
            </div>
            <span className="font-sans font-black text-rose-500 text-sm">
              Cerrar Sesión
            </span>
          </div>
          <ChevronRight className="w-5 h-5 text-rose-400" />
        </button>
      </section>
    </div>
  );
}
