import { Pressable, StyleSheet, Text } from "react-native";

export type ViewMode = "list" | "card";

/**
 * Props for ViewToggle component.
 */
interface ViewToggleProps {
  viewMode: ViewMode;
  onToggle: (mode: ViewMode) => void;
}

/**
 * Toggle between list and card view modes.
 */
export default function ViewToggle(props: ViewToggleProps) {
  const isCard = props.viewMode === "card";
  return (
    <Pressable
      onPress={() => props.onToggle(isCard ? "list" : "card")}
      style={styles.button}
    >
      <Text style={styles.icon}>{isCard ? "☰" : "▦"}</Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  button: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: "#f0e6d3",
  },
  icon: {
    fontSize: 18,
    color: "#a67c28",
  },
});
