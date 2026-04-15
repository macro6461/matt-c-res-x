import { observer } from "mobx-react-lite";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { resStore } from "../store/ResStore";

const ResError = observer(() => {
  const { error } = resStore;

  return (
    error.length > 0 && (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    )
  );
});

export default ResError;

const styles = StyleSheet.create({
  errorText: {
    color: "red",
    fontWeight: "bold",
  },
  errorContainer: {
    borderColor: "red",
    borderWidth: 1,
    margin: 15,
    padding: 20,
  },
});
