import { Ionicons } from "@expo/vector-icons";
import { Image, Pressable, StyleSheet, Switch, Text, View } from "react-native";
import Screen from "../components/Screen";
import ScreenHeader from "../components/ScreenHeader";
import { colors, radius, shadow } from "../constants/theme";

export default function Settings() {
  return (
    <Screen contentStyle={styles.content}>
      <ScreenHeader title="Settings" back />
      <View style={styles.profile}>
        <Image source={require("../assets/images/avatar-alex.png")} style={styles.avatar} />
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>Alex Johnson</Text>
          <Text style={styles.location}>San Francisco, CA</Text>
        </View>
        <Pressable style={styles.edit}>
          <Text style={styles.editText}>Edit</Text>
        </Pressable>
      </View>
      <Section title="Account">
        <Row icon="person-outline" title="Personal Information" subtitle="Name, email, phone" />
        <Row icon="shield-outline" title="Privacy & Security" subtitle="Password, 2FA, data" />
      </Section>
      <Section title="Preferences">
        <Row icon="notifications-outline" title="Notifications" subtitle="Push, email, SMS" toggle enabled />
        <Row icon="moon-outline" title="Dark Mode" subtitle="Use dark appearance" toggle />
        <Row icon="language-outline" title="Language" subtitle="English" />
      </Section>
    </Screen>
  );
}

function Section({ title, children }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

function Row({ icon, title, subtitle, toggle, enabled }) {
  return (
    <View style={styles.row}>
      <View style={styles.rowIcon}>
        <Ionicons name={icon} size={24} color={colors.muted} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.rowTitle}>{title}</Text>
        <Text style={styles.rowSubtitle}>{subtitle}</Text>
      </View>
      {toggle ? <Switch value={enabled} trackColor={{ true: colors.primary, false: colors.line }} /> : <Ionicons name="chevron-forward" size={22} color={colors.muted} />}
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 0,
    paddingBottom: 96
  },
  profile: {
    margin: 16,
    minHeight: 144,
    borderRadius: radius.lg,
    backgroundColor: colors.card,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    ...shadow
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32
  },
  name: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "800"
  },
  location: {
    color: colors.muted,
    marginTop: 4
  },
  edit: {
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 8
  },
  editText: {
    color: colors.text,
    fontWeight: "700"
  },
  section: {
    marginHorizontal: 16,
    marginTop: 14,
    borderRadius: radius.lg,
    backgroundColor: colors.card,
    paddingVertical: 24,
    ...shadow
  },
  sectionTitle: {
    color: colors.muted,
    marginHorizontal: 16,
    marginBottom: 20,
    fontSize: 15
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    paddingHorizontal: 16,
    paddingVertical: 18
  },
  rowIcon: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: colors.faint,
    alignItems: "center",
    justifyContent: "center"
  },
  rowTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700"
  },
  rowSubtitle: {
    color: colors.muted,
    fontSize: 15,
    marginTop: 3
  }
});
