import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { formatPrice } from '../utils/menu';
import { COLORS, SPACING } from '../theme';

// One dish in the list, with Edit and Delete actions.
// Deleting asks for confirmation first, inline, so it works on iOS, Android and web.
export default function MenuItemCard({ dish, onEdit, onDelete }) {
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  return (
    <View style={styles.card}>
      <Text style={styles.name}>{dish.name.toUpperCase()}</Text>

      <Text style={styles.label}>DESCRIPTION</Text>
      <Text style={styles.description}>{dish.description}</Text>

      <Text style={styles.course}>[{dish.course.toUpperCase()}]</Text>

      <View style={styles.priceRow}>
        <Text style={styles.label}>PRICE</Text>
        <Text style={styles.price}>{formatPrice(dish.price)}</Text>
      </View>

      {confirmingDelete ? (
        <View style={styles.confirmArea}>
          <Text style={styles.confirmText}>Delete this dish?</Text>
          <View style={styles.actionRow}>
            <TouchableOpacity
              style={[styles.smallButton, styles.dangerButton]}
              onPress={() => {
                setConfirmingDelete(false);
                onDelete(dish);
              }}
            >
              <Text style={styles.dangerButtonText}>DELETE</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.smallButton}
              onPress={() => setConfirmingDelete(false)}
            >
              <Text style={styles.smallButtonText}>CANCEL</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={styles.smallButton}
            onPress={() => onEdit(dish)}
            accessibilityLabel={`Edit ${dish.name}`}
          >
            <Text style={styles.smallButtonText}>EDIT</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.smallButton, styles.outlineDanger]}
            onPress={() => setConfirmingDelete(true)}
            accessibilityLabel={`Delete ${dish.name}`}
          >
            <Text style={styles.outlineDangerText}>DELETE</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 2,
    borderColor: COLORS.darkGrey,
    borderRadius: SPACING.radius,
    padding: 16,
    marginBottom: SPACING.gap,
    backgroundColor: COLORS.white,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.darkGrey,
    marginBottom: 2,
  },
  description: {
    fontSize: 16,
    color: COLORS.black,
    lineHeight: 22,
    marginBottom: 8,
  },
  course: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: 8,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.black,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
  },
  smallButton: {
    flex: 1,
    borderWidth: 2,
    borderColor: COLORS.darkGrey,
    borderRadius: 20,
    paddingVertical: 8,
    alignItems: 'center',
  },
  smallButtonText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.darkGrey,
  },
  outlineDanger: {
    borderColor: COLORS.errorRed,
  },
  outlineDangerText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.errorRed,
  },
  dangerButton: {
    backgroundColor: COLORS.errorRed,
    borderColor: COLORS.errorRed,
  },
  dangerButtonText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  confirmArea: {
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGrey,
    paddingTop: 12,
  },
  confirmText: {
    fontSize: 15,
    color: COLORS.errorRed,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});
