import React from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Picker } from '@react-native-picker/picker';

import { COURSES } from '../utils/menu';
import { COLORS, SPACING } from '../theme';

// Search by name, filter by course, and one button to clear both.
export default function SearchFilterBar({
  searchText,
  courseFilter,
  onSearchChange,
  onCourseChange,
  onClear,
  filterActive,
}) {
  return (
    <View style={styles.bar}>
      <TextInput
        style={styles.searchInput}
        placeholder="Search dishes by name..."
        value={searchText}
        onChangeText={onSearchChange}
        accessibilityLabel="Search dishes by name"
        autoCorrect={false}
      />

      <View style={styles.filterRow}>
        <View style={styles.pickerBox}>
          <Picker
            selectedValue={courseFilter}
            onValueChange={onCourseChange}
            style={styles.picker}
            accessibilityLabel="Filter dishes by course"
          >
            <Picker.Item label="All courses" value="" />
            {COURSES.map((course) => (
              <Picker.Item key={course} label={course} value={course} />
            ))}
          </Picker>
        </View>

        <TouchableOpacity
          style={[styles.clearButton, !filterActive && styles.clearButtonDisabled]}
          onPress={onClear}
          disabled={!filterActive}
          accessibilityLabel="Clear all search and filter settings"
        >
          <Text style={[styles.clearText, !filterActive && styles.clearTextDisabled]}>
            CLEAR ALL
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    paddingHorizontal: SPACING.screenPadding,
    marginBottom: 10,
  },
  searchInput: {
    borderWidth: 2,
    borderColor: COLORS.darkGrey,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
    color: COLORS.black,
    backgroundColor: COLORS.white,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 10,
  },
  pickerBox: {
    flex: 1,
    borderWidth: 2,
    borderColor: COLORS.darkGrey,
    borderRadius: 10,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  picker: {
    fontSize: 16,
  },
  clearButton: {
    borderWidth: 2,
    borderColor: COLORS.darkGrey,
    borderRadius: 10,
    paddingVertical: 11,
    paddingHorizontal: 16,
    backgroundColor: COLORS.white,
  },
  clearButtonDisabled: {
    borderColor: COLORS.lightGrey,
  },
  clearText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.darkGrey,
  },
  clearTextDisabled: {
    color: COLORS.lightGrey,
  },
});
