# React Native OTP Input

<div align="center">

A beautiful, customizable OTP (One-Time Password) input component for React Native with smart focus control and SMS autofill support.

[Features](#-features) • [Installation](#-installation) • [Quick Start](#-quick-start) • [Examples](#-examples)

</div>

## ☕ Support Me

If you find this library helpful, consider buying me a coffee to keep it maintained and updated!

[![Buy me a coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-☕-orange.svg)](https://www.buymeacoffee.com/tuanta03)

## 🚀 Features

- ✨ **Smart Focus** - Only focuses when you tap on cells, not empty spaces
- 🎯 **Precise Targeting** - Click any cell to focus exactly at that position
- 🔐 **SMS Autofill** - Automatic OTP detection on iOS & Android
- 🎨 **Fully Customizable** - Complete control over styling and themes
- 📱 **Cross-Platform** - Works on iOS, Android, and Web
- 🔒 **Secure Input** - Option to hide characters with dots
- ⌨️ **Smart Keyboard** - Numeric, alpha, or alphanumeric input types
- 🎮 **External Control** - Programmatic focus, clear, and value setting
- 📦 **TypeScript** - Full type safety and IntelliSense support

## 📱 Demo

![Basic OTP Demo](./basic-otp.gif)

_Simple OTP input with smart focus and smooth animations_

## 📦 Installation

```bash
npm install react-native-otp-code
```

or

```bash
yarn add react-native-otp-code
```

## ⚡ Quick Start

The simplest way to get started:

```tsx
import React from "react";
import { OtpInput } from "react-native-otp-code";

export default function App() {
  const handleOtpChange = (text: string) => {
    console.log("OTP:", text);
  };

  const handleOtpComplete = (text: string) => {
    console.log("Complete OTP:", text);
  };

  return (
    <OtpInput
      numberOfDigits={6}
      onTextChange={handleOtpChange}
      onFilled={handleOtpComplete}
    />
  );
}
```

That's it! Your OTP input is ready to use. 🎉

## 📖 Props

| Prop                         | Type                                     | Default     | Description                                       |
| ---------------------------- | ---------------------------------------- | ----------- | ------------------------------------------------- |
| `numberOfDigits`             | `number`                                 | `6`         | Number of OTP digits (cells) to display           |
| `onTextChange`               | `(text: string) => void`                 | -           | Called when text changes                          |
| `onFilled`                   | `(text: string) => void`                 | -           | Called when all digits are filled                 |
| `onFocus`                    | `() => void`                             | -           | Called when input gains focus                     |
| `onBlur`                     | `() => void`                             | -           | Called when input loses focus                     |
| `autoFocus`                  | `boolean`                                | `true`      | Auto focus on mount                               |
| `blurOnFilled`               | `boolean`                                | `false`     | Auto blur when complete                           |
| `focusColor`                 | `ColorValue`                             | -           | Color for focused cell and cursor                 |
| `hideStick`                  | `boolean`                                | `false`     | Hide blinking cursor                              |
| `focusStickBlinkingDuration` | `number`                                 | `500`       | Cursor blink speed (ms)                           |
| `placeholder`                | `string`                                 | `-`         | Placeholder character(s)                          |
| `type`                       | `'numeric' \| 'alpha' \| 'alphanumeric'` | `'numeric'` | Input validation type                             |
| `secureTextEntry`            | `boolean`                                | `false`     | Hide input characters                             |
| `secureTextChar`             | `string`                                 | `'•'`       | Character to display when secureTextEntry is true |
| `disabled`                   | `boolean`                                | `false`     | Disable input                                     |
| `textInputProps`             | `TextInputProps`                         | `{}`        | Additional TextInput props                        |
| `textProps`                  | `TextProps`                              | `{}`        | Additional Text props                             |
| `theme`                      | `OtpInputTheme`                          | -           | Custom theme object                               |
| `testID`                     | `string`                                 | -           | Test identifier                                   |

### Theme Properties

The `theme` prop accepts an `OtpInputTheme` object with the following properties:

| Property                        | Type        | Description                                            |
| ------------------------------- | ----------- | ------------------------------------------------------ |
| `containerStyle`                | `ViewStyle` | Styles for the main container that wraps all OTP cells |
| `pinCodeContainerStyle`         | `ViewStyle` | Default styles for each OTP cell container             |
| `pinCodeTextStyle`              | `TextStyle` | Styles for the text displayed inside each cell         |
| `placeholderTextStyle`          | `TextStyle` | Styles for placeholder text in empty cells             |
| `focusedPinCodeContainerStyle`  | `ViewStyle` | Styles applied to the currently focused cell           |
| `filledPinCodeContainerStyle`   | `ViewStyle` | Styles applied to cells that contain values            |
| `disabledPinCodeContainerStyle` | `ViewStyle` | Styles applied when the component is disabled          |
| `focusStickStyle`               | `ViewStyle` | Styles for the blinking cursor inside focused cells    |

## 🎨 Examples

### Basic Usage

```tsx
<OtpInput numberOfDigits={6} onFilled={(text) => console.log("OTP:", text)} />
```

### Custom Styling

```tsx
import { createTheme } from "react-native-otp-code";

const customTheme = createTheme({
  pinCodeContainerStyle: {
    width: 60,
    height: 60,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#E0E0E0",
    backgroundColor: "#F8F9FA",
  },
  focusedPinCodeContainerStyle: {
    borderColor: "#FF6B6B",
    borderWidth: 3,
    backgroundColor: "#FFF5F5",
  },
  filledPinCodeContainerStyle: {
    borderColor: "#4ECDC4",
    backgroundColor: "#F0FFFE",
  },
  pinCodeTextStyle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2C3E50",
  },
});

<OtpInput
  numberOfDigits={6}
  theme={customTheme}
  focusColor="#FF6B6B"
  onFilled={(text) => console.log("Custom OTP:", text)}
/>;
```

### Programmatic Control

```tsx
import React, { useRef } from "react";
import { OtpInput, OtpInputRef } from "react-native-otp-code";

export default function ControlledOtpInput() {
  const otpRef = useRef<OtpInputRef>(null);

  const handleClear = () => {
    otpRef.current?.clear();
  };

  const handleFocus = () => {
    otpRef.current?.focus();
  };

  const handleSetValue = () => {
    otpRef.current?.setValue("123456");
  };

  return (
    <>
      <OtpInput
        ref={otpRef}
        numberOfDigits={6}
        onFilled={(text) => console.log("OTP:", text)}
      />

      <Button title="Clear" onPress={handleClear} />
      <Button title="Focus" onPress={handleFocus} />
      <Button title="Set value" onPress={handleSetValue} />
    </>
  );
}
```

## 🎨 Theme Customization

Use `createTheme` to customize the appearance:

```tsx
import { createTheme } from "react-native-otp-code";

const myTheme = createTheme({
  containerStyle: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  pinCodeContainerStyle: {
    width: 50,
    height: 50,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 4,
  },
  focusedPinCodeContainerStyle: {
    borderColor: "#007AFF",
    borderWidth: 2,
  },
  filledPinCodeContainerStyle: {
    borderColor: "#34C759",
    backgroundColor: "#F0FFF4",
  },
  pinCodeTextStyle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1C1C1E",
  },
  focusStickStyle: {
    width: 2,
    height: 24,
    backgroundColor: "#007AFF",
  },
});

<OtpInput
  numberOfDigits={6}
  theme={myTheme}
  onFilled={(text) => console.log("OTP:", text)}
/>;
```

## 🔧 Ref API

```tsx
const otpRef = useRef<OtpInputRef>(null);

// Clear all input
otpRef.current?.clear();

// Focus the input
otpRef.current?.focus();

// Blur the input
otpRef.current?.blur();

// Set value programmatically
otpRef.current?.setValue("123456");
```

## License

This project is licensed under the [MIT License](https://github.com/your-username/react-native-otp-entry/blob/main/LICENSE).

## Contributing

Contributions are welcome! Please feel free to open issues or submit pull requests.

If you find a bug or have any feature requests, please open an issue :)

<div align="center">
  <p><strong>Made with ❤️ for React Native developers</strong></p>
  <p>
    <a href="https://github.com/tuankhama/react-native-otp-code">⭐ Star this repo</a> •
    <a href="https://www.buymeacoffee.com/tuanta03">☕ Buy me a coffee</a> •
    <a href="https://github.com/tuankhama/react-native-otp-code/issues">🐛 Report Bug</a>
  </p>
</div>
