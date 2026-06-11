import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import Screen from "../../components/Screen";
import ScreenHeader from "../../components/ScreenHeader";
import { notifications } from "../../constants/mockData";
import { colors, radius, shadow } from "../../constants/theme";

export default function Alerts() {
  return (
    <Screen contentStyle={styles.content}>
      <ScreenHeader
        title="Notifications"
        subtitle="2 unread"
        right={<Text style={styles.mark}>✓ Mark all read</Text>}
      />
      <View style={styles.list}>
        {notifications.map(([title, body, icon, unread], index) => (
          <View key={title} style={[styles.item, unread && styles.unread]}>
            <View style={[styles.iconWrap, index === 1 && styles.helpIcon]}>
              <Ionicons name={icon} size={24} color={index === 1 ? colors.green : colors.primary} />
            </View>
            <View style={styles.copy}>
              <Text style={styles.itemTitle}>{title}</Text>
              <Text style={styles.body}>{body}</Text>
              <Text style={styles.time}>{index < 3 ? "792d ago" : "793d ago"}</Text>
            </View>
            {unread ? <View style={styles.unreadDot} /> : null}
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
  mark: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: "600",
    marginRight: 16
  },
  list: {
    padding: 16,
    gap: 12
  },
  item: {
    minHeight: 146,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    padding: 18,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 14,
    ...shadow
  },
  unread: {
    backgroundColor: "#E7F4FF"
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: colors.primarySoft,
    alignItems: "center",
    justifyContent: "center"
  },
  helpIcon: {
    backgroundColor: "#D8FAEC"
  },
  copy: {
    flex: 1
  },
  itemTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
    marginTop: 4
  },
  body: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 4
  },
  time: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 10
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
    marginTop: 26
  }
});
