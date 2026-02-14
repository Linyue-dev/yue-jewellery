import { FlatList, StyleSheet,Text ,View} from "react-native";
import { JewelleryItem } from "../types/jewelleryItem";
import ItemList from "./ItemList";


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
           style={{ flex: 1 }}
           data={data}
           keyExtractor={(item) => item.id.toString()}
           contentContainerStyle={styles.container}
           renderItem={({item}) =>(
            <ItemList 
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
