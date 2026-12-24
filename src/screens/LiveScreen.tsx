import { useState } from "react";
import { Platform, Pressable, StyleSheet, Switch, Text, useWindowDimensions, View } from "react-native";
import { CalendarList } from "../components/CalendarList";
import { Equalizer } from "../components/Equalizer";
import { Icon } from "../components/Icon";
import { Page } from "../components/Page";
import { LiveBadge } from "../components/Shell";
import { NewsRow, Segmented } from "../components/ui";
import { YouTubePlayer } from "../components/YouTubePlayer";
import { BROADCAST_TITLE } from "../config";
import { CALENDAR, NEWS } from "../data";
import { useLive } from "../live";
import { color, CONTENT_MAX, SPLIT, SPLIT_MAX } from "../theme";

// react-native-web에만 있는 속성이라 React Native 타입에는 없다. 켜졌을 때 손잡이 색을 맞춘다.
const webSwitchProps = Platform.OS === "web" ? { activeThumbColor: "#FFFFFF" } : {};

export function LiveScreen() {
  return useLive().onAir ? <OnAir /> : <OffAir />;
}

function OnAir() {
  const { mode, setMode, breaking } = useLive();
  const [panel, setPanel] = useState<"breaking" | "calendar">("breaking");
  const split = useWindowDimensions().width >= SPLIT;
  const items = [...breaking, ...NEWS.filter(item => item.category === "속보").sort((a, b) => a.minutesAgo - b.minutesAgo)];
  return (
    <Page maxWidth={split ? SPLIT_MAX : CONTENT_MAX}>
      <View style={split && styles.split}>
        <View style={split && styles.watch}>
          <View style={styles.stage}>{mode === "video" ? <YouTubePlayer /> : <RadioStage />}</View>
          <View style={styles.titleRow}>
            <LiveBadge />
            <Text role="heading" aria-level={2} style={styles.title}>{BROADCAST_TITLE}</Text>
          </View>
          <Segmented label="방송 보는 방법" value={mode} onChange={setMode} options={[
            { value: "video", label: "영상으로 보기", icon: "video" },
            { value: "radio", label: "소리만 듣기", icon: "sound" },
          ]} />
          <Text style={styles.hint}>
            {mode === "video" ? "영상은 이 화면에서만 재생됩니다. 다른 메뉴를 보면서 들으려면 ‘소리만 듣기’로 바꾸세요." : "다른 메뉴로 옮겨도 소리가 이어집니다. 데모에서는 방송 대신 샘플 음원이 나옵니다."}
          </Text>
        </View>
        <View style={split && styles.side}>
          <View style={[styles.panelTabs, split && styles.panelTabsSplit]}>
            <Segmented label="함께 볼 정보" value={panel} onChange={setPanel} options={[{ value: "breaking", label: "속보" }, { value: "calendar", label: "오늘 캘린더" }]} />
          </View>
          {panel === "breaking"
            ? <View style={styles.list}>{items.map((item, index) => <NewsRow key={item.id} item={item} fresh={item.id === breaking[0]?.id} last={index === items.length - 1} />)}</View>
            : <CalendarList items={CALENDAR[0]} />}
        </View>
      </View>
    </Page>
  );
}

function RadioStage() {
  const { radioPlaying, toggleRadio } = useLive();
  return (
    <View style={styles.radio}>
      <Equalizer active={radioPlaying} tint="#A9ABFF" height={64} />
      <Pressable role="button" aria-label={radioPlaying ? "일시정지" : "재생"} onPress={toggleRadio} style={styles.radioButton}>
        <Icon name={radioPlaying ? "pause" : "play"} size={28} color={color.ink} />
      </Pressable>
      <Text style={styles.radioText}>{radioPlaying ? "소리만 듣는 중" : "일시정지됨"}</Text>
    </View>
  );
}

function OffAir() {
  const { alertsOn, setAlertsOn } = useLive();
  return (
    <Page>
      <View style={styles.off}>
        <Icon name="live" size={40} color={color.muted} />
        <Text role="heading" aria-level={2} style={styles.offTitle}>지금은 방송 중이 아닙니다</Text>
        <Text style={styles.offText}>맨 위의 ‘방송 시작하기’를 누르면 방송이 켜졌을 때의 화면을 볼 수 있습니다.</Text>
      </View>
      <View style={styles.setting}>
        <Icon name="bell" size={22} color={color.text} />
        <View style={styles.settingTexts}>
          <Text style={styles.settingTitle}>방송 시작 알림</Text>
          <Text style={styles.settingNote}>방송이 켜지면 바로 알려 드립니다.</Text>
        </View>
        <Switch aria-label="방송 시작 알림" value={alertsOn} onValueChange={setAlertsOn} trackColor={{ true: color.primary, false: "#C9D1DA" }} thumbColor="#FFFFFF" {...webSwitchProps} />
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  split: { flexDirection: "row", alignItems: "flex-start", gap: 24 },
  watch: { flex: 1, minWidth: 0 },
  side: { width: 360 },
  stage: { width: "100%", aspectRatio: 16 / 9, backgroundColor: color.stage, borderRadius: 12, overflow: "hidden" },
  titleRow: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 16, marginBottom: 14 },
  title: { flex: 1, fontSize: 18, lineHeight: 25, fontWeight: "700", color: color.ink },
  hint: { fontSize: 13, lineHeight: 19, color: color.muted, marginTop: 10 },
  panelTabs: { marginTop: 24, marginBottom: 12 },
  panelTabsSplit: { marginTop: 0 },
  list: { backgroundColor: color.card, borderRadius: 10, overflow: "hidden" },
  radio: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
  radioButton: { width: 56, height: 56, borderRadius: 28, backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center" },
  radioText: { color: color.stageText, fontSize: 13 },
  off: { alignItems: "center", gap: 8, paddingVertical: 56, paddingHorizontal: 20 },
  offTitle: { fontSize: 18, fontWeight: "700", color: color.ink, marginTop: 6 },
  offText: { fontSize: 14, lineHeight: 21, color: color.text, textAlign: "center", maxWidth: 320 },
  setting: { flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: color.card, borderRadius: 10, padding: 16 },
  settingTexts: { flex: 1, gap: 2 },
  settingTitle: { fontSize: 15, fontWeight: "700", color: color.ink },
  settingNote: { fontSize: 13, color: color.muted },
});
