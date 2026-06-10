/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home as HomeIcon, CalendarDays, Bot, User, Bell } from 'lucide-react';

import { AppView, Service, Booking, UserProfile, PaymentMethod, NotificationSettings } from './types';
import Home from './components/Home';
import Bookings from './components/Bookings';
import BookingFlow from './components/BookingFlow';
import AssistantChat from './components/AssistantChat';
import Profile from './components/Profile';
import PersonalDetail from './components/PersonalDetail';
import PaymentMethods from './components/PaymentMethods';
import NotificationSettingsView from './components/NotificationSettingsView';
import SeguridadView from './components/SeguridadView';
import EditPhoto from './components/EditPhoto';

const INITIAL_SERVICES: Service[] = [
  {
    id: 's1',
    name: 'Consultoría',
    category: 'Estrategia y negocios',
    price: 100,
    icon: 'lightbulb',
    description: 'Sesión estratégica para optimizar tu modelo de negocio, detectar cuellos de botella y maximizar tus ingresos.',
    rating: 4.9,
  },
  {
    id: 's2',
    name: 'Asesoría Legal',
    category: 'Contratos y litigios',
    price: 150,
    icon: 'balance',
    description: 'Consultoría legal para redacción de acuerdos comerciales, protección de propiedad intelectual y litigios.',
    rating: 4.8,
  },
  {
    id: 's3',
    name: 'Soporte TI',
    category: 'Sistemas y redes',
    price: 80,
    icon: 'computer',
    description: 'Configuración de servidores cloud, infraestructura de red segura, solución de incidencias y soporte técnico.',
    rating: 4.7,
  },
];

const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'b1',
    serviceId: 's1',
    serviceName: 'Consultoría',
    category: 'Estrategia y negocios',
    date: '2023-10-24',
    timeSlot: '10:00 AM - 11:00 AM',
    status: 'Confirmed',
    clientName: 'Alex Mercer',
    location: 'Online via Zoom',
  },
  {
    id: 'b2',
    serviceId: 's1',
    serviceName: 'Strategic Planning',
    category: 'Estrategia y negocios',
    date: '2023-10-28',
    timeSlot: '02:00 PM - 04:00 PM',
    status: 'Pending',
    clientName: 'Alex Mercer',
    location: '123 Main St, Suite 400',
  },
  {
    id: 'b3',
    serviceId: 's2',
    serviceName: 'Tax Review',
    category: 'Contratos y litigios',
    date: '2023-09-15',
    timeSlot: '09:00 AM - 10:30 AM',
    status: 'Completed',
    clientName: 'Alex Mercer',
  },
];

const INITIAL_PROFILE: UserProfile = {
  fullName: 'Alex Mercer',
  email: 'alex.mercer@example.com',
  phone: '+1 234 567 890',
  avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=256',
  brightness: 0,
  contrast: 0,
  scale: 0,
  filter: 'none',
};

const INITIAL_PAYMENTS: PaymentMethod[] = [
  {
    id: 'p1',
    type: 'visa',
    lastFour: '4242',
    expiration: '12/26',
    cardholderName: 'Alex Mercer',
    isDefault: true,
  },
  {
    id: 'p2',
    type: 'mastercard',
    lastFour: '9876',
    expiration: '05/27',
    cardholderName: 'Alex Mercer',
    isDefault: false,
  },
];

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  // Core Data Cache States (with LocalStorage)
  const [profile, setProfile] = useState<UserProfile>(() => {
    const cached = localStorage.getItem('sh_profile');
    return cached ? JSON.parse(cached) : INITIAL_PROFILE;
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const cached = localStorage.getItem('sh_bookings');
    return cached ? JSON.parse(cached) : INITIAL_BOOKINGS;
  });

  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>(() => {
    const cached = localStorage.getItem('sh_payments');
    return cached ? JSON.parse(cached) : INITIAL_PAYMENTS;
  });

  const [notifications, setNotifications] = useState<NotificationSettings>({
    emailAlerts: true,
    appPush: true,
    smsAlerts: false,
  });

  // Sync to LocalStorage on updates
  useEffect(() => {
    localStorage.setItem('sh_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('sh_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('sh_payments', JSON.stringify(paymentMethods));
  }, [paymentMethods]);

  // Handle service clicking -> redirect to booking flow
  const handleSelectService = (service: Service) => {
    setSelectedService(service);
    setCurrentView('booking-flow');
  };

  // Create booking element
  const handleConfirmBooking = (service: Service, date: string, timeSlot: string, clientName: string) => {
    const newBooking: Booking = {
      id: `b-${Date.now()}`,
      serviceId: service.id,
      serviceName: service.name,
      category: service.category,
      date,
      timeSlot,
      status: 'Confirmed', // Automatically confirm user's manual bookings for seamless experience
      clientName,
      location: service.id === 's3' ? 'En sitio (Domicilio)' : 'Online via Zoom',
    };

    setBookings((prev) => [newBooking, ...prev]);
    setSelectedService(null);
    setCurrentView('bookings'); // Redirect straight to appointment list
  };

  // Delete booking slot
  const handleCancelBooking = (id: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
  };

  // Add payments logic
  const handleAddPayment = (method: Omit<PaymentMethod, 'id'>) => {
    const added: PaymentMethod = {
      ...method,
      id: `p-${Date.now()}`,
    };
    setPaymentMethods((prev) => {
      if (added.isDefault) {
        return prev.map((p) => ({ ...p, isDefault: false })).concat(added);
      }
      return [...prev, added];
    });
  };

  const handleDeletePayment = (id: string) => {
    setPaymentMethods((prev) => prev.filter((p) => p.id !== id));
  };

  const handleSetDefaultPayment = (id: string) => {
    setPaymentMethods((prev) =>
      prev.map((p) => ({
        ...p,
        isDefault: p.id === id,
      }))
    );
  };

  // Reset core data (simulated logout action)
  const handleResetSession = () => {
    if (window.confirm('¿Deseas cerrar sesión de ServiceHub? Se mantendrán tus datos de reserva locales.')) {
      setCurrentView('home');
    }
  };

  // Helper mapping subview layout parameters to tabs
  const getActiveTab = (): string => {
    if (['home', 'booking-flow'].includes(currentView)) return 'home';
    if (['bookings'].includes(currentView)) return 'bookings';
    if (['assistant'].includes(currentView)) return 'assistant';
    if (['profile', 'info-personal', 'metodos-pago', 'notificaciones', 'seguridad', 'edit-photo'].includes(currentView)) {
      return 'profile';
    }
    return 'home';
  };

  const handleTabClick = (tab: AppView) => {
    setSelectedService(null);
    setCurrentView(tab);
  };

  return (
    <div className="bg-[#FAFBFD] min-h-screen text-gray-900 font-sans antialiased overflow-x-hidden relative flex flex-col justify-between">
      {/* Dynamic View Main Box viewport */}
      <main className="flex-1 w-full max-w-xl mx-auto pt-4 md:pt-8 bg-white min-h-screen md:shadow-md md:rounded-3xl md:my-6 overflow-hidden md:relative border-x border-gray-100 flex flex-col">
        <div className="flex-1">
          {currentView === 'home' && (
            <Home
              services={INITIAL_SERVICES}
              profile={profile}
              onNavigate={setCurrentView}
              onSelectService={handleSelectService}
            />
          )}

          {currentView === 'booking-flow' && (
            <BookingFlow
              selectedService={selectedService}
              services={INITIAL_SERVICES}
              clientName={profile.fullName}
              onGoBack={() => {
                setSelectedService(null);
                setCurrentView('home');
              }}
              onConfirmBooking={handleConfirmBooking}
            />
          )}

          {currentView === 'bookings' && (
            <Bookings
              bookings={bookings}
              onCancelBooking={handleCancelBooking}
            />
          )}

          {currentView === 'assistant' && (
            <AssistantChat
              services={INITIAL_SERVICES}
              clientName={profile.fullName}
              onBookSlot={(service, slot) => {
                setSelectedService(service);
                setCurrentView('booking-flow');
              }}
            />
          )}

          {currentView === 'profile' && (
            <Profile
              profile={profile}
              onNavigate={setCurrentView}
              onLogout={handleResetSession}
            />
          )}

          {currentView === 'info-personal' && (
            <PersonalDetail
              profile={profile}
              onGoBack={() => setCurrentView('profile')}
              onUpdateProfile={(updated) => setProfile((prev) => ({ ...prev, ...updated }))}
            />
          )}

          {currentView === 'metodos-pago' && (
            <PaymentMethods
              paymentMethods={paymentMethods}
              onGoBack={() => setCurrentView('profile')}
              onAddPaymentMethod={handleAddPayment}
              onDeletePaymentMethod={handleDeletePayment}
              onSetDefaultPayment={handleSetDefaultPayment}
            />
          )}

          {currentView === 'notificaciones' && (
            <NotificationSettingsView
              settings={notifications}
              onGoBack={() => setCurrentView('profile')}
              onUpdateSettings={(updated) => setNotifications((prev) => ({ ...prev, ...updated }))}
            />
          )}

          {currentView === 'seguridad' && (
            <SeguridadView
              profile={profile}
              onGoBack={() => setCurrentView('profile')}
              onLogout={handleResetSession}
            />
          )}

          {currentView === 'edit-photo' && (
            <EditPhoto
              profile={profile}
              onGoBack={() => setCurrentView('profile')}
              onSaveProgress={(brightness, contrast, scale, filter) =>
                setProfile((prev) => ({
                  ...prev,
                  brightness,
                  contrast,
                  scale,
                  filter,
                }))
              }
            />
          )}
        </div>

        {/* Global Bottom Navigation Bar (Hidden only during full canvas image editor view) */}
        {currentView !== 'edit-photo' && (
          <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-150 py-2.5 pb-safe z-40 flex justify-around items-center rounded-t-3xl shadow-[0px_-4px_12px_rgba(0,0,0,0.04)] max-w-xl mx-auto">
            {/* Home Tab */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => handleTabClick('home')}
              className={`flex flex-col items-center justify-center py-1.5 transition-all text-xs outline-none cursor-pointer rounded-2xl ${
                getActiveTab() === 'home'
                  ? 'bg-secondary-container px-6 font-bold text-primary'
                  : 'text-gray-400 hover:text-gray-600 px-4'
              }`}
            >
              <HomeIcon className="w-5 h-5 mb-1 shrink-0" />
              <span>Home</span>
            </motion.button>

            {/* Bookings Tab */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => handleTabClick('bookings')}
              className={`flex flex-col items-center justify-center py-1.5 transition-all text-xs outline-none cursor-pointer rounded-2xl ${
                getActiveTab() === 'bookings'
                  ? 'bg-secondary-container px-6 font-bold text-primary'
                  : 'text-gray-400 hover:text-gray-600 px-4'
              }`}
            >
              <CalendarDays className="w-5 h-5 mb-1 shrink-0" />
              <span>Bookings</span>
            </motion.button>

            {/* Assistant Tab */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => handleTabClick('assistant')}
              className={`flex flex-col items-center justify-center py-1.5 transition-all text-xs outline-none cursor-pointer rounded-2xl ${
                getActiveTab() === 'assistant'
                  ? 'bg-secondary-container px-6 font-bold text-primary'
                  : 'text-gray-400 hover:text-gray-600 px-4'
              }`}
            >
              <Bot className="w-5 h-5 mb-1 shrink-0" />
              <span>Assistant</span>
            </motion.button>

            {/* Profile Tab */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => handleTabClick('profile')}
              className={`flex flex-col items-center justify-center py-1.5 transition-all text-xs outline-none cursor-pointer rounded-2xl ${
                getActiveTab() === 'profile'
                  ? 'bg-secondary-container px-6 font-bold text-primary'
                  : 'text-gray-400 hover:text-gray-600 px-4'
              }`}
            >
              <User className="w-5 h-5 mb-1 shrink-0" />
              <span>Profile</span>
            </motion.button>
          </nav>
        )}
      </main>
    </div>
  );
}
