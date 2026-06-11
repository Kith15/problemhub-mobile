import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { colors } from "../constants/theme";

export default function ScreenHeader({ title, subtitle, back, right, onBack }) {
  const router = useRouter();
  return (
    <View style={styles.header}>
      <View style={styles.left}>
        {back ? (
          <Pressable onPress={() => (onBack ? onBack() : router.back())} hitSlop={12} style={styles.back}>
            <Ionicons name="chevron-back" size={26} color={colors.muted} />
          </Pressable>
        ) : null}
        <View>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
      </View>
      {right}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    minHeight: 64,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: colors.line
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14
  },
  back: {
    marginLeft: -2
  },
  title: {
    color: colors.text,
    fontSize: 22,
    fontWeight: "800"
  },
  subtitle: {
    color: colors.muted,
    fontSize: 16,
    marginTop: 2
  }
});
