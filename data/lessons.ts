export interface Lesson {
  id: number;
  title: string;
  text: string;
}

export const DEFAULT_LESSONS: Lesson[] = [
  {
    id: 1,
    title: "Home Row Basics",
    text: "asdfg ;lkjh",
  },
  {
    id: 2,
    title: "Repeat Home Row",
    text: "aaaa ssss dddd ffff jjjj kkkk llll ;;;;",
  },
  {
    id: 3,
    title: "Alternating Hands",
    text: "asdf jkl; asdf jkl;",
  },
  {
    id: 4,
    title: "Top Row Basics",
    text: "qwert poiuy",
  },
  {
    id: 5,
    title: "Top + Home Row",
    text: "qwer asdf poiu jkl;",
  },
  {
    id: 6,
    title: "Bottom Row Basics",
    text: "zxcv .,mnb",
  },
  {
    id: 7,
    title: "Bottom + Home Row",
    text: "zxcv asdf .,mn jkl;",
  },
  {
    id: 8,
    title: "Mixed Practice",
    text: "asdfg qwert zxcvb poiuy ;lkjh .,mnb",
  },
];
