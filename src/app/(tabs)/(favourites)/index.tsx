import { useAuth } from "@/src/contexts/AuthContext";
import { useJewellery } from "@/src/state/JewelleryContext";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import CardView from "../../../components/CardView";
import FilterButton from "../../../components/FilterButton";
import Header from "../../../components/Header";
import ListView from "../../../components/ListView";
import SortButton, { SortOption } from "../../../components/SortButton";
import ViewToggle from "../../../components/ViewToggle";
import { Category } from "../../../types/jewelleryItem";

/**
 * Home screen of the jewellery app.
 *
 * Responsibilities:
 * - Reads jewellery items from JewelleryContext
 * - Filters items by selected category
 * - Sorts items by selected price option
 * - Switches between card and list view modes
 * - Navigates to the create item screen
 */
export default function App() {
  /** Controls whether items are shown as cards or list rows */
  const [viewMode, setViewMode] = useState<"list" | "card">("card");
  /** Stores the currently selected category filter */
  const [selectedCategory, setSelectedCategory] = useState<Category | "all">(
    "all",
  );
  /** Stores the currently selected sorting option */
  const [selectedSort, setSelectedSort] = useState<SortOption>("default");

  const { favourites, loadFavourites } = useJewellery();
  const { user } = useAuth();

  // Load favourites when screen mounts or user changes
  useEffect(() => {
    if (user) {
      loadFavourites(user.id);
    }
  }, [user]);
  /**
   * Filters items by category.
   * If "all" is selected, all items are displayed.
   */
  const filteredItems =
    selectedCategory === "all"
      ? favourites
      : favourites.filter((item) => item.category === selectedCategory);

  /**
   * Sorts filtered items based on the selected sort option.
   * - priceLow: ascending price
   * - priceHigh: descending price
   * - default: original order
   */
  const sortedItems = [...filteredItems].sort((a, b) => {
    if (selectedSort === "priceLow") return a.price - b.price;
    if (selectedSort === "priceHigh") return b.price - a.price;
    return 0;
  });

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        {/* App header */}
        <Header />
        {/* Toolbar for view toggle and sorting */}
        <View style={styles.toolbar}>
          <ViewToggle viewMode={viewMode} onToggle={setViewMode} />
          {/* Search bar in middle */}
          <View style={styles.searchBar}>
            <Ionicons name="search" size={14} color="#aaa" />
            <TextInput
              placeholder="Search..."
              placeholderTextColor="#aaa"
              editable={false}
              style={styles.searchInput}
            />
          </View>
          <SortButton
            selectedSort={selectedSort}
            onSelectSort={setSelectedSort}
          />
        </View>

        {/* Category filter button */}
        <FilterButton
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
        {/* Main content area */}
        <View style={{ flex: 1 }}>
          {viewMode === "card" ? (
            <CardView
              data={sortedItems}
              onPress={(id) => router.push(`/(favourites)/${id}`)}
            />
          ) : (
            <ListView
              data={sortedItems}
              onPress={(id) => router.push(`/(favourites)/${id}`)}
            />
          )}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

/** Styles for the App component */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  toolbar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    zIndex: 10,
    marginVertical: 10,
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginHorizontal: 8,
    height: 34,
  },
  searchInput: {
    flex: 1,
    fontSize: 12,
    color: "#333",
  },
});
