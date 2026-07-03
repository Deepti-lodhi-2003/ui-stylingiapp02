import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function FlatCards() {
  return (
    <View>
      <Text style={styles.headingText}>Flat Cards</Text>

      <View style={styles.container}>

        <View style={[styles.cards, styles.cardOne]}>
            <Text>Red</Text>
        </View>

        <View style={[styles.cards, styles.cardTwo]}>
            <Text>Green</Text>
        </View>

        <View style={[styles.cards, styles.cardThree]}>
            <Text>Blue</Text>
        </View>

        <View style={[styles.cards, styles.cardFour]}>
            <Text>Pink</Text>
        </View>

      </View>

    </View>
  )
}

const styles = StyleSheet.create({
    headingText:{
       fontSize:20,
       paddingHorizontal:8,
       fontWeight:"bold",
    },
    container:{
        flex:1,
        flexDirection:"row",
        padding:8
    },
    cards:{
        width:100, 
        height:100,
        borderRadius:4,
        margin:8,
        flex:1,
        justifyContent:'center',
        alignItems:'center'
    },
    cardOne:{
        backgroundColor:'#EF5354'
    },
    cardTwo:{
        backgroundColor:'#50DBB4'
    },
    cardThree:{
        backgroundColor:'#5DA4FA'
    },
    cardFour:{
        backgroundColor:'#CAD'
    },
})