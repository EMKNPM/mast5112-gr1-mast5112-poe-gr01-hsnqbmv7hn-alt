import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { COLORS, TOP_PADDING } from '../theme';

// One header used by every screen: an optional back button on the left and a title.
export default function AppHeader({ title, onBack }) {
  return (
    <View style={styles.headerBar}>
      {onBack ? (
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backText}>{'< BACK'}</Text>
        </TouchableOpacity>
      ) : null}
      <Text style={styles.headerText}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  headerBar: {
    backgroundColor: COLORS.lightGrey,
    paddingTop: TOP_PADDING,
    paddingBottom: 15,
    paddingHorizontal: 20,
  },
  backButton: {
    paddingBottom: 10,
  },
  backText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.darkGrey,
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.black,
    letterSpacing: 1,
  },
});
