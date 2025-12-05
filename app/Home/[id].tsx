import { View, Text, FlatList, Dimensions } from "react-native";
import Header from "@/components/header";
import { useLocalSearchParams } from "expo-router";
import Details from "@/components/details";
import PlayerCard from "@/components/player-card";
import { Game, Player, Prediction } from "@/libs/types";
import UpcomingGame from "@/components/upcoming";
import Results from "@/components/results";
import { useState } from "react";
import {
  useQueryGameById,
  useQueryRoster,
  useQueryGames,
  useQueryPredictGame,
} from "@/hooks/query-games";
import { MotiView } from "moti";
import Loader from "@/components/loader";

export default function GameScreen() {
  const [result, setResult] = useState<Prediction>({} as Prediction);
  const [visible, setVisible] = useState(false);
  const { id } = useLocalSearchParams();

  const gameId = Number(id);
  console.log("gameId", gameId);
  const { data: gameInfo, isLoading: isLoadingGame } = useQueryGameById(gameId);
  const {
    mutate: predictGame,
    isPending: isLoadingGameResults,
    data: gameResults,
  } = useQueryPredictGame(gameId);

  const awayTeamId = gameInfo?.away_team_id ?? 0;
  const homeTeamId = gameInfo?.home_team_id ?? 0;

  const { data: awayRoster } = useQueryRoster(awayTeamId);
  const { data: homeRoster } = useQueryRoster(homeTeamId);
  const { data: upcomingGames } = useQueryGames();

  const combinedRoster = [
    ...(awayRoster?.players ?? []),
    ...(homeRoster?.players ?? []),
  ];
  console.log("key players", JSON.stringify(gameResults?.key_players, null, 2));
  const sections = [
    { title: "Players", data: combinedRoster },
    { title: "Upcoming Games", data: upcomingGames ?? [] },
  ];

  const openResults = () => {
    setVisible(true); // Open modal first to show loading state
    predictGame(gameId, {
      onSuccess: (data) => {
        setResult(data); // Update with actual prediction data
      },
      onError: (error) => {
        console.error("Prediction failed:", error);
        setVisible(false); // Close modal on error
      },
    });
  };

  // // console.log("gameInfo", JSON.stringify(gameInfo, null, 2));
  // console.log("awayRoster", JSON.stringify(awayRoster, null, 2));
  // console.log("teamId", awayTeamId);
  // console.log("homeRoster", JSON.stringify(homeRoster, null, 2));
  // console.log("teamId", homeTeamId);
  // console.log("combinedRoster", JSON.stringify(combinedRoster, null, 2));

  if (isLoadingGame) {
    console.log("isLoadingGame", isLoadingGame);
    return <Loader loadingText="Loading game details..." />;
  }

  if (!gameInfo) {
    return (
      <View className="flex-1 bg-background/90 items-center justify-center">
        <Text className="text-white text-base">Game not found</Text>
      </View>
    );
  }

  return (
    <MotiView
      className="flex-1 bg-background/90"
      from={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        type: "timing",
        duration: 400,
      }}
    >
      <FlatList
        data={sections}
        keyExtractor={(item) => item.title}
        renderItem={({ item }) => (
          <View className="gap-4 mb-6">
            {item.title === "Players" && (
              <View className="border-b border-gray-500 pb-4 pt-5">
                <View className="px-4">
                  <Text className="text-white text-base font-semibold">
                    Players
                  </Text>
                </View>
                <View className="items-center justify-center">
                  <FlatList
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    data={item.data as Player[]}
                    keyExtractor={(player) => player.id.toString()}
                    renderItem={({ item: player }) => (
                      <PlayerCard player={player as Player} />
                    )}
                    ListEmptyComponent={() => (
                      <View className="flex-1 items-center justify-center pt-4 pb-2">
                        <Text className="text-white text-base">No players</Text>
                      </View>
                    )}
                  />
                </View>
              </View>
            )}
            {item.title === "Upcoming Games" && (
              <View className="border-b border-gray-500 pb-5">
                <View className="px-4">
                  <Text className="text-white text-base font-semibold">
                    Upcoming Games
                  </Text>
                </View>
                <FlatList
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  data={item.data as Game[]}
                  snapToInterval={Dimensions.get("window").width * 2}
                  snapToAlignment="start"
                  ItemSeparatorComponent={() => <View className="w-4" />}
                  keyExtractor={(game) => game.id.toString()}
                  renderItem={({ item: game }) => (
                    <View className="px-4 mt-2">
                      <UpcomingGame game={game as Game} />
                    </View>
                  )}
                  ListEmptyComponent={() => (
                    <View className="flex-1 items-center justify-center">
                      <Text className="text-white text-base">
                        No upcoming games
                      </Text>
                    </View>
                  )}
                />
              </View>
            )}
          </View>
        )}
        ListHeaderComponent={() => (
          <View className="flex-1 w-full border-b border-gray-500 pb-4">
            <View className="flex-1 items-center justify-center w-full">
              <Header
                awayImage={gameInfo.away_team_logo}
                homeImage={gameInfo.home_team_logo}
                awayTeamName={gameInfo.away_team_name}
                homeTeamName={gameInfo.home_team_name}
              />
            </View>
            <View className="flex-1 w-full mt-2 mb-2">
              <Details
                game={gameInfo}
                gameInfo={gameInfo}
                onPredict={openResults}
              />
            </View>
          </View>
        )}
      />
      <Results
        results={result ?? ({} as Prediction)}
        close={() => setVisible(false)}
        visible={visible}
        setResult={setResult}
        isLoading={isLoadingGameResults}
      />
    </MotiView>
  );
}
