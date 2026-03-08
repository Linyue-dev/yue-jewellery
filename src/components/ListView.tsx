import { FlatList, StyleSheet } from "react-native";
import { JewelleryItem } from "../types/jewelleryItem";
import ItemList from "./ItemList";

/**
 * Props for ListView component.
 */
interface ListViewProps {
  data: JewelleryItem[];
  onPress: (id: number) => void;
}
/**
 * ListView
 * Displays jewellery items in a vertical list layout.
 */
export default function ListView(props: ListViewProps) {
  const { data, onPress } = props;
  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.container}
      renderItem={({ item }) => (
        <ItemList item={item} onPress={() => onPress(item.id)} />
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
    flex: 1,
  },
});
