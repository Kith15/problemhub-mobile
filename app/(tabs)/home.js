import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useEffect, useState } from "react";
import Chip from "../../components/Chip";
import ProblemCard from "../../components/ProblemCard";
import Screen from "../../components/Screen";
import StateView from "../../components/StateView";
import { colors, radius } from "../../constants/theme";
import { useRouter } from "expo-router";
import { getHomeData } from "../../services/problemService";

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);

  useEffect(() => {
    let mounted = true;
    getHomeData().then(({ problems }) => {
      if (!mounted) return;
      setItems(problems);
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <Screen contentStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>ProblemHub</Text>
          <Text style={styles.subtitle}>Your community needs you</Text>
        </View>
        <View style={styles.headerActions}>
          <Pressable style={styles.iconButton} onPress={() => router.push("/search")}>
            <Ionicons name="search-outline" size={24} color={colors.muted} />
          </Pressable>
          <Pressable style={styles.iconButton} onPress={() => router.push("/(tabs)/alerts")}>
            <Ionicons name="notifications-outline" size={24} color={colors.muted} />
            <View style={styles.dot} />
          </Pressable>
        </View>
      </View>
      <View style={styles.filters}>
        {["All", "Trending", "Nearby", "Recent"].map((filter, index) => (
          <Chip key={filter} label={filter} active={index === 0} />
        ))}
      </View>
      {loading ? <StateView loading title="Loading problems" /> : null}
      {!loading && items.length === 0 ? (
        <StateView title="No problems yet" message="Be the first to share a community issue that needs attention." />
      ) : null}
      {!loading && items.map((problem) => <ProblemCard key={problem.id} item={problem} />)}
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: 18
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16
  },
  title: {
    color: colors.text,
    fontSize: 22,
    fontWeight: "900"
  },
  subtitle: {
    color: colors.muted,
    fontSize: 16,
    marginTop: 2
  },
  headerActions: {
    flexDirection: "row",
    gap: 10
  },
  iconButton: {
    width: 42,
    height: 42,
    borderRadius: radius.pill,
    backgroundColor: colors.faint,
    alignItems: "center",
    justifyContent: "center"
  },
  dot: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#D91E37"
  },
  filters: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 28
  }
});
