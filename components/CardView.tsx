import { FlatList,StyleSheet } from "react-native";
import { JewelleryItem } from "../types/jewelleryItem";
import ItemCard from "./ItemCard";

interface ListViewProps {
    data: JewelleryItem[];
    onToggleFavourite: (id: number) => void;
    onDelete: (id: number) => void;
}

export default function(props: ListViewProps){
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
