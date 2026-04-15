import React from "react";
import { LogBox, StyleSheet } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import ResDashboard from "./src/components/ResDashboard";

// This specifically targets the "key" prop spread error from react-native-safe-area-context.
// This error is surpressed as it is not critical and does not impact
LogBox.ignoreLogs([
  'A props object containing a "key" prop is being spread into JSX',
]);

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <ResDashboard />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
});
