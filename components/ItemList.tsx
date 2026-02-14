import { View, Image, Text, Pressable,StyleSheet } from "react-native";
import { JewelleryItem } from "../types/jewelleryItem";


interface ItemListProp {
    item: JewelleryItem;
    onToggleFavourite: (id: number) => void;
    onDelete: (id: number) => void;
}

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
        fontSize:14,
        color: "orange",
        marginTop:5,
    },
    action:{
        flexDirection:"row",        
    }
})