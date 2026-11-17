# Christoffel's Kitchen – Chef's Menu Manager

**MAST5112 – Portfolio of Evidence, Part 3 (Final Submission)**
Darshil Singh – ST10510339

Part 3 written submission: **[MASTPOE-Part3-WriteUp.docx](MASTPOE-Part3-WriteUp.docx)** · earlier PDF: [MASTPOEFINAL.pdf](MASTPOEFINAL.pdf)

## Screenshot

<p align="center">
  <img src="screenshots/part3-menu.png" width="300" alt="Chef's Menu Manager showing menu statistics, search and course filter, and dish cards with edit and delete actions">
</p>

## How to run it (Expo Go)

```bash
npm install
npx expo install @react-native-picker/picker
npx expo start
```

Scan the QR code with **Expo Go** (phone and PC on the same Wi-Fi), or press `a` / `i` for an emulator.

## What Part 3 adds

- **Manage dishes** – edit, update and delete any saved dish. Deleting asks for confirmation inside the card. Every change shows immediately.
- **Search and filter** – search by dish name, filter by course (Starter, Main Course, Dessert), and clear both settings with one **CLEAR ALL** tap.
- **Menu statistics** – total dishes, average price (shown as **—** when the menu is empty) and the number of dishes in each course.
- **Code enhancements** – reusable components (`src/components`), pure helpers (`src/utils/menu.js`), one name per colour and space (`src/theme.js`) instead of one large file.
- **User experience** – consistent header and buttons, green success and red error messages that clear themselves, validation on every field, and helpful empty states.

## Project structure

- `App.js` – holds the menu, the current screen, the search text and the course filter
- `src/screens/` – `HomeScreen.js` and `DishFormScreen.js` (one form for add and edit)
- `src/components/` – `AppHeader`, `AppButton`, `FormField`, `MenuItemCard`, `StatsPanel`, `SearchFilterBar`, `EmptyState`
- `src/utils/menu.js` – validation, filtering, statistics, price formatting
- `src/theme.js` – colours, spacing, font sizes
- `screenshots/` – app screenshots
- `MASTPOE-Part3-WriteUp.docx` – Part 3 written submission

## References

1. Expo (2026) *Expo SDK 57 documentation*. Available at: https://docs.expo.dev/versions/v57.0.0/ (Accessed: 17 November 2026).
2. Expo (2026) *Start developing*. Available at: https://docs.expo.dev/get-started/start-developing/ (Accessed: 17 November 2026).
3. Meta Open Source (2026) *FlatList – React Native*. Available at: https://reactnative.dev/docs/flatlist (Accessed: 17 November 2026).
4. Meta Open Source (2026) *TextInput – React Native*. Available at: https://reactnative.dev/docs/textinput (Accessed: 17 November 2026).
5. Meta Open Source (2026) *KeyboardAvoidingView – React Native*. Available at: https://reactnative.dev/docs/keyboardavoidingview (Accessed: 17 November 2026).
6. Meta Open Source (2026) *StyleSheet – React Native*. Available at: https://reactnative.dev/docs/stylesheet (Accessed: 17 November 2026).
7. Meta Open Source (2026) *TouchableOpacity – React Native*. Available at: https://reactnative.dev/docs/touchableopacity (Accessed: 17 November 2026).
8. react-native-picker (2026) *@react-native-picker/picker* [Source code]. Available at: https://github.com/react-native-picker/picker (Accessed: 17 November 2026).
9. React (2026) *useState*. Available at: https://react.dev/reference/react/useState (Accessed: 17 November 2026).
10. MDN Web Docs (2026) *Number.prototype.toFixed()*. Available at: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toFixed (Accessed: 17 November 2026).
11. MDN Web Docs (2026) *Array.prototype.filter()*. Available at: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter (Accessed: 17 November 2026).

## Author

Darshil Singh (ST10510339)
