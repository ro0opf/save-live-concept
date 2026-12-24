import { useEffect, useRef } from "react";
import { Animated, Easing, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BROADCAST_TITLE } from "../config";
import { useLive } from "../live";
import { color } from "../theme";
import { Icon } from "./Icon";
import { IconButton } from "./ui";

/** 푸시 알림을 흉내 낸 배너. 실제 푸시를 보내지 않는다. */
export function PushBanner() {
  const { pushVisible } = useLive();
  return pushVisible ? <Banner /> : null;
}

function Banner() {
  const { goTo, dismissPush } = useLive();
  const insets = useSafeAreaInsets();
  const shift = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(shift, { toValue: 1, duration: 260, easing: Easing.out(Easing.cubic), useNativeDriver: false }).start();
  }, [shift]);
  return (
    <View style={[styles.layer, { top: insets.top + 56 }]}>
      <Animated.View role="alert" style={[styles.card, { opacity: shift, transform: [{ translateY: shift.interpolate({ inputRange: [0, 1], outputRange: [-28, 0] }) }] }]}>
        <Pressable role="button" aria-label="방송 알림 열기" onPress={() => goTo("live")} style={styles.body}>
          <View style={styles.icon}><Icon name="live" size={22} color="#FFFFFF" /></View>
          <View style={styles.texts}>
            <Text style={styles.title}>방송이 시작됐어요</Text>
            <Text numberOfLines={1} style={styles.message}>{BROADCAST_TITLE}</Text>
          </View>
        </Pressable>
        <IconButton name="close" label="알림 닫기" onPress={dismissPush} tint={color.muted} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  layer: { position: "absolute", left: 12, right: 12, alignItems: "center", pointerEvents: "box-none" },
  card: { width: "100%", maxWidth: 420, flexDirection: "row", alignItems: "center", backgroundColor: color.card, borderRadius: 16, paddingRight: 6, boxShadow: "0 10px 30px rgba(31, 36, 40, 0.18)" },
  body: { flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center", gap: 12, padding: 12 },
  icon: { width: 40, height: 40, borderRadius: 10, backgroundColor: color.primary, alignItems: "center", justifyContent: "center" },
  texts: { flex: 1, minWidth: 0, gap: 2 },
  title: { fontSize: 15, fontWeight: "700", color: color.ink },
  message: { fontSize: 13, color: color.text },
});
