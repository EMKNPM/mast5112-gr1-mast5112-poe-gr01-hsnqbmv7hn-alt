import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import AppButton from '../components/AppButton';
import AppHeader from '../components/AppHeader';
import EmptyState from '../components/EmptyState';
import MenuItemCard from '../components/MenuItemCard';
import SearchFilterBar from '../components/SearchFilterBar';
import StatsPanel from '../components/StatsPanel';
import { COLORS, SPACING } from '../theme';

export default function HomeScreen({
  visibleItems,
  stats,
  totalCount,
  searchText,
  courseFilter,
  filterActive,
  feedback,
  onSearchChange,
  onCourseChange,
  onClearFilters,
  onAddDish,
  onEditDish,
  onDeleteDish,
}) {
  const nothingStored = totalCount === 0;

  // Names whatever is currently filtering the list, so a hidden dish is never a mystery.
  const activeFilters = [];
  if (searchText.trim() !== '') {
    activeFilters.push(`name containing "${searchText.trim()}"`);
  }
  if (courseFilter !== '') {
    activeFilters.push(`course: ${courseFilter}`);
  }
  const filterSummary = activeFilters.join(' · ');

  return (
    <View style={styles.screen}>
      <AppHeader title="CHRISTOFFEL'S KITCHEN" />

      <Text style={styles.bigTitle}>YOUR MENU</Text>

      {feedback.text !== '' ? (
        <Text
          style={[
            styles.feedbackText,
            feedback.tone === 'error' && styles.feedbackError,
          ]}
        >
          {feedback.text}
        </Text>
      ) : null}

      <StatsPanel stats={stats} />

      {nothingStored ? null : (
        <SearchFilterBar
          searchText={searchText}
          courseFilter={courseFilter}
          onSearchChange={onSearchChange}
          onCourseChange={onCourseChange}
          onClear={onClearFilters}
          filterActive={filterActive}
        />
      )}

      <Text style={styles.resultCount}>
        {nothingStored
          ? ''
          : `Showing ${visibleItems.length} of ${totalCount} dishes${
              filterSummary === '' ? '' : ` · ${filterSummary}`
            }`}
      </Text>

      <FlatList
        style={styles.list}
        data={visibleItems}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <MenuItemCard dish={item} onEdit={onEditDish} onDelete={onDeleteDish} />
        )}
        ListEmptyComponent={
          nothingStored ? (
            <EmptyState>
              No dishes yet. Tap &quot;+ Add New Dish&quot; to add your first dish.
            </EmptyState>
          ) : (
            <EmptyState>
              No dishes match your search. Tap CLEAR ALL to show every dish again.
            </EmptyState>
          )
        }
        contentContainerStyle={
          visibleItems.length === 0 ? styles.emptyList : styles.listContent
        }
      />

      <View style={styles.bottomButtonArea}>
        <AppButton label="+ Add New Dish" onPress={onAddDish} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  bigTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.black,
    textAlign: 'center',
    marginTop: 18,
    marginBottom: 6,
  },
  feedbackText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.successGreen,
    textAlign: 'center',
    paddingHorizontal: SPACING.screenPadding,
    marginBottom: 12,
  },
  feedbackError: {
    color: COLORS.errorRed,
  },
  resultCount: {
    fontSize: 13,
    color: COLORS.darkGrey,
    paddingHorizontal: SPACING.screenPadding,
    marginBottom: 6,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: SPACING.screenPadding,
    paddingBottom: 10,
  },
  emptyList: {
    paddingHorizontal: SPACING.screenPadding,
    paddingBottom: 10,
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomButtonArea: {
    paddingHorizontal: SPACING.screenPadding,
    paddingTop: 10,
    paddingBottom: 25,
  },
});
