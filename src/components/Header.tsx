import { View ,Text, StyleSheet} from "react-native";

/**
 * Displays Header.
 */
export default function Header(){
    return(
        <View style={styles.container}>
          <View style={styles.logo}>
            <Text style={styles.logoText} >Yue</Text>
          </View>            
            <Text style={styles.title}>Jewellery</Text>
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom:10
  },
  logo:{
    backgroundColor: "#f5c542",
    borderRadius:10,
    padding:10,
    fontSize:30,
    marginRight:10,    
  },
  logoText:{
    fontSize:20,
    fontWeight: "800",
    color: "white",    
  },
  title: {
    fontSize:24,
    fontWeight:"500"
  }
});