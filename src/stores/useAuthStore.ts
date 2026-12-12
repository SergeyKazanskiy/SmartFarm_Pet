import { create } from "zustand";
import type { UserRole } from '../features/auth/types';
/*
* AuthStore — глобальный стор для управления состоянием аутентификации и модального окна.
*/

export type AuthTab  = "login" | "register";
//export type UserRole = "client" | "engineer" | "manager" | "supervisor" | "director";

export interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  avatarUrl?: string;
}

interface AuthStore {
  // Session
  user: AuthUser | null;
  isInitialized: boolean; // true после первой проверки cookie при старте

  // Modal
  isOpen:  boolean;
  activeTab: AuthTab;
  description: string; // Текст в левой части модального окна

  // Computed
  isAuthenticated: boolean; // true если user не null
  userEmail: string; // email текущего пользователя
  userPhone: string; // телефон текущего пользователя
  userRole: UserRole; // роль текущего пользователя
  userFirstName: string; // имя текущего пользователя
  userLastName: string; // фамилия текущего пользователя
  userCompany: string; // компания текущего пользователя (если применимо)
  userPosition: string; // должность текущего пользователя (если применимо)

  status: "idle" | "ready" ; // Статус процесса аутентификации
  
  // Actions — session
  setUser: (user: AuthUser | null) => void;
  setInit: () => void;
  logout: () => void;

  // Actions — modal
  openModal: (tab?: AuthTab) => void;
  closeModal: () => void;
  setTab: (tab: AuthTab) => void;
  setDescription: (description: string) => void;

  // Actions — auth
  setUserEmail: (userEmail: string) => void;
  setUserPhone: (userPhone: string) => void;
  setUserRole: (userRole: UserRole) => void;
  setUserFirstName: (firstName: string) => void;
  setUserLastName: (lastName: string) => void;
  setUserCompany: (company: string) => void;
  setUserPosition: (position: string) => void;

  setIsAuthenticated: (isAuth: boolean) => void;
  setStatus: (status: "idle" | "ready") => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isInitialized: false,
  isOpen: false,
  activeTab: "login",
  description: "Welcome to IKO! Please log in or register to continue.",

  isAuthenticated: false,
  userEmail: "",
  userPhone: "",
  userRole: 'client',
  userFirstName: "",
  userLastName: "",
  userCompany: "",
  userPosition: "",

  status: "idle",

  setUser: (user) => set({ user }),
  setInit: () => set({ isInitialized: true }),
  logout: () => set({ user: null }),

  openModal: (tab = "login") => set({ isOpen: true,  activeTab: tab }),
  closeModal: () => set({ isOpen: false }),
  setTab: (tab) => set({ activeTab: tab }),
  setDescription: (description) => set({ description }),

  setUserEmail: (userEmail) => set({ userEmail }),
  setUserPhone: (userPhone) => set({ userPhone }),
  setUserRole: (userRole) => set({ userRole }),
  setUserFirstName: (firstName) => set({ userFirstName: firstName }),
  setUserLastName: (lastName) => set({ userLastName: lastName }),
  setUserCompany: (company) => set({ userCompany: company }),
  setUserPosition: (position) => set({ userPosition: position }),

  setIsAuthenticated: (isAuth) => set({ isAuthenticated: isAuth }),
  setStatus: (status) => set({ status }),
}));
