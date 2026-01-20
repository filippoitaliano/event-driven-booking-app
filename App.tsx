import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';

import { CreaBooking } from './src/booking/ui/pages/creaBooking/CreaBooking';
import { BookingSyncDebugWidget } from './src/booking/ui/components/BookingSyncDebugWidget';
import { registerBookingHandlers } from './src/booking/handlers/bookingHandlers';

registerBookingHandlers();

function App() {
  return (
    <View style={styles.container}>
      <BookingSyncDebugWidget />
      <CreaBooking />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export { App };
