import { Cinzel_400Regular, useFonts } from "@expo-google-fonts/cinzel";
import { DMSans_400Regular, DMSans_700Bold } from "@expo-google-fonts/dm-sans";
import { Montserrat_500Medium } from "@expo-google-fonts/montserrat";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Cinzel_400Regular,
    DMSans_400Regular,
    DMSans_700Bold,
    Montserrat_500Medium,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="login" options={{ headerShown: false }} />
      <Stack.Screen name="signup" options={{ headerShown: false }} />
      <Stack.Screen name="welcome" options={{ headerShown: false }} />
      <Stack.Screen name="survey1" options={{ headerShown: false }} />
      <Stack.Screen name="survey2" options={{ headerShown: false }} />
      <Stack.Screen name="survey3" options={{ headerShown: false }} />
      <Stack.Screen name="survey4" options={{ headerShown: false }} />
    </Stack>
  );
}
