import { FlatList,StyleSheet } from "react-native";

import ItemCard from "./ItemCard";
import { JewelleryItem } from "../types/jewelleryItem";

/**
 * Props for CardView component.
 */
interface CardViewProps {
    data: JewelleryItem[];
}

/**
 * CardView
 * Displays jewellery items in a card grid layout.
 */
export default function CardView(props: CardViewProps){
    const data = props.data;

    return(
        <FlatList
           data={data}
           keyExtractor={(item) => item.id.toString()}
           numColumns={2}
           contentContainerStyle={styles.container}
           renderItem={({item}) =>( <ItemCard item={item} />)}            
        />      
    )
}

const styles = StyleSheet.create({
    container:{
         paddingHorizontal: 12,
    }
})
