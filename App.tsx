import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

import Header from './components/Header';
import ListView from './components/ListView';
import { useState } from 'react';
import jewelleryData from './data/jewellery';
 import ViewToggle, { ViewMode } from './components/ViewToggle';
import CardView from './components/CardView';

export default function App() {
  const [items, setItems] = useState(jewelleryData);
  const [viewMode, setViewModel] = useState<ViewMode>(ViewMode.Card);

  const handleToggleFavourite = (id: number) =>{
    setItems(items.map(item =>
      item.id === id? {...item, isFavourite: !item.isFavourite} : item
    ));
  };

  const handleDelete = (id: number) =>{
    setItems(items.filter(item => item.id !== id))
  }

  return (
    <SafeAreaView style={{ flex:1}}>
      <Header />
      <ViewToggle viewMode={viewMode} onToggle={setViewModel}/>
      {viewMode === "card" ? 
        (
            <CardView 
            data={items} 
            onToggleFavourite={handleToggleFavourite} 
            onDelete={handleDelete}
            />
        ) : (
            <ListView 
            data={items} 
            onToggleFavourite={handleToggleFavourite} 
            onDelete={handleDelete}
            />
      )}
    </SafeAreaView>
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
