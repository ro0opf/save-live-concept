import type { ReactNode } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { CONTENT_MAX } from "../theme";

export function Page({ children, maxWidth = CONTENT_MAX }: { children: ReactNode; maxWidth?: number }) {
  return <ScrollView contentContainerStyle={styles.scroll}><View style={[styles.inner, { maxWidth }]}>{children}</View></ScrollView>;
}

const styles = StyleSheet.create({
  scroll: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 28 },
  inner: { width: "100%", alignSelf: "center" },
});
