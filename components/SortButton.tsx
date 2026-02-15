import { useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";

/**
 * Available sorting options for items.
 * - default: original order
 * - priceLow: price low to high
 * - priceHigh: price high to low
 */
export type SortOption = "default" | "priceLow" | "priceHigh";

/**
 * Props for SortButtonsProps component.
 */
interface SortButtonsProps {
  selectedSort: SortOption;
  onSelectSort: (sort: SortOption) => void;
}
/**
 * Sort options displayed in the dropdown.
 */
const sortOptions: { label: string; value: SortOption }[] = [
  { label: "Default", value: "default" },
  { label: "Price ↑", value: "priceLow" },
  { label: "Price ↓", value: "priceHigh" },
];
/**
 * SortButton.
 * Displays sorting options by prcie.
 */
export default function SortButton(props: SortButtonsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const currentLabel = sortOptions.find((o) => o.value === props.selectedSort)?.label || "Sort";

  return (
    <View style={styles.container}>
      <Pressable style={styles.button} onPress={() => setIsOpen(!isOpen)}>
        <Text style={styles.buttonText}>{currentLabel} ▼</Text>
      </Pressable>

      {isOpen && (
        <View style={styles.dropdown}>
          {sortOptions.map((option) => (
            <Pressable
              key={option.value}
              style={[styles.option, props.selectedSort === option.value && styles.activeOption]}
              onPress={() => {
                props.onSelectSort(option.value);
                setIsOpen(false);
              }}
            >
              <Text style={styles.optionText}>{option.label}</Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
    zIndex: 10,
  },
  button: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: "#f0f0f0",
    borderWidth: 1,
    borderColor: "#ddd",
    width:85
  },
  buttonText: {
    fontSize: 11,
    fontWeight: "500",
    color: "#333",
  },
  dropdown: {
    position: "absolute",
    top: 35,
    left: 0,
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 5,
    minWidth: 85,
  },
  option: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  activeOption: {
    backgroundColor: "#f0e6d3",
  },
  optionText: {
    fontSize: 10,
    color: "#666",
  },
});