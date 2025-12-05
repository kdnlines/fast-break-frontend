import {
  View,
  Text,
  FlatList,
  Dimensions,
  ActivityIndicator,
  useWindowDimensions,
} from "react-native";
import CurrentGame from "@/components/current-game";
import UpcomingGame from "@/components/upcoming";
import PastGames from "@/components/past-games";
import { Image } from "expo-image";
import { MotiView } from "moti";
import {
  useQueryGames,
  useQueryGameToday,
  useQueryPastGames,
} from "@/hooks/query-games";
import { Game } from "@/libs/types";
import Loader from "@/components/loader";

export default function Home() {
  const { height } = useWindowDimensions();
  const { data: pastGames, isLoading: isLoadingPastGames } =
    useQueryPastGames();
  const { data: todayGames, isLoading: isLoadingTodayGames } =
    useQueryGameToday();
  const { data: upcomingGames, isLoading: isLoadingUpcomingGames } =
    useQueryGames();

  // console.log("pastGames", JSON.stringify(pastGames, null, 2));
  // console.log("todayGames", JSON.stringify(todayGames, null, 2));
  // console.log("upcomingGames", JSON.stringify(upcomingGames, null, 2));

  const gamesToday = todayGames?.games;
  // console.log("gamesToday", JSON.stringify(gamesToday, null, 2));

  const sections = [
    {
      id: "past",
      title: "Games Past",
      data: pastGames?.games ?? ([] as Game[]),
    },
    { id: "today", title: "Games Today", data: todayGames?.games ?? [] },
    { id: "upcoming", title: "Upcoming Games", data: upcomingGames ?? [] },
  ];
  const isLoading =
    isLoadingPastGames || isLoadingTodayGames || isLoadingUpcomingGames;

  const loadingText = [
    "Who would win MJ vs LeBron?",
    "Are you a Kobe or a Jordan?",
    "Who would win Curry vs Harden?",
    "Who would win Durant vs Westbrook?",
    "Who would win Irving vs Wade?",
    "Who would win Paul vs CP3?",
    "Who would win Rose vs Westbrook?",
    "Who would win Anthony vs Melo?",
    "Who would win Bosh vs LeBron?",
    "Who would win Gasol vs Marc Gasol?",
  ];
  const randomLoadingText =
    loadingText[Math.floor(Math.random() * loadingText.length)];
  if (isLoading) {
    return <Loader loadingText={randomLoadingText} />;
  }

  return (
    <MotiView
      from={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        type: "timing",
        duration: 400,
      }}
      className="flex-1 bg-background/90 pt-5"
    >
      <View className="flex-1 pt-10">
        <FlatList
          data={sections}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item: section }) => (
            <View className="gap-4 mb-6">
              <View className="px-4">
                <Text className="text-white text-2xl font-bold">
                  {section.title}
                </Text>
              </View>
              <View className="items-center justify-center">
                <FlatList
                  horizontal={
                    section.id === "today" || section.id === "past"
                      ? true
                      : false
                  }
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={{
                    paddingHorizontal: 10,
                  }}
                  data={section.data as Game[]}
                  pagingEnabled
                  snapToInterval={Dimensions.get("window").width * 2}
                  snapToAlignment="start"
                  ItemSeparatorComponent={() => <View className="w-4" />}
                  keyExtractor={(game) => game.id.toString()}
                  renderItem={({ item: game }) => (
                    <View>
                      {section.id === "today" && (
                        <View className="my-2">
                          <CurrentGame game={game} />
                        </View>
                      )}
                      {section.id === "upcoming" && (
                        <View className="my-2">
                          <UpcomingGame game={game} />
                        </View>
                      )}
                      {section.id === "past" && <PastGames game={game} />}
                    </View>
                  )}
                  ListFooterComponent={() => <View className="w-full h-4" />}
                />
              </View>
            </View>
          )}
        />
      </View>
    </MotiView>
  );
}
