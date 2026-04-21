import moment from "moment-modification-rn";
import React from "react";
import { StyleSheet } from "react-native";
import CalendarStrip from "react-native-calendar-strip-moment-latest";
import { resStore } from "../store/ResStore";

const ResCalendarStrip = () => {
  const { selectDate, selectedDate } = resStore;

  return (
    <CalendarStrip
      scrollable={false}
      style={styles.calendarStrip}
      showMonth={false}
      calendarColor={"#fff"}
      calendarHeaderStyle={styles.headerText}
      dateNumberStyle={styles.dateText}
      dateNameStyle={styles.dateText}
      highlightDateContainerStyle={styles.highlightContainer}
      highlightDateNumberStyle={styles.highlightText}
      highlightDateNameStyle={styles.highlightText}
      useIsoWeekday={false}
      onDateSelected={selectDate}
      selectedDate={moment(selectedDate)}
      minDate={moment()}
      maxDate={moment().add(7, "days")}
      leftSelector={[]}
      rightSelector={[]}
    />
  );
};

export default ResCalendarStrip;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA", // Slight off-white for better contrast
  },
  calendarStrip: {
    height: 110,
    width: "100%", // <--- Force it to fill the screen width
    padding: 10,
  },
  headerText: {
    color: "#1A1C1E",
    fontSize: 16,
    fontWeight: "600",
  },
  dateText: {
    color: "#4A4C4E",
  },
  highlightContainer: {
    backgroundColor: "#007AFF",
    borderRadius: 8,
  },
  highlightText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  listContainer: {
    flex: 1,
  },
});
