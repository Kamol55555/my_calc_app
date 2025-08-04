import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import AntDesign from '@expo/vector-icons/AntDesign';

const index = () => {
    const [num, setnum] = useState(0)


    const btns = [
        'C', 'M+', '<<', '/',
        '7', '8', '9', '*',
        '4', '5', '6', '-',
        '1', '2', '3', '+',
        '0', '00', '.', '='
    ]

    const [memory, setmemory] = useState([])

    return (
        <View style={styles.container}>
            <View style={{ backgroundColor: 'white', padding: 10, borderRadius: 10, flex: 1, width: '100%' }}>
                <View style={styles.calc_screen}>
                    <Text style={{ color: 'white', fontSize: 36, fontWeight: 'bold' }}>{num}</Text>
                </View>
                <View style={{ display: 'flex', flexDirection: 'row', backgroundColor: 'black', borderRadius: 10, marginTop: 10, flexWrap: 'wrap', padding: 10, justifyContent: 'space-between' }}>
                    {
                        btns.map((item, index) => {


                            if (item === 'C') {
                                return (
                                    <Pressable onPress={() => setnum(0)} style={[styles.cslc_btn, { backgroundColor: 'red' }]}>
                                        <AntDesign name="delete" size={24} color="white" />
                                    </Pressable>
                                )
                            } else if (item === '-' || item === '+' || item === '/' || item === '*') {
                                return (
                                    <Pressable onPress={() => setnum(prev => prev === 0 ? item : prev + item)} style={[styles.cslc_btn, { backgroundColor: '#53EAFD' }]}>
                                        <Text style={{ color: 'black', fontSize: 20, fontWeight: 'bold' }}>{item}</Text>
                                    </Pressable>
                                )
                            }
                            else if (item === '=') {
                                return (
                                    <Pressable onPress={() => setnum(eval(num))} style={[styles.cslc_btn, { backgroundColor: '#1E2939' }]}>
                                        <Text style={{ color: 'white', fontSize: 20, fontWeight: 'bold' }}>{item}</Text>
                                    </Pressable>
                                )
                            }
                            else if (item === '<<') {
                                return (
                                    <Pressable onPress={() => setnum(prev => prev.length === 1 ? 0 : prev.slice(0, -1))} style={[styles.cslc_btn, { backgroundColor: '#1E2939' }]}>
                                        <Text style={{ color: 'white', fontSize: 20, fontWeight: 'bold' }}>{item}</Text>
                                    </Pressable>
                                )
                            }
                            else if (item === 'M+') {
                                return (
                                    <Pressable onPress={() => setmemory(prev => [...prev, num])} style={[styles.cslc_btn, { backgroundColor: '#1E2939' }]}>
                                        <Text style={{ color: 'red', fontSize: 20, fontWeight: 'bold' }}>{item}</Text>
                                    </Pressable>
                                )
                            }
                            else {
                                return (
                                    <Pressable onPress={() => setnum(prev => prev === 0 ? item : prev + item)} style={styles.cslc_btn}>
                                        <Text style={{ color: 'black', fontSize: 20, fontWeight: 'bold' }}>{item}</Text>
                                    </Pressable>
                                )

                            }


                        }



                        )
                    }
                </View>
                <View>
                    <Text style={{ color: 'white', marginTop: 20, textAlign: 'center', fontSize: 10, width: '100%', backgroundColor: 'black' }}>
                        BU DASTUR REACT NATIVE DASTURIDIR. BU DASTURNI YOZGAN <Text style={{ color: '#53EAFD', fontWeight: 'bold' }}>Davronov Kamol</Text>
                    </Text>
                </View>
                <ScrollView showsVerticalScrollIndicator={false} >
                    {memory.length == 0 && <Text style={{ color: 'red', fontSize: 36, fontWeight: 'bold' }}>No Data</Text>}
                    {[...memory].map((item, index) => {
                        return (
                            <View style={{ backgroundColor: 'black', padding: 10, borderRadius: 10, marginTop: 10, display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>
                                <Text style={{ color: 'white', fontSize: 20, fontWeight: 'bold' }}>{"#" + (index + 1) + ">>>>"}</Text>
                                <Text style={{ color: 'white', fontSize: 20, fontWeight: 'bold' }}>{item}</Text>
                            </View>
                        )
                    })}



                </ScrollView>

            </View >

        </View >
    )
}

export default index

const styles = StyleSheet.create({
    container: {
        padding: 10,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
        backgroundColor: 'black'
    },
    calc_screen: {
        height: 60,
        width: '100%',
        backgroundColor: 'black',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'end',
        padding: 10,
        borderRadius: 10,



    },
    cslc_btn: {
        height: 60,
        width: '22%',
        border: 1,
        backgroundColor: 'white',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 10,
        borderRadius: 10,
        marginTop: 10
    }


})