import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Dimensions, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const { width, height } = Dimensions.get('window');

// Figma base dimensions
const figmaWidth = 414;
const figmaHeight = 896;

const scaleX = width / figmaWidth;
const scaleY = height / figmaHeight;
const scale = Math.min(scaleX, scaleY);

const categories = [
    { id: 'pakaian', label: 'Pakaian' },
    { id: 'kerajinan', label: 'Kerajinan' },
    { id: 'makanan', label: 'Makanan/Minuman' },
    { id: 'retail', label: 'Retail' },
    { id: 'jasa', label: 'Jasa' },
    { id: 'lainnya', label: 'Lainnya' },
];

export default function Survey2() {
    const router = useRouter();
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

    const handleNext = () => {
        if (!selectedCategory) {
            alert('Pilih bidang bisnis kamu');
            return;
        }
        // Redirect somewhere after completing surveys
        router.push('/survey3');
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

            <Text style={styles.questionText}>Bisnis kamu di bidang apa?</Text>

            {/* Categories */}
            <View style={styles.categoriesContainer}>
                {categories.map((cat) => {
                    const isSelected = selectedCategory === cat.id;
                    return (
                        <TouchableOpacity
                            key={cat.id}
                            style={[
                                styles.categoryCard,
                                isSelected && styles.categoryCardActive
                            ]}
                            activeOpacity={0.7}
                            onPress={() => setSelectedCategory(cat.id)}
                        >
                            <Text style={[
                                styles.categoryText,
                                isSelected && styles.categoryTextActive
                            ]}>
                                {cat.label}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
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
        left: 44 * scaleX,
        width: 316 * scaleX,
        fontFamily: 'DMSans_400Regular',
        fontSize: 20 * scale,
        lineHeight: 28 * scale, // 1.4em
        color: '#6D6A6D',
    },
    categoriesContainer: {
        position: 'absolute',
        top: 230 * scaleY,
        left: 45 * scaleX,
        width: 327 * scaleX,
        gap: 15 * scaleY,
    },
    categoryCard: {
        width: 327 * scaleX,
        height: 42 * scaleY,
        backgroundColor: '#FFFFFF',
        borderRadius: 15 * scale,
        borderWidth: 0.5,
        borderColor: '#C4C4C4',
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
    categoryCardActive: {
        backgroundColor: 'rgba(187, 22, 36, 0.83)',
        borderWidth: 0, // No border for active
    },
    categoryText: {
        fontFamily: 'DMSans_400Regular',
        fontSize: 18 * scale,
        color: 'rgba(0, 0, 0, 0.6)',
        textAlign: 'center',
    },
    categoryTextActive: {
        color: '#FFFFFF',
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
