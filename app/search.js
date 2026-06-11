import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import Chip from "../components/Chip";
import Screen from "../components/Screen";
import { categories } from "../constants/mockData";
import { colors, radius, shadow } from "../constants/theme";

export default function Search() {
  const router = useRouter();
  return (
    <Screen contentStyle={styles.content}>
      <View style={styles.searchRow}>
        <Pressable onPress={router.back} hitSlop={12}>
          <Ionicons name="chevron-back" size={26} color={colors.muted} />
        </Pressable>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={24} color={colors.muted} />
          <TextInput placeholder="Search problems..." placeholderTextColor={colors.muted} style={styles.input} autoFocus />
        </View>
      </View>
      <View style={styles.filterRow}>
        {["Filters", "Open", "In progress", "Solved"].map((item, index) => (
          <Chip key={item} label={item} style={styles.filter} textStyle={styles.filterText} />
        ))}
      </View>
      <Section icon="time-outline" title="Recent Searches">
        <View style={styles.wrap}>
          {["broken streetlight", "community garden", "bus route", "wifi issues"].map((item) => (
            <Text key={item} style={styles.softChip}>{item}</Text>
          ))}
        </View>
      </Section>
      <Section icon="trending-up-outline" title="Trending Topics">
        <View style={styles.wrap}>
          {["Safety", "Transportation", "Community Events", "Infrastructure"].map((item) => (
            <Text key={item} style={styles.topic}>{item}</Text>
          ))}
        </View>
      </Section>
      <Text style={styles.browse}>Browse by Category</Text>
      <View style={styles.categoryGrid}>
        {categories.slice(0, 8).map(([name, , , iconColor, bg]) => (
          <View key={name} style={styles.category}>
            <View style={[styles.letter, { backgroundColor: bg }]}>
              <Text style={[styles.letterText, { color: iconColor }]}>{name[0]}</Text>
            </View>
            <Text style={styles.categoryText}>{name}</Text>
          </View>
        ))}
      </View>
    </Screen>
  );
}

function Section({ icon, title, children }) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Ionicons name={icon} size={20} color={colors.muted} />
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 0,
    paddingBottom: 60
  },
  searchRow: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 14
  },
  searchBox: {
    flex: 1,
    height: 52,
    borderRadius: radius.md,
    borderWidth: 3,
    borderColor: "#73B8F4",
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 10
  },
  input: {
    flex: 1,
    color: colors.text,
    fontSize: 16
  },
  filterRow: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.line
  },
  filter: {
    height: 32,
    paddingHorizontal: 12
  },
  filterText: {
    fontSize: 14
  },
  section: {
    paddingHorizontal: 16,
    paddingTop: 18
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 12
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "800"
  },
  wrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8
  },
  softChip: {
    color: colors.muted,
    backgroundColor: colors.faint,
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 8,
    overflow: "hidden"
  },
  topic: {
    color: colors.primary,
    backgroundColor: colors.primarySoft,
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 8,
    overflow: "hidden",
    fontWeight: "600"
  },
  browse: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "800",
    marginTop: 24,
    marginHorizontal: 16
  },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    padding: 16
  },
  category: {
    width: "22.5%",
    height: 90,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
    ...shadow
  },
  letter: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8
  },
  letterText: {
    fontSize: 18,
    fontWeight: "800"
  },
  categoryText: {
    color: colors.muted,
    fontSize: 12
  }
});
