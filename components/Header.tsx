import { View ,Text, StyleSheet} from "react-native";

/**
 * Displays Header.
 */
export default function Header(){
    return(
        <View style={styles.container}>
            <Text style={styles.logo}>Yue</Text>
            <Text style={styles.title}>Jewellery</Text>
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo:{
    backgroundColor: "orange",
    borderRadius:10,
    padding:10,
    fontSize:30
  },
  title: {
    fontSize:24
  }
});