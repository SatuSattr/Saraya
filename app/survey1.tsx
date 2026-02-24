import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Dimensions, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

const { width, height } = Dimensions.get('window');

// Figma base dimensions
const figmaWidth = 414;
const figmaHeight = 896;

const scaleX = width / figmaWidth;
const scaleY = height / figmaHeight;
const scale = Math.min(scaleX, scaleY);

export default function Survey1() {
    const router = useRouter();
    const [businessName, setBusinessName] = useState('');

    const handleNext = () => {
        if (!businessName.trim()) {
            alert('Nama bisnis kamu wajib diisi');
            return;
        }
        router.push('/survey2');
    };

    return (
        <View style={styles.container}>
            <StatusBar style="dark" />

            {/* Logo Group */}
            <View style={styles.logoGroupContainer}>
                <LinearGradient
                    colors={['rgba(187, 22, 36, 1)', 'rgba(80, 9, 15, 1)']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={[styles.outerCircle, styles.shadow]}
                >
                    <LinearGradient
                        colors={['rgba(187, 22, 36, 1)', 'rgba(80, 9, 15, 1)']}
                        start={{ x: 0.2, y: 0.2 }}
                        end={{ x: 0.8, y: 0.8 }}
                        style={[styles.innerCircle, styles.shadow]}
                    >
                        <Image
                            source={require('../assets/images/logo.png')}
                            style={{ width: 35.17 * scale, height: 55.89 * scale }}
                            contentFit="contain"
                        />
                    </LinearGradient>
                </LinearGradient>
            </View>

            <Text style={styles.questionText}>Nama bisnis kamu apa?</Text>

            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Nama Bisnis"
                    placeholderTextColor="#B2AEAE"
                    value={businessName}
                    onChangeText={setBusinessName}
                />
            </View>

            <TouchableOpacity style={styles.button} activeOpacity={0.8} onPress={handleNext}>
                <Text style={styles.buttonText}>Lanjut</Text>
            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    logoGroupContainer: {
        position: 'absolute',
        top: 54 * scaleY,
        left: 172.53 * scaleX,
        width: 71.62 * scale,
        height: 71.62 * scale,
        alignItems: 'center',
        justifyContent: 'center',
    },
    outerCircle: {
        width: 71.62 * scale,
        height: 71.62 * scale,
        borderRadius: (71.62 / 2) * scale,
        justifyContent: 'center',
        alignItems: 'center',
    },
    innerCircle: {
        width: 71.62 * scale,
        height: 71.62 * scale,
        borderRadius: (71.62 / 2) * scale,
        justifyContent: 'center',
        alignItems: 'center',
    },
    shadow: {
        ...Platform.select({
            ios: {
                shadowColor: '#000000',
                shadowOffset: { width: 0, height: 4 * scale },
                shadowOpacity: 0.25,
                shadowRadius: 4 * scale,
            },
            android: {
                elevation: 4,
            },
        }),
    },
    questionText: {
        position: 'absolute',
        top: 170 * scaleY,
        left: 47 * scaleX,
        width: 316 * scaleX,
        fontFamily: 'DMSans_400Regular',
        fontSize: 20 * scale,
        lineHeight: 28 * scale, // 1.4em
        color: '#6D6A6D',
    },
    inputContainer: {
        position: 'absolute',
        top: 238 * scaleY,
        left: 39 * scaleX,
        width: 316 * scaleX,
        height: 45 * scaleY,
        backgroundColor: '#FFFFFF',
        borderRadius: 11 * scale,
        borderWidth: 1,
        borderColor: 'rgba(185, 188, 190, 0.5)',
        justifyContent: 'center',
        paddingHorizontal: 16 * scaleX,
        ...Platform.select({
            ios: {
                shadowColor: 'rgba(185, 188, 190, 0.5)',
                shadowOffset: { width: 0, height: 3 * scale },
                shadowOpacity: 1,
                shadowRadius: 4 * scale,
            },
            android: {
                elevation: 3,
            },
        }),
    },
    input: {
        fontFamily: 'DMSans_400Regular',
        fontSize: 16 * scale,
        color: '#6D6A6D',
        flex: 1,
    },
    button: {
        position: 'absolute',
        top: 782 * scaleY,
        left: 60 * scaleX,
        width: 293 * scaleX,
        height: 44 * scaleY,
        backgroundColor: '#BB1624',
        borderRadius: 19 * scale,
        justifyContent: 'center',
        alignItems: 'center',
        ...Platform.select({
            ios: {
                shadowColor: '#000000',
                shadowOffset: { width: 0, height: 4 * scale },
                shadowOpacity: 0.25,
                shadowRadius: 4 * scale,
            },
            android: {
                elevation: 4,
            },
        }),
    },
    buttonText: {
        fontFamily: 'DMSans_400Regular',
        fontSize: 17 * scale,
        color: '#FFFFFF',
        textAlign: 'center',
    },
});
