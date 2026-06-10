/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, CreditCard, Plus, HelpCircle, Check, Trash2, ShieldCheck, CheckCircle } from 'lucide-react';
import { PaymentMethod } from '../types';

interface PaymentMethodsProps {
  paymentMethods: PaymentMethod[];
  onGoBack: () => void;
  onAddPaymentMethod: (method: Omit<PaymentMethod, 'id'>) => void;
  onDeletePaymentMethod: (id: string) => void;
  onSetDefaultPayment: (id: string) => void;
}

export default function PaymentMethods({
  paymentMethods,
  onGoBack,
  onAddPaymentMethod,
  onDeletePaymentMethod,
  onSetDefaultPayment,
}: PaymentMethodsProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expDate, setExpDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardType, setCardType] = useState<'visa' | 'mastercard'>('visa');
  const [toastText, setToastText] = useState<string | null>(null);

  const triggerToast = (text: string) => {
    setToastText(text);
    setTimeout(() => setToastText(null), 3500);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || cardNumber.length < 16) return;

    onAddPaymentMethod({
      type: cardType,
      lastFour: cardNumber.slice(-4),
      expiration: expDate,
      cardholderName: name,
      isDefault: paymentMethods.length === 0,
    });

    setName('');
    setCardNumber('');
    setExpDate('');
    setCvv('');
    setShowAddForm(false);
    triggerToast('Tarjeta agregada con éxito');
  };
  return (
    <div id="payment-methods-view" className="px-4 pb-28 max-w-md mx-auto space-y-6">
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

      {/* Header view with back link */}
      <div className="flex items-center gap-3 pt-4">
        <button 
          onClick={onGoBack}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-indigo-50 border border-indigo-100 text-indigo-650 hover:bg-indigo-100 transition-all active:scale-95 duration-150"
        >
          <ArrowLeft className="w-5 h-5 font-black" />
        </button>
        <h1 className="font-sans font-black text-2xl text-indigo-900 tracking-tight">
          Métodos de Pago
        </h1>
      </div>

      {!showAddForm ? (
        <div className="space-y-6">
          {/* Card selection list */}
          <section className="space-y-3">
            <div className="flex justify-between items-center px-1">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">
                Mis Tarjetas
              </h3>
              <button
                onClick={() => setShowAddForm(true)}
                className="text-pink-500 hover:text-pink-600 text-xs font-black flex items-center gap-1 active:scale-95 transition-all uppercase tracking-wider"
              >
                <Plus className="w-4 h-4" />
                Nueva Tarjeta
              </button>
            </div>

            {paymentMethods.length === 0 ? (
              <div className="bg-indigo-50/40 rounded-[28px] p-8 text-center text-slate-400 border border-indigo-100/50 font-semibold text-sm">
                Aún no has registrado ningún método de pago.
              </div>
            ) : (
              <div className="space-y-3.5">
                {paymentMethods.map((m) => (
                  <div
                    key={m.id}
                    onClick={() => {
                      if (!m.isDefault) {
                        onSetDefaultPayment(m.id);
                        triggerToast('Método de pago predeterminado asignado');
                      }
                    }}
                    className={`bg-white rounded-[24px] p-4.5 shadow-sm border-2 transition-all relative flex items-center justify-between cursor-pointer group active:scale-[0.99] ${
                      m.isDefault ? 'border-indigo-550 ring-2 ring-indigo-500/10 shadow-md' : 'border-indigo-50 hover:border-indigo-200'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      {/* Stylized credit card face icon color matched */}
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center shadow-inner ${
                        m.type === 'visa' ? 'bg-indigo-50 text-indigo-600' : 'bg-pink-50 text-pink-500'
                      }`}>
                        <CreditCard className="w-5 h-5 font-bold" />
                      </div>
                      <div>
                        <h4 className="font-black text-slate-800 text-sm capitalize">
                          {m.type} •••• {m.lastFour}
                        </h4>
                        <p className="text-slate-400 text-[10px] uppercase mt-0.5 tracking-wider font-sans font-extrabold">
                          Vence: {m.expiration || 'EXP'} • {m.cardholderName}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {m.isDefault && (
                        <span className="text-[9px] font-black text-indigo-650 bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-150 uppercase tracking-wider">
                          PRINCIPAL
                        </span>
                      )}
                      
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeletePaymentMethod(m.id);
                          triggerToast('Tarjeta eliminada correctamente');
                        }}
                        className="text-slate-400 hover:text-rose-500 p-2 rounded-xl hover:bg-rose-50/50 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Secure gateway check */}
          <div className="bg-indigo-50/50 border border-indigo-100 rounded-[28px] p-5 flex gap-3.5 text-xs leading-relaxed text-slate-500">
            <ShieldCheck className="w-5.5 h-5.5 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-sans font-black text-indigo-950">Enlace de Pago Protegido</p>
              <p className="mt-1 font-semibold text-[11px] text-indigo-900/80 leading-relaxed">
                Nuestra plataforma de procesamiento cumple con la normativa PCI-DSS Nivel 1. Los datos se encriptan bajo algoritmos de alta seguridad y nunca se guardan en servidores locales.
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* Form view: Nueva Tarjeta */
        <form onSubmit={handleAddSubmit} className="space-y-4 animate-fade-in pr-0.5">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">
            Detalles de la Tarjeta
          </h3>

          <div className="grid grid-cols-2 gap-3 mb-2">
            <button
              type="button"
              onClick={() => setCardType('visa')}
              className={`py-3.5 rounded-xl border-2 text-center font-black text-xs uppercase transition-all shadow-sm cursor-pointer ${
                cardType === 'visa'
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-600'
                  : 'bg-white border-indigo-100 text-slate-450'
              }`}
            >
              Visa
            </button>
            <button
              type="button"
              onClick={() => setCardType('mastercard')}
              className={`py-3.5 rounded-xl border-2 text-center font-black text-xs uppercase transition-all shadow-sm cursor-pointer ${
                cardType === 'mastercard'
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-600'
                  : 'bg-white border-indigo-100 text-slate-450'
              }`}
            >
              Mastercard
            </button>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-black text-indigo-955/65 uppercase tracking-widest px-1">Titular de la Tarjeta</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej. Alex Mercer"
              className="bg-indigo-50/50 focus:bg-white border-2 border-indigo-100/65 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600 rounded-[20px] px-4 py-3.5 text-sm font-semibold focus:outline-none placeholder:text-slate-400"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-black text-indigo-955/65 uppercase tracking-widest px-1">Número de Tarjeta</label>
            <input
              type="text"
              required
              maxLength={16}
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, ''))}
              placeholder="0000 0000 0000 0000"
              className="bg-indigo-50/50 focus:bg-white border-2 border-indigo-100/65 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600 rounded-[20px] px-4 py-3.5 text-sm font-semibold focus:outline-none placeholder:text-slate-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-black text-indigo-955/65 uppercase tracking-widest px-1">Vencimiento</label>
              <input
                type="text"
                required
                maxLength={5}
                value={expDate}
                onChange={(e) => setExpDate(e.target.value)}
                placeholder="MM/AA"
                className="bg-indigo-50/50 focus:bg-white border-2 border-indigo-100/65 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600 rounded-[20px] px-4 py-3.5 text-sm font-semibold focus:outline-none placeholder:text-slate-400"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-black text-indigo-955/65 uppercase tracking-widest px-1">CVV</label>
              <input
                type="password"
                required
                maxLength={3}
                value={cvv}
                onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))}
                placeholder="•••"
                className="bg-indigo-50/50 focus:bg-white border-2 border-indigo-100/65 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600 rounded-[20px] px-4 py-3.5 text-sm font-semibold focus:outline-none placeholder:text-slate-400"
              />
            </div>
          </div>

          <div className="pt-4 flex gap-3">
            <button
              type="submit"
              className="flex-1 bg-pink-500 hover:bg-pink-400 text-white py-4 rounded-2xl font-black shadow-lg shadow-pink-500/20 active:scale-[0.98] transition-all text-xs uppercase tracking-wider cursor-pointer"
            >
              Agregar Tarjeta
            </button>
            <button
              type="button"
              onClick={() => {
                setShowAddForm(false);
                setName('');
                setCardNumber('');
              }}
              className="flex-1 bg-white border-2 border-indigo-100 hover:bg-indigo-50/30 text-indigo-650 font-black py-4 rounded-2xl text-xs uppercase tracking-wider cursor-pointer"
            >
              Cancelar
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
