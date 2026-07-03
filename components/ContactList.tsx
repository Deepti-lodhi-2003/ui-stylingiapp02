import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function ContactList() {

    const contacts = [
        {
            uid: 1,
            name: "Hitesh",
            status: "Just an extraordinary teacher",
            imageUrl: "https://avatars.githubusercontent.com/u/11613311?v=4",
        },
        {
            uid: 2,
            name: "Piyush",
            status: "Full Stack Developer",
            imageUrl: "https://randomuser.me/api/portraits/men/1.jpg",
        },
        {
            uid: 3,
            name: "Anjali",
            status: "Frontend Developer",
            imageUrl: "https://randomuser.me/api/portraits/women/2.jpg",
        },
        {
            uid: 4,
            name: "Rahul",
            status: "React Native Enthusiast",
            imageUrl: "https://randomuser.me/api/portraits/men/3.jpg",
        },
        {
            uid: 5,
            name: "Priya",
            status: "UI/UX Designer",
            imageUrl: "https://randomuser.me/api/portraits/women/4.jpg",
        },
    ]

    return (
        <View>
            <Text style={styles.headingText}>ContactList</Text>

            <ScrollView style={styles.container} scrollEnabled={false}>

                {contacts.map(({ uid, name, status, imageUrl }) => (

                    <View key={uid} style={styles.userCard}>

                        <Image
                            source={{ uri: imageUrl }}
                            style={styles.userImage}
                        />

                        <View>
                            <Text style={styles.userName}>{name}</Text>
                            <Text style={styles.userStatus}>{status}</Text>
                        </View>

                    </View>
                ))}
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    headingText: {
        fontSize: 20,
        paddingHorizontal: 8,
        fontWeight: "bold",
    },
    container: {
        paddingHorizontal: 16,
        marginBottom:9
    },
    userCard: {
        flex: 1,
        flexDirection: "row",
        alignItems:"center",
        marginBottom:7,
        backgroundColor:"#BA6A4C",
        padding:8,
        borderRadius:10
    },
    userImage: {
        width: 60,
        height: 60,
        borderRadius: 60 / 2,
        marginRight:15,
    },
    userName: {
        fontSize:16,
        fontWeight:"600",
        color:"#fff"
    },
    userStatus: {
        fontSize:13,
        color:"#fff" 
    },
})