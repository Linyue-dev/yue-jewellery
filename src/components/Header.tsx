import { router } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useAuth } from "../contexts/AuthContext";
interface HeaderProps {
  onPressCreate?: () => void;
}

export default function Header({ onPressCreate }: HeaderProps) {
  const { isAdmin } = useAuth();

  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <Image
          source={require("../../assets/images/logo.jpg")}
          style={styles.logo}
        />
        <Text style={styles.title}>Yue Jewellery</Text>
      </View>
      {isAdmin && (
        <Pressable style={styles.addButton} onPress={onPressCreate}>
          <Text
            onPress={() => router.push("/(tabs)/(home)/create")}
            style={styles.addButtonText}
          >
            +
          </Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingVertical: 12,
    backgroundColor: "#C9A96E",
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 10,
    marginRight: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    color: "#2D2D2D",
    letterSpacing: 1,
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#C9A96E",
    alignItems: "center",
    justifyContent: "center",
  },
  addButtonText: {
    fontSize: 24,
    color: "white",
    fontWeight: "300",
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
  },
});
