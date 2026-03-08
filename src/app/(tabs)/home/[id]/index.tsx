import { JewelleryContext } from "@/src/context/JewelleryContext";
import { router, useLocalSearchParams } from "expo-router";
import { useContext } from "react";
import { Button, Image, StyleSheet, Text, View } from "react-native";

export default function ProductionDetailScreen() {
  const { id } = useLocalSearchParams();
  const { items } = useContext(JewelleryContext)!;
  const item = items.find((item) => item.id === Number(id));

  const handleUpdate = () => {
    router.push(`/home/${id}/edit`);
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
        <Button title="Edelete" />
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
