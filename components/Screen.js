import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView, StyleSheet } from "react-native";
import { colors } from "../constants/theme";

export default function Screen({ children, scroll = true, contentStyle, style }) {
  const Container = scroll ? ScrollView : SafeAreaView;
  return (
    <SafeAreaView style={[styles.safe, style]} edges={["top", "left", "right"]}>
      {scroll ? (
        <Container contentContainerStyle={[styles.content, contentStyle]} showsVerticalScrollIndicator={false}>
          {children}
        </Container>
      ) : (
        children
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background
  },
  content: {
    padding: 16,
    paddingBottom: 110
  }
});
