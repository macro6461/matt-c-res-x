import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Reservation } from "../interfaces/Reservation";
import { formatDateLong, formatTo12Hour } from "../services/ResServices";

const ResItem = (item: Reservation) => {
  const {
    reservation_id,
    reservation_title,
    address,
    guest_name,
    email,
    date,
    time,
    party_size,
  } = item;

  return (
    <View style={styles.card}>
      <Text style={styles.title} numberOfLines={1}>
        {reservation_title}
      </Text>
      <Text style={styles.text}>ID: {reservation_id}</Text>
      <Text style={styles.text}>{address}</Text>
      <Text style={styles.text}>{formatDateLong(date)}</Text>
      <Text style={styles.text}>{formatTo12Hour(time)}</Text>
      <Text style={styles.text}>Party Size: {party_size}</Text>
      <Text style={styles.text}>Guest: {guest_name}</Text>
      <Text style={styles.text}>Email: {email}</Text>
    </View>
  );
};

export default ResItem;

const styles = StyleSheet.create({
  card: {
    flex: 1,
    width: "100%",
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    borderBottomColor: "black",
    borderBottomWidth: 1,
    padding: 16,
  },
  titleContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start", // Aligns ID to the top if title wraps to 2 lines
    width: "100%",
  },
  text: {
    width: "100%",
    textAlign: "left",
  },
  title: {
    textAlign: "left",
    width: "100%",
    fontSize: 16,
    fontWeight: "bold",
  },
});
