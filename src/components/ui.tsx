import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from "react-native";
import type { News } from "../data";
import { color } from "../theme";
import { Icon, type IconName } from "./Icon";

export function Chip({ label, selected, onPress, children }: { label: string; selected: boolean; onPress: () => void; children?: ReactNode }) {
  return (
    <Pressable role="button" aria-label={label} aria-pressed={selected} onPress={onPress} style={[styles.chip, selected && styles.chipOn]}>
      {children ?? <Text style={[styles.chipText, selected && styles.chipTextOn]}>{label}</Text>}
    </Pressable>
  );
}

export function IconButton({ name, label, onPress, disabled, tint = color.text, style }: { name: IconName; label: string; onPress: () => void; disabled?: boolean; tint?: string; style?: StyleProp<ViewStyle> }) {
  return (
    <Pressable role="button" aria-label={label} disabled={disabled} onPress={onPress} hitSlop={4} style={[styles.iconButton, disabled && styles.disabled, style]}>
      <Icon name={name} size={20} color={tint} />
    </Pressable>
  );
}

export type Option<T extends string> = { value: T; label: string; icon?: IconName };
export function Segmented<T extends string>({ label, options, value, onChange }: { label: string; options: Option<T>[]; value: T; onChange: (value: T) => void }) {
  return (
    <View role="tablist" aria-label={label} style={styles.segmented}>
      {options.map(option => {
        const on = option.value === value;
        return (
          <Pressable key={option.value} role="tab" aria-selected={on} onPress={() => onChange(option.value)} style={[styles.segment, on && styles.segmentOn]}>
            {option.icon && <Icon name={option.icon} size={18} color={on ? color.primaryText : color.muted} />}
            <Text style={[styles.segmentText, on && styles.segmentTextOn]}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const age = (minutes: number) => minutes < 1 ? "방금" : `${minutes}분 전`;

export function NewsRow({ item, fresh, last }: { item: News; fresh?: boolean; last?: boolean }) {
  return (
    <View style={[styles.news, !last && styles.divider, fresh && styles.newsFresh]}>
      <NewsBody item={item} fresh={fresh} />
    </View>
  );
}

export function PickCard({ item, style }: { item: News; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.pick, style]}><NewsBody item={item} /></View>;
}

function NewsBody({ item, fresh }: { item: News; fresh?: boolean }) {
  return <>
    <View style={styles.newsMeta}>
      <Text style={[styles.badge, item.category === "속보" && styles.badgeBreaking]}>{item.category}</Text>
      <Text style={[styles.age, fresh && styles.ageFresh]}>{age(item.minutesAgo)}</Text>
    </View>
    <Text style={styles.newsTitle}>{item.title}</Text>
    <View style={styles.tags}>{item.tags.map(tag => <Text key={tag} style={styles.tag}>{tag}</Text>)}</View>
  </>;
}

const styles = StyleSheet.create({
  chip: { minHeight: 36, paddingHorizontal: 14, borderRadius: 18, backgroundColor: color.card, alignItems: "center", justifyContent: "center", flexDirection: "row" },
  chipOn: { backgroundColor: color.ink },
  chipText: { fontSize: 14, color: color.text },
  chipTextOn: { color: "#FFFFFF", fontWeight: "700" },
  iconButton: { width: 40, height: 40, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  disabled: { opacity: 0.35 },
  segmented: { flexDirection: "row", backgroundColor: "#E9EDF2", borderRadius: 10, padding: 3 },
  segment: { flex: 1, minHeight: 38, borderRadius: 8, flexDirection: "row", gap: 6, alignItems: "center", justifyContent: "center", paddingHorizontal: 10 },
  segmentOn: { backgroundColor: color.card },
  segmentText: { fontSize: 14, color: color.muted },
  segmentTextOn: { color: color.primaryText, fontWeight: "700" },
  news: { paddingHorizontal: 16, paddingVertical: 14, backgroundColor: color.card },
  newsFresh: { backgroundColor: color.primarySoft },
  divider: { borderBottomWidth: 1, borderBottomColor: color.line },
  pick: { padding: 16, borderRadius: 10, borderWidth: 1, borderColor: color.primaryLine, backgroundColor: color.primarySoft },
  newsMeta: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 8 },
  badge: { fontSize: 12, fontWeight: "700", color: color.primaryText, backgroundColor: "#DFE1FD", borderRadius: 4, overflow: "hidden", paddingHorizontal: 6, paddingVertical: 2 },
  badgeBreaking: { color: "#B4282E", backgroundColor: color.liveSoft },
  age: { fontSize: 12, color: color.muted },
  ageFresh: { color: color.primaryText, fontWeight: "700" },
  newsTitle: { fontSize: 16, lineHeight: 24, fontWeight: "700", color: color.ink },
  tags: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 8 },
  tag: { fontSize: 12, color: color.text, borderWidth: 1, borderColor: color.line, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 2, backgroundColor: color.card },
});
