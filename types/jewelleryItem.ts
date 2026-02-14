import { ImageSourcePropType } from "react-native";

export enum Category {
  Ring = "ring",
  Necklace = "necklace",
  Bracelet = "bracelet",
  Earring = "earring",
}

export interface JewelleryItem {
  id: number;
  title: string;
  category: Category;
  description: string;
  price: number;
  photo: ImageSourcePropType;
  isFavourite: boolean;
}
