import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import AppInput from "../components/AppInput";
import Screen from "../components/Screen";
import { colors, radius } from "../constants/theme";

export default function CreateProblem() {
  const router = useRouter();
  return (
    <Screen contentStyle={styles.content}>
      <View style={styles.header}>
        <Pressable onPress={router.back} hitSlop={12}>
          <Ionicons name="close" size={28} color={colors.muted} />
        </Pressable>
        <Text style={styles.title}>Post a Problem</Text>
        <Pressable style={styles.postButton} onPress={router.back}>
          <Text style={styles.postText}>Post</Text>
        </Pressable>
      </View>

      <View style={styles.form}>
        <AppInput label="Problem Title" required placeholder="Describe your problem briefly..." counter="0/100" />
        <AppInput
          label="Full Description"
          required
          multiline
          placeholder="Provide more details about the problem, its impact, and any context that might help others understand..."
          counter="0/1000"
        />
        <AppInput label="Category" required placeholder="Select a category" rightIcon="chevron-forward" />
        <AppInput label="Location (Optional)" icon="location-outline" placeholder="Add location" />
        <View>
          <Text style={styles.label}>Add Images (Optional)</Text>
          <Pressable style={styles.upload}>
            <View style={styles.uploadIcon}>
              <Ionicons name="image-outline" size={26} color={colors.muted} />
            </View>
            <Text style={styles.uploadText}>Tap to upload images</Text>
          </Pressable>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 0,
    paddingBottom: 32
  },
  header: {
    height: 72,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  title: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "800"
  },
  postButton: {
    height: 36,
    minWidth: 78,
    borderRadius: radius.pill,
    backgroundColor: "#7CB8F2",
    alignItems: "center",
    justifyContent: "center"
  },
  postText: {
    color: "#FFFFFF",
    fontWeight: "700"
  },
  form: {
    padding: 16,
    gap: 16
  },
  label: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8
  },
  upload: {
    height: 128,
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: colors.line,
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center"
  },
  uploadIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: colors.faint,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12
  },
  uploadText: {
    color: colors.muted,
    fontSize: 15
  }
});
