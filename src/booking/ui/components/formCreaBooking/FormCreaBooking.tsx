import React from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useFormCreaBooking } from './useFormCreaBooking';
import { FormCreaBookingDTO } from './FormCreaBookingDTO';

export type FormCreaBookingProps = {
  onSubmit: (dto: FormCreaBookingDTO) => Promise<any>;
};

function FormCreaBooking({ onSubmit }: FormCreaBookingProps) {
  const { form, setForm, creating, handleSubmit, reset } = useFormCreaBooking();

  const submit = async () => {
    await handleSubmit(onSubmit, () => reset());
  };

  return (
    <View style={styles.form}>
      <Text>User</Text>
      <TextInput
        style={styles.input}
        value={form.user}
        onChangeText={(t) => setForm({ ...form, user: t })}
        placeholder="e.g. john.doe"
      />
      <Text>Room</Text>
      <TextInput
        style={styles.input}
        value={form.room}
        onChangeText={(t) => setForm({ ...form, room: t })}
        placeholder="e.g. Meeting Room A"
      />
      <Text>Date Time (ISO)</Text>
      <TextInput
        style={styles.input}
        value={form.dateTime}
        onChangeText={(t) => setForm({ ...form, dateTime: t })}
      />
      <Button title={creating ? 'Creating...' : 'Create Booking'} onPress={submit} disabled={creating} />
    </View>
  );
}

const styles = StyleSheet.create({
  form: { marginBottom: 16 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 8, borderRadius: 4 },
});

export { FormCreaBooking };
