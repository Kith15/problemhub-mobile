import { Ionicons } from "@expo/vector-icons";
import { Link, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import AppButton from "../components/AppButton";
import AppInput from "../components/AppInput";
import LogoMark from "../components/LogoMark";
import Screen from "../components/Screen";
import { colors } from "../constants/theme";

export default function Login() {
  const router = useRouter();
  return (
    <Screen contentStyle={styles.content}>
      <LogoMark size={68} style={styles.logo} />
      <Text style={styles.title}>Welcome Back</Text>
      <Text style={styles.subtitle}>Sign in to continue</Text>

      <AppInput
        label="Email"
        icon="mail-outline"
        placeholder="your@email.com"
        keyboardType="email-address"
        style={styles.firstInput}
      />
      <AppInput
        label="Password"
        icon="lock-closed-outline"
        rightIcon="eye-outline"
        placeholder="Enter password"
        secureTextEntry
      />
      <Pressable style={styles.forgot}>
        <Text style={styles.link}>Forgot password?</Text>
      </Pressable>

      <Divider />
      <View style={styles.socialRow}>
        <SocialButton name="logo-google" label="Google" />
        <SocialButton name="logo-github" label="GitHub" />
      </View>

      <View style={styles.bottom}>
        <AppButton
          title="Sign In"
          onPress={() => router.replace("/(tabs)/home")}
        />
        <Text style={styles.footerText}>
          Don't have an account?{" "}
          <Link href="/signup" style={styles.link}>
            Sign Up
          </Link>
        </Text>
      </View>
    </Screen>
  );
}

function Divider() {
  return (
    <View style={styles.dividerRow}>
      <View style={styles.line} />
      <Text style={styles.dividerText}>Or continue with</Text>
      <View style={styles.line} />
    </View>
  );
}

function SocialButton({ name, label }) {
  return (
    <Pressable style={styles.social}>
      <Ionicons
        name={name}
        size={22}
        color={label === "Google" ? "#4285F4" : colors.text}
      />
      <Text style={styles.socialText}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: {
    minHeight: "100%",
    paddingHorizontal: 24,
    paddingTop: 48,
  },
  logo: {
    alignSelf: "center",
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: "800",
    textAlign: "center",
    marginTop: 20,
  },
  subtitle: {
    color: colors.muted,
    fontSize: 17,
    textAlign: "center",
    marginTop: 8,
  },
  firstInput: {
    marginTop: 32,
  },
  forgot: {
    alignSelf: "flex-start",
    marginTop: 18,
  },
  link: {
    color: colors.primary,
    fontWeight: "700",
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginTop: 38,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: colors.line,
  },
  dividerText: {
    color: colors.muted,
  },
  socialRow: {
    flexDirection: "row",
    gap: 16,
    marginTop: 28,
  },
  social: {
    flex: 1,
    height: 56,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 10,
  },
  socialText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
  },
  bottom: {
    marginTop: 144,
    gap: 18,
  },
  footerText: {
    color: colors.muted,
    fontSize: 16,
    textAlign: "center",
  },
});
