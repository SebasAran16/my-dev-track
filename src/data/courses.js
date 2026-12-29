// Titles and descriptions live in the locale files under
// `portfolio.courses.<key>`.
const freeCodeCamp = {
  src: "/teachers/freecodecamp.png",
  alt: "FreeCodeCamp Logo",
};

export const courses = [
  {
    key: "patrick",
    href: "https://www.youtube.com/watch?v=gyMwXuJrbJQ",
    images: [
      freeCodeCamp,
      { src: "/teachers/patrick-froggy.jpg", alt: "Patrick Collins" },
    ],
  },
  {
    key: "az",
    href: "https://www.udemy.com/course/solidity-a-z/",
    images: [{ src: "/teachers/udemy.png", alt: "Udemy Logo" }],
  },
  {
    key: "ethernaut",
    href: "https://ethernaut.openzeppelin.com/",
    images: [{ src: "/teachers/ethernaut.svg", alt: "Openzeppelin Logo" }],
  },
  {
    key: "cryptozombies",
    href: "https://cryptozombies.io/",
    images: [
      { src: "/teachers/cryptozombies.webp", alt: "Cryptozombies Logo" },
    ],
  },
  {
    key: "nextjs",
    href: "https://www.youtube.com/watch?v=KjY94sAKLlw",
    images: [
      freeCodeCamp,
      { src: "/teachers/alicia.jpg", alt: "Patricia Rodriguez" },
    ],
  },
  {
    key: "zach",
    href: "https://www.youtube.com/watch?v=zJSY8tbf_ys",
    images: [
      freeCodeCamp,
      { src: "/teachers/zach.jpg", alt: "Zach Gollwitzer" },
    ],
  },
  {
    key: "alchemy",
    href: "https://university.alchemy.com/home",
    images: [
      { src: "/teachers/alchemy-university.jpg", alt: "Alchemy University" },
    ],
  },
  {
    key: "freecode",
    href: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/",
    images: [freeCodeCamp],
  },
];
