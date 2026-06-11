import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import Screen from "../../components/Screen";
import ScreenHeader from "../../components/ScreenHeader";
import { categories } from "../../constants/mockData";
import { colors, radius, shadow } from "../../constants/theme";

export default function Categories() {
  return (
    <Screen contentStyle={styles.content}>
      <ScreenHeader title="Categories" subtitle="Browse problems by category" />
      <View style={styles.grid}>
        {categories.map(([name, count, icon, iconColor, bg]) => (
          <View key={name} style={styles.card}>
            <View style={[styles.iconWrap, { backgroundColor: bg }]}>
              <Ionicons name={icon} size={28} color={iconColor} />
            </View>
            <Text style={styles.name}>{name}</Text>
            <Text style={styles.count}>{count}</Text>
            <Text style={styles.count}>problems</Text>
          </View>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 0,
    paddingBottom: 96
  },
  grid: {
    padding: 16,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12
  },
  card: {
    width: "30.9%",
    minHeight: 205,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
    ...shadow
  },
  iconWrap: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14
  },
  name: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 6
  },
  count: {
    color: colors.muted,
    fontSize: 13,
    textAlign: "center"
  }
});
