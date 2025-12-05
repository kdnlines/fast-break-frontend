import { View, Text, useWindowDimensions, Pressable } from "react-native";
import { Game } from "@/libs/types";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { formatDate } from "@/libs/utils";
export default function UpcomingGame({ game }: { game: Game }) {
  const { width, height } = useWindowDimensions();

  const handlePress = () => {
    router.push({
      pathname: "/Home/[id]",
      params: { id: game.id.toString() },
    });
  };
  return (
    <Pressable
      onPress={handlePress}
      style={{ width: width * 0.95, height: height * 0.12, borderRadius: 10 }}
      className="bg-gray-500  mt-2 px-1 flex-row items-center justify-between overflow-hidden"
    >
      <LinearGradient
        colors={["rgba(224, 224, 224, 0.51)", "rgba(209, 209, 209, 0.1)"]}
        start={{ x: 0.2, y: 0 }}
        end={{ x: 0.8, y: 0.8 }}
        locations={[0, 0.9]}
        style={{
          width: width * 1,
          height: height * 0.12,
          borderRadius: 10,
          position: "absolute",
          top: 0,
          left: 0,
        }}
      />

      <View className="flex-row items-center justify-start gap-2 px-2">
        <Image
          source={{ uri: game.home_team_logo }}
          style={{
            width: 60,
            height: 60,
            borderRadius: 1000,
            backgroundColor: "white",
          }}
        />
        <Text className="text-white text-base font-bold">VS</Text>
        <Image
          source={{ uri: game.away_team_logo }}
          style={{
            width: 60,
            height: 60,
            borderRadius: 1000,
            backgroundColor: "white",
          }}
        />
      </View>
      <View className="flex-col mr-2 items-end justify-end gap-2">
        <Text className="text-white text-base font-bold">
          {game.home_team_name}
        </Text>
        <Text className="text-white text-base font-bold">
          {game.away_team_name}
        </Text>
        <Text className="text-white text-base font-bold">
          {formatDate(game.game_date)}
        </Text>
      </View>
    </Pressable>
  );
}
