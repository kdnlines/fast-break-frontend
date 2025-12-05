import { View } from "react-native";
import { Redirect } from "expo-router";
import { getSecureStorage } from "@/libs/secure-storage";
import Welcome from "@/components/welcome";
import { useEffect, useState } from "react";

export default function Index() {
  const [joined, setJoined] = useState<boolean | null>(null);

  useEffect(() => {
    const checkJoined = async () => {
      const isJoined = await getSecureStorage("isJoined");
      setJoined(isJoined === "true");
    };
    checkJoined();
  }, []);

  // Show nothing while loading
  if (joined === null) {
    return <View />;
  }

  return (
    <View style={{ flex: 1 }}>
      {joined ? <Redirect href="/Home/Home" /> : <Welcome />}
    </View>
  );
}
