import React from 'react';
import { View, Text, TextInput, Button, ActivityIndicator, FlatList, StyleSheet } from 'react-native';
import { useCreaBooking } from './useCreaBooking';
import { FormCreaBooking } from '../../components/formCreaBooking/FormCreaBooking';
import { FormCreaBookingDTO } from '../../components/formCreaBooking/FormCreaBookingDTO';
import { CreaBookingDTO } from './CreaBookingDTO';

function CreaBooking() {
  const { items, loading, error, creating, createBooking, refresh } = useCreaBooking();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Booking</Text>
      {loading ? <ActivityIndicator /> : null}
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <FormCreaBooking
        onSubmit={async (formDto: FormCreaBookingDTO) => {
          const dto: CreaBookingDTO = {
            user: formDto.user,
            room: formDto.room,
            dateTime: formDto.dateTime,
          };
          const created = await createBooking(dto);
          return created;
        }}
      />
      <View style={{ height: 8 }} />

      <Text style={styles.title}>Booking List</Text>
      <Button title="Refresh list" onPress={refresh} />
      <FlatList
        data={items}
        keyExtractor={(i) => String(i.id)}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemTitle}>{item.user}</Text>
            <Text>{item.room}</Text>
            <Text>{item.dateTime}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, flex: 1 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
  form: { marginBottom: 16 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 8, borderRadius: 4 },
  listTitle: { fontSize: 16, fontWeight: 'bold', marginTop: 8, marginBottom: 8 },
  item: { padding: 8, borderBottomWidth: 1, borderBottomColor: '#eee' },
  itemTitle: { fontWeight: 'bold' },
  error: { color: 'red', marginBottom: 8 },
});

export { CreaBooking };
