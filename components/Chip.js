import { Pressable, StyleSheet, Text } from "react-native";
import { colors, radius } from "../constants/theme";

export default function Chip({ label, active, style, textStyle }) {
  return (
    <Pressable style={[styles.chip, active && styles.active, style]}>
      <Text style={[styles.text, active && styles.activeText, textStyle]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    height: 36,
    paddingHorizontal: 16,
    borderRadius: radius.pill,
    backgroundColor: colors.faint,
    alignItems: "center",
    justifyContent: "center"
  },
  active: {
    backgroundColor: colors.primary
  },
  text: {
    color: colors.muted,
    fontWeight: "600"
  },
  activeText: {
    color: "#FFFFFF"
  }
});
