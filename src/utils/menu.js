// Small pure helpers shared by the screens. Keeping them out of the components
// means the same rules are used for adding and for editing a dish.

export const COURSES = ['Starter', 'Main Course', 'Dessert'];

// The four fields of the add/edit form.
function emptyForm() {
  return { name: '', description: '', course: '', price: '' };
}

// Turns a saved dish back into the form fields used by the Add/Edit screen.
export function dishToForm(dish) {
  if (!dish) {
    return emptyForm();
  }
  return {
    name: dish.name,
    description: dish.description,
    course: dish.course,
    price: dish.price.toFixed(2),
  };
}

// R95.00 style price used everywhere in the app.
export function formatPrice(value) {
  return `R${Number(value).toFixed(2)}`;
}

// Returns an object of error messages. An empty object means the form is valid.
export function validateDish(form) {
  const errors = {};

  if (form.name.trim() === '') {
    errors.name = 'Dish name is required';
  }
  if (form.description.trim() === '') {
    errors.description = 'Description is required';
  }
  if (form.course === '') {
    errors.course = 'Please select a course';
  }

  const priceNumber = Number(form.price);
  if (String(form.price).trim() === '') {
    errors.price = 'Price is required';
  } else if (Number.isNaN(priceNumber) || priceNumber <= 0) {
    errors.price = 'Price must be a number greater than 0';
  }

  return errors;
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0;
}

// Builds the dish object that is stored in state, reusing an existing id when editing.
export function buildDish(form, id) {
  return {
    id,
    name: form.name.trim(),
    description: form.description.trim(),
    course: form.course,
    price: Number(form.price),
  };
}

// Highest id + 1, so ids stay unique even after a dish has been deleted.
export function nextDishId(items) {
  return items.reduce((highest, item) => Math.max(highest, item.id), 0) + 1;
}

// Search by dish name plus filter by course, combined.
export function filterMenuItems(items, searchText, courseFilter) {
  const query = searchText.trim().toLowerCase();

  return items.filter((item) => {
    const matchesName = query === '' || item.name.toLowerCase().includes(query);
    const matchesCourse = courseFilter === '' || item.course === courseFilter;
    return matchesName && matchesCourse;
  });
}

// The numbers shown in the statistics panel.
export function calculateStats(items) {
  const count = items.length;
  const total = items.reduce((sum, item) => sum + item.price, 0);
  // There is no meaningful average for an empty menu, so the value stays null
  // and the panel shows a dash instead of a misleading R0.00.
  const average = count === 0 ? null : total / count;

  const perCourse = COURSES.reduce((totals, course) => {
    totals[course] = items.filter((item) => item.course === course).length;
    return totals;
  }, {});

  return { count, average, perCourse };
}

export function isFilterActive(searchText, courseFilter) {
  return searchText.trim() !== '' || courseFilter !== '';
}
