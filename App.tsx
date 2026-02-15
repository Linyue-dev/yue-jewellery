import { StatusBar } from 'expo-status-bar';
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

export default function App() {
  const [items, setItems] = useState(jewelleryData);
  const [viewMode, setViewMode] = useState<"list" | "card">("card");
  const [selectedCategory, setSelectedCategory] = useState<Category | "all">("all")
  const handleToggleFavourite = (id: number) =>{
    setItems(items.map(item =>
      item.id === id? {...item, isFavourite: !item.isFavourite} : item
    ));
  };

  const handleDelete = (id: number) =>{
    setItems(items.filter(item => item.id !== id))
  }

  const filteredItems =  selectedCategory === "all" 
    ? items
    : items.filter(item => item.category === selectedCategory);
  return (
    <SafeAreaProvider>    
      <SafeAreaView style={{ flex:1}}>
        <Header />
        <ViewToggle viewMode={viewMode} onToggle={setViewMode}/>
        <FilterButtons
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
        {viewMode === "card" ? 
          (
              <CardView 
              data={filteredItems} 
              onToggleFavourite={handleToggleFavourite} 
              onDelete={handleDelete}
              />
          ) : (
              <ListView 
              data={filteredItems} 
              onToggleFavourite={handleToggleFavourite} 
              onDelete={handleDelete}
              />
        )}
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
