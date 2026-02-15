import { FlatList,StyleSheet } from "react-native";
import { JewelleryItem } from "../types/jewelleryItem";
import ItemCard from "./ItemCard";

/**
 * Props for CardView component.
 */
interface CardViewProps {
    data: JewelleryItem[];
    onToggleFavourite: (id: number) => void;
    onDelete: (id: number) => void;
}

/**
 * CardView
 * Displays jewellery items in a card grid layout.
 */
export default function CardView(props: CardViewProps){
    const data = props.data;
    const onToggleFavourite = props.onToggleFavourite;
    const onDelete = props.onDelete;

    return(
        <FlatList
           data={data}
           keyExtractor={(item) => item.id.toString()}
           numColumns={2}
           contentContainerStyle={styles.container}
           renderItem={({item}) =>(
            <ItemCard 
                item={item}
                onToggleFavourite={onToggleFavourite}
                onDelete={onDelete}
            />
           )}
        />      
    )
}

const styles = StyleSheet.create({
    container:{
        padding: 6,
    }
})
