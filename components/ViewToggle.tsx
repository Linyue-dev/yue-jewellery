import { Pressable, View,Text, StyleSheet} from "react-native";

export type ViewMode = "list" | "card";

/**
 * Props for ViewToggle component.
 */
interface ViewToggleProps {
    viewMode: ViewMode;
    onToggle: (mode: ViewMode) => void;
}

/**
 * Toggle between list and card view modes.
 */
export default function ViewToggle(props: ViewToggleProps){
    return(
        <View style={styles.container}>
            <Pressable 
                onPress={() => props.onToggle("list")}            
                style={[
                    styles.button,
                    props.viewMode === "list" ? styles.activeButton : null
                ]}
            >
                <Text style={styles.icon}>☰</Text>
            </Pressable>

            <Pressable 
                onPress={() => props.onToggle("card")}
                style={[
                    styles.button,
                    props.viewMode === "card" ? styles.activeButton : null
                ]}                
            >
                <Text style={styles.icon}>▦</Text>
            </Pressable>        
        </View>
    );
}

const styles = StyleSheet.create({
    container:{
        flexDirection: "row",
        borderRadius: 8,
        borderColor: "#ddd",
    },
    button:{
        paddingVertical: 4,
        paddingHorizontal: 10,
    },
    activeButton: {
        backgroundColor: "#f0e6d3",
    },
    icon: {
        fontSize: 18,
        color: "#888",
    },
    activeIcon: {
        color: "#a67c28",
    },
})