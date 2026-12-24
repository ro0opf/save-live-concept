import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BROADCAST_TITLE } from "../config";
import { useLive, type Tab } from "../live";
import { color, CONTENT_MAX, SPLIT, SPLIT_MAX, WIDE } from "../theme";
import { Icon, type IconName } from "./Icon";
import { MiniPlayer } from "./MiniPlayer";
import { PushBanner } from "./PushBanner";

const TABS: { id: Tab; label: string; icon: IconName }[] = [
  { id: "news", label: "뉴스", icon: "news" },
  { id: "calendar", label: "캘린더", icon: "calendar" },
  { id: "live", label: "방송", icon: "live" },
];

export function Shell({ children }: { children: ReactNode }) {
  const { tab, onAir, mode, pushVisible } = useLive();
  const { width } = useWindowDimensions();
  const wide = width >= WIDE;
  const headerMax = tab === "live" && onAir && width >= SPLIT ? SPLIT_MAX : CONTENT_MAX;
  const insets = useSafeAreaInsets();
  // 알림이 떠 있는 동안에는 같은 내용을 두 번 보여주지 않고, 알림이 사라진 뒤에 줄로 남긴다.
  const showOnAirBar = onAir && tab !== "live" && !pushVisible;
  const showMini = onAir && mode === "radio" && tab !== "live";
  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <DemoStrip />
      <View style={styles.main}>
        {wide && <View style={styles.rail}><Tabs vertical /></View>}
        <View style={styles.column}>
          <View style={styles.header}>
            <View style={[styles.headerInner, { maxWidth: headerMax }]}>
              <Text style={styles.brand}>SAVE <Text style={styles.brandSub}>라이브 콘셉트</Text></Text>
            </View>
          </View>
          {showOnAirBar && <OnAirBar />}
          <View style={styles.content}>{children}</View>
          {showMini && <MiniPlayer />}
        </View>
      </View>
      {!wide && <View style={[styles.bottom, { paddingBottom: Math.max(insets.bottom, 8) }]}><Tabs /></View>}
      <PushBanner />
    </View>
  );
}

/** 제품 화면이 아니라 데모를 조작하는 줄. */
function DemoStrip() {
  const { onAir, startBroadcast, endBroadcast } = useLive();
  return (
    <View style={styles.demo}>
      <Text style={styles.demoText}>비공식 콘셉트 데모 · 가상 데이터</Text>
      <Pressable role="button" onPress={onAir ? endBroadcast : startBroadcast} style={styles.demoButton}>
        <Text style={styles.demoButtonText}>{onAir ? "방송 종료하기" : "방송 시작하기"}</Text>
      </Pressable>
    </View>
  );
}

function Tabs({ vertical }: { vertical?: boolean }) {
  const { tab, goTo, onAir } = useLive();
  return (
    <View role="tablist" aria-label="메뉴" style={vertical ? styles.tabsVertical : styles.tabs}>
      {TABS.map(item => {
        const on = item.id === tab, tint = on ? color.primary : color.muted;
        return (
          <Pressable key={item.id} role="tab" aria-selected={on} aria-label={item.id === "live" && onAir ? "방송, 방송 중" : item.label} onPress={() => goTo(item.id)} style={vertical ? styles.tabVertical : styles.tab}>
            <View>
              <Icon name={item.icon} color={tint} />
              {item.id === "live" && onAir && <View style={styles.dot} />}
            </View>
            <Text style={[styles.tabText, on && styles.tabTextOn]}>{item.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function OnAirBar() {
  const { goTo } = useLive();
  return (
    <Pressable role="button" aria-label={`방송 중, ${BROADCAST_TITLE}, 보러 가기`} onPress={() => goTo("live")} style={styles.onAir}>
      <View style={styles.onAirInner}>
        <LiveBadge />
        <Text numberOfLines={1} style={styles.onAirTitle}>{BROADCAST_TITLE}</Text>
        <Text style={styles.onAirGo}>보러 가기</Text>
        <Icon name="right" size={16} color={color.live} />
      </View>
    </Pressable>
  );
}

export function LiveBadge() {
  return <View style={styles.badge}><View style={styles.badgeDot} /><Text style={styles.badgeText}>방송 중</Text></View>;
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: color.bg },
  main: { flex: 1, flexDirection: "row" },
  column: { flex: 1, minWidth: 0 },
  content: { flex: 1 },
  demo: { backgroundColor: color.ink, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12, paddingLeft: 16, paddingRight: 8, paddingVertical: 6 },
  demoText: { flex: 1, color: color.stageText, fontSize: 12, lineHeight: 17 },
  demoButton: { minHeight: 36, borderRadius: 8, backgroundColor: "#FFFFFF", paddingHorizontal: 14, justifyContent: "center" },
  demoButtonText: { fontSize: 13, fontWeight: "700", color: color.ink },
  header: { height: 52, justifyContent: "center", paddingHorizontal: 16 },
  headerInner: { width: "100%", alignSelf: "center" },
  brand: { fontSize: 19, fontWeight: "800", color: color.ink },
  brandSub: { fontSize: 14, fontWeight: "400", color: color.muted },
  rail: { width: 76, borderRightWidth: 1, borderRightColor: color.line, paddingTop: 14 },
  tabsVertical: { gap: 6 },
  tabVertical: { height: 58, alignItems: "center", justifyContent: "center", gap: 4 },
  bottom: { backgroundColor: color.card, borderTopLeftRadius: 18, borderTopRightRadius: 18, borderTopWidth: 1, borderColor: color.line },
  tabs: { flexDirection: "row" },
  tab: { flex: 1, minHeight: 58, alignItems: "center", justifyContent: "center", gap: 4, paddingTop: 6 },
  tabText: { fontSize: 11, color: color.muted },
  tabTextOn: { color: color.primaryText, fontWeight: "700" },
  dot: { position: "absolute", top: -2, right: -4, width: 9, height: 9, borderRadius: 5, backgroundColor: color.live, borderWidth: 1.5, borderColor: "#FFFFFF" },
  onAir: { backgroundColor: color.liveSoft, paddingHorizontal: 16 },
  onAirInner: { width: "100%", maxWidth: CONTENT_MAX, alignSelf: "center", minHeight: 44, flexDirection: "row", alignItems: "center", gap: 8 },
  onAirTitle: { flex: 1, fontSize: 14, fontWeight: "700", color: color.ink },
  onAirGo: { fontSize: 13, fontWeight: "700", color: color.live },
  badge: { flexDirection: "row", alignItems: "center", gap: 5, backgroundColor: color.live, borderRadius: 5, paddingHorizontal: 7, paddingVertical: 3 },
  badgeDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#FFFFFF" },
  badgeText: { color: "#FFFFFF", fontSize: 12, fontWeight: "700" },
});
