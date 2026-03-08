import { JewelleryContext } from "@/src/context/JewelleryContext";
import { Category } from "@/src/types/jewelleryItem";
import { router, useLocalSearchParams } from "expo-router";
import { useContext, useState } from "react";
import { Button, StyleSheet, TextInput, View } from "react-native";

export default function EditScreen() {
  const { id } = useLocalSearchParams();
  const { items, updateItem } = useContext(JewelleryContext)!;
  const item = items.find((item) => item.id === Number(id));

  const [title, setTitle] = useState(item?.title ?? "");
  const [category, setCategory] = useState(item?.category ?? "");
  const [description, setDescription] = useState(item?.description ?? "");
  const [price, setPrice] = useState(item?.price ?? "");

  const handleSubmit = () => {
    updateItem({
      id: Number(id),
      title,
      category: category as Category,
      price: Number(price),
      description,
      photo: item!.photo,
      isFavourite: item?.isFavourite ?? false,
    });
    router.back();
  };
  return (
    <View>
      <TextInput value={title} onChangeText={setTitle} />
      <TextInput value={category} onChangeText={setCategory} />
      <TextInput value={description} onChangeText={setDescription} />
      <TextInput value={price.toString()} onChangeText={setPrice} />
      <View>
        <Button title="Submit" onPress={handleSubmit} />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({});
