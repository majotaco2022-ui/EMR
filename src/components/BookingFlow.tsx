/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle, ChevronLeft, ChevronRight, HelpCircle } from 'lucide-react';
import { Service } from '../types';

interface BookingFlowProps {
  selectedService: Service | null;
  services: Service[];
  clientName: string;
  onGoBack: () => void;
  onConfirmBooking: (service: Service, date: string, timeSlot: string, clientName: string) => void;
}

export default function BookingFlow({
  selectedService,
  services,
  clientName,
  onGoBack,
  onConfirmBooking,
}: BookingFlowProps) {
  const [activeService, setActiveService] = useState<Service>(selectedService || services[0]);
  const [name, setName] = useState(clientName);
  
  // Custom interactive Calendar Octubre 2023 placeholder
  const [selectedDay, setSelectedDay] = useState<number>(9);
  const [currentMonth, setCurrentMonth] = useState('Octubre');
  const [currentYear, setCurrentYear] = useState(2023);

  // Time slot chips state
  const timeSlots = [
    { time: '09:00 AM', available: true },
    { time: '10:00 AM', available: true },
    { time: '11:30 AM', available: true },
    { time: '01:00 PM', available: true },
    { time: '02:30 PM', available: false }, // matching screenshot disabled
    { time: '04:00 PM', available: true },
  ];
  const [selectedSlot, setSelectedSlot] = useState<string>('10:00 AM');

  // Days in month logic
  const daysInMonth = Array.from({ length: 14 }, (_, i) => i + 1); // 1 to 14 layout from mockup

  const handleNextMonth = () => {
    if (currentMonth === 'Octubre') {
      setCurrentMonth('Noviembre');
    } else {
      setCurrentMonth('Octubre');
    }
  };

  const handlePrevMonth = () => {
    if (currentMonth === 'Noviembre') {
      setCurrentMonth('Octubre');
    } else {
      setCurrentMonth('Noviembre');
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    
    // Convert current parameters into YYYY-MM-DD
    const monthNum = currentMonth === 'Octubre' ? '10' : '11';
    const dayStr = selectedDay < 10 ? `0${selectedDay}` : `${selectedDay}`;
    const dateStr = `${currentYear}-${monthNum}-${dayStr}`;

    onConfirmBooking(activeService, dateStr, selectedSlot, name);
  };

  return (
    <div id="booking-flow-view" className="px-4 pb-28 max-w-xl mx-auto space-y-6">
      {/* View Header with back trigger */}
      <div className="flex items-center gap-3 pt-4">
        <button 
          onClick={onGoBack}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 hover:bg-indigo-100 transition-all active:scale-95 duration-150"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="font-sans font-black text-2xl text-indigo-900 tracking-tight flex items-center gap-2">
          Reservar Cita
        </h1>
      </div>

      <form onSubmit={handleFormSubmit} className="space-y-6">
        {/* Service selection dropdown (if none was explicit) */}
        {!selectedService && (
          <div className="flex flex-col gap-2">
            <label className="text-xs font-black text-indigo-950/60 uppercase tracking-widest px-1">
              Seleccionar Servicio
            </label>
            <select
              value={activeService.id}
              onChange={(e) => {
                const found = services.find((s) => s.id === e.target.value);
                if (found) setActiveService(found);
              }}
              className="bg-indigo-50/50 border-2 border-indigo-100/60 rounded-[20px] px-4 py-3.5 text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 shadow-sm font-semibold"
            >
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} (${s.price}/h)
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Selected Service short card */}
        {selectedService && (
          <div className="bg-gradient-to-br from-indigo-50 to-indigo-100/50 rounded-[24px] p-5 border border-indigo-100 flex justify-between items-center text-sm shadow-sm">
            <div>
              <span className="text-xs font-black text-indigo-605 uppercase tracking-wide block">Servicio Seleccionado</span>
              <span className="text-base font-black text-slate-900 mt-1 block leading-tight">{activeService.name}</span>
            </div>
            <div className="text-right">
              <span className="text-lg font-black text-pink-500 block leading-tight">${activeService.price}/h</span>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mt-1">Precio estimado</span>
            </div>
          </div>
        )}

        {/* Full Name Input field */}
        <div className="flex flex-col gap-2">
          <label htmlFor="client-name" className="text-xs font-black text-indigo-950/60 uppercase tracking-widest px-1">
            Nombre Completo
          </label>
          <input
            id="client-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ej. Ana Pérez"
            required
            className="bg-indigo-50/50 border-2 border-indigo-100/60 rounded-[20px] px-4 py-3.5 focus:bg-white focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600 w-full text-sm font-semibold text-slate-800 placeholder:text-slate-400 transition-all shadow-sm"
          />
        </div>

        {/* Calendar Card Selector */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-black text-indigo-950/60 uppercase tracking-widest px-1">
            Seleccionar Fecha
          </label>
          <div className="bg-white rounded-[32px] shadow-sm border border-indigo-100/50 p-5 flex flex-col gap-4">
            {/* Month Control Header */}
            <div className="flex justify-between items-center px-1">
              <button
                type="button"
                onClick={handlePrevMonth}
                className="text-indigo-600 bg-indigo-50 hover:bg-indigo-100 p-2 rounded-full transition-all active:scale-90"
              >
                <ChevronLeft className="w-5 h-5 font-black" />
              </button>
              <span className="font-sans font-black text-indigo-900 tracking-tight uppercase text-xs">
                {currentMonth} {currentYear}
              </span>
              <button
                type="button"
                onClick={handleNextMonth}
                className="text-indigo-600 bg-indigo-50 hover:bg-indigo-100 p-2 rounded-full transition-all active:scale-90"
              >
                <ChevronRight className="w-5 h-5 font-black" />
              </button>
            </div>

            {/* Week View grid */}
            <div className="grid grid-cols-7 gap-1 text-center font-sans">
              <div className="text-xs font-black text-indigo-950/40 py-1">Lu</div>
              <div className="text-xs font-black text-indigo-950/40 py-1">Ma</div>
              <div className="text-xs font-black text-indigo-950/40 py-1">Mi</div>
              <div className="text-xs font-black text-indigo-950/40 py-1">Ju</div>
              <div className="text-xs font-black text-indigo-950/40 py-1">Vi</div>
              <div className="text-xs font-black text-indigo-950/40 py-1">Sa</div>
              <div className="text-xs font-black text-indigo-950/40 py-1">Do</div>

              {/* Offset for Octubre (starts on Vi, empty 4 slots) */}
              {currentMonth === 'Octubre' && (
                <>
                  <div className="py-2"></div>
                  <div className="py-2"></div>
                  <div className="py-2"></div>
                  <div className="py-2"></div>
                </>
              )}
              {/* Offset for Noviembre (starts on Mi, empty 2 slots) */}
              {currentMonth === 'Noviembre' && (
                <>
                  <div className="py-2"></div>
                  <div className="py-2"></div>
                </>
              )}

              {/* Days mapping list */}
              {daysInMonth.map((day) => {
                const isSelected = selectedDay === day;
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setSelectedDay(day)}
                    className={`h-9 w-9 text-xs font-black flex items-center justify-center rounded-xl mx-auto transition-all active:scale-90 cursor-pointer ${
                      isSelected
                        ? 'bg-pink-500 text-white font-black shadow-lg shadow-pink-500/30'
                        : 'text-slate-800 hover:bg-indigo-50'
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Time Chips Selector */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-black text-indigo-950/60 uppercase tracking-widest px-1">
            Horarios Disponibles
          </label>
          <div className="grid grid-cols-3 gap-2.5">
            {timeSlots.map(({ time, available }) => {
              const isSelected = selectedSlot === time;
              if (!available) {
                return (
                  <button
                    key={time}
                    type="button"
                    disabled
                    className="py-3 px-2 rounded-xl border border-indigo-50 text-center text-xs font-bold text-slate-300 bg-slate-50/50 cursor-not-allowed uppercase"
                  >
                    {time}
                  </button>
                );
              }
              return (
                <button
                  key={time}
                  type="button"
                  onClick={() => setSelectedSlot(time)}
                  className={`py-3 px-2 rounded-2xl border text-center text-[11px] font-black tracking-tight transition-all duration-200 active:scale-95 cursor-pointer uppercase ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-600 text-white shadow-md shadow-indigo-600/10'
                      : 'border-indigo-100 bg-white text-indigo-600 hover:bg-indigo-50'
                  }`}
                >
                  {time}
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Confirm Button */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={!name.trim()}
            className="w-full bg-pink-500 hover:bg-pink-400 text-white py-4 px-6 rounded-2xl font-sans font-black text-sm uppercase tracking-wider shadow-lg shadow-pink-500/20 active:scale-[0.98] transition-all disabled:bg-indigo-100 disabled:text-indigo-300 disabled:shadow-none flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Confirmar Reserva</span>
            <CheckCircle className="w-5 h-5 text-white" />
          </button>
        </div>
      </form>
    </div>
  );
}
