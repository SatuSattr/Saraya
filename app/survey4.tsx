import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Dimensions, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const { width, height } = Dimensions.get('window');

// Figma base dimensions
const figmaWidth = 414;
const figmaHeight = 1377; // Scrollable

const scaleX = width / figmaWidth;
const scaleY = height / figmaHeight;
const scale = Math.min(scaleX, scaleY);

const MAX_SELECTION = 3;

const topics = [
    { id: 'kelola_keuangan', label: 'Kelola Keuangan', image: require('../assets/images/undraw_vault_re_s4my 1.png') },
    { id: 'akses_modal', label: 'Akses Modal', image: require('../assets/images/undraw_investment_re_rpk5 1.png') },
    { id: 'investasi', label: 'Investasi', image: require('../assets/images/undraw_books_re_8gea 1.png') },
    { id: 'tabungan', label: 'Tabungan', image: require('../assets/images/undraw_receipt_re_fre3 (1) 1.png') },
    { id: 'perencanaan_ekspansi', label: 'Perencanaan Ekspansi', image: require('../assets/images/undraw_growth_chart_r99m 1.png') },
    { id: 'pemasaran_konten', label: 'Pemasaran Konten', image: require('../assets/images/undraw_marketing_re_7f1g 2.png') },
    { id: 'strategi_kol', label: 'Strategi KOL', image: require('../assets/images/undraw_social_media_re_sulg 1.png') },
    { id: 'pemasaran_digital', label: 'Pemasaran Digital', image: require('../assets/images/undraw_mobile_marketing_re_p77p 2.png') },
    { id: 'kelola_arus_kas', label: 'Kelola Arus Kas', image: require('../assets/images/undraw_progress_data_re_rv4p 1.png') },
    { id: 'perencanaan_pajak', label: 'Perencanaan Pajak', image: require('../assets/images/undraw_predictive_analytics_re_wxt8 1.png') },
    { id: 'asuransi_bisnis', label: 'Asuransi Bisnis', image: require('../assets/images/undraw_security_on_re_e491 1.png') },
    { id: 'menyusun_anggaran', label: 'Menyusun anggaran Bisnis', image: require('../assets/images/undraw_pitching_re_fpgk 1.png') },
];

export default function Survey4() {
    const router = useRouter();
    const [selectedTopics, setSelectedTopics] = useState<string[]>([]);

    const toggleTopic = (id: string) => {
        if (selectedTopics.includes(id)) {
            setSelectedTopics(selectedTopics.filter((t) => t !== id));
        } else {
            if (selectedTopics.length < MAX_SELECTION) {
                setSelectedTopics([...selectedTopics, id]);
            } else {
                alert(`Anda hanya dapat memilih maksimal ${MAX_SELECTION} pilihan.`);
            }
        }
    };

    const handleNext = () => {
        if (selectedTopics.length !== MAX_SELECTION) {
            alert(`Silakan pilih tepat ${MAX_SELECTION} topik.`);
            return;
        }
        // Redirect to Home or appropriate route
        router.push('/');
    };

    return (
        <View style={styles.container}>
            <StatusBar style="dark" />

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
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
                                style={{ width: 35.17 * scaleX, height: 55.89 * scaleX }}
                                contentFit="contain"
                            />
                        </LinearGradient>
                    </LinearGradient>
                </View>

                {/* Texts */}
                <Text style={styles.questionText}>Apa jenis topik edukasi yang paling Anda butuhkan?</Text>
                <Text style={styles.subtitleText}>Pilih {MAX_SELECTION}</Text>

                {/* Grid */}
                <View style={styles.gridContainer}>
                    {topics.map((item) => {
                        const isSelected = selectedTopics.includes(item.id);
                        return (
                            <TouchableOpacity
                                key={item.id}
                                activeOpacity={0.8}
                                onPress={() => toggleTopic(item.id)}
                            >
                                <LinearGradient
                                    colors={isSelected ? ['#E0E0E0', '#BDBDBD'] : ['rgba(187, 22, 36, 1)', 'rgba(85, 10, 16, 1)']}
                                    start={{ x: 0.15, y: 0 }}
                                    end={{ x: 0.85, y: 1 }}
                                    style={[styles.card, isSelected && styles.cardSelected]}
                                >
                                    <Image
                                        source={item.image}
                                        style={styles.cardImage}
                                        contentFit="contain"
                                    />
                                    <Text style={[styles.cardText, isSelected && styles.cardTextSelected]}>
                                        {item.label}
                                    </Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                {/* Submit Container with custom spacing at bottom */}
                <View style={styles.buttonContainer}>
                    <TouchableOpacity style={styles.button} activeOpacity={0.8} onPress={handleNext}>
                        <Text style={styles.buttonText}>Lanjut</Text>
                    </TouchableOpacity>
                </View>

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    scrollContent: {
        paddingTop: 54 * scaleX, // approximated safe area
        paddingBottom: 50 * scaleX,
        paddingHorizontal: 49 * scaleX, // side margins matching figma
        alignItems: 'center',
    },
    logoGroupContainer: {
        width: 71.62 * scaleX,
        height: 71.62 * scaleX,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 35 * scaleX,
    },
    outerCircle: {
        width: 71.62 * scaleX,
        height: 71.62 * scaleX,
        borderRadius: (71.62 / 2) * scaleX,
        justifyContent: 'center',
        alignItems: 'center',
    },
    innerCircle: {
        width: 71.62 * scaleX,
        height: 71.62 * scaleX,
        borderRadius: (71.62 / 2) * scaleX,
        justifyContent: 'center',
        alignItems: 'center',
    },
    shadow: {
        ...Platform.select({
            ios: {
                shadowColor: '#000000',
                shadowOffset: { width: 0, height: 4 * scaleX },
                shadowOpacity: 0.25,
                shadowRadius: 4 * scaleX,
            },
            android: {
                elevation: 4,
            },
        }),
    },
    questionText: {
        fontFamily: 'DMSans_400Regular',
        fontSize: 20 * scaleX,
        lineHeight: 30 * scaleX,
        color: '#6D6A6D',
        textAlign: 'center',
        marginBottom: 8 * scaleX,
    },
    subtitleText: {
        fontFamily: 'DMSans_700Bold',
        fontSize: 16 * scaleX,
        color: 'rgba(0, 0, 0, 0.6)',
        textAlign: 'center',
        marginBottom: 35 * scaleX,
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        width: '100%',
        gap: 15 * scaleX,
    },
    card: {
        width: 149 * scaleX,
        height: 123 * scaleX,
        borderRadius: 19 * scaleX,
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingTop: 15 * scaleX,
        paddingHorizontal: 10 * scaleX,
        marginBottom: 10 * scaleX,
    },
    cardSelected: {
        opacity: 0.5,
    },
    cardImage: {
        width: 70 * scaleX,
        height: 66 * scaleX,
        marginBottom: 8 * scaleX,
    },
    cardText: {
        fontFamily: 'DMSans_400Regular',
        fontSize: 13 * scaleX,
        lineHeight: 16 * scaleX,
        color: '#FFFFFF',
        textAlign: 'center',
    },
    cardTextSelected: {
        color: '#000000',
    },
    buttonContainer: {
        marginTop: 40 * scaleX,
        width: '100%',
        alignItems: 'center',
    },
    button: {
        width: 293 * scaleX,
        height: 44 * scaleX,
        backgroundColor: '#BB1624',
        borderRadius: 19 * scaleX,
        justifyContent: 'center',
        alignItems: 'center',
        ...Platform.select({
            ios: {
                shadowColor: '#000000',
                shadowOffset: { width: 0, height: 4 * scaleX },
                shadowOpacity: 0.25,
                shadowRadius: 4 * scaleX,
            },
            android: {
                elevation: 4,
            },
        }),
    },
    buttonText: {
        fontFamily: 'DMSans_400Regular',
        fontSize: 17 * scaleX,
        color: '#FFFFFF',
        textAlign: 'center',
    },
});
