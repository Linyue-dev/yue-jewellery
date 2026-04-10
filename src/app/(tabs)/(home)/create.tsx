import { Category, JewelleryItem } from "@/src/types/jewelleryItem";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { useState } from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";
import { useJewellery } from "../../../state/JewelleryContext";

/**
 * Screen used to create a new jewellery item.
 *
 * This component allows the user to:
 * - Enter jewellery details (title, category, description, price)
 * - Pick an image from the device gallery
 * - Submit the item to the JewelleryContext store
 */
export default function CreateScreen() {
  /** Access the addItem function from the Jewellery context */
  const { addItem } = useJewellery();

  /**
   * Opens the device image library and lets the user pick an image.
   * If an image is selected, its URI is stored in the component state.
   */
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setPhotoUrl(result.assets[0].uri);
    }
  };

  /**
   * Handles form submission.
   * Creates a new JewelleryItem object and adds it to the global context.
   * After adding the item, the screen navigates back to the previous page.
   */
  const handleSubmit = () => {
    const newItem: Omit<JewelleryItem, "id"> = {
      title,
      category: category as Category,
      price: Number(price),
      description,
      photo: photoUrl || "",
      isFavourite: false,
    };

    addItem(newItem);
    router.back();
  };

  return (
    <View style={styles.container}>
      {/* Title input */}
      <Text style={styles.label}>Title</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter title.."
        onChangeText={setTitle}
        value={title}
      />

      {/* Category input */}
      <Text style={styles.label}>Category</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter category..."
        onChangeText={setCategory}
        value={category}
      />

      {/* Description input */}
      <Text style={styles.label}>Description</Text>
      <TextInput
        style={[styles.input, styles.multiline]}
        placeholder="Enter description..."
        onChangeText={setDescription}
        value={description}
        multiline
      />

      {/* Price input */}
      <Text style={styles.label}>Price</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter price..."
        onChangeText={setPrice}
        value={price}
        keyboardType="numeric"
      />

      {/* Image URL input */}
      <Text style={styles.label}>Image URL</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter image URL..."
        onChangeText={setPhotoUrl}
        value={photoUrl}
      />
      
      <Text style={{ textAlign: 'center', color: '#999', marginVertical: 8 }}>— or —</Text>
      
      {/* Button to open image picker */}
      <Pressable style={styles.imageButton} onPress={pickImage}>
        <Ionicons name="image-outline" size={18} color="#a67c28" />
        <Text style={styles.imageButtonText}>Pick Image</Text>
      </Pressable>

      {/* Preview selected image */}
      {photoUrl ? (
        <Image source={{ uri: photoUrl }} style={{ width: 100, height: 100 }} />
      ) : null}

      {/* Submit button */}
      <Pressable style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Save</Text>
      </Pressable>
    </View>
  );
}
/**
 * Styles for the CreateScreen component.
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
  imageButton: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#C9A96E",
    borderRadius: 10,
    padding: 10,
    marginTop: 12,
    gap: 8,
  },
  imageButtonText: {
    color: "#a67c28",
    fontSize: 14,
    fontWeight: "500",
  },
  preview: {
    width: 100,
    height: 100,
    borderRadius: 10,
    marginTop: 8,
  },
});
