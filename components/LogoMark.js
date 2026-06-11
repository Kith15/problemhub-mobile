import { Image, StyleSheet } from "react-native";

export default function LogoMark({ size = 64, style }) {
  return (
    <Image
      source={require("../assets/images/logo-mark.png")}
      resizeMode="contain"
      style={[styles.image, { width: size, height: size }, style]}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    borderRadius: 18
  }
});
