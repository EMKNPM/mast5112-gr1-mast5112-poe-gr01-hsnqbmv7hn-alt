import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { COLORS } from '../theme';

const BORDER = 2;

// A label, an input (or any control) and the red error text underneath.
// The red border on the input itself comes from hasError.
export default function FormField({ label, error, children }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      {children}
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    marginTop: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: 8,
  },
  input: {
    borderWidth: BORDER,
    borderColor: COLORS.darkGrey,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: COLORS.black,
    backgroundColor: COLORS.white,
  },
  inputError: {
    borderColor: COLORS.errorRed,
  },
  descriptionInput: {
    height: 110,
    textAlignVertical: 'top',
  },
  errorText: {
    fontSize: 16,
    color: COLORS.errorRed,
    marginTop: 6,
  },
  pickerBox: {
    borderWidth: BORDER,
    borderColor: COLORS.darkGrey,
    borderRadius: 10,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
  },
  pickerBoxError: {
    borderColor: COLORS.errorRed,
  },
  picker: {
    fontSize: 16,
  },
});

export const fieldStyles = styles;
