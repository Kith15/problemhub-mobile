import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import AppButton from "../../components/AppButton";
import Screen from "../../components/Screen";
import { onboarding } from "../../constants/mockData";
import { colors, radius, shadow } from "../../constants/theme";
import { useState } from "react";

export default function Onboarding() {
  const [index, setIndex] = useState(0);
  const router = useRouter();
  const page = onboarding[index];
  const last = index === onboarding.length - 1;

  const next = () => {
    if (last) router.replace("/login");
    else setIndex((current) => current + 1);
  };

  return (
    <Screen scroll={false}>
      <View style={styles.top}>
        {index > 0 ? (
          <Pressable hitSlop={12} onPress={() => setIndex(index - 1)}>
            <Ionicons name="chevron-back" size={26} color={colors.muted} />
          </Pressable>
        ) : (
          <View />
        )}
        <Pressable onPress={() => router.replace("/login")} hitSlop={12}>
          <Text style={styles.skip}>Skip</Text>
        </Pressable>
      </View>
      <View style={styles.body}>
        <View style={[styles.iconBox, { backgroundColor: page.color }]}>
          <Ionicons name={page.icon} size={58} color="#FFFFFF" />
        </View>
        <Text style={styles.title}>{page.title}</Text>
        <Text style={styles.text}>{page.text}</Text>
      </View>
      <View style={styles.bottom}>
        <View style={styles.dots}>
          {onboarding.map((_, dotIndex) => (
            <View
              key={dotIndex}
              style={[styles.dot, dotIndex === index && styles.dotActive]}
            />
          ))}
        </View>
        <AppButton title={last ? "Get Started" : "Continue"} onPress={next} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  top: {
    paddingTop: 24,
    paddingHorizontal: 24,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  skip: {
    color: colors.muted,
    fontSize: 14,
    fontWeight: "600",
  },
  body: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    paddingBottom: 90,
  },
  iconBox: {
    width: 128,
    height: 128,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    ...shadow,
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: "800",
    marginTop: 40,
    textAlign: "center",
  },
  text: {
    color: colors.muted,
    fontSize: 17,
    lineHeight: 27,
    textAlign: "center",
    marginTop: 18,
  },
  bottom: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    gap: 28,
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: radius.pill,
    backgroundColor: "#C3CCD3",
  },
  dotActive: {
    width: 32,
    backgroundColor: colors.primary,
  },
});
