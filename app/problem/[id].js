import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import AppButton from "../../components/AppButton";
import AppInput from "../../components/AppInput";
import Screen from "../../components/Screen";
import ScreenHeader from "../../components/ScreenHeader";
import { aiSuggestions, problems } from "../../constants/mockData";
import { colors, radius } from "../../constants/theme";

export default function ProblemDetails() {
  const { id } = useLocalSearchParams();
  const problem = problems.find((item) => item.id === id) || problems[0];

  return (
    <View style={styles.root}>
      <Screen contentStyle={styles.content}>
        <ScreenHeader
          back
          right={
            <View style={styles.actions}>
              <Ionicons name="bookmark-outline" size={24} color={colors.muted} />
              <Ionicons name="share-social-outline" size={24} color={colors.muted} />
              <Ionicons name="ellipsis-horizontal" size={24} color={colors.muted} />
            </View>
          }
        />
        <View style={styles.body}>
          <View style={styles.authorRow}>
            <Image source={problem.avatar} style={styles.avatar} />
            <View>
              <Text style={styles.author}>{problem.author}</Text>
              <Text style={styles.time}>◷ 793d ago</Text>
            </View>
            <View style={styles.status}>
              <Text style={styles.statusText}>{problem.status}</Text>
            </View>
          </View>
          <Text style={styles.title}>{problem.title}</Text>
          <View style={styles.tagRow}>
            <View style={[styles.tag, { backgroundColor: problem.categoryColor }]}>
              <Text style={[styles.tagText, { color: problem.categoryText }]}>{problem.category}</Text>
            </View>
            <Ionicons name="location-outline" size={17} color={colors.muted} />
            <Text style={styles.location}>{problem.location}</Text>
          </View>
          <Text style={styles.description}>{problem.body}</Text>
          <View style={styles.divider} />
          <View style={styles.metrics}>
            <Ionicons name="eye-outline" size={18} color={colors.muted} />
            <Text style={styles.metricText}>{problem.views} views</Text>
            <Ionicons name="chatbubble-outline" size={18} color={colors.muted} />
            <Text style={styles.metricText}>{problem.comments} comments</Text>
          </View>
          <View style={styles.divider} />
          <Text style={styles.helping}>{problem.helpers} people helping</Text>
          <View style={styles.helper}>
            <Image source={require("../../assets/images/avatar-mike.png")} style={styles.helperAvatar} />
            <Text style={styles.helperName}>Mike Rodriguez</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.aiHeader}>
            <Ionicons name="sparkles-outline" size={24} color={colors.primary} />
            <Text style={styles.aiTitle}>AI-Powered Suggestions</Text>
          </View>
          <View style={styles.aiBox}>
            {aiSuggestions.map((suggestion, index) => (
              <View key={suggestion} style={styles.suggestion}>
                <Text style={styles.number}>{index + 1}</Text>
                <Text style={styles.suggestionText}>{suggestion}</Text>
              </View>
            ))}
          </View>
        </View>
      </Screen>
      <View style={styles.commentBar}>
        <Image source={require("../../assets/images/avatar-alex.png")} style={styles.commentAvatar} />
        <View style={styles.commentInput}>
          <AppInput placeholder="Add a comment..." style={{ flex: 1 }} />
          <Pressable style={styles.send}>
            <Ionicons name="paper-plane-outline" size={22} color="#FFFFFF" />
          </Pressable>
        </View>
      </View>
      <View style={styles.bottomActions}>
        <AppButton title="Report" icon="flag-outline" variant="secondary" style={styles.actionButton} />
        <AppButton title="Volunteer to Help" icon={null} style={styles.actionButton} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background
  },
  content: {
    padding: 0,
    paddingBottom: 180
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 22,
    marginRight: 16
  },
  body: {
    padding: 16
  },
  authorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26
  },
  author: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "800"
  },
  time: {
    color: colors.muted,
    marginTop: 2
  },
  status: {
    marginLeft: "auto",
    backgroundColor: colors.success,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radius.pill
  },
  statusText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 12
  },
  title: {
    color: colors.text,
    fontSize: 21,
    lineHeight: 26,
    fontWeight: "900",
    marginTop: 20
  },
  tagRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginTop: 14
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radius.pill
  },
  tagText: {
    fontSize: 12,
    fontWeight: "700"
  },
  location: {
    color: colors.muted,
    fontSize: 14,
    flexShrink: 1
  },
  description: {
    color: colors.text,
    fontSize: 17,
    lineHeight: 25,
    marginTop: 24
  },
  divider: {
    height: 1,
    backgroundColor: colors.line,
    marginVertical: 18
  },
  metrics: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8
  },
  metricText: {
    color: colors.muted,
    marginRight: 20
  },
  helping: {
    color: colors.text,
    fontWeight: "700",
    marginBottom: 14
  },
  helper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10
  },
  helperAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17
  },
  helperName: {
    color: colors.text,
    fontSize: 15
  },
  aiHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8
  },
  aiTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "800"
  },
  aiBox: {
    backgroundColor: "#E7F4FF",
    borderRadius: radius.md,
    padding: 16,
    marginTop: 14,
    gap: 14
  },
  suggestion: {
    flexDirection: "row",
    gap: 12
  },
  number: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#CDE8FF",
    color: colors.primary,
    textAlign: "center",
    lineHeight: 24,
    fontSize: 12,
    fontWeight: "800"
  },
  suggestionText: {
    flex: 1,
    color: colors.text,
    lineHeight: 21
  },
  commentBar: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 76,
    flexDirection: "row",
    alignItems: "center",
    gap: 10
  },
  commentAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20
  },
  commentInput: {
    flex: 1,
    minHeight: 48,
    borderRadius: radius.pill,
    backgroundColor: colors.faint,
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: 12
  },
  send: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#7CB8F2",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 6
  },
  bottomActions: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 16,
    flexDirection: "row",
    gap: 12
  },
  actionButton: {
    flex: 1,
    height: 48
  }
});
