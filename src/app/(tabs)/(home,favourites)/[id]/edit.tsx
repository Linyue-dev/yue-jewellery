import { JewelleryContext } from "@/src/context/JewelleryContext";
import { Category } from "@/src/types/jewelleryItem";
import { router, useLocalSearchParams } from "expo-router";
import { useContext, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
/**
 * Screen for editing an existing jewellery item.
 *
 * This screen reads the item ID from the route params,
 * finds the matching item from context, pre-fills the form,
 * and updates the item when the user submits the form.
 */
export default function EditScreen() {
  const { id } = useLocalSearchParams();
  const { items, updateItem } = useContext(JewelleryContext)!;
  const item = items.find((item) => item.id === Number(id));

  const [title, setTitle] = useState(item?.title ?? "");
  const [category, setCategory] = useState(item?.category ?? "");
  const [description, setDescription] = useState(item?.description ?? "");
  const [price, setPrice] = useState(item?.price ?? "");

  /**
   * Handles form submission.
   *
   * Updates the selected jewellery item with the edited values
   * and navigates back to the previous screen.
   */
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
    <View style={styles.container}>
      {/* Title input */}
      <Text style={styles.label}>Title</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} />
      {/* Category input */}
      <Text style={styles.label}>Category</Text>
      <TextInput
        style={styles.input}
        value={category}
        onChangeText={setCategory}
      />

      {/* Description input */}
      <Text style={styles.label}>Description</Text>
      <TextInput
        style={[styles.input, styles.multiline]}
        value={description}
        onChangeText={setDescription}
        multiline
      />
      {/* Price input */}
      <Text style={styles.label}>Price</Text>
      <TextInput
        style={styles.input}
        value={price.toString()}
        onChangeText={setPrice}
        keyboardType="numeric"
      />
      {/* Submit button */}
      <Pressable style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Save</Text>
      </Pressable>
    </View>
  );
}
/**
 * Styles for the EditScreen component.
 */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#a67c28",
    marginBottom: 4,
    marginTop: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    color: "#2D2D2D",
    backgroundColor: "#fafafa",
  },
  multiline: {
    height: 80,
    textAlignVertical: "top",
  },
  button: {
    backgroundColor: "#C9A96E",
    borderRadius: 10,
    padding: 12,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});
