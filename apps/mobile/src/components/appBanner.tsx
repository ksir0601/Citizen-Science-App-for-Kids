import { Image, ImageSource } from "expo-image";
import { Platform, StyleSheet, View, ViewStyle, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const banner = require("@/assets/images/app_banner.png");

const BANNER_RATIO = 1488 / 361; // width / height of app_banner.png

type AppBannerProps = {
  source?: ImageSource;
  maxWidth?: number;
  style?: ViewStyle;
};

export default function AppBanner({
  source = banner,
  maxWidth = 560,
  style,
}: AppBannerProps) {
  const inset = useSafeAreaInsets();
  const { width: screenWidth } = useWindowDimensions();

  // Fill the screen minus a little margin, but never exceed maxWidth.
  const width = Math.min(screenWidth - 24, maxWidth);
  const height = width / BANNER_RATIO;

  // Phones: safe-area inset + 8 (unchanged). Web: the inset is 0, so use a fixed value.
  const topPadding = Platform.OS === "web" ? 24 : inset.top + 8;

  return (
    <View style={[styles.header, { paddingTop: topPadding }, style]}>
      <Image
        source={source}
        style={{ width, height, borderRadius: 18 }}
        contentFit="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#3D405B",
    alignItems: "center",
    width: "100%",
    paddingBottom: 8,
  },
});