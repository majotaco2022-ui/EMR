/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Calendar, Bot, Loader2, Sparkles } from 'lucide-react';
import { ChatMessage, Service } from '../types';

interface AssistantChatProps {
  services: Service[];
  clientName: string;
  onBookSlot: (service: Service, slot: string) => void;
}

export default function AssistantChat({ services, clientName, onBookSlot }: AssistantChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'assistant',
      text: 'Hola, soy tu asistente de ServiceHub. ¿En qué puedo ayudarte hoy?',
      timestamp: '10:00 AM',
    },
    {
      id: '2',
      sender: 'user',
      text: 'Quiero agendar una consultoría para mañana.',
      timestamp: '10:01 AM',
    },
    {
      id: '3',
      sender: 'assistant',
      text: '¡Perfecto! Tengo los siguientes horarios disponibles para mañana para el servicio de Consultoría:',
      timestamp: '10:01 AM',
      slots: ['10:00 AM - 11:00 AM', '02:30 PM - 03:30 PM', '04:00 PM - 05:00 PM'],
      serviceId: 's1', // Consultoría
    },
  ]);

  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat to bottom on changes
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || loading) return;

    const userQuery = inputText.trim();
    setInputText('');

    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: userQuery,
      timestamp: timeString,
    };

    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      // Query our Express server backend
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userQuery, clientName }),
      });

      if (response.ok) {
        const data = await response.json();
        const assistantMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          sender: 'assistant',
          text: data.text || 'Entendido. ¿Deseas coordinar un turno específico?',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          slots: data.slots || undefined,
          serviceId: data.serviceId || undefined,
        };
        setMessages((prev) => [...prev, assistantMsg]);
      } else {
        throw new Error('API server unavailable or pending key launch');
      }
    } catch (err) {
      // Robust offline backup simulation if server is initializing or missing GEMINI_API_KEY
      setTimeout(() => {
        let replyText = 'He entendido tu consulta. ¿Te gustaría coordinar una sesión de soporte o consultoría?';
        let slots: string[] | undefined = undefined;
        let serviceId: string | undefined = undefined;

        const lowerQuery = userQuery.toLowerCase();
        if (lowerQuery.includes('consult') || lowerQuery.includes('negocio') || lowerQuery.includes('empresa')) {
          replyText = 'Claro, poseo turnos vacantes para Consultoría mañana. Elige el que mejor se adapte para iniciar el registro:';
          slots = ['10:00 AM - 11:00 AM', '02:30 PM - 03:30 PM', '04:00 PM - 05:00 PM'];
          serviceId = 's1';
        } else if (lowerQuery.includes('legal') || lowerQuery.includes('abogado') || lowerQuery.includes('contrato')) {
          replyText = 'Excelente, nuestro abogado Álex Rivera está disponible mañana para Asesoría Legal. Escoge una hora:';
          slots = ['09:00 AM - 10:00 AM', '11:30 AM - 12:30 PM', '04:00 PM - 05:00 PM'];
          serviceId = 's2';
        } else if (lowerQuery.includes('soporte') || lowerQuery.includes('ti') || lowerQuery.includes('sistema') || lowerQuery.includes('comput')) {
          replyText = 'Te podemos ayudar hoy mismo en Soporte TI. Elige un horario para reservar:';
          slots = ['10:00 AM - 11:30 AM', '01:00 PM - 02:30 PM', '04:00 PM - 05:30 PM'];
          serviceId = 's3';
        } else {
          replyText = `Comprendo tu solicitud. En ServiceHub contamos con excelentes profesionales. ¿Te gustaría agendar alguno de nuestros servicios destacados?\n\n• Consultoría ($100/h)\n• Asesoría Legal ($150/h)\n• Soporte TI ($80/h)`;
        }

        const fallbackMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          sender: 'assistant',
          text: replyText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          slots,
          serviceId,
        };

        setMessages((prev) => [...prev, fallbackMsg]);
      }, 1000);
    } finally {
      setTimeout(() => setLoading(false), 1000);
    }
  };

  const handleRecommendationClick = (slot: string, serviceId?: string) => {
    // Look up service or fallback
    const service = services.find((s) => s.id === serviceId) || services[0];
    // Clean string slots like "10:00 AM - 11:00 AM" to "10:00 AM" if needed, but BookingFlow takes the slot
    onBookSlot(service, slot.split(' - ')[0]);
  };

  return (
    <div id="assistant-view" className="flex flex-col h-[calc(100vh-140px)] md:h-[calc(100vh-100px)]">
      {/* Top Header */}
      <header className="bg-white/90 backdrop-blur-md sticky top-0 z-10 shadow-sm flex justify-between items-center px-5 py-4 border-b border-indigo-100 rounded-b-[32px]">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl flex items-center justify-center bg-indigo-50 border border-indigo-100 relative shadow-md">
            <Bot className="w-6 h-6 text-indigo-600" />
            <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white"></span>
          </div>
          <div>
            <h1 className="font-sans font-black text-base text-slate-900 leading-none flex items-center gap-1.5">Asistente IA</h1>
            <span className="text-[9px] text-emerald-600 font-black tracking-widest uppercase mt-1 block">En línea</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 bg-pink-50 border border-pink-100/50 text-pink-650 text-[10px] px-3.5 py-1.5 rounded-full font-black uppercase tracking-wider shadow-sm">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Gemini Power</span>
        </div>
      </header>

      {/* Main Chat Messages Canvas */}
      <main className="flex-1 overflow-y-auto px-4 py-6 space-y-4 max-w-xl mx-auto w-full">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 max-w-[85%] ${
              msg.sender === 'user' ? 'self-end ml-auto flex-row-reverse' : 'self-start'
            }`}
          >
            {/* Robot face avatar indicator */}
            {msg.sender === 'assistant' && (
              <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 border border-indigo-150 shadow-sm">
                <Bot className="w-5 h-5" />
              </div>
            )}
            
            <div className="space-y-1.5">
              <div
                className={`p-4.5 shadow-sm rounded-[24px] ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-br from-indigo-500 to-indigo-700 text-white rounded-tr-none font-medium'
                    : 'bg-white text-slate-800 border-2 border-indigo-50 rounded-tl-none font-semibold'
                }`}
              >
                <p className="text-sm font-sans leading-relaxed whitespace-pre-line">{msg.text}</p>
                
                {/* Clicking recommendation hours matches image selector */}
                {msg.slots && msg.slots.length > 0 && (
                  <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-indigo-50">
                    {msg.slots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => handleRecommendationClick(slot, msg.serviceId)}
                        className="bg-indigo-50/40 border-2 border-indigo-100 hover:border-indigo-300 hover:bg-white rounded-2xl p-4 flex justify-between items-center text-xs font-black uppercase text-indigo-700 transition-all active:scale-[0.98] group cursor-pointer shadow-sm"
                      >
                        <span className="group-hover:text-indigo-600 transition-colors">{slot}</span>
                        <Calendar className="w-4 h-4 text-pink-500" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <span className={`text-[9px] text-slate-400 font-bold uppercase tracking-wider block px-1 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                {msg.timestamp}
              </span>
            </div>
          </div>
        ))}

        {/* Animated Bouncing Typing Dots */}
        {loading && (
          <div className="flex gap-3 max-w-[85%] self-start animate-fade-in">
            <div className="w-9 h-9 rounded-xl bg-indigo-55 text-indigo-600 flex items-center justify-center shrink-0 border border-indigo-150">
              <Bot className="w-5 h-5" />
            </div>
            <div className="bg-white rounded-[24px] rounded-tl-none p-4.5 border-2 border-indigo-50 shadow-sm flex items-center gap-1.5 h-12">
              <span className="w-2.5 h-2.5 bg-indigo-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
              <span className="w-2.5 h-2.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
              <span className="w-2.5 h-2.5 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </main>

      {/* Floating Entry Form block */}
      <form onSubmit={handleSend} className="bg-white/90 backdrop-blur-md border-t border-indigo-100 p-3.5 flex items-center gap-3 sticky bottom-0 max-w-xl mx-auto w-full rounded-t-[32px] shadow-lg">
        <div className="flex-grow flex items-center bg-indigo-50/50 border-2 border-indigo-100 rounded-[24px] px-3.5 py-1.5 shadow-inner focus-within:ring-2 focus-within:ring-indigo-600 focus-within:border-indigo-600 focus-within:bg-white transition-all">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Pregúntale al Asistente IA o reserva..."
            className="flex-grow bg-transparent border-none focus:outline-none focus:ring-0 text-sm py-2 px-1.5 text-slate-800 placeholder-slate-400 font-semibold"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || loading}
            className="w-10 h-10 rounded-full bg-pink-500 hover:bg-pink-400 text-white flex items-center justify-center shrink-0 transition-all shadow-md hover:shadow-lg hover:shadow-pink-500/25 active:scale-95 disabled:bg-indigo-50 disabled:text-indigo-300 disabled:shadow-none cursor-pointer"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </div>
      </form>
    </div>
  );
}
