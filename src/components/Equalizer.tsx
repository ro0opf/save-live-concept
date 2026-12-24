import { useEffect, useRef, useState } from "react";
import { AccessibilityInfo, Animated, Easing, StyleSheet, View } from "react-native";

const BARS = [0.45, 0.8, 0.6, 1, 0.7, 0.9, 0.5];

export function Equalizer({ active, tint, height = 44 }: { active: boolean; tint: string; height?: number }) {
  const [reduced, setReduced] = useState(false);
  const values = useRef(BARS.map(() => new Animated.Value(0.25))).current;
  useEffect(() => { void AccessibilityInfo.isReduceMotionEnabled().then(setReduced); }, []);
  useEffect(() => {
    if (!active || reduced) {
      values.forEach((value, index) => value.setValue(active ? BARS[index] : 0.25));
      return;
    }
    const loop = Animated.parallel(values.map((value, index) => Animated.loop(Animated.sequence([
      Animated.timing(value, { toValue: BARS[index], duration: 380 + index * 45, easing: Easing.inOut(Easing.quad), useNativeDriver: false }),
      Animated.timing(value, { toValue: 0.25, duration: 420 + index * 35, easing: Easing.inOut(Easing.quad), useNativeDriver: false }),
    ]))));
    loop.start();
    return () => loop.stop();
  }, [active, reduced, values]);
  return (
    <View aria-hidden style={[styles.row, { height }]}>
      {values.map((value, index) => (
        <Animated.View key={index} style={{ width: 5, borderRadius: 3, backgroundColor: tint, height: value.interpolate({ inputRange: [0, 1], outputRange: [0, height] }) }} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({ row: { flexDirection: "row", alignItems: "center", gap: 5 } });
