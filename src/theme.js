// All colours, spacing and type sizes live here so every screen looks the same.
import { Platform, StatusBar } from 'react-native';

export const COLORS = {
  darkGrey: '#333333',
  black: '#000000',
  white: '#FFFFFF',
  lightGrey: '#E5E5E5',
  softerGrey: '#F4F4F4',
  errorRed: '#C62828',
  successGreen: '#2E7D32',
};

export const SPACING = {
  screenPadding: 20,
  gap: 15,
  radius: 12,
  buttonRadius: 25,
};

// Keeps the header bar out from under the phone status bar on both platforms.
export const TOP_PADDING =
  Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 50;
