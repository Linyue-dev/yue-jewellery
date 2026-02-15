import { ScrollView, Pressable, Text, StyleSheet } from "react-native";
import { Category } from "../types/jewelleryItem";

/**
 * Category filter type.
 * "all" shows all items.
 */
export type CategoryFilter = Category | "all";

/**
 * Props for FilterButtons component.
 */
interface FilterButtonsProps {
  selectedCategory: CategoryFilter;
  onSelectCategory: (category: CategoryFilter) => void;
}

/**
 * Available categories for filtering items.
 * Includes "all" to display every item.
 */
const categories: CategoryFilter[] = [
  "all",
  Category.Ring,
  Category.Necklace,
  Category.Bracelet,
  Category.Earring,
];

/**
 * FilterButton
 * Displays horizontal buttons for selecting item categories.
 */
export default function FilterButton(props: FilterButtonsProps) {
  return (
    <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}
        style={styles.container}
    >
      {categories.map(category => (
        <Pressable
          key={category}
          onPress={() => props.onSelectCategory(category)}
          style={[
            styles.chip,
            props.selectedCategory === category && styles.activeButton,
          ]}
        >
          <Text
            style={[
              styles.chipText,
              props.selectedCategory === category && styles.activeButton,
            ]}
          >
            {category}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexGrow: 0
  },
  chip: {
    paddingHorizontal: 18,
    paddingVertical: 4,
    borderRadius: 20,
    backgroundColor: "#f0f0f0",
    marginRight: 4,
  },
  activeButton: {
    backgroundColor: "#f0e6d3",
    borderColor: "#a67c28",
  },
  chipText: {
    fontSize: 12,
    color: "#666",
    fontWeight: "500",
  },
  activeChipText: {
    color: "#a67c28",
    fontWeight: "500",
  },
});