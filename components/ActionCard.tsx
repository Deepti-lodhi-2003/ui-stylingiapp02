import { Image, Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

export default function ActionCard() {

    function openWebsite(websiteLink: string) {
        Linking.openURL(websiteLink)
    }

    return (
        <View>
            <Text style={styles.headingText}>Blog Card</Text>

            <View style={[styles.card, styles.elevatedCard]}>

                <View style={styles.headingContainer}>
                    <Text style={styles.headerText}>What's new in JavaScript 21 - ES12</Text>
                </View>

                <Image
                    source={{
                        uri: "https://i.pinimg.com/1200x/52/8a/75/528a75a8024483960594bdbc43778192.jpg"
                    }}
                    style={styles.cardImage}
                />

                <View style={styles.bodyContainer}>
                    <Text numberOfLines={3}>
                        JavaScript is the backbone of modern web development,
                        allowing developers to build interactive and dynamic applications.
                        From basic scripting to advanced concepts like APIs, asynchronous
                        programming, and modern ES6 features, JavaScript plays a crucial
                        role in creating responsive and engaging user experiences across
                        web and mobile platforms.
                    </Text>
                </View>

                <View style={styles.footerContainer}>
                    <TouchableOpacity onPress={ () => openWebsite('https://manishjohar17.medium.com/whats-new-in-javascript-21-es12-b49ee10a9ad9')} >
                        <Text style={styles.socialLinks}>Read More</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={ () => openWebsite('https://manishjohar17.medium.com/whats-new-in-javascript-21-es12-b49ee10a9ad9')} >
                        <Text style={styles.socialLinks}>Follow Me</Text>
                    </TouchableOpacity>
                </View>

            </View>

        </View>
    )
}

const styles = StyleSheet.create({
    headingText: {
        fontSize:20,
        fontWeight:'bold',
        paddingHorizontal:8
    },
    card: {
        width:418,
        height:390,
        borderRadius:6,
        marginHorizontal:16,
        marginVertical:12,
    },
    elevatedCard: {
        backgroundColor:"#F4CEFF",
        elevation:4,
        shadowOffset:{
            width:1, 
            height:1
        },
        shadowColor:"#333",
        shadowOpacity:0.4,
        shadowRadius:2
    },
    headingContainer: {
        height:40,
        flexDirection:"row",
        justifyContent:"center",
        alignItems:"center",
    },
    headerText: {
        fontSize:16,
        fontWeight:600
    },
    cardImage: {
        height: 210
    },
    bodyContainer: {
        padding:10
    },
    footerContainer:{
        padding:8,
        flexDirection:"row",
        justifyContent:"space-evenly",
        alignItems:"center"
    },
    socialLinks:{
        fontSize:16,
        paddingHorizontal:20,
        paddingVertical:6,
        backgroundColor:"#fff",
        borderRadius:6,
        marginTop:5
    }
})