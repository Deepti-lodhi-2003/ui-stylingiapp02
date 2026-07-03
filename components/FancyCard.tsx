import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function FancyCard() {
  return (
    <View>
      <Text style={styles.headingText}>Trending Places</Text>

      <View style={[styles.card, styles.cardEvelated]}>
        <Image 
        source={{
            uri:'https://i.pinimg.com/736x/c4/ae/93/c4ae9343c3d017bf10262ed0a5191c26.jpg'
        }}
        style={styles.cardImage}
        />
        <View style={styles.cardBody}>
            <Text style={styles.cardTitle}>Hawa Mahal</Text>
            <Text style={styles.cardLabel}>Pink City, Jaipur</Text>
            <Text style={styles.cardDiscription}>
                Wander through the Pink City and immerse
                yourself in its royal history, culture,
                and architectural wonders.
            </Text>
            <Text style={styles.cardFooter}>12 mins away</Text>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
    headingText:{
        fontSize:20,
        fontWeight:'bold',
        paddingHorizontal:8
    },
    card:{
       width:418,
       height:370,
       borderRadius:6,
       marginVertical:12,
       marginHorizontal:16,
    },
    cardEvelated:{
       backgroundColor:'#CAD5E2',
       elevation:3,
       shadowOffset:{
        width:1,
        height:1
       }
    },
    cardImage:{
        height:210,
        marginBottom:8,
        borderTopLeftRadius:6,
        borderTopRightRadius:6,
    },
    cardBody:{
        flex:1,
        flexGrow:1,
        paddingHorizontal:12,
    },
    cardTitle:{
        fontSize:18,
        fontWeight:"bold",
        marginBottom:4
    },
    cardLabel:{
        fontSize:15,
        marginBottom:6
    },
    cardDiscription:{
        fontSize:13,
        marginBottom:12,
        marginTop:6,
        flexShrink:1,
        color:'#697565'
    },
    cardFooter:{},
})