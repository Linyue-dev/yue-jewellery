import { JewelleryItem, Category } from "../types/jewelleryItem";

const jewelleryData: JewelleryItem[] = [
  {
    id: 1,
    title: "Retro s990 Sterling Silver Ring / The Magpie Ascends Plum Blossom",
    category: Category.Ring,
    description:
      "Hand-carved magpie and plum blossom motif on solid s990 silver, symbolizing joy and good fortune in Chinese tradition.",
    price: 89,
    photo: require("./../../assets/images/ring1.jpg"),
    isFavourite: false,
  },
  {
    id: 2,
    title: "Retro s925 Sterling Silver Peony Tassel Ring",
    category: Category.Ring,
    description:
      "Intricately crafted peony flower with dangling tassel detail, inspired by Tang dynasty floral artistry.",
    price: 75,
    photo: require("./../../assets/images/ring2.jpg"),
    isFavourite: false,
  },
  {
    id: 3,
    title: "s925 Sterling Silver Chinese Double Happiness Pendant Necklace",
    category: Category.Necklace,
    description:
      "Traditional double happiness symbol pendant in polished s925 silver, a timeless blessing for love and harmony.",
    price: 68,
    photo: require("./../../assets/images/necklace1.jpg"),
    isFavourite: false,
  },
  {
    id: 4,
    title:
      "Retro s925 Sterling Silver Gilded Enamel Butterfly Pendant Necklace",
    category: Category.Necklace,
    description:
      "Gold-gilded butterfly pendant with hand-painted cloisonné enamel in vibrant colours, blending Qing dynasty craft with modern elegance.",
    price: 120,
    photo: require("./../../assets/images/necklace2.jpg"),
    isFavourite: false,
  },
  {
    id: 5,
    title: "Classic Beads Bracelet 4mm Sterling Silver",
    category: Category.Bracelet,
    description:
      "Minimalist 4mm sterling silver beads strung on elastic cord, smooth and comfortable for everyday wear.",
    price: 45,
    photo: require("./../../assets/images/bracelet1.jpg"),
    isFavourite: false,
  },
  {
    id: 6,
    title: "TaoYao Retro South Red Agate Bracelet",
    category: Category.Bracelet,
    description:
      "Natural south red agate beads paired with silver accents, believed to bring warmth, vitality, and protection in Chinese folklore.",
    price: 98,
    photo: require("./../../assets/images/bracelet2.jpg"),
    isFavourite: false,
  },
  {
    id: 7,
    title: "Retro s925 Sterling Silver Lotus Pod Bell Earrings",
    category: Category.Earring,
    description:
      "Delicate lotus pod design with tiny jingling bells, representing purity and new beginnings in Buddhist symbolism.",
    price: 56,
    photo: require("./../../assets/images/earring1.jpg"),
    isFavourite: false,
  },
  {
    id: 8,
    title: "Freshwater Pearl Stud Earrings S925 Sterling Silver",
    category: Category.Earring,
    description:
      "Natural freshwater pearls set in minimalist s925 silver studs, elegant and versatile for any occasion.",
    price: 38,
    photo: require("./../../assets/images/earring2.jpg"),
    isFavourite: false,
  },
];

export default jewelleryData;
