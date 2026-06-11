import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { colors, radius } from "../constants/theme";

export default function AppInput({ label, icon, rightIcon, multiline, counter, required, style, ...props }) {
  return (
    <View style={style}>
      {label ? (
        <Text style={styles.label}>
          {label} {required ? <Text style={styles.required}>*</Text> : null}
        </Text>
      ) : null}
      <View style={[styles.field, multiline && styles.multiline]}>
        {icon ? <Ionicons name={icon} size={21} color={colors.muted} /> : null}
        <TextInput
          placeholderTextColor={colors.muted}
          style={[styles.input, multiline && styles.textArea]}
          multiline={multiline}
          {...props}
        />
        {rightIcon ? <Ionicons name={rightIcon} size={21} color={colors.muted} /> : null}
      </View>
      {counter ? <Text style={styles.counter}>{counter}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8
  },
  required: {
    color: colors.danger
  },
  field: {
    minHeight: 58,
    borderRadius: radius.md,
    backgroundColor: colors.faint,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12
  },
  multiline: {
    minHeight: 142,
    alignItems: "flex-start",
    paddingTop: 14
  },
  input: {
    flex: 1,
    color: colors.text,
    fontSize: 16
  },
  textArea: {
    minHeight: 112,
    textAlignVertical: "top",
    lineHeight: 24
  },
  counter: {
    color: colors.muted,
    textAlign: "right",
    fontSize: 13,
    marginTop: 6
  }
});
