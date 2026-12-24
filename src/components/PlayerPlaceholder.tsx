import { StyleSheet, Text, View } from "react-native";
import { color } from "../theme";
import { Icon } from "./Icon";

export function PlayerPlaceholder() {
  return (
    <View style={styles.box}>
      <Icon name="video" size={40} color={color.stageText} />
      <Text style={styles.title}>YouTube 플레이어 자리</Text>
      <Text style={styles.note}>이 데모에는 방송 영상을 연결하지 않았습니다.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, alignItems: "center", justifyContent: "center", gap: 6, padding: 16 },
  title: { color: "#FFFFFF", fontSize: 16, fontWeight: "700", marginTop: 4 },
  note: { color: color.stageText, fontSize: 13, textAlign: "center" },
});
