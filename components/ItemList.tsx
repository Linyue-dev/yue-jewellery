import { View, Image, Text, Pressable,StyleSheet } from "react-native";
import { JewelleryItem } from "../types/jewelleryItem";

/**
 * Props for ItemList component.
 */
interface ItemListProp {
    item: JewelleryItem;
    onToggleFavourite: (id: number) => void;
    onDelete: (id: number) => void;
}
/**
 * Displays a jewellery item list.
 */
export default function ItemList(props: ItemListProp){
    const item = props.item;
    const onToggleFavourite = props.onToggleFavourite;
    const onDelete = props.onDelete;
    return(
        <View style={styles.list}>
            <Image
                source={item.photo}
                style={styles.image}
            />
            <View style={styles.info}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.price}>{item.price}</Text>
            </View>
            <View style={styles.action}>
                <Pressable onPress={() => onToggleFavourite(item.id)}>
                    <Text>{item.isFavourite ? "❤️" : "🤍"}</Text>
                </Pressable>
                <Pressable onPress={() => onDelete(item.id)}>
                    <Text>🗑️</Text>
                </Pressable>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    list: {
        flexDirection: "row",
        backgroundColor: "white",
        borderRadius: 12,
        padding: 10,
        marginVertical: 6,
        marginHorizontal: 12,
        alignItems: "center",
        shadowColor: "black",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    image:{
        width: 60,
        height: 60,   
        borderRadius:10, 
    },
    info:{
        flex:1,
        marginLeft:10,
    },
    title:{
        fontSize: 14,
        fontWeight:"500",
        color:"black",
    },
    price:{
        fontSize:12,
        fontWeight:"500",
        color: "orange",
        marginTop:5,
    },
    action:{
        flexDirection:"row",  
        gap: 10,      
    }
})