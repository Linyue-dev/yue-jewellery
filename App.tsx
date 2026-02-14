import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import Header from './components/Header';
import { useState } from 'react';
import jewelleryData from './data/jewellery';
import CardView from './components/CardView';

export default function App() {
  const [items, setItems] = useState(jewelleryData);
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
        <CardView 
        data={items} 
        onToggleFavourite={handleToggleFavourite} 
        onDelete={handleDelete}
        />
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
