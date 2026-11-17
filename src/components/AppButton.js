import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

import { COLORS, SPACING } from '../theme';

// The two button styles in the app: filled dark, and outlined.
export default function AppButton({ label, onPress, variant = 'filled', style }) {
  const outlined = variant === 'outlined';

  return (
    <TouchableOpacity
      style={[
        styles.button,
        outlined ? styles.outlinedButton : styles.filledButton,
        style,
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.label,
          outlined ? styles.outlinedLabel : styles.filledLabel,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: SPACING.buttonRadius,
    paddingVertical: 15,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filledButton: {
    backgroundColor: COLORS.darkGrey,
  },
  outlinedButton: {
    backgroundColor: COLORS.white,
    borderWidth: 2,
    borderColor: COLORS.darkGrey,
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  filledLabel: {
    color: COLORS.white,
  },
  outlinedLabel: {
    color: COLORS.darkGrey,
  },
});
