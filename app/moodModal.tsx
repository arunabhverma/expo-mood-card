import { AnimatedText } from "@/components/AnimatedText";
import { MoodShape } from "@/components/MoodShape";
import Slider from "@react-native-community/slider";
import { useTheme } from "@react-navigation/native";
import { GlassView } from "expo-glass-effect";
import React, { useState } from "react";
import { PlatformColor, StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";

const texts = [
  "Melancholy",
  "Tired",
  "Bored",
  "Calm",
  "Happy",
  "Super Happy",
  "Awesome",
];

const colors = [
  "#775FDE",
  "#73A4F0",
  "#86CFED",
  "#BEDEAF",
  "#E2D077",
  "#FDCA7E",
  "#FBA4A8",
];

export default function Index() {
  const theme = useTheme();
  const value = useSharedValue(0);
  const [currentText, setCurrentText] = useState(0);

  useAnimatedReaction(
    () => value.value,
    (sliderValue) => {
      const newValue = Math.round(sliderValue * (texts.length - 1));
      scheduleOnRN(setCurrentText, newValue);
    }
  );

  const animatedColor = useAnimatedStyle(() => ({
    backgroundColor: withTiming(colors[currentText]),
  }));

  return (
    <View style={styles.container}>
      <GlassView style={styles.glassView} isInteractive>
        <AnimatedText
          text={texts[currentText]}
          style={[styles.text, { color: theme.colors.text }]}
        />
        <Animated.View
          style={[
            {
              width: 150,
              height: 150,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 75,
            },
            animatedColor,
          ]}
        >
          <MoodShape progress={currentText} />
        </Animated.View>
        <View
          style={[
            [
              styles.sliderContainer,
              { backgroundColor: theme.colors.background },
            ],
          ]}
        >
          <Slider
            style={{ width: "100%" }}
            minimumValue={0}
            maximumValue={1}
            onValueChange={(sliderValue) => {
              value.value = sliderValue;
            }}
            minimumTrackTintColor={PlatformColor("systemGreenColor")}
          />
        </View>
      </GlassView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  text: {
    fontSize: 20,
    fontWeight: "bold",
  },
  glassView: {
    paddingTop: 30,
    paddingBottom: 30,
    paddingHorizontal: 30,
    gap: 30,
    borderRadius: 45,
    bottom: 50,
    borderCurve: "continuous",
    justifyContent: "center",
    alignItems: "center",
    width: "95%",
  },
  sliderContainer: {
    width: "100%",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.8)",
  },
});
