import { MotiView } from "moti";
import { View, Text, useWindowDimensions } from "react-native";
import { Image } from "expo-image";

interface LoaderProps {
  loadingText: string;
}
export default function Loader({ loadingText }: LoaderProps) {
  const { height } = useWindowDimensions();
  return (
    <View className="flex-1 bg-background/90 items-center justify-center">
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
          alignItems: "center",
          justifyContent: "center",
          height: height * 0.5,
        }}
      >
        <Image
          source={require("@/assets/images/basketball.png")}
          style={{ width: 100, height: 100 }}
          resizeMode="contain"
        />
      </MotiView>
      <Text className="text-white text-base font-bold">{loadingText}</Text>
    </View>
  );
}
