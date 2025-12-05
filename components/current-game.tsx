import {
  View,
  Text,
  useWindowDimensions,
  ImageBackground,
  Pressable,
} from "react-native";
import { Game } from "@/libs/types";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { formatDate } from "@/libs/utils";
interface CurrentGameProps {
  game: Game;
}

export default function CurrentGame({ game }: CurrentGameProps) {
  const { width, height } = useWindowDimensions();
  const handlePress = () => {
    router.push({
      pathname: "/Home/[id]",
      params: { id: game.id.toString() },
    });
  };

  return (
    <Pressable
      className="items-center justify-center bg-gray-500 overflow-hidden"
      style={{ width: width * 0.95, height: height * 0.25, borderRadius: 20 }}
      onPress={handlePress}
    >
      <LinearGradient
        colors={["rgba(224, 224, 224, 0.51)", "rgba(209, 209, 209, 0.1)"]}
        start={{ x: 0.2, y: 0 }}
        end={{ x: 0.8, y: 0.8 }}
        locations={[0, 0.9]}
        style={{
          width: width * 0.95,
          height: height * 0.25,
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 20,
          padding: 10,
        }}
      >
        <View
          style={{
            width: width * 0.9,
            height: height * 0.2,
            borderRadius: 10,
            padding: 10,
          }}
        >
          <View className="items-center justify-center">
            <Text className="text-white text-base font-bold">
              {formatDate(game.game_date)}
            </Text>
          </View>
          <View className="flex-row items-center justify-center gap-4 mt-4">
            <View className="items-center justify-center flex-col gap-2">
              <Image
                source={{ uri: game.home_team_logo }}
                className="w-full h-full"
                style={{
                  width: 100,
                  height: 100,
                  borderRadius: 1000,
                  borderWidth: 1,
                  borderColor: "white",
                  backgroundColor: "white",
                  transform: [{ rotate: "-45deg" }],
                }}
                contentFit="cover"
              />
              <Text className="text-white text-base font-bold">
                {game.home_team}
              </Text>
            </View>
            <View className="items-center justify-center flex-col gap-2">
              <Image
                source={{ uri: game.away_team_logo }}
                className="w-full h-full"
                style={{
                  width: 100,
                  height: 100,
                  borderRadius: 1000,
                  borderWidth: 1,
                  borderColor: "white",
                  backgroundColor: "white",
                  transform: [{ rotate: "45deg" }],
                }}
                contentFit="cover"
              />
              <Text className="text-white text-base font-bold">
                {game.away_team_name}
              </Text>
            </View>
          </View>
        </View>
      </LinearGradient>
    </Pressable>
  );
}
