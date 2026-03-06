import { Category, JewelleryItem } from "@/src/types/jewelleryItem";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { useContext, useState } from "react";
import {
  Button,
  Image,
  ImageSourcePropType,
  TextInput,
  View,
} from "react-native";
import { JewelleryContext } from "./../../../context/JewelleryContext";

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
  const { addItem } = useContext(JewelleryContext)!;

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
    const newItem: JewelleryItem = {
      id: Date.now(),
      title,
      category: category as Category,
      price: Number(price),
      description,
      /** Use selected image or fallback to a default image */
      photo: photoUrl
        ? ({ uri: photoUrl } as ImageSourcePropType)
        : require("./../../../../assets/images/bracelet3.jpg"),
      isFavourite: false,
    };

    addItem(newItem);
    router.back();
  };

  return (
    <View>
      {/* Title input */}
      <TextInput placeholder="title" onChangeText={setTitle} value={title} />
      {/* Category input */}
      <TextInput
        placeholder="category"
        onChangeText={setCategory}
        value={category}
      />
      {/* Description input */}
      <TextInput
        placeholder="description"
        onChangeText={setDescription}
        value={description}
      />
      {/* Price input */}
      <TextInput placeholder="price" onChangeText={setPrice} value={price} />
      {/* Button to open image picker */}
      <Button title="Pick Image" onPress={pickImage} />;
      {/* Preview selected image */}
      {photoUrl ? (
        <Image source={{ uri: photoUrl }} style={{ width: 100, height: 100 }} />
      ) : null}
      {/* Submit button */}
      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
}
