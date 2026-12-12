import { create } from 'zustand';
import { sendOtp, verifyOtp } from '../api/auth';

/**
 * Стор для управления состоянием процесса верификации email с помощью OTP.
 * Включает логику для открытия/закрытия процесса, отправки OTP, обновления кода и подтверждения.
 * Также управляет статусами страницы и отображением сообщений об ошибках.
 */

interface VerificationState {
  isEmailVarification: boolean; // Прапор для керування відображенням компонента верифікації
  email: string; // Поточний email, на який надсилається код
  code: string[]; // Масив для зберігання кожного символу OTP
  lastSentAt: number; // Мітки часу для скидання таймера в компоненті

  pageStatus: 'idle' | 'ready' | 'error'; // Статус сторінки для керування відображенням
  status: 'idle' | 'process' | 'error'; // Статус відповіді від сервера
  statusMessage: string | null; // Повідомлення про помилку від сервера

  openEmailVerification: (email: string) => void; // Відкриваємо процес верифікації із заданим email і скидаємо всі пов'язані стани
  closeEmailVerification: () => void; // Завершуємо процес верифікації та скидаємо стани

  sendCode: (email: string) => Promise<void>; // Отправляемо запит для надсилання OTP на email
  setCodeAll: (newCode: string[]) => void; // Оновлення всього коду (наприклад, при вставці)
  confirmCode: () => Promise<boolean>; // Отправляемо запит для підтвердження OTP коду
}

export const useVerificationStore = create<VerificationState>((set, get) => ({
  isEmailVarification: false,
  email: 'test@gmail.com',
  code: ['', '', '', '', '', ''],
  lastSentAt: 0,
  pageStatus: 'idle',
  status: 'idle',
  statusMessage: null,

  // 1.Відкриваємо процес верифікації із заданим email і скидаємо всі пов'язані стани
  openEmailVerification: (email) => {  
    set({
      email, isEmailVarification: true, status: 'idle', pageStatus: 'idle', 
      code: ['', '', '', '', '', ''], statusMessage: null,
    });
    get().sendCode(email);
  },

  // 2.Отправляемо запит для надсилання OTP на email
  sendCode: async (email) => {
    set({ status: 'process', statusMessage: null });
    
    const res = await sendOtp(email);
    if (res.success) {
      set({ email, status: 'idle', lastSentAt: Date.now() }); // Обновляем метку времени
    } else {
      set({ email, status: 'error', statusMessage: res.message, pageStatus: 'error', lastSentAt: 0 });
    }
  },

  // 3.Оновлення всього коду (наприклад, при вставці)
  setCodeAll: (newCode) => {
    const isComplete = newCode.length === 6 && newCode.every(d => d !== '');
    set({
      code: newCode, status: 'idle', pageStatus: isComplete ? 'ready' : 'idle',
      statusMessage: null
    });
  },

  // 4.Отправляемо запит для підтвердження OTP коду
  confirmCode: async () => {
    const { code, email } = get();
    set({ status: 'process' });

    const res = await verifyOtp(code.join(''), email);
    if (res.success) {
      //showSuccessToast(res.message || 'Email успішно підтверджено!');
      get().closeEmailVerification();
       return true;
    } else {
      set({
        status: 'error', statusMessage: res.message, pageStatus: 'error',
      });
      return false;
    }
  },

  // 5.Завершуємо процес верифікації та скидаємо стани
  closeEmailVerification: () => set({
    isEmailVarification: false, status: 'idle', pageStatus: 'idle',
    code: ['', '', '', '', '', ''], email: '', statusMessage: null
  }),
}));
