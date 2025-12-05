import { View, Text, Pressable } from "react-native";
import { Game } from "@/libs/types";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
export default function PastGames({ game }: { game: Game }) {
  const handlePress = () => {
    router.push({
      pathname: "/Home/[id]",
      params: { id: game.id.toString() },
    });
  };
  return (
    <Pressable onPress={handlePress}>
      <View className="w-[100px] h-[100px] rounded-full items-center justify-center bg-gray-500 overflow-hidden">
        <LinearGradient
          colors={["rgba(224, 224, 224, 0.51)", "rgba(209, 209, 209, 0.1)"]}
          start={{ x: 0.2, y: 0 }}
          end={{ x: 0.8, y: 0.8 }}
          locations={[0, 0.9]}
          style={{
            width: 100,
            height: 100,
            borderRadius: 1000,
            position: "absolute",
            top: 0,
            left: 0,
          }}
        />
        <View className="flex-row p-2 gap-2">
          <Image
            source={{ uri: game.home_team_logo }}
            style={{
              width: 40,
              height: 40,
              borderRadius: 1000,
              transform: [{ rotate: "-30deg" }],
              backgroundColor: "white",
            }}
          />
          <Image
            source={{ uri: game.away_team_logo }}
            style={{
              width: 40,
              height: 40,
              borderRadius: 1000,
              transform: [{ rotate: "30deg" }],
              backgroundColor: "white",
            }}
          />
        </View>
      </View>
      <View className="flex-row items-center justify-center gap-2">
        <Text className="text-white text-base font-bold">{game.home_team}</Text>
        <Text className="text-white text-sm font-bold">VS</Text>
        <Text className="text-white text-base font-bold">{game.away_team}</Text>
      </View>
    </Pressable>
  );
}
