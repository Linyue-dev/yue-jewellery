import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import CardView from "../../../components/CardView";
import FilterButton from "../../../components/FilterButton";
import Header from "../../../components/Header";
import ListView from "../../../components/ListView";
import SortButton, { SortOption } from "../../../components/SortButton";
import ViewToggle from "../../../components/ViewToggle";
import jewelleryData from "../../../data/jewellery";
import { Category } from "../../../types/jewelleryItem";

export default function App() {
  const items = jewelleryData;
  const [viewMode, setViewMode] = useState<"list" | "card">("card");
  const [selectedCategory, setSelectedCategory] = useState<Category | "all">(
    "all",
  );
  const [selectedSort, setSelectedSort] = useState<SortOption>("default");
  const filteredItems =
    selectedCategory === "all"
      ? items
      : items.filter((item) => item.category === selectedCategory);
  const sortedItems = [...filteredItems].sort((a, b) => {
    if (selectedSort === "priceLow") return a.price - b.price;
    if (selectedSort === "priceHigh") return b.price - a.price;
    return 0;
  });
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Header />
        <View style={styles.toolbar}>
          <ViewToggle viewMode={viewMode} onToggle={setViewMode} />
          <SortButton
            selectedSort={selectedSort}
            onSelectSort={setSelectedSort}
          />
        </View>
        <FilterButton
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
        <View style={{ flex: 1 }}>
          {viewMode === "card" ? (
            <CardView data={sortedItems} />
          ) : (
            <ListView data={sortedItems} />
          )}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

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
    marginBottom: 8,
  },
});
