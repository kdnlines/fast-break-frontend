import { Game, GameInfo, gameInfo } from "@/libs/types";
import { View, Text, TouchableOpacity } from "react-native";
import { formatDate } from "@/libs/utils";

interface DetailsProps {
  game: Game;
  gameInfo: GameInfo;
  onPredict: () => void;
}
export default function Details({ game, gameInfo, onPredict }: DetailsProps) {
  return (
    <View className="px-4 py-2 gap-4 mt-2">
      <View className="flex-row items-center justify-between">
        <Text className="text-white text-2xl font-bold">Game Details</Text>
        <TouchableOpacity
          onPress={onPredict}
          className="bg-primary rounded-full px-4 py-2"
        >
          <Text className="text-white text-base font-bold">Predict</Text>
        </TouchableOpacity>
      </View>
      <View className="flex-row items-center justify-between">
        <Text className="text-white text-base">
          {game.home_team || "-"} vs {game.away_team || "-"}
        </Text>
        <Text className="text-white text-base">
          {formatDate(game.game_date || "-")}
        </Text>
      </View>
      <View className="flex-row items-center justify-between">
        <Text className="text-white text-base">
          {gameInfo.away_team_city || "-"}
        </Text>
        <Text className="text-white text-base">
          {gameInfo.away_team_conference || "-"}
        </Text>
        <Text className="text-white text-base">
          {gameInfo.away_team_division || "-"}
        </Text>
      </View>
      <View className="flex-row items-center justify-between">
        <Text className="text-white text-base">
          {gameInfo.home_team_city || "-"}
        </Text>
        <Text className="text-white text-base">
          {gameInfo.home_team_conference || "-"}
        </Text>
        <Text className="text-white text-base">
          {gameInfo.home_team_division || "-"}
        </Text>
      </View>
    </View>
  );
}
