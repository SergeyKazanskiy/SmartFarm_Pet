import { create } from 'zustand';

/*
* ApiStore — глобальный стор для управления состоянием API-запросов.
*/

interface ApiState {
  isLoading: boolean; // true во время выполнения запроса
  serverError: string | null; // Сообщение об ошибке от сервера, если запрос завершился с ошибкой

  startRequest: () => void;
  setSuccess: () => void;
  setError: (message: string) => void;
  resetError: () => void;
}

export const useApiStore = create<ApiState>((set) => ({
  isLoading: false,
  serverError: null,

  startRequest: () => set({ isLoading: true, serverError: null }),
  setSuccess: () => set({ isLoading: false, serverError: null }),
  setError: (message) => set({ isLoading: false, serverError: message }),
  resetError: () => set({ serverError: null }),
}));
