export type Figure = {
  id: string;
  world: string;
  title: string;
  note: string;
  src: string;
};

export const figures: Figure[] = [
  {
    id: "rangers",
    world: "Space Rangers",
    title: "Рейнджер",
    note: "Мир закрыт. Корабль остался, скафандр она забрала.",
    src: "/brand/figures/rangers.webp",
  },
];

export const emptyPlaces = ["следующий мир", "ещё одно место"];
