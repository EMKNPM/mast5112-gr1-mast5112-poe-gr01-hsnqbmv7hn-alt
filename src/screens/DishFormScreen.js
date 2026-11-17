import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';

import AppButton from '../components/AppButton';
import AppHeader from '../components/AppHeader';
import FormField, { fieldStyles } from '../components/FormField';
import { COURSES, dishToForm, hasErrors, validateDish } from '../utils/menu';
import { COLORS, SPACING } from '../theme';

// The same screen adds a new dish and edits an existing one.
export default function DishFormScreen({ dish, onSave, onCancel }) {
  const editing = dish !== null;

  const [form, setForm] = useState(dishToForm(dish));
  const [errors, setErrors] = useState({});

  function updateField(field, value) {
    setForm({ ...form, [field]: value });
    // Clear this field's error as soon as the chef starts fixing it.
    if (errors[field]) {
      setErrors({ ...errors, [field]: undefined });
    }
  }

  function handleSave() {
    const validationErrors = validateDish(form);
    if (hasErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }
    onSave(form);
  }

  return (
    <View style={styles.screen}>
      <AppHeader title={editing ? 'EDIT DISH' : 'ADD NEW DISH'} onBack={onCancel} />

      <KeyboardAvoidingView
        style={styles.formArea}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.formContent}>
          <Text style={styles.bigTitle}>{editing ? 'Edit Dish' : 'Add New Dish'}</Text>

          <FormField label="Dish Name:" error={errors.name}>
            <TextInput
              style={fieldStyles.input}
              placeholder="e.g., Mushroom Risotto"
              value={form.name}
              onChangeText={(value) => updateField('name', value)}
            />
          </FormField>

          <FormField label="Description:" error={errors.description}>
            <TextInput
              style={[fieldStyles.input, fieldStyles.descriptionInput]}
              placeholder="Enter ingredients and dish details..."
              value={form.description}
              onChangeText={(value) => updateField('description', value)}
              multiline
            />
          </FormField>

          <FormField label="Course Category:" error={errors.course}>
            <View
              style={[fieldStyles.pickerBox, errors.course && fieldStyles.pickerBoxError]}
            >
              <Picker
                selectedValue={form.course}
                onValueChange={(value) => updateField('course', value)}
                style={fieldStyles.picker}
              >
                <Picker.Item label="Select course..." value="" />
                {COURSES.map((course) => (
                  <Picker.Item key={course} label={course} value={course} />
                ))}
              </Picker>
            </View>
          </FormField>

          <FormField label="Price (R):" error={errors.price}>
            <TextInput
              style={fieldStyles.input}
              placeholder="0.00"
              value={form.price}
              onChangeText={(value) => updateField('price', value)}
              keyboardType="numeric"
            />
          </FormField>

          <View style={styles.buttonsArea}>
            <AppButton
              label={editing ? 'UPDATE DISH' : 'SAVE DISH'}
              onPress={handleSave}
            />
            <AppButton
              label="CANCEL"
              variant="outlined"
              onPress={onCancel}
              style={styles.cancelButton}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  formArea: {
    flex: 1,
  },
  formContent: {
    padding: SPACING.screenPadding,
    paddingBottom: 40,
  },
  bigTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.black,
    textAlign: 'center',
    marginTop: 18,
    marginBottom: 4,
  },
  buttonsArea: {
    marginTop: 25,
  },
  cancelButton: {
    marginTop: 12,
  },
});
