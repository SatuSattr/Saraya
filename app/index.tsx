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
const scale = Math.min(scaleX, scaleY); // uniform scale for maintaining aspect ratios of shapes

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Background Shape */}
      <View style={styles.backgroundShapeContainer}>
        <LinearGradient
          colors={['rgba(187, 22, 36, 1)', 'rgba(69, 10, 0, 1)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.backgroundShape}
        />
      </View>

      {/* Main Content absolute container */}
      <View style={{ flex: 1 }}>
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
                style={{ width: 62 * scale, height: 98 * scale }}
                contentFit="contain"
              />
            </LinearGradient>
          </LinearGradient>

          <Text style={styles.sarayaText}>Saraya</Text>
        </View>

        <Text style={styles.taglineText}>
          Master Finance, Earn Rewards, Grow Faster!
        </Text>

        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.8}
          onPress={() => router.push('/login')}
        >
          <Text style={styles.buttonText}>Mulai Sekarang!</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  backgroundShapeContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 416 * scaleX,
    height: 358 * scaleY,
    overflow: 'hidden',
    borderBottomLeftRadius: 179 * scale,
  },
  backgroundShape: {
    width: '100%',
    height: '100%',
  },
  logoGroupContainer: {
    position: 'absolute',
    top: 297 * scaleY,
    left: 85 * scaleX,
    width: 244 * scaleX,
    height: 187 * scaleY,
    alignItems: 'center',
  },
  outerCircle: {
    width: 125 * scale,
    height: 125 * scale,
    borderRadius: (125 / 2) * scale,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: 0,
    left: 62 * scaleX,
  },
  innerCircle: {
    width: 125 * scale,
    height: 125 * scale,
    borderRadius: (125 / 2) * scale,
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
  logoSvgReplacement: {
    fontFamily: 'Cinzel_400Regular',
    fontSize: 70 * scale,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  sarayaText: {
    position: 'absolute',
    top: 134 * scaleY,
    width: 244 * scaleX,
    fontFamily: 'Cinzel_400Regular',
    fontSize: 36 * scale,
    color: '#000000',
    textAlign: 'center',
    lineHeight: 36 * scale, // derived from 0.55em * 36px in Figma is approx 20px line-height, let's use default or base size
  },
  taglineText: {
    position: 'absolute',
    top: 530 * scaleY,
    left: 53 * scaleX,
    width: 302 * scaleX,
    fontFamily: 'DMSans_400Regular',
    fontSize: 20 * scale,
    color: '#000000',
    textAlign: 'center',
    lineHeight: 28 * scale,
  },
  button: {
    position: 'absolute',
    top: 673 * scaleY,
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
  }
});
