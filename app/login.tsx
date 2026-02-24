import { Ionicons } from "@expo/vector-icons";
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
const scale = Math.min(scaleX, scaleY); // uniform scale for maintaining aspect ratios of shapes

export default function Login() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);

    const handleLogin = () => {
        if (!email.includes('@') || !email.includes('.')) {
            alert('Format email tidak valid');
            return;
        }
        if (password.length < 6) {
            alert('Password minimal 6 karakter');
            return;
        }
        // Redirect to welcome
        router.push('/welcome');
    };
    return (
        <View style={styles.container}>
            <StatusBar style="dark" />

            {/* Top Graphic Logo Area */}
            <View style={styles.logoGroupContainer}>
                {/* Outer Circle */}
                <LinearGradient
                    colors={['rgba(187, 22, 36, 1)', 'rgba(80, 9, 15, 1)']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={[styles.outerCircle, styles.shadow]}
                >
                    {/* Inner Circle */}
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

            {/* Texts */}
            <Text style={styles.titleText}>Sign In</Text>
            <Text style={styles.subtitleText}>Masuk ke akun Anda</Text>

            {/* Forms */}
            <View style={styles.inputContainerTop}>
                <TextInput
                    style={styles.input}
                    placeholder="Email"
                    placeholderTextColor="#B2AEAE"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                />
            </View>
            <View style={styles.inputContainerBottom}>
                <TextInput
                    style={styles.input}
                    placeholder="Password"
                    placeholderTextColor="#B2AEAE"
                    secureTextEntry={!showPassword}
                    value={password}
                    onChangeText={setPassword}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={{ padding: 4 }}>
                    <Ionicons name={showPassword ? "eye-off-outline" : "eye-outline"} size={20 * scale} color="#B2AEAE" />
                </TouchableOpacity>
            </View>

            {/* Links & Toggles */}
            <View style={styles.linksContainer}>
                <TouchableOpacity
                    style={styles.checkboxContainer}
                    activeOpacity={0.7}
                    onPress={() => setRememberMe(!rememberMe)}
                >
                    <View style={[styles.checkbox, rememberMe && styles.checkboxActive]}>
                        {rememberMe && <Ionicons name="checkmark" size={14 * scale} color="#FFFFFF" />}
                    </View>
                    <Text style={styles.rememberText}>Ingat saya</Text>
                </TouchableOpacity>
                <TouchableOpacity activeOpacity={0.7}>
                    <Text style={styles.forgotText}>Lupa password?</Text>
                </TouchableOpacity>
            </View>

            {/* Submit */}
            <TouchableOpacity style={styles.button} activeOpacity={0.8} onPress={handleLogin}>
                <Text style={styles.buttonText}>Masuk</Text>
            </TouchableOpacity>

            {/* OR Layout */}
            <Text style={styles.orText}>atau</Text>

            {/* Social Logins */}
            <TouchableOpacity style={styles.socialBtnTop} activeOpacity={0.7}>
                <Image
                    source={require('../assets/images/google.png')}
                    style={{ width: 24.41 * scale, height: 24.04 * scale }}
                    contentFit="contain"
                />
                <Text style={styles.socialText}>Masuk dengan Google</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.socialBtnBottom} activeOpacity={0.7}>
                <Image
                    source={require('../assets/images/facebook.png')}
                    style={{ width: 25 * scale, height: 24 * scale }}
                    contentFit="contain"
                />
                <Text style={styles.socialText}>Masuk dengan Facebook</Text>
            </TouchableOpacity>

            <TouchableOpacity
                activeOpacity={0.6}
                style={{ position: 'absolute', top: 731 * scaleY, left: 51 * scaleX, width: 316 * scaleX, alignItems: 'center' }}
                onPress={() => router.push('/signup')}
            >
                <Text style={styles.signupText}>Belum punya akun? Daftar</Text>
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
        left: 174.52 * scaleX,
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
    titleText: {
        position: 'absolute',
        top: 200 * scaleY,
        left: 49 * scaleX,
        width: 316 * scaleX,
        fontFamily: 'DMSans_400Regular',
        fontSize: 36 * scale,
        color: '#6D6A6D',
        textAlign: 'center',
    },
    subtitleText: {
        position: 'absolute',
        top: 265 * scaleY,
        left: 48 * scaleX,
        width: 316 * scaleX,
        fontFamily: 'DMSans_400Regular',
        fontSize: 20 * scale,
        color: '#6D6A6D',
        textAlign: 'left',
        lineHeight: 28 * scale, // based on Figma approx 1.4em
    },
    inputContainerTop: {
        position: 'absolute',
        top: 318 * scaleY,
        left: 48 * scaleX,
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
    inputContainerBottom: {
        position: 'absolute',
        top: 387 * scaleY,
        left: 48 * scaleX,
        width: 316 * scaleX,
        height: 45 * scaleY,
        backgroundColor: '#FFFFFF',
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 11 * scale,
        borderWidth: 1,
        borderColor: 'rgba(185, 188, 190, 0.5)',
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
        color: '#B2AEAE',
        flex: 1,
    },
    linksContainer: {
        position: 'absolute',
        top: 444 * scaleY,
        left: 48 * scaleX, // align left bounds
        width: 316 * scaleX,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    checkboxContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 4,
    },
    checkbox: {
        width: 18 * scale,
        height: 18 * scale,
        borderRadius: 4 * scale,
        borderWidth: 1.5,
        borderColor: '#B2AEAE',
        marginRight: 8 * scaleX,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkboxActive: {
        backgroundColor: '#BB1624',
        borderColor: '#BB1624',
    },
    rememberText: {
        fontFamily: 'DMSans_400Regular',
        fontSize: 16 * scale,
        color: 'rgba(0,0,0,0.6)',
    },
    forgotText: {
        fontFamily: 'DMSans_700Bold',
        fontSize: 16 * scale,
        color: '#275AB9',
    },
    button: {
        position: 'absolute',
        top: 502 * scaleY,
        left: 59 * scaleX,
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
    orText: {
        position: 'absolute',
        top: 568 * scaleY,
        left: 139 * scaleX,
        width: 136 * scaleX,
        fontFamily: 'DMSans_400Regular',
        fontSize: 16 * scale,
        color: 'rgba(0,0,0,0.6)',
        textAlign: 'center',
    },
    socialBtnTop: {
        position: 'absolute',
        top: 611 * scaleY,
        left: 49 * scaleX,
        width: 316 * scaleX,
        height: 45 * scaleY,
        backgroundColor: '#FFFFFF',
        borderRadius: 11 * scale,
        borderWidth: 1,
        borderColor: 'rgba(185, 188, 190, 0.5)',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        ...Platform.select({
            ios: {
                shadowColor: 'rgba(185, 188, 190, 0.5)',
                shadowOffset: { width: 0, height: 1 * scale },
                shadowOpacity: 1,
                shadowRadius: 4 * scale,
            },
            android: {
                elevation: 1,
            },
        }),
    },
    socialBtnBottom: {
        position: 'absolute',
        top: 673 * scaleY,
        left: 49 * scaleX,
        width: 316 * scaleX,
        height: 45 * scaleY,
        backgroundColor: '#FFFFFF',
        borderRadius: 11 * scale,
        borderWidth: 1,
        borderColor: 'rgba(185, 188, 190, 0.5)',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        ...Platform.select({
            ios: {
                shadowColor: 'rgba(185, 188, 190, 0.5)',
                shadowOffset: { width: 0, height: 1 * scale },
                shadowOpacity: 1,
                shadowRadius: 4 * scale,
            },
            android: {
                elevation: 1,
            },
        }),
    },
    socialText: {
        fontFamily: 'DMSans_400Regular',
        fontSize: 16 * scale,
        color: 'rgba(0,0,0,0.6)',
        marginLeft: 10 * scaleX,
    },
    signupText: {
        fontFamily: 'DMSans_400Regular',
        fontSize: 16 * scale,
        color: '#6D6A6D',
        textAlign: 'center',
    }
});
