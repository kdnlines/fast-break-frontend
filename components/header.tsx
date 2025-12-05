import { View, Text, useWindowDimensions, Animated } from "react-native";
import { Image } from "expo-image";
import { TouchableOpacity } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSharedValue, withTiming } from "react-native-reanimated";
import { useEffect } from "react";
import { LinearGradient } from "expo-linear-gradient";
interface HeaderProps {
  awayImage: string;
  homeImage: string;
  awayTeamName: string;
  homeTeamName: string;
}
export default function Header({
  awayImage,
  homeImage,
  awayTeamName,
  homeTeamName,
}: HeaderProps) {
  const { width, height } = useWindowDimensions();

  return (
    <View
      style={{
        width: width,
        height: height * 0.45,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        alignItems: "center",
        justifyContent: "center",
      }}
      className="bg-primary/50"
    >
      <LinearGradient
        colors={["rgba(224, 224, 224, 0.51)", "rgba(209, 209, 209, 0.1)"]}
        start={{ x: 0.2, y: 0 }}
        end={{ x: 0.8, y: 0.8 }}
        locations={[0, 0.9]}
        style={{
          width: width,
          height: height * 0.45,
          borderBottomLeftRadius: 20,
          borderBottomRightRadius: 20,
          alignItems: "center",
          justifyContent: "center",
          position: "absolute",
          top: 0,
          left: 0,
        }}
      />
      <View className="absolute top-10 left-5 p-2 z-10">
        <TouchableOpacity
          onPress={() => router.back()}
          className="bg-white/50 rounded-full p-2"
        >
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
      </View>
      <View className="flex-row items-center justify-between">
        <View className="items-center justify-center flex-col">
          <Image
            source={{ uri: awayImage }}
            style={{ width: 450, height: 450 }}
            transition={600}
            contentFit="cover"
            contentPosition="center"
            cachePolicy="memory-disk"
          />
        </View>
        <View className="items-center justify-center flex-col">
          <Text className="text-white text-2xl font-bold">VS</Text>
        </View>
        <View>
          <Image
            source={{ uri: homeImage }}
            style={{ width: 450, height: 450 }}
            transition={600}
            contentFit="cover"
            contentPosition="center"
            cachePolicy="memory-disk"
          />
        </View>
      </View>
    </View>
  );
}
