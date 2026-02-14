import { Pressable, View ,Text, StyleSheet} from "react-native";

export enum ViewMode {
  List = "list",
  Card = "card",
}
interface ViewToggleProps {
    viewMode: ViewMode;
    onToggle: (mode: ViewMode) => void;
}

export default function(props: ViewToggleProps){
    return(
        <View style={styles.container}>
            <Pressable onPress={() => props.onToggle(ViewMode.List)}>
                <Text>☰</Text>
            </Pressable>
            <Pressable onPress={() => props.onToggle(ViewMode.Card)}>
                <Text>▦</Text>
            </Pressable>        
        </View>
    );
}

const styles = StyleSheet.create({
    container:{
        flexDirection: "row",
        borderRadius: 8,
        borderWidth: 1,
    },
})