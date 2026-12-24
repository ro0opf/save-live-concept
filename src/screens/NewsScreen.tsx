import { useState } from "react";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { Page } from "../components/Page";
import { Chip, NewsRow, PickCard } from "../components/ui";
import { CATEGORIES, NEWS, type Category } from "../data";
import { useLive } from "../live";
import { color } from "../theme";

export function NewsScreen() {
  const { breaking } = useLive();
  const [category, setCategory] = useState<Category | "전체">("전체");
  const twoColumns = useWindowDimensions().width >= 640;
  const picks = NEWS.filter(item => item.pick);
  const list = [...breaking, ...NEWS.filter(item => !item.pick)].filter(item => category === "전체" || item.category === category);
  return (
    <Page>
      <Text role="heading" aria-level={2} style={styles.heading}>오늘 주요뉴스</Text>
      <View style={[styles.picks, twoColumns && styles.picksRow]}>
        {picks.map(item => <PickCard key={item.id} item={item} style={twoColumns && styles.pickHalf} />)}
      </View>
      <Text role="heading" aria-level={2} style={[styles.heading, styles.second]}>뉴스</Text>
      <View style={styles.chips}>
        {(["전체", ...CATEGORIES] as const).map(name => <Chip key={name} label={name} selected={category === name} onPress={() => setCategory(name)} />)}
      </View>
      <View style={styles.list}>
        {list.map((item, index) => <NewsRow key={item.id} item={item} fresh={item.id === breaking[0]?.id} last={index === list.length - 1} />)}
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  heading: { fontSize: 20, fontWeight: "700", color: color.ink, marginBottom: 12 },
  second: { marginTop: 32 },
  picks: { gap: 8 },
  picksRow: { flexDirection: "row" },
  pickHalf: { flex: 1 },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 12 },
  list: { backgroundColor: color.card, borderRadius: 10, overflow: "hidden" },
});
