"use client";

import { useState, useEffect, use } from 'react';
import { useRouter } from "next/navigation";
import { useAuthStore } from "./stores/useAuthStore";


/*
* Этот компонент использует нативный HTML-элемент <dialog> для создания модального окна.
* Он синхронизирует состояние открытия/закрытия с useAuthStore и обеспечивает закрытие по клику на backdrop и клавише Escape.
* Внутри модального окна отображаются вкладки для входа и регистрации, а также соответствующие формы.
*/

export default function AuthModal() {
  return (
    <div className="h-24 w-32 bg-blue-50/30">

      
      
    </div>
  );
}

/*
// было:
import { useState, useEffect, use } from 'react';
import { useTranslations } from '../hooks/useTranslations';
import { useModalStore } from '@/app/(main)/stores/modal.store';

// стало:
import { useState, useEffect } from 'react';
import { useTranslations } from '@/hooks/useTranslations';
import { useOverlayStore } from '@/stores/useOverlayStore';

// было:
const { closeGlobalModal } = useModalStore();

// стало:
const closeOverlay = useOverlayStore((s) => s.closeOverlay);

// было:
const cancelAuth = () => {
  closeGlobalModal();
}

const finishAuth = () => {
  closeGlobalModal();
  router.push("/profile");
  router.refresh(); 
}

// стало:
const cancelAuth = () => {
  closeOverlay();
}

const finishAuth = () => {
  closeOverlay();
  router.refresh();
}
*/