// Иконка закрытия для модальных окон и других элементов интерфейса.
export const CloseIcon = ({ className = "" }) => (
  <svg width="10" height="10" viewBox="0 0 14 14" fill="none" 
    className={`stroke-gray-800 group-hover:stroke-gray-900 transition-colors ${className}`}
  >
    <path d="M1 1L13 13M1 13L13 1" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

// Иконка замка для страницы верификации email.
export const LockIcon = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <rect x="5" y="11" width="14" height="10" rx="2" strokeWidth="1.5" />
    <path d="M8 11V7a4 4 0 118 0v4" strokeWidth="1.5" />
  </svg>
);

// Иконка галочки для отображения успешных действий.
export const CheckIcon = ({ className = "" }) => (
  <svg width="54" height="54" viewBox="0 0 54 54"  className={className} fill="none" xmlns="http://w3.org">

  <circle cx="27" cy="27" r="23" stroke="#0085FF" strokeWidth="4"/>

  <path d="M17 28L24 35L37 20" stroke="#0085FF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
</svg>
  // <svg viewBox="0 0 24 24" fill="none" className={className}>
  //   <path d="M6 12l4 4 8-8" stroke="currentColor" strokeWidth="2"/>
  // </svg>
);

// Иконка информации для отображения ошибок и других информационных сообщений.
export const InfoIcon = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
    <path d="M12 8h.01M12 12v4" stroke="currentColor" strokeWidth="2" />
  </svg>
);

// Иконка для отображения шагов в процессе верификации (например, email → код → новый пароль).
export const StepIcon = ({ className = "" }) => (
  <svg viewBox="0 0 100 36" className={className} fill="#0095ff">
    <circle cx="15" cy="12.5" r="7"/>
    <circle cx="45" cy="12.5" r="7"/>
    <rect x="70" y="5" width="36" height="15" rx="7.5"/>
  </svg>
);

// Иконки открытого и закрытого замка для отображения состояния доступа к определённым функциям или разделам интерфейса.
export const LockOpenedIcon = ({ className = "" }) => (
  <svg width="32" height="36" viewBox="0 0 32 36" fill="none" xmlns="http://w3.org" className={className}>
    <path
      d="M9 14V10C9 6.13401 12.134 3 16 3C19.866 3 23 6.13401 23 9"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" 
    />
    <rect x="3" y="14" width="26" height="18" rx="2" stroke="currentColor" strokeWidth="2.5"/>
  </svg>
);

export const LockClosedIcon = ({ className = "" }) => (
  <svg width="32" height="36" viewBox="0 0 32 36" fill="none" xmlns="http://w3.org" className={className}>
    <path
      d="M9 14V10C9 6.13401 12.134 3 16 3C19.866 3 23 6.13401 23 10V14" 
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" 
    />
    <rect x="3" y="14" width="26" height="18" rx="2" stroke="currentColor" strokeWidth="2.5" />
  </svg>
);

// Иконка замка (уменьшена до 16px)
export const PasswordLockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2E2F3380" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
  </svg>
);

// Иконка глаза (уменьшена до 16px)
export const EyeIcon = ({ isOpen }: { isOpen: boolean }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {isOpen ? (
      <>
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
        <circle cx="12" cy="12" r="3"></circle>
      </>
    ) : (
      <>
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
        <line x1="1" y1="1" x2="23" y2="23"></line>
      </>
    )}
  </svg>
);

// Иконка письма для отображения полей ввода email и других связанных с почтой элементов интерфейса.
export const Mail = ({ size = 18, className = "" }) => (
  // <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
  //   <path d="M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z" stroke="currentColor" strokeWidth="1.5"/>
  //   <path d="M22 6l-10.586 7L1 6" stroke="currentColor" strokeWidth="1.5"/>
  // </svg>
  <svg className="w-4 h-4 md:w-5 md:h-5 " viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M11.6667 23.3333C10.0528 23.3333 8.53611 23.0271 7.11667 22.4146C5.69722 21.8021 4.4625 20.9708 3.4125 19.9208C2.3625 18.8708 1.53125 17.6361 0.91875 16.2167C0.30625 14.7972 0 13.2806 0 11.6667C0 10.0528 0.30625 8.53611 0.91875 7.11667C1.53125 5.69722 2.3625 4.4625 3.4125 3.4125C4.4625 2.3625 5.69722 1.53125 7.11667 0.91875C8.53611 0.30625 10.0528 0 11.6667 0C13.2806 0 14.7972 0.30625 16.2167 0.91875C17.6361 1.53125 18.8708 2.3625 19.9208 3.4125C20.9708 4.4625 21.8021 5.69722 22.4146 7.11667C23.0271 8.53611 23.3333 10.0528 23.3333 11.6667V13.2125C23.3333 14.3014 22.9493 15.2201 22.1813 15.9688C21.4132 16.7174 20.475 17.0917 19.3667 17.0917C18.6667 17.0917 18.0056 16.9215 17.3833 16.5813C16.7611 16.241 16.2847 15.7597 15.9542 15.1375C15.4486 15.7986 14.8167 16.2896 14.0583 16.6104C13.3 16.9312 12.5028 17.0917 11.6667 17.0917C10.15 17.0917 8.86181 16.5667 7.80208 15.5167C6.74236 14.4667 6.2125 13.1833 6.2125 11.6667C6.2125 10.15 6.74236 8.85695 7.80208 7.7875C8.86181 6.71806 10.15 6.18333 11.6667 6.18333C13.1833 6.18333 14.4715 6.71806 15.5313 7.7875C16.591 8.85695 17.1208 10.15 17.1208 11.6667V13.2125C17.1208 13.8153 17.3396 14.3208 17.7771 14.7292C18.2146 15.1375 18.7444 15.3417 19.3667 15.3417C19.9694 15.3417 20.4896 15.1375 20.9271 14.7292C21.3646 14.3208 21.5833 13.8153 21.5833 13.2125V11.6667C21.5833 8.90556 20.6208 6.5625 18.6958 4.6375C16.7708 2.7125 14.4278 1.75 11.6667 1.75C8.90556 1.75 6.5625 2.7125 4.6375 4.6375C2.7125 6.5625 1.75 8.90556 1.75 11.6667C1.75 14.4278 2.7125 16.7708 4.6375 18.6958C6.5625 20.6208 8.90556 21.5833 11.6667 21.5833H17.9083V23.3333H11.6667ZM11.6667 15.3417C12.6972 15.3417 13.5722 14.9868 14.2917 14.2771C15.0111 13.5674 15.3708 12.6972 15.3708 11.6667C15.3708 10.6167 15.0111 9.73195 14.2917 9.0125C13.5722 8.29306 12.6972 7.93333 11.6667 7.93333C10.6361 7.93333 9.76111 8.29306 9.04167 9.0125C8.32222 9.73195 7.9625 10.6167 7.9625 11.6667C7.9625 12.6972 8.32222 13.5674 9.04167 14.2771C9.76111 14.9868 10.6361 15.3417 11.6667 15.3417Z" />
  </svg>
);

// Иконка письма для отображения полей ввода email и других связанных с почтой элементов интерфейса (стилизованная версия с синим цветом и белым фоном).
export const EmailIcon = () => (
  <svg 
    className="w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 transition-all" 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M11.6667 23.3333C10.0528 23.3333 8.53611 23.0271 7.11667 22.4146..." />
  </svg>
);

// Иконка спиннера для отображения процесса загрузки или выполнения асинхронных действий. Она использует анимацию вращения для создания эффекта загрузки.
export const Spinner = ({ className = "" }: { className?: string }) => (
  // <svg width="20" height="20" viewBox="0 0 24 24" className={`animate-spin ${className}`} 
  //   fill="none" stroke="currentColor" strokeWidth="3"
  // >
  //   <path 
  //     d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" 
  //     strokeLinecap="round" 
  //   />
  // </svg>
  <svg className="animate-spin" viewBox="0 0 50 50" style={{ width: '20px', height: '20px' }}>
    <circle cx="25" cy="25" r="20" fill="none"
      stroke="currentColor" strokeWidth="3" strokeDasharray="90, 150" strokeLinecap="round"
    />
  </svg>
);

const Spinner2 = () => (
  <div className="absolute inset-0 flex items-center justify-center">
    <svg className="animate-spin h-5 w-5 text-current" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
    </svg>
  </div>
);

export const Spinner3 = () => (
  <svg  className="animate-spin h-5 w-5 text-current" viewBox="0 0 50 50" fill="none" xmlns="http://w3.org">
    <circle className="opacity-25" cx="25" cy="25" r="20" stroke="currentColor" strokeWidth="4" />
    <circle className="opacity-75" cx="25" cy="25" r="20" stroke="currentColor" strokeWidth="4" 
      strokeDasharray="90, 150" strokeLinecap="round" 
    />
  </svg>
);

export const RepeatIcon = ({ className = "" }) => (
  <svg xmlns="http://w3.org" width="22" height="22" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="17 1 21 5 17 9"></polyline>
    <path d="M3 11V9a4 4 0 0 1 4-4h14"></path>
    <polyline points="7 23 3 19 7 15"></polyline>
    <path d="M21 13v2a4 4 0 0 1-4 4H3"></path>
  </svg>
);
