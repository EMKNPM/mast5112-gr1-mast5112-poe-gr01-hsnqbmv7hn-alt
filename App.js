// MAST5112 Part 3 - Christoffel's Kitchen - Chef's Menu Manager
// Student: Darshil Singh (ST10510339)

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';

import DishFormScreen from './src/screens/DishFormScreen';
import HomeScreen from './src/screens/HomeScreen';
import { COLORS } from './src/theme';
import {
  buildDish,
  calculateStats,
  filterMenuItems,
  isFilterActive,
  nextDishId,
} from './src/utils/menu';

const HOME = 'home';
const FORM = 'form';

export default function App() {
  // Which screen is showing
  const [screen, setScreen] = useState(HOME);

  // The saved dishes
  const [menuItems, setMenuItems] = useState([]);

  // The dish being edited (null means the form is adding a new dish)
  const [editingDish, setEditingDish] = useState(null);

  // Search and filter state
  const [searchText, setSearchText] = useState('');
  const [courseFilter, setCourseFilter] = useState('');

  // Green success / red error message on the Home screen
  const [feedback, setFeedback] = useState({ text: '', tone: 'success' });
  const feedbackTimer = useRef(null);

  useEffect(() => {
    return () => {
      if (feedbackTimer.current) {
        clearTimeout(feedbackTimer.current);
      }
    };
  }, []);

  const showFeedback = useCallback((text, tone = 'success') => {
    if (feedbackTimer.current) {
      clearTimeout(feedbackTimer.current);
    }
    setFeedback({ text, tone });
    feedbackTimer.current = setTimeout(() => {
      setFeedback({ text: '', tone: 'success' });
    }, 3000);
  }, []);

  // Everything below is derived from state, so the list and the statistics
  // update immediately after an add, edit or delete.
  const visibleItems = useMemo(
    () => filterMenuItems(menuItems, searchText, courseFilter),
    [menuItems, searchText, courseFilter]
  );

  const stats = useMemo(() => calculateStats(menuItems), [menuItems]);

  const filterActive = isFilterActive(searchText, courseFilter);

  function openAddScreen() {
    setEditingDish(null);
    setScreen(FORM);
  }

  function openEditScreen(dish) {
    setEditingDish(dish);
    setScreen(FORM);
  }

  function goHome() {
    setEditingDish(null);
    setScreen(HOME);
  }

  function handleSave(form) {
    if (editingDish) {
      setMenuItems((items) =>
        items.map((item) =>
          item.id === editingDish.id ? buildDish(form, item.id) : item
        )
      );
      showFeedback('Dish updated successfully!');
    } else {
      setMenuItems((items) => [...items, buildDish(form, nextDishId(items))]);
      showFeedback('Dish saved successfully!');
    }
    goHome();
  }

  function handleDelete(dish) {
    setMenuItems((items) => items.filter((item) => item.id !== dish.id));
    showFeedback(`"${dish.name}" was deleted.`);
  }

  function clearFilters() {
    setSearchText('');
    setCourseFilter('');
  }

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.lightGrey} />

      {screen === HOME ? (
        <HomeScreen
          visibleItems={visibleItems}
          stats={stats}
          totalCount={menuItems.length}
          searchText={searchText}
          courseFilter={courseFilter}
          filterActive={filterActive}
          feedback={feedback}
          onSearchChange={setSearchText}
          onCourseChange={setCourseFilter}
          onClearFilters={clearFilters}
          onAddDish={openAddScreen}
          onEditDish={openEditScreen}
          onDeleteDish={handleDelete}
        />
      ) : (
        <DishFormScreen dish={editingDish} onSave={handleSave} onCancel={goHome} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
});
