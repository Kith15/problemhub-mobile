import { Ionicons } from "@expo/vector-icons";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { colors, radius, shadow } from "../constants/theme";

export default function ProblemCard({ item }) {
  const router = useRouter();
  return (
    <Pressable style={({ pressed }) => [styles.card, pressed && { opacity: 0.9 }]} onPress={() => router.push(`/problem/${item.id}`)}>
      <View style={styles.topRow}>
        <View style={styles.authorRow}>
          <Image source={item.avatar} style={styles.avatar} />
          <View>
            <Text style={styles.author}>{item.author}</Text>
            <View style={styles.metaRow}>
              <Ionicons name="time-outline" size={14} color={colors.muted} />
              <Text style={styles.meta}>{item.time}</Text>
            </View>
          </View>
        </View>
        <View style={[styles.status, item.status !== "Open" && styles.progress]}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
      </View>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.excerpt}>{item.excerpt}</Text>
      <View style={styles.tagRow}>
        <View style={[styles.tag, { backgroundColor: item.categoryColor }]}>
          <Text style={[styles.tagText, { color: item.categoryText }]}>{item.category}</Text>
        </View>
        <Ionicons name="location-outline" size={14} color={colors.muted} />
        <Text style={styles.location}>{item.location}</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.footer}>
        <View style={styles.metrics}>
          <Ionicons name="eye-outline" size={17} color={colors.muted} />
          <Text style={styles.metricText}>{item.views}</Text>
          <Ionicons name="chatbubble-outline" size={17} color={colors.muted} />
          <Text style={styles.metricText}>{item.comments}</Text>
        </View>
        <Text style={styles.metricText}>{item.helpers} helping</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: 16,
    marginBottom: 16,
    ...shadow
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start"
  },
  authorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21
  },
  author: {
    color: colors.text,
    fontWeight: "700",
    fontSize: 15
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 2
  },
  meta: {
    color: colors.muted,
    fontSize: 13
  },
  status: {
    backgroundColor: colors.success,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radius.pill
  },
  progress: {
    backgroundColor: colors.warning
  },
  statusText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 12
  },
  title: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "800",
    lineHeight: 22,
    marginTop: 16
  },
  excerpt: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 24,
    marginTop: 8
  },
  tagRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 12
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radius.pill,
    marginRight: 4
  },
  tagText: {
    fontWeight: "600",
    fontSize: 12
  },
  location: {
    color: colors.muted,
    fontSize: 12,
    flexShrink: 1
  },
  divider: {
    height: 1,
    backgroundColor: colors.line,
    marginVertical: 13
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  metrics: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7
  },
  metricText: {
    color: colors.muted,
    fontSize: 13,
    marginRight: 10
  }
});
