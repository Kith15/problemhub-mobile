import { Redirect } from "expo-router";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import LogoMark from "../components/LogoMark";
import { colors } from "../constants/theme";
import { useDelayedReady } from "../hooks/useDelayedReady";

export default function SplashScreen() {
  const ready = useDelayedReady(700);

  if (ready) return <Redirect href="/onboarding" />;

  return (
    <View style={styles.container}>
      <LogoMark size={132} />
      <Text style={styles.title}>ProblemHub</Text>
      <ActivityIndicator color={colors.primary} style={{ marginTop: 24 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center"
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: "800",
    marginTop: 24
  }
});
