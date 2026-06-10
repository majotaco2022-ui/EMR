/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Calendar, Clock, MapPin, CalendarPlus, CheckCircle, Eye, AlertCircle } from 'lucide-react';
import { Booking } from '../types';

interface BookingsProps {
  bookings: Booking[];
  onCancelBooking: (id: string) => void;
}

export default function Bookings({ bookings, onCancelBooking }: BookingsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDetails, setActiveDetails] = useState<Booking | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Simple state toast trigger
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Filter bookings based on real-time search query
  const filteredBookings = bookings.filter((b) =>
    b.serviceName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Categorize
  const upcoming = filteredBookings.filter((b) => b.status === 'Confirmed' || b.status === 'Pending');
  const past = filteredBookings.filter((b) => b.status === 'Completed' || b.status === 'Cancelled');

  const getStatusStyle = (status: Booking['status']) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-indigo-50 text-indigo-600 border border-indigo-200/80 uppercase tracking-widest text-[9px] font-black px-2.5 py-0.5 rounded-full';
      case 'Pending':
        return 'bg-yellow-400 text-indigo-950 uppercase tracking-widest text-[9px] font-black px-2.5 py-0.5 rounded-full';
      case 'Completed':
        return 'bg-emerald-50 text-emerald-700 border border-emerald-200 uppercase tracking-widest text-[9px] font-black px-2.5 py-0.5 rounded-full';
      case 'Cancelled':
        return 'bg-rose-50 text-rose-700 border border-rose-200 uppercase tracking-widest text-[9px] font-black px-2.5 py-0.5 rounded-full';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  const handleDownloadInvite = (b: Booking, e: React.MouseEvent) => {
    e.stopPropagation();
    // Simulate calendar invite creation (.ics generation)
    const title = `ServiceHub - ${b.serviceName}`;
    const dateFormatted = b.date.replace(/-/g, '');
    const icsContent = `BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nSUMMARY:${title}\nDTSTART:${dateFormatted}T100000\nDTEND:${dateFormatted}T110000\nDESCRIPTION:Sesión coordinada con ServiceHub\nEND:VEVENT\nEND:VCALENDAR`;
    
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', 'cita-servicehub.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    triggerToast('¡Cita guardada en calendario (.ics)!');
  };

  return (
    <div id="bookings-view" className="space-y-6 px-4 pb-28">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-16 left-1/2 -translate-x-1/2 bg-indigo-900 text-white py-3 px-6 rounded-full text-xs font-black uppercase tracking-wider z-50 flex items-center gap-2 shadow-xl border border-white/10"
          >
            <CheckCircle className="w-5 h-5 text-emerald-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="pt-4 px-1">
        <h1 className="font-sans font-black text-3xl text-indigo-900 tracking-tight flex items-center gap-2">
          <span className="w-3 h-8 bg-pink-500 rounded-full"></span> Mis Citas
        </h1>
        <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mt-1">
          Gestiona tus reservas próximas e históricas
        </p>
      </div>

      {/* Search Input bar */}
      <div className="relative w-full">
        <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-indigo-400">
          <Search className="w-5 h-5" />
        </span>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Buscar servicios agendados..."
          className="block w-full pl-11 pr-4 py-3 border-2 border-indigo-50 rounded-[22px] bg-indigo-50/50 shadow-sm focus:bg-white focus:ring-2 focus:ring-indigo-650 focus:border-indigo-650 text-sm transition-all font-semibold text-slate-800 placeholder-slate-400 focus:outline-none"
        />
      </div>

      <div className="space-y-6">
        {/* Upcoming appointments list */}
        <section className="space-y-3">
          <h2 className="font-sans font-black text-lg text-indigo-900 border-b border-indigo-100 pb-2 px-1 flex justify-between items-center">
            <span>Próximas Sesiones</span>
            <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full">{upcoming.length}</span>
          </h2>
          {upcoming.length === 0 ? (
            <div className="bg-indigo-50/30 rounded-[28px] p-8 text-center text-indigo-950/40 border-2 border-dashed border-indigo-100/60 text-sm font-semibold">
              No tienes citas próximas agendadas.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {upcoming.map((b) => (
                <div
                  key={b.id}
                  onClick={() => setActiveDetails(b)}
                  className="bg-white rounded-[28px] p-5 shadow-sm border border-indigo-100/50 hover:border-indigo-300 hover:shadow-xl transition-all duration-300 relative overflow-hidden flex flex-col justify-between cursor-pointer group"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-start gap-4">
                      <h3 className="font-sans font-black text-lg text-slate-900 group-hover:text-indigo-600 transition-colors leading-tight">
                        {b.serviceName}
                      </h3>
                      <span className={`shrink-0 flex items-center ${getStatusStyle(b.status)}`}>
                        {b.status}
                      </span>
                    </div>

                    <div className="space-y-2 text-xs font-semibold text-slate-500">
                      <div className="flex items-center gap-2.5">
                        <Calendar className="w-4 h-4 text-indigo-600" />
                        <span>{b.date}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Clock className="w-4 h-4 text-indigo-600" />
                        <span>{b.timeSlot}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <MapPin className="w-4 h-4 text-indigo-600" />
                        <span>{b.location || 'Online via Zoom'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-indigo-50">
                    {b.status === 'Confirmed' ? (
                      <button
                        onClick={(e) => handleDownloadInvite(b, e)}
                        className="w-full inline-flex items-center justify-center py-2.5 bg-indigo-50 hover:bg-indigo-100 border border-indigo-100/60 hover:border-indigo-300 rounded-[18px] text-xs font-black uppercase tracking-wider text-indigo-600 active:scale-95 transition-all duration-200 cursor-pointer shadow-inner"
                      >
                        <CalendarPlus className="w-4 h-4 mr-2" />
                        Añadir a Calendario (.ics)
                      </button>
                    ) : (
                      <button
                        disabled
                        className="w-full inline-flex items-center justify-center py-2.5 bg-indigo-50/20 text-indigo-300 border border-transparent rounded-[18px] text-xs font-black uppercase tracking-wider"
                      >
                        <Clock className="w-4 h-4 mr-2" />
                        Esperando Confirmación...
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Past appointments history */}
        <section className="space-y-3">
          <h2 className="font-sans font-black text-lg text-indigo-900 border-b border-indigo-100 pb-2 px-1">
            Historial de Citas
          </h2>
          {past.length === 0 ? (
            <div className="bg-indigo-50/30 rounded-[28px] p-8 text-center text-indigo-950/40 border-2 border-dashed border-indigo-100/60 text-sm font-semibold">
              No hay citas históricas registradas.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {past.map((b) => (
                <div
                  key={b.id}
                  className="bg-indigo-50/10 rounded-[28px] p-5 border border-indigo-100/40 flex flex-col justify-between hover:bg-white hover:shadow-lg transition-all duration-300"
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-3">
                      <h3 className="font-sans font-black text-base text-slate-800 leading-tight">
                        {b.serviceName}
                      </h3>
                      <span className={`shrink-0 flex items-center ${getStatusStyle(b.status)}`}>
                        {b.status}
                      </span>
                    </div>

                    <div className="space-y-1.5 text-xs font-semibold text-slate-500">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                        <span>{b.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-indigo-400" />
                        <span>{b.timeSlot}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveDetails(b)}
                    className="w-full mt-4 py-2.5 text-xs font-black uppercase tracking-wider text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-[18px] transition-all active:scale-[0.98] cursor-pointer inline-flex items-center justify-center gap-2 border border-indigo-100"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Detalles
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Appointment Detail Modal overlay */}
      <AnimatePresence>
        {activeDetails && (
          <div className="fixed inset-0 bg-indigo-950/40 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-[32px] p-6 w-full max-w-sm shadow-2xl space-y-5 relative border border-indigo-100/50"
            >
              <h3 className="font-sans font-black text-xl text-indigo-900 border-b border-indigo-50 pb-2 flex items-center gap-2">
                <span className="w-2 h-5 bg-pink-500 rounded-full"></span> Detalles de Sesión
              </h3>
              
              <div className="space-y-3.5 text-xs font-semibold text-slate-700">
                <div className="flex justify-between py-1.5 border-b border-indigo-50">
                  <span className="text-slate-400 uppercase tracking-wider text-[11px]">Servicio:</span>
                  <span className="font-black text-slate-900">{activeDetails.serviceName}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-indigo-50">
                  <span className="text-slate-400 uppercase tracking-wider text-[11px]">Especialidad:</span>
                  <span className="text-indigo-600 font-bold">{activeDetails.category}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-indigo-50">
                  <span className="text-slate-400 uppercase tracking-wider text-[11px]">Modalidad:</span>
                  <span className="text-slate-700">{activeDetails.location || "Online Zoom Link"}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-indigo-50">
                  <span className="text-slate-400 uppercase tracking-wider text-[11px]">Cliente:</span>
                  <span className="text-slate-950 font-bold">{activeDetails.clientName}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-indigo-50">
                  <span className="text-slate-400 uppercase tracking-wider text-[11px]">Día:</span>
                  <span className="text-slate-800 font-medium">{activeDetails.date}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-indigo-50">
                  <span className="text-slate-400 uppercase tracking-wider text-[11px]">Horario:</span>
                  <span className="text-pink-500 font-black">{activeDetails.timeSlot}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-indigo-50">
                  <span className="text-slate-400 uppercase tracking-wider text-[11px]">ID de Reserva:</span>
                  <span className="font-mono text-[10px] text-slate-400">{activeDetails.id}</span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                {activeDetails.status === 'Confirmed' && (
                  <button
                    onClick={() => {
                      onCancelBooking(activeDetails.id);
                      setActiveDetails(null);
                      triggerToast('¡Cita cancelada correctamente!');
                    }}
                    className="w-full py-3 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded-2xl transition-colors text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Cancelar Cita
                  </button>
                )}

                <button
                  onClick={() => setActiveDetails(null)}
                  className="w-full py-3.5 bg-pink-500 text-white rounded-2xl hover:bg-pink-600 transition-all text-xs font-black uppercase tracking-wider text-center cursor-pointer shadow-lg shadow-pink-500/20 active:scale-95"
                >
                  Regresar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
