import { Slot, SplashScreen } from "expo-router";
import "../global.css";
import { StatusBar } from "expo-status-bar";

import { useFonts } from "expo-font";
import { useEffect } from "react";
import QueryProvider from "@/hooks/query-provider";
export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    "Kumbh-Sans": require("../assets/fonts/only.ttf"),
  });
  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);
  return (
    <QueryProvider>
      <Slot
        screenOptions={{
          headerShown: false,
          animation: "fade",
          animationDuration: 300,
          contentStyle: {
            backgroundColor: "#353535",
          },
        }}
      />
    </QueryProvider>
  );
}
