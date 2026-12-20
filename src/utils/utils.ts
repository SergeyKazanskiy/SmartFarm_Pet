export function objectToJson<T>(obj: T): string {
    try {
      return JSON.stringify(obj, null, 2); // Преобразуем в JSON с отступами для читаемости
    } catch (error) {
      console.error('Ошибка при преобразовании в JSON:', error);
      return '{}'; // Возвращаем пустой JSON при ошибке
    }
  }