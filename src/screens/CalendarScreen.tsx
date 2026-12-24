import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { CalendarList, Stars } from "../components/CalendarList";
import { Page } from "../components/Page";
import { Chip, IconButton } from "../components/ui";
import { CALENDAR } from "../data";
import { color } from "../theme";

function dateLabel(offset: number) {
  const day = new Date();
  day.setDate(day.getDate() + offset);
  return `${day.getFullYear()}.${String(day.getMonth() + 1).padStart(2, "0")}.${String(day.getDate()).padStart(2, "0")}`;
}

export function CalendarScreen() {
  const [offset, setOffset] = useState(0), [stars, setStars] = useState(0);
  const items = CALENDAR[offset].filter(item => !stars || item.stars === stars);
  return (
    <Page>
      <View style={styles.dates}>
        <IconButton name="left" label="이전 날짜" disabled={!CALENDAR[offset - 1]} onPress={() => setOffset(offset - 1)} style={styles.arrow} />
        <Text role="heading" aria-level={2} style={styles.date}>{dateLabel(offset)}</Text>
        <IconButton name="right" label="다음 날짜" disabled={!CALENDAR[offset + 1]} onPress={() => setOffset(offset + 1)} style={styles.arrow} />
      </View>
      <View style={styles.chips}>
        <Chip label="전체" selected={!stars} onPress={() => setStars(0)} />
        {[3, 2, 1].map(count => (
          <Chip key={count} label={`중요도 ${count}`} selected={stars === count} onPress={() => setStars(count)}><Stars count={count} size={15} /></Chip>
        ))}
      </View>
      <CalendarList items={items} />
    </Page>
  );
}

const styles = StyleSheet.create({
  dates: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 14 },
  arrow: { backgroundColor: color.card, borderWidth: 1, borderColor: color.line },
  date: { fontSize: 18, fontWeight: "700", color: color.ink, fontVariant: ["tabular-nums"] },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 14 },
});
