/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type AppView =
  | 'home'
  | 'bookings'
  | 'assistant'
  | 'profile'
  | 'booking-flow'
  | 'info-personal'
  | 'metodos-pago'
  | 'notificaciones'
  | 'seguridad'
  | 'edit-photo';

export interface Service {
  id: string;
  name: string;
  category: string;
  price: number;
  icon: string;
  description: string;
  rating: number;
}

export interface Booking {
  id: string;
  serviceId: string;
  serviceName: string;
  category: string;
  date: string; // YYYY-MM-DD
  timeSlot: string;
  status: 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled';
  clientName: string;
  location?: string;
  notes?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  timestamp: string; // HH:MM AM/PM
  slots?: string[]; // Recommended slots if assistant offers them
  serviceId?: string; // Optional context
  loading?: boolean;
}

export interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
  avatarUrl: string;
  brightness?: number; // photo edit property
  contrast?: number; // photo edit property
  scale?: number; // photo edit property
  filter?: 'none' | 'mono' | 'sepia' | 'vintage'; // photo edit property
}

export interface PaymentMethod {
  id: string;
  type: 'visa' | 'mastercard' | 'paypal' | 'apple-pay';
  lastFour?: string;
  expiration?: string;
  email?: string;
  isDefault: boolean;
  cardholderName?: string;
}

export interface NotificationSettings {
  emailAlerts: boolean;
  appPush: boolean;
  smsAlerts: boolean;
}
