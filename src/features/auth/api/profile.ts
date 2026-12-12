// api/profile.ts
import { api, httpRequest } from "@/app/(main)/utils/httpRequest";
import { Profile } from '../types';
import { getT } from '../hooks/useTranslations';

/*
* Этот файл содержит функции для управления профилем пользователя.
*/

// Получение переводов для уведомлений
const t = getT().api.profile;

// Создать профиль
export async function createProfile(data: Omit<Profile, 'id'>, callback: (res: {id: number}) => void) {
  return httpRequest(() =>
    api.post("/profile/create", data), callback, t.create.loading, t.create.success
  );
}

// Получить профиль
export async function getProfile(callback: (res: Profile) => void) {
  return httpRequest(() =>
    api.get("/profile/me"), callback, t.get.loading, t.get.success
  );
}

// Обновить профиль
export async function updateProfile(data: Partial<Omit<Profile, 'id'>>, callback: (res: {isOk: boolean}) => void) {
  return httpRequest(() =>
    api.patch("/profile/update", data), callback, t.update.loading, t.update.success
  );
}

// Удалить профиль
export async function deleteProfile(callback: (res: {isOk: boolean}) => void) {
  return httpRequest(() =>
    api.delete("/profile/delete"), callback, t.delete.loading, t.delete.success
  );
}