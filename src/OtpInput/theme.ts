import { Platform } from 'react-native';
import type { OtpInputTheme } from './types';

export const defaultTheme: OtpInputTheme = {
  containerStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  pinCodeContainerStyle: {
    width: 50,
    height: 50,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  pinCodeTextStyle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    textAlign: 'center',
  },
  placeholderTextStyle: {
    fontSize: 18,
    fontWeight: '400',
    color: '#CCCCCC',
    textAlign: 'center',
  },
  focusStickStyle: {
    width: 2,
    height: 24,
    backgroundColor: '#007AFF',
    borderRadius: 1,
  },
  focusedPinCodeContainerStyle: {
    borderColor: '#007AFF',
    borderWidth: 2,
  },
  filledPinCodeContainerStyle: {
    borderColor: '#007AFF',
    backgroundColor: '#F0F8FF',
  },
  disabledPinCodeContainerStyle: {
    backgroundColor: '#F5F5F5',
    borderColor: '#E0E0E0',
    opacity: 0.6,
  },
};

export const createTheme = (
  customTheme?: Partial<OtpInputTheme>
): OtpInputTheme => {
  return {
    ...defaultTheme,
    ...customTheme,
    containerStyle: {
      ...defaultTheme.containerStyle,
      ...customTheme?.containerStyle,
    },
    pinCodeContainerStyle: {
      ...defaultTheme.pinCodeContainerStyle,
      ...customTheme?.pinCodeContainerStyle,
    },
    pinCodeTextStyle: {
      ...defaultTheme.pinCodeTextStyle,
      ...customTheme?.pinCodeTextStyle,
    },
    placeholderTextStyle: {
      ...defaultTheme.placeholderTextStyle,
      ...customTheme?.placeholderTextStyle,
    },
    focusStickStyle: {
      ...defaultTheme.focusStickStyle,
      ...customTheme?.focusStickStyle,
    },
    focusedPinCodeContainerStyle: {
      ...defaultTheme.focusedPinCodeContainerStyle,
      ...customTheme?.focusedPinCodeContainerStyle,
    },
    filledPinCodeContainerStyle: {
      ...defaultTheme.filledPinCodeContainerStyle,
      ...customTheme?.filledPinCodeContainerStyle,
    },
    disabledPinCodeContainerStyle: {
      ...defaultTheme.disabledPinCodeContainerStyle,
      ...customTheme?.disabledPinCodeContainerStyle,
    },
  };
};

export const getDefaultTextInputProps = (type: string) => {
  const baseProps = {
    autoComplete: 'sms-otp' as const,
    textContentType: 'oneTimeCode' as const,
    keyboardType:
      type === 'numeric' ? ('number-pad' as const) : ('default' as const),
    returnKeyType: 'done' as const,
    autoCorrect: false,
    autoCapitalize: 'none' as const,
  };

  if (Platform.OS === 'ios') {
    return {
      ...baseProps,
      textContentType: 'oneTimeCode' as const,
    };
  }

  if (Platform.OS === 'android') {
    return {
      ...baseProps,
      autoComplete: 'sms-otp' as const,
    };
  }

  return baseProps;
};
