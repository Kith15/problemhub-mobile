import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text } from "react-native";
import { colors, radius } from "../constants/theme";

export default function AppButton({ title, icon = "arrow-forward", variant = "primary", style, textStyle, ...props }) {
  const secondary = variant === "secondary";
  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        secondary && styles.secondary,
        pressed && { opacity: 0.82 },
        style
      ]}
      {...props}
    >
      <Text style={[styles.text, secondary && styles.secondaryText, textStyle]}>{title}</Text>
      {icon ? <Ionicons name={icon} size={18} color={secondary ? colors.text : "#FFFFFF"} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 56,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8
  },
  secondary: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line
  },
  text: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700"
  },
  secondaryText: {
    color: colors.text
  }
});
