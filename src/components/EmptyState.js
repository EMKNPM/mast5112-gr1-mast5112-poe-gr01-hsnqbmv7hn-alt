import React from 'react';
import { StyleSheet, Text } from 'react-native';

import { COLORS } from '../theme';

// Friendly message shown when the list has nothing to display.
export default function EmptyState({ children }) {
  return <Text style={styles.text}>{children}</Text>;
}

const styles = StyleSheet.create({
  text: {
    fontSize: 16,
    color: COLORS.darkGrey,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
});
