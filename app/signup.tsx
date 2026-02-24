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

export default function SignUp() {
    const [name, setName] = useState('');
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter();

    const handleSignup = () => {
        if (!name.trim()) return alert('Nama harus diisi');
        if (!username.trim()) return alert('Username harus diisi');
        if (!email.includes('@') || !email.includes('.')) return alert('Format email tidak valid');
        if (password.length < 6) return alert('Password minimal 6 karakter');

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
                            style={{ width: 36.89 * scale, height: 58.63 * scale }}
                            contentFit="contain"
                        />
                    </LinearGradient>
                </LinearGradient>
            </View>

            {/* Texts */}
            <Text style={styles.titleText}>Sign Up</Text>
            <Text style={styles.subtitleText}>Daftar akun Anda </Text>

            {/* Forms */}
            <View style={styles.inputContainerTop}>
                <TextInput
                    style={styles.input}
                    placeholder="Nama"
                    placeholderTextColor="#B2AEAE"
                    value={name}
                    onChangeText={setName}
                />
            </View>
            <View style={styles.inputContainerSecond}>
                <TextInput
                    style={styles.input}
                    placeholder="Username"
                    placeholderTextColor="#B2AEAE"
                    value={username}
                    onChangeText={setUsername}
                    autoCapitalize="none"
                />
            </View>
            <View style={styles.inputContainerThird}>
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

            {/* Submit */}
            <TouchableOpacity style={styles.button} activeOpacity={0.8} onPress={handleSignup}>
                <Text style={styles.buttonText}>Daftar</Text>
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
                <Text style={styles.socialText}>Daftar dengan Google</Text>
            </TouchableOpacity>

            {/* Sign In Link */}
            <TouchableOpacity
                style={styles.loginLink}
                onPress={() => router.push('/login')}
                activeOpacity={0.6}
            >
                <Text style={styles.loginText}>Sudah punya akun? Masuk</Text>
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
        left: 175 * scaleX,
        width: 74.97 * scale,
        height: 74.97 * scale,
        alignItems: 'center',
        justifyContent: 'center',
    },
    outerCircle: {
        width: 74.97 * scale,
        height: 74.97 * scale,
        borderRadius: (74.97 / 2) * scale,
        justifyContent: 'center',
        alignItems: 'center',
    },
    innerCircle: {
        width: 74.97 * scale,
        height: 74.97 * scale,
        borderRadius: (74.97 / 2) * scale,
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
        top: 266 * scaleY,
        left: 48 * scaleX,
        width: 316 * scaleX,
        fontFamily: 'DMSans_400Regular',
        fontSize: 20 * scale,
        color: '#6D6A6D',
        textAlign: 'left',
        lineHeight: 28 * scale,
    },
    inputContainerTop: {
        position: 'absolute',
        top: 316 * scaleY,
        left: 47 * scaleX,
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
    inputContainerSecond: {
        position: 'absolute',
        top: 385 * scaleY,
        left: 47 * scaleX,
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
    inputContainerThird: {
        position: 'absolute',
        top: 454 * scaleY,
        left: 47 * scaleX,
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
        top: 523 * scaleY,
        left: 47 * scaleX,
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
    button: {
        position: 'absolute',
        top: 592 * scaleY,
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
    orText: {
        position: 'absolute',
        top: 658 * scaleY,
        left: 140 * scaleX,
        width: 136 * scaleX,
        fontFamily: 'DMSans_400Regular',
        fontSize: 16 * scale,
        color: 'rgba(0,0,0,0.6)',
        textAlign: 'center',
    },
    socialBtnTop: {
        position: 'absolute',
        top: 706 * scaleY,
        left: 50 * scaleX,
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
        textAlign: 'center',
    },
    loginLink: {
        position: 'absolute',
        top: 760 * scaleY,
        left: 55 * scaleX,
        width: 316 * scaleX,
        alignItems: 'center',
    },
    loginText: {
        fontFamily: 'DMSans_400Regular',
        fontSize: 16 * scale,
        color: '#6D6A6D',
        textAlign: 'center',
    }
});
