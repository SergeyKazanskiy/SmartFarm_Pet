"use client";

import { useState, useEffect, use } from 'react';
import { useRouter } from "next/navigation";
import { useTranslations } from './hooks/useTranslations';
import { useOverlayStore } from '@/stores/useOverlayStore';
import { register, login, sendOtp, verifyOtp, updatePassword } from './api/mockAuth'; // Замените на '../api/auth' для реальной интеграции
import { useAuthStore } from "../../stores/useAuthStore";
import { AuthTabs } from "./components/AuthTabs";
import { LoginForm } from "./views/LoginForm";
import { ClientForm } from "./views/ClientForm";
import { CompanyForm } from "./views/CompanyForm";
import { EmailForm } from "./views/EmailForm";
import { EmailPhoneForm } from "./views/EmailPhoneForm";
import { EmailVerifyForm } from "./views/EmailVerifyForm";
import { PasswordForm } from "./views/PasswordForm";
import { SuccessResetPassword } from './views/SuccessResetPassword';
import { SuccessRegistration } from './views/SuccessRegistration';
import { WeldingText } from './components/WeldingText';
import "./styles.css";

/*
* Этот компонент использует нативный HTML-элемент <dialog> для создания модального окна.
* Он синхронизирует состояние открытия/закрытия с useAuthStore и обеспечивает закрытие по клику на backdrop и клавише Escape.
* Внутри модального окна отображаются вкладки для входа и регистрации, а также соответствующие формы.
*/

export default function AuthModal() {
  const t = useTranslations().EmailSetting;
  const { userEmail, description, setUserEmail, setDescription } = useAuthStore();
  const closeGlobalModal = useOverlayStore((s) => s.closeOverlay);

  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [flow, setFlow] = useState<'Login' | 'ForgotPassword'>('Login');
  const [step, setStep] = useState<'ClientSetting' | 'CompanySetting' | 'EmailSetting' | 'EmailVerification' | 'PasswordSetting' | 'SuccessFinish'>('EmailSetting');
  
  const router = useRouter();

  // Обновляем описание при смене вкладки
  useEffect(() => {
    if (activeTab === "login") {
      setFlow('Login');
      setDescription("Welcome back! Please login to your account.");
    } else if (activeTab === "register") {
      setStep('ClientSetting')
      setDescription("Join us today! Create your account in a few easy steps.");
    }
  }, [activeTab, setDescription]);

  // Отправка запроса на вход пользователя и завершение аутентификации при успешном ответе (login)
  const loginUser = async (email: string, password: string) => {
    const res = await login(email, password);
    if (res.success) finishAuth();
  };

  // Отправка кода на email и переход к форме ввода кода, полученного в email (forgot и register)
  const sendEmailCode = async (email: string) => {
    setUserEmail(email);
    const res = await sendOtp(email);
    if (res.success) setStep('EmailVerification');
  }

  // Верификация кода из email для сброса пароля и переход к форме установки нового пароля (forgot и register)
  const verifyEmailCode = async (token: string) => {
    const res = await verifyOtp(useAuthStore.getState().userEmail, token );
    if (res.success) setStep('PasswordSetting');
  }

  // Установка нового пароля после успешной верификации email и возврат к форме входа (forgot)
  const setNewPassword = async (password: string) => {
    const res = await updatePassword(password);
    if (res.success) setStep('SuccessFinish');
  }

  // Отправка запроса на регистрацию нового пользователя и переход к экрану успешной регистрации (register)
  const registerUser = async (password: string) => {
    const res = await register(userEmail, password);
    if (res.success) setStep('SuccessFinish');
  };

  // Отмена регистрации — просто закрываем модал (login и register)
  const cancelAuth = () => {
    closeGlobalModal();
  }

  // Окончание регистрации либо входа — закрываем модал и обновляем страницу, чтобы отобразить новый статус аутентификации (login и register)
  const finishAuth = () => {
    closeGlobalModal();
    router.push("/profile"); // ???
    router.refresh(); 
  }

  return (
    <div className="surface-golden-pocket p-2.5 grid grid-cols-2 h-full min-h-[inherit]">

      {/* Левая половина */}
      <aside className="surface-golden auth-surface flex flex-col items-start gap-0 px-10 pt-5">
        <span className="text-engraved auth-logo self-center">IKO</span>
        <WeldingText instruction={description}/>
      </aside>

      {/* Правая половина */}
      <article className="surface-golden auth-surface flex flex-col p-4 gap-4 h-full">
        <div className="flex justify-center">
          {flow === 'ForgotPassword' && <p className="secondary">{t.title}</p>}
          {flow !== 'ForgotPassword' && <AuthTabs activeTab={activeTab} setTab={setActiveTab}/>}
        </div>

        {activeTab === "login" &&
          <>
            {flow === 'Login' && <LoginForm onCancel={cancelAuth} onLogin={loginUser} onForgotPassword={()=>(setFlow("ForgotPassword"), setStep("EmailSetting"))}/>}
            {flow === 'ForgotPassword' && 
              <>
                {step === 'EmailSetting' && <EmailForm goBack={() => setFlow('Login')} goNext={sendEmailCode} />}
                {step === 'EmailVerification' && <EmailVerifyForm goBack={() => setStep('EmailSetting')} goNext={verifyEmailCode} onResendCode={() => sendEmailCode(userEmail)}/>}
                {step === 'PasswordSetting' && <PasswordForm goBack={() =>  setFlow('Login')} goNext={setNewPassword} />}
                {step === 'SuccessFinish' && <SuccessResetPassword goNext={() =>  setFlow('Login')} />}
              </>
            }
          </>
        }
        {activeTab === "register" && 
          <>
            {step === 'ClientSetting' && <ClientForm onCancel={cancelAuth} goNext={() => setStep('CompanySetting')} />}
            {step === 'CompanySetting' && <CompanyForm goBack={() => setStep('ClientSetting')} goNext={() => setStep('EmailSetting')} />}
            {step === 'EmailSetting' && <EmailPhoneForm goBack={() => setStep('CompanySetting')} goNext={sendEmailCode} />}
            {step === 'EmailVerification' && <EmailVerifyForm goBack={() => setStep('EmailSetting')} goNext={verifyEmailCode} onResendCode={() => sendEmailCode(userEmail)}/>}
            {step === 'PasswordSetting' && <PasswordForm goBack={() => setStep('EmailSetting')} goNext={registerUser}/>}
            {step === 'SuccessFinish' && <SuccessRegistration goNext={finishAuth} />}
          </>
        }
      </article>
    </div>
  );
}
