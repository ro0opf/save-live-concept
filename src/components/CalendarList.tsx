import { StyleSheet, Text, View } from "react-native";
import type { CalendarItem } from "../data";
import { color } from "../theme";
import { Icon } from "./Icon";

export function Stars({ count, size = 13 }: { count: number; size?: number }) {
  return (
    <View role="img" aria-label={`중요도 ${count}`} style={styles.stars}>
      {[1, 2, 3].map(n => <Icon key={n} name="star" size={size} color={n <= count ? color.star : color.starOff} />)}
    </View>
  );
}

export function CalendarList({ items }: { items: CalendarItem[] }) {
  if (!items.length) return <View style={styles.card}><Text style={styles.empty}>이 조건에 맞는 일정이 없습니다.</Text></View>;
  return (
    <View style={styles.card}>
      {items.map((item, index) => (
        <View key={item.id} style={[styles.row, index < items.length - 1 && styles.divider]}>
          <Text style={styles.time}>{item.time}</Text>
          <View style={styles.body}>
            <Text style={styles.title}>{item.title}</Text>
            <Stars count={item.stars} />
          </View>
          {item.forecast && (
            <View style={styles.values}>
              <Text style={styles.value}>예상 {item.forecast}</Text>
              <Text style={styles.previous}>이전 {item.previous}</Text>
            </View>
          )}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: color.card, borderRadius: 10, overflow: "hidden" },
  row: { flexDirection: "row", alignItems: "center", gap: 14, paddingHorizontal: 16, paddingVertical: 14 },
  divider: { borderBottomWidth: 1, borderBottomColor: color.line },
  time: { width: 46, fontSize: 14, fontWeight: "700", color: color.text, fontVariant: ["tabular-nums"] },
  body: { flex: 1, gap: 5 },
  title: { fontSize: 15, lineHeight: 21, fontWeight: "700", color: color.ink },
  stars: { flexDirection: "row", gap: 2 },
  values: { alignItems: "flex-end", gap: 3 },
  value: { fontSize: 13, fontWeight: "700", color: color.ink, fontVariant: ["tabular-nums"] },
  previous: { fontSize: 12, color: color.muted, fontVariant: ["tabular-nums"] },
  empty: { padding: 28, textAlign: "center", fontSize: 14, color: color.muted },
});
