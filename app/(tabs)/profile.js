import { Ionicons } from "@expo/vector-icons";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import AppButton from "../../components/AppButton";
import Screen from "../../components/Screen";
import ScreenHeader from "../../components/ScreenHeader";
import { colors, radius, shadow } from "../../constants/theme";

export default function Profile() {
  const router = useRouter();
  return (
    <Screen contentStyle={styles.content}>
      <ScreenHeader
        title="Profile"
        right={
          <Pressable onPress={() => router.push("/settings")} hitSlop={12} style={styles.settings}>
            <Ionicons name="settings-outline" size={24} color={colors.muted} />
          </Pressable>
        }
      />
      <View style={styles.profileCard}>
        <Image source={require("../../assets/images/avatar-alex.png")} style={styles.avatar} />
        <View style={styles.profileCopy}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>Alex Johnson</Text>
            <Ionicons name="shield-outline" size={22} color={colors.primary} />
          </View>
          <Text style={styles.trusted}>Trusted</Text>
          <Text style={styles.bio}>Passionate about helping communities solve everyday problems. Tech enthusiast and local volunteer.</Text>
          <Text style={styles.meta}>⌖ San Francisco, CA</Text>
          <Text style={styles.meta}>▣ Joined Jan 2024</Text>
        </View>
        <AppButton title="Edit Profile" icon={null} variant="secondary" style={styles.edit} />
      </View>
      <View style={styles.stats}>
        <Stat icon="star-outline" value="1250" label="Reputation" />
        <Stat icon="trending-up-outline" value="12" label="Posted" />
        <Stat icon="ribbon-outline" value="28" label="Solved" />
      </View>
      <View style={styles.badges}>
        <View style={styles.badgeHeader}>
          <Text style={styles.sectionTitle}>Badges</Text>
          <Text style={styles.viewAll}>View all ›</Text>
        </View>
        <View style={styles.badgeRow}>
          {["🏆", "🤝", "⭐"].map((badge) => <Text key={badge} style={styles.badgeIcon}>{badge}</Text>)}
        </View>
      </View>
    </Screen>
  );
}

function Stat({ icon, value, label }) {
  return (
    <View style={styles.statCard}>
      <View style={styles.statIcon}>
        <Ionicons name={icon} size={24} color={colors.primary} />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 0,
    paddingBottom: 96
  },
  settings: {
    marginRight: 16
  },
  profileCard: {
    margin: 16,
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: 24,
    minHeight: 364,
    ...shadow
  },
  avatar: {
    width: 82,
    height: 82,
    borderRadius: 41,
    position: "absolute",
    left: 24,
    top: 48,
    borderWidth: 4,
    borderColor: colors.faint
  },
  profileCopy: {
    marginLeft: 96,
    marginTop: 26
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8
  },
  name: {
    color: colors.text,
    fontSize: 21,
    fontWeight: "800"
  },
  trusted: {
    alignSelf: "flex-start",
    color: colors.success,
    backgroundColor: "#D8FAEC",
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginTop: 8,
    overflow: "hidden",
    fontSize: 12,
    fontWeight: "700"
  },
  bio: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 10
  },
  meta: {
    color: colors.muted,
    fontSize: 14,
    marginTop: 12
  },
  edit: {
    marginTop: 22
  },
  stats: {
    flexDirection: "row",
    gap: 12,
    marginHorizontal: 16
  },
  statCard: {
    flex: 1,
    height: 176,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    alignItems: "center",
    justifyContent: "center",
    ...shadow
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12
  },
  statValue: {
    color: colors.text,
    fontSize: 26,
    fontWeight: "900"
  },
  statLabel: {
    color: colors.muted,
    marginTop: 4
  },
  badges: {
    margin: 16,
    marginTop: 18,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: 16,
    ...shadow
  },
  badgeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "800"
  },
  viewAll: {
    color: colors.primary,
    fontWeight: "700"
  },
  badgeRow: {
    flexDirection: "row",
    gap: 24,
    marginTop: 16
  },
  badgeIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: colors.primarySoft,
    textAlign: "center",
    textAlignVertical: "center",
    fontSize: 26,
    overflow: "hidden"
  }
});
