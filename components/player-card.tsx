import { View, Text } from "react-native";
import { Player } from "@/libs/types";
import { Image } from "expo-image";

export default function PlayerCard({ player }: { player: Player }) {
  return (
    <View className="rounded-lg p-2 flex-col items-center justify-center mt-2 ">
      <Image
        source={{ uri: player.headshot_url }}
        style={{
          width: 50,
          height: 50,
          borderRadius: 1000,
          backgroundColor: "white",
        }}
        contentFit="cover"
      />
      <Text className="text-white text-base font-bold">{player.full_name}</Text>
      <Text className="text-white text-sm font-bold">{player.position}</Text>
    </View>
  );
}
