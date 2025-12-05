import {
  View,
  Text,
  Modal,
  useWindowDimensions,
  TouchableOpacity,
} from "react-native";
import { Prediction } from "@/libs/types";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { MotiView } from "moti";
interface ResultsProps {
  results: Prediction;
  setResult: (result: Prediction) => void;
  close: () => void;
  isLoading: boolean;
  visible: boolean;
}

export default function Results({
  results,
  setResult,
  close,
  visible,
  isLoading,
}: ResultsProps) {
  const { width, height } = useWindowDimensions();

  if (!results) {
    return null;
  }

  return (
    <Modal
      visible={visible}
      onRequestClose={close}
      animationType="slide"
      transparent={true}
    >
      <View className="flex-1 bg-background/90 items-center justify-center">
        <View
          className=" bg-white absolute bottom-0 rounded-t-3xl"
          style={{
            minHeight: height * 0.55,
            maxHeight: height * 0.7,
            height: "auto",
            width: width,
          }}
        >
          <View className="flex-row items-center justify-between px-4 py-2 border-b border-gray-200">
            <Text className="text-2xl font-bold">Results</Text>
            <TouchableOpacity
              onPress={close}
              className="bg-gray-200 rounded-full p-2"
            >
              <Ionicons name="close" size={24} color="gray" />
            </TouchableOpacity>
          </View>
          {isLoading ? (
            <View className="flex-1 items-center justify-center">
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
                  height: height * 0.3,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Image
                  source={require("../assets/images/basketball.png")}
                  style={{ width: 100, height: 100 }}
                  resizeMode="contain"
                />
              </MotiView>
              <Text className="text-gray-500 text-base font-bold mt-10">
                Predicting game results...
              </Text>
            </View>
          ) : (
            <View className="items-center mt-2  flex-col gap-5">
              <View className="items-center mt-2  flex-col gap-5">
                <View className="w-[100px] h-[100px] rounded-full items-center justify-center">
                  <LinearGradient
                    colors={["rgba(34, 179, 5, 0.51)", "rgba(34, 179, 5, 0.1)"]}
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
                  <Text
                    style={{ transform: [{ rotate: "-30deg" }] }}
                    className="text-white text-4xl font-bold absolute top-[-10px] left-[-5px]"
                  >
                    👑
                  </Text>
                  <Image
                    source={{ uri: results.predicted_winner_logo }}
                    style={{ width: 100, height: 100 }}
                    contentFit="cover"
                    contentPosition="center"
                    cachePolicy="memory-disk"
                  />
                </View>
                <View className="mt-5 items-center justify-center">
                  <Text className="text-black text-2xl font-Kumbh-Sans">
                    {results.predicted_winner_name}
                  </Text>

                  <Text className="text-black text-xl font-Kumbh-Sans text-center px-5 mt-2">
                    We predicted that{" "}
                    {results.predicted_winner_name || results.predicted_winner}{" "}
                    would win with a probability of{" "}
                    {(
                      (results.predicted_winner === results.home_team
                        ? results.home_win_probability
                        : results.away_win_probability) * 100
                    ).toFixed(1)}
                    %
                  </Text>
                </View>

                <View className="flex-row items-center justify-center gap-2 px-4">
                  {results.key_players?.map((player) => (
                    <View
                      key={player.id}
                      className="flex-col items-center justify-center gap-2 mx-2"
                    >
                      <Image
                        source={{ uri: player.headshot_url }}
                        style={{
                          width: 50,
                          height: 50,
                          backgroundColor: "gray",
                          borderRadius: 1000,
                        }}
                        contentFit="cover"
                        contentPosition="center"
                        cachePolicy="memory-disk"
                      />
                      <Text className="text-black text-base font-Kumbh-Sans text-center">
                        {player.name}
                      </Text>
                      <Text className="text-gray-500 text-sm font-Kumbh-Sans">
                        {player.impact_reason}
                      </Text>
                    </View>
                  ))}
                </View>
                <View>
                  <Text className="text-black text-base font-Kumbh-Sans text-center">
                    {results.prediction_factors?.join(", ")}
                  </Text>
                </View>
                <View>
                  <Text className="text-black text-base font-Kumbh-Sans text-center">
                    Go ahead and cast your Bet!
                  </Text>
                </View>
              </View>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
}
