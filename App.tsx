import { StyleSheet, Text, View,} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Header from './components/Header';
import ListView from './components/ListView';
import { useState } from 'react';
import jewelleryData from './data/jewellery';
 import ViewToggle  from './components/ViewToggle';
import CardView from './components/CardView';
import FilterButtons from './components/FilterButton';
import { Category } from './types/jewelleryItem';
import SortButtons, { SortOption } from './components/SortButton';

export default function App() {
  const items = jewelleryData;
  const [viewMode, setViewMode] = useState<"list" | "card">("card");
  const [selectedCategory, setSelectedCategory] = useState<Category | "all">("all");
  const [selectedSort, setSelectedSort] = useState<SortOption>("default");
  const filteredItems =  selectedCategory === "all" 
    ? items
    : items.filter(item => item.category === selectedCategory);
  const sortedItems = [...filteredItems].sort((a, b) => {
  if (selectedSort === "priceLow") return a.price - b.price;
  if (selectedSort === "priceHigh") return b.price - a.price;
  return 0;
});
  return (
    <SafeAreaProvider>    
      <SafeAreaView style={{ flex:1}}>
        <Header />
        <View style={{flexDirection : "row",alignItems: "center", justifyContent: "space-between", paddingHorizontal: 12, zIndex: 10}}>
          <ViewToggle viewMode={viewMode} onToggle={setViewMode}/>
          <SortButtons selectedSort={selectedSort} onSelectSort={setSelectedSort} />
        </View>       
        <FilterButtons
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
        {viewMode === "card" ? 
          ( <CardView data={sortedItems} />)          
           : ( <ListView data={sortedItems} /> )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
