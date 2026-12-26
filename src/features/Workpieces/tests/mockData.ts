/* Мок-данные для тестирования 1-го и 2-го уровней каталога */

import type { WorkpieceCategory } from "../types";

export const mockCategories: WorkpieceCategory[] = [
  {
    id: "greenhouses",
    title: "Теплицы",
    note: "Модульные решения для круглогодичного выращивания",
    types: [
      { id: "gh-arch", title: "Арочная", imageSrc: "/workpieces/greenhouses/gh-arch.jpg" },
      { id: "gh-gable", title: "Двускатная", imageSrc: "/workpieces/greenhouses/gh-gable.jpg" },
      { id: "gh-hydro", title: "Гидропоника", imageSrc: "/workpieces/greenhouses/gh-hydro.jpg" },
      { id: "gh-block", title: "Блочная", imageSrc: "/workpieces/greenhouses/gh-block.jpg" },
    ],
  },
  {
    id: "rabbits",
    title: "Крольчатники",
    note: "Клеточные и шедовые комплексы",
    types: [
      { id: "rb-shed", title: "Шедовый", imageSrc: "/workpieces/rabbits/rb-shed.jpg" },
      { id: "rb-eco", title: "Эко-модуль", imageSrc: "/workpieces/rabbits/rb-eco.jpg" },
      { id: "rb-auto", title: "Автоматика", imageSrc: "/workpieces/rabbits/rb-auto.jpg" },
      { id: "rb-winter", title: "Зимний", imageSrc: "/workpieces/rabbits/rb-winter.jpg" },
    ],
  },
  {
    id: "elevators",
    title: "Элеваторы",
    note: "Хранение и сушка зерновых культур",
    types: [
      { id: "el-silo", title: "Силосный", imageSrc: "/workpieces/elevators/el-silo.jpg" },
      { id: "el-flat", title: "Напольный", imageSrc: "/workpieces/elevators/el-flat.jpg" },
      { id: "el-mini", title: "Мини-элеватор", imageSrc: "/workpieces/elevators/el-mini.jpg" },
      { id: "el-dry", title: "Сушильный", imageSrc: "/workpieces/elevators/el-dry.jpg" },
    ],
  },
  {
    id: "poultry",
    title: "Птичники",
    types: [
      { id: "pl-broiler", title: "Бройлерный", imageSrc: "/workpieces/poultry/pl-broiler.jpg" },
      { id: "pl-layer", title: "Для несушек", imageSrc: "/workpieces/poultry/pl-layer.jpg" },
      { id: "pl-free", title: "Свободный выгул", imageSrc: "/workpieces/poultry/pl-free.jpg" },
      { id: "pl-incubator", title: "Инкубатор", imageSrc: "/workpieces/poultry/pl-incubator.jpg" },
    ],
  },
  {
    id: "gazebos",
    title: "Беседки",
    types: [
      { id: "gz-wood", title: "Деревянная", imageSrc: "/workpieces/gazebos/gz-wood.jpg" },
      { id: "gz-metal", title: "Металлическая", imageSrc: "/workpieces/gazebos/gz-metal.jpg" },
      { id: "gz-bbq", title: "С мангальной", imageSrc: "/workpieces/gazebos/gz-bbq.jpg" },
      { id: "gz-glass", title: "Остеклённая", imageSrc: "/workpieces/gazebos/gz-glass.jpg" },
    ],
  },
  {
    id: "playgrounds",
    title: "Площадки",
    types: [
      { id: "pg-eco", title: "Эко-городок", imageSrc: "/workpieces/playgrounds/pg-eco.jpg" },
      { id: "pg-sport", title: "Спортивная", imageSrc: "/workpieces/playgrounds/pg-sport.jpg" },
      { id: "pg-kids", title: "Для малышей", imageSrc: "/workpieces/playgrounds/pg-kids.jpg" },
      { id: "pg-rope", title: "Верёвочная", imageSrc: "/workpieces/playgrounds/pg-rope.jpg" },
    ],
  },
];