import { StyleSheet, View } from "react-native";

import ResCalendarStrip from "./ResCalendarStrip";
import ResError from "./ResError";
import ResList from "./ResList";
import ResSearch from "./ResSearch";

const ResDashboard = () => {
  return (
    <View style={styles.container}>
      <ResError />
      <ResSearch />
      <ResCalendarStrip />
      <ResList />
    </View>
  );
};

export default ResDashboard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: "hidden",
  },
});
