import { JewelleryContext } from "@/src/context/JewelleryContext";
import { router, useLocalSearchParams } from "expo-router";
import { useContext } from "react";
import { Alert, Button, Image, StyleSheet, Text, View } from "react-native";

export default function ProductionDetailScreen() {
  const { id } = useLocalSearchParams();
  const { items, deleteItem, toggleFavourite } = useContext(JewelleryContext)!;
  const item = items.find((item) => item.id === Number(id));

  const handleUpdate = () => {
    router.push(`/(home)/${id}/edit`);
  };
  const handleDelete = () => {
    Alert.alert("Delete Item", "Are you sure?", [
      { text: "Cancel" },
      {
        text: "Confirm",
        onPress: () => {
          deleteItem(Number(id));
          router.back();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Image source={item?.photo} style={styles.image} />
      <View>
        <View>
          <Text>{item?.title}</Text>
        </View>
        <Text>{item?.category}</Text>
        <Text>{item?.description}</Text>
        <Text>${item?.price}</Text>
      </View>
      <View>
        <Button title="Edit" onPress={handleUpdate} />
        <Button title="Delete" onPress={handleDelete} />
        <Button
          title={
            item?.isFavourite ? "Remove from Favourites" : "Add to Favourites"
          }
          onPress={() => toggleFavourite(Number(id))}
        />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  image: {
    width: "100%",
    height: 400,
  },
});
