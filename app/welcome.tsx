import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Dimensions, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const { width, height } = Dimensions.get('window');

// Figma base dimensions
const figmaWidth = 414;
const figmaHeight = 896;

const scaleX = width / figmaWidth;
const scaleY = height / figmaHeight;
const scale = Math.min(scaleX, scaleY);

export default function Welcome() {
    const router = useRouter();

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

            <Text style={styles.brandTitle}>Saraya</Text>

            <Text style={styles.welcomeText}>Selamat datang di Saraya, Gloria</Text>

            <Text style={styles.subText}>
                Mari kita mulai untuk mempersiapkan konten pilihan sesuai dengan kebutuhan kamu!
            </Text>

            <TouchableOpacity style={styles.button} activeOpacity={0.8} onPress={() => router.push('/survey1')}>
                <Text style={styles.buttonText}>Mulai Sekarang!</Text>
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
        top: 106 * scaleY,
        left: 171.19 * scaleX,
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
    brandTitle: {
        position: 'absolute',
        top: 186 * scaleY,
        left: 85 * scaleX,
        width: 244 * scaleX,
        fontFamily: 'Cinzel_400Regular',
        fontSize: 36 * scale,
        color: '#000000',
        textAlign: 'center',
    },
    welcomeText: {
        position: 'absolute',
        top: 347 * scaleY,
        left: 37 * scaleX,
        width: 339 * scaleX,
        fontFamily: 'Montserrat_500Medium',
        fontSize: 24 * scale,
        lineHeight: 30 * scale, // 1.25em
        color: '#000000',
        textAlign: 'center',
    },
    subText: {
        position: 'absolute',
        top: 426 * scaleY,
        left: 46 * scaleX,
        width: 316 * scaleX,
        fontFamily: 'DMSans_400Regular',
        fontSize: 15 * scale,
        lineHeight: 30 * scale, // 2em
        color: '#6D6A6D',
        textAlign: 'center',
    },
    button: {
        position: 'absolute',
        top: 504 * scaleY,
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
