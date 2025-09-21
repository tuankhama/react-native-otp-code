import type {
  ColorValue,
  TextInputProps,
  TextProps,
  TextStyle,
  ViewStyle,
} from 'react-native';

export type OtpInputType = 'alpha' | 'numeric' | 'alphanumeric';

export interface OtpInputTheme {
  containerStyle?: ViewStyle;
  pinCodeContainerStyle?: ViewStyle;
  pinCodeTextStyle?: TextStyle;
  placeholderTextStyle?: TextStyle;
  focusStickStyle?: ViewStyle;
  focusedPinCodeContainerStyle?: ViewStyle;
  filledPinCodeContainerStyle?: ViewStyle;
  disabledPinCodeContainerStyle?: ViewStyle;
}

export interface OtpInputProps {
  /**
   * Number of OTP digits (cells) to display.
   * Default: 6
   */
  numberOfDigits?: number;

  /**
   * Test identifier for automated testing purposes.
   * Useful for React Native Testing Library and other testing frameworks.
   */
  testID?: string;

  /**
   * Automatically focus the input when the component mounts.
   * Default: true
   */
  autoFocus?: boolean;

  /**
   * Automatically blur (lose focus) after the user has entered all OTP digits.
   * This provides a better UX by hiding the keyboard when input is complete.
   * Default: false
   */
  blurOnFilled?: boolean;

  /**
   * Callback function called every time the OTP text content changes.
   * @param text - The current OTP text value
   */
  onTextChange?: (text: string) => void;

  /**
   * Callback function called when all OTP digits have been entered.
   * @param text - The complete OTP text value
   */
  onFilled?: (text: string) => void;

  /**
   * Callback function called when the user starts focusing on the OTP input field.
   * Triggered when the input gains focus (keyboard appears).
   */
  onFocus?: () => void;

  /**
   * Callback function called when the OTP input field loses focus.
   * Triggered when the input loses focus (keyboard disappears).
   */
  onBlur?: () => void;

  /**
   * Color value used for the focused cell border and blinking cursor.
   * Applies to both the cell border and the focus stick animation.
   * Default: undefined (uses theme default)
   */
  focusColor?: ColorValue;

  /**
   * Hide the blinking cursor (focus stick) when a cell is focused.
   * When true, no blinking animation will be shown.
   * Default: false
   */
  hideStick?: boolean;

  /**
   * Duration in milliseconds for the focus stick blinking animation.
   * Controls how fast the cursor blinks.
   * Default: 500ms
   */
  focusStickBlinkingDuration?: number;

  /**
   * Character or string displayed in OTP cells when they are empty.
   * Can be a single character like '-' or multiple characters.
   * Default: '-'
   */
  placeholder?: string;

  /**
   * Input validation type that determines which characters are allowed.
   * - 'numeric': Only numbers (0-9)
   * - 'alpha': Only letters (a-z, A-Z)
   * - 'alphanumeric': Both numbers and letters
   * Default: 'numeric'
   */
  type?: OtpInputType;

  /**
   * Hide the entered characters (password-like behavior).
   * When true, characters will be masked with the secureTextChar.
   * Default: false
   */
  secureTextEntry?: boolean;

  /**
   * Character displayed when secureTextEntry is true.
   * Used to mask the actual input characters.
   * Default: '•'
   */
  secureTextChar?: string;

  /**
   * Disable the entire OTP input component.
   * When true, users cannot interact with the input.
   * Default: false
   */
  disabled?: boolean;

  /**
   * Additional props passed directly to the hidden TextInput component.
   * Useful for advanced TextInput customization like autoComplete, keyboardType, etc.
   * Default: {}
   */
  textInputProps?: TextInputProps;

  /**
   * Additional props for the Text component that displays each cell's content.
   * Allows customization of text rendering within each OTP cell.
   * Default: {}
   */
  textProps?: TextProps;

  /**
   * Custom theme object containing style overrides for all OTP input components.
   * Provides complete control over the visual appearance of the component.
   * Default: undefined (uses built-in default theme)
   */
  theme?: OtpInputTheme;
}

export interface OtpInputRef {
  /**
   * Clear all OTP cells and reset the input to empty state.
   * Removes all entered characters and resets focus to the first cell.
   */
  clear: () => void;

  /**
   * Manually trigger focus on the OTP input (opens keyboard).
   * Useful for programmatic focus control or when autoFocus is disabled.
   */
  focus: () => void;

  /**
   * Remove focus from the OTP input (closes keyboard).
   * Useful for hiding the keyboard programmatically.
   */
  blur: () => void;

  /**
   * Set a predefined value for the OTP input.
   * @param value - The OTP string to set (will be truncated to numberOfDigits)
   * Useful for pre-filling OTP or setting values programmatically.
   */
  setValue: (value: string) => void;
}
