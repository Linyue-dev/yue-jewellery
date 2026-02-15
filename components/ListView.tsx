import { FlatList, StyleSheet,Text ,View} from "react-native";
import { JewelleryItem } from "../types/jewelleryItem";
import ItemList from "./ItemList";

/**
 * Props for ListView component.
 */
interface ListViewProps {
    data: JewelleryItem[];
}
/**
 * ListView
 * Displays jewellery items in a vertical list layout.
 */
export default function ListView(props: ListViewProps){
    const data = props.data;

    return(
        <FlatList
           style={{ flex: 1 }}
           data={data}
           keyExtractor={(item) => item.id.toString()}
           contentContainerStyle={styles.container}
           renderItem={({item}) =>(
            <ItemList item={item}/> )}
        />      
    )
}

const styles = StyleSheet.create({
    container:{
        padding: 6,
    }
})
