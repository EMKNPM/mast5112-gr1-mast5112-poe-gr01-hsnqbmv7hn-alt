import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { COURSES, formatPrice } from '../utils/menu';
import { COLORS, SPACING } from '../theme';

// Overview of the whole menu: how many dishes, the average price and how many
// dishes sit in each course.
export default function StatsPanel({ stats }) {
  return (
    <View style={styles.panel}>
      <Text style={styles.heading}>MENU STATISTICS</Text>

      <View style={styles.topRow}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{stats.count}</Text>
          <Text style={styles.statLabel}>Total dishes</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>
            {stats.average === null ? '\u2014' : formatPrice(stats.average)}
          </Text>
          <Text style={styles.statLabel}>Average price</Text>
        </View>
      </View>

      <View style={styles.courseRow}>
        {COURSES.map((course) => (
          <View key={course} style={styles.courseBox}>
            <Text style={styles.courseValue}>{stats.perCourse[course] || 0}</Text>
            <Text style={styles.courseLabel}>{course}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: COLORS.softerGrey,
    borderWidth: 2,
    borderColor: COLORS.darkGrey,
    borderRadius: SPACING.radius,
    padding: 14,
    marginHorizontal: SPACING.screenPadding,
    marginBottom: SPACING.gap,
  },
  heading: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.darkGrey,
    letterSpacing: 1,
    marginBottom: 10,
  },
  topRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },
  statBox: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.black,
  },
  statLabel: {
    fontSize: 13,
    color: COLORS.darkGrey,
    marginTop: 2,
  },
  courseRow: {
    flexDirection: 'row',
    gap: 10,
  },
  courseBox: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 10,
    paddingVertical: 8,
    alignItems: 'center',
  },
  courseValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.black,
  },
  courseLabel: {
    fontSize: 12,
    color: COLORS.darkGrey,
    textAlign: 'center',
  },
});
