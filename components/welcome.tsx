import { LinearGradient } from "expo-linear-gradient";
import {
  View,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  SafeAreaView,
} from "react-native";
import { router } from "expo-router";
import { setJoined } from "@/libs/secure-storage";
import { Image } from "expo-image";
import { MotiView } from "moti";

export default function Welcome() {
  const { width, height } = useWindowDimensions();
  const handleGetStarted = async () => {
    await setJoined(); // Save that user has joined
    router.push("/Home/Home");
  };
  return (
    <View className="flex-1 bg-background">
      <View className="items-center justify-center  pt-20">
        <Text className="text-white text-[40px] font-bold">Fast Break</Text>
      </View>
      <MotiView
        from={{ translateY: -50 }}
        animate={{ translateY: 20 }}
        transition={{
          type: "timing",
          duration: 500,
          loop: true,
          repeatReverse: true,
        }}
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Image
          source={require("../assets/images/basketball.png")}
          style={{ width: 300, height: 300 }}
          resizeMode="contain"
        />
      </MotiView>
      <View className="items-center justify-center gap-4 bg-primary pb-20 pt-10">
        <Text className="text-white text-2xl font-bold text-center">
          Search, Predict, Win
        </Text>
        <TouchableOpacity
          onPress={handleGetStarted}
          className="bg-gray-200 rounded-full px-4 py-2 w-[80%] h-[50px] items-center justify-center"
        >
          <Text className="text-primary text-base font-bold">Get Started</Text>
        </TouchableOpacity>
        <Text className="text-white text-sm font-bold text-center">
          Join now and start getting results
        </Text>
      </View>
    </View>
  );
}
