import { observer } from "mobx-react-lite";
import React, { useCallback, useEffect } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { Reservation } from "../interfaces/Reservation";
import { resStore } from "../store/ResStore";
import ResItem from "./ResItem";

const ResList = observer(() => {
  const { reservations, filteredReservations, getReservations, search } =
    resStore;

  useEffect(() => {
    (async () => {
      await getReservations();
    })();
  }, [getReservations]);

  const renderItem = useCallback(({ item }: { item: Reservation }) => {
    return <ResItem {...item} />;
  }, []);

  return (
    <View style={styles.listContainer}>
      <FlatList
        data={search.length > 0 ? filteredReservations : reservations}
        contentContainerStyle={styles.scrollPadding}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        keyExtractor={(item) => item.reservation_id}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No reservations for this day.</Text>
        }
      />
    </View>
  );
});

export default ResList;

const styles = StyleSheet.create({
  listContainer: {
    flex: 1,
  },
  scrollPadding: {
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 20,
  },
});
