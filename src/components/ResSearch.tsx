import { observer } from "mobx-react-lite";
import React from "react";
import { StyleSheet, TextInput, View } from "react-native";
import { resStore } from "../store/ResStore";
const ResSearch = observer(() => {
  const { handleSearch, search } = resStore;
  return (
    <View style={styles.searchContainer}>
      <TextInput
        style={styles.input}
        placeholder="Search by name, title, or ID..."
        value={search}
        onChangeText={handleSearch}
        clearButtonMode="while-editing" // Adds a 'X' button on iOS
      />
    </View>
  );
});

export default ResSearch;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#fff",
  },
  searchContainer: {
    padding: 16,
    paddingBottom: 0,
  },
  input: {
    height: 45,
    backgroundColor: "#F5F7FA",
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#E1E4E8",
  },
});
