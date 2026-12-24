import { Pressable, StyleSheet, Text, View } from "react-native";
import { BROADCAST_TITLE } from "../config";
import { useLive } from "../live";
import { color, CONTENT_MAX } from "../theme";
import { Equalizer } from "./Equalizer";
import { IconButton } from "./ui";

export function MiniPlayer() {
  const { goTo, radioPlaying, toggleRadio, stopRadio } = useLive();
  return (
    <View role="region" aria-label="라디오 모드" style={styles.wrap}>
      <View style={styles.bar}>
        <Pressable role="button" aria-label="방송 화면으로 돌아가기" onPress={() => goTo("live")} style={styles.body}>
          <Equalizer active={radioPlaying} tint={color.primary} height={22} />
          <View style={styles.texts}>
            <Text numberOfLines={1} style={styles.title}>{BROADCAST_TITLE}</Text>
            <Text style={styles.note}>{radioPlaying ? "소리만 듣는 중" : "일시정지됨"}</Text>
          </View>
        </Pressable>
        <IconButton name={radioPlaying ? "pause" : "play"} label={radioPlaying ? "일시정지" : "재생"} onPress={toggleRadio} tint={color.primary} />
        <IconButton name="close" label="라디오 모드 끄기" onPress={stopRadio} tint={color.muted} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: 12, paddingBottom: 10, paddingTop: 4 },
  bar: { width: "100%", maxWidth: CONTENT_MAX, alignSelf: "center", flexDirection: "row", alignItems: "center", gap: 2, backgroundColor: color.card, borderWidth: 1, borderColor: color.primaryLine, borderRadius: 14, paddingRight: 6 },
  body: { flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 10, paddingLeft: 14 },
  texts: { flex: 1, minWidth: 0, gap: 1 },
  title: { fontSize: 14, fontWeight: "700", color: color.ink },
  note: { fontSize: 12, color: color.muted },
});
