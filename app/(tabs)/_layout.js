import { Ionicons } from "@expo/vector-icons";
import { Tabs, useRouter } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { colors, shadow } from "../../constants/theme";

export default function TabsLayout() {
  const router = useRouter();
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: styles.bar,
        tabBarLabelStyle: styles.label,
        tabBarIcon: ({ color, size, focused }) => {
          const icons = {
            home: focused ? "home" : "home-outline",
            categories: focused ? "grid" : "grid-outline",
            alerts: focused ? "notifications" : "notifications-outline",
            profile: focused ? "person" : "person-outline"
          };
          return (
            <View>
              <Ionicons name={icons[route.name] || "ellipse"} size={size} color={color} />
              {route.name === "alerts" ? <View style={styles.badge} /> : null}
            </View>
          );
        }
      })}
    >
      <Tabs.Screen name="home" options={{ title: "Home" }} />
      <Tabs.Screen name="categories" options={{ title: "Categories" }} />
      <Tabs.Screen
        name="create"
        options={{
          title: "",
          tabBarButton: () => (
            <Pressable style={styles.createButton} onPress={() => router.push("/create-problem")}>
              <Ionicons name="add" size={32} color="#FFFFFF" />
            </Pressable>
          )
        }}
      />
      <Tabs.Screen name="alerts" options={{ title: "Alerts" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: 66,
    paddingTop: 8,
    paddingBottom: 8,
    borderTopColor: colors.line,
    backgroundColor: colors.background
  },
  label: {
    fontSize: 12,
    marginTop: 2
  },
  createButton: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginTop: -10,
    ...shadow
  },
  badge: {
    position: "absolute",
    top: -2,
    right: -1,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#D91E37"
  }
});
