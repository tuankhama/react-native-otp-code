import React, { memo } from 'react';
import type { TextProps } from 'react-native';
import { Animated, Pressable, Text } from 'react-native';

import type { OtpInputTheme } from '../types';

interface OtpCellProps {
  index: number;
  cellValue: string;
  cellStyle: any;
  textStyle: any;
  isCurrentCell: boolean;
  secureTextEntry: boolean;
  secureTextChar: string;
  placeholder?: string;
  disabled: boolean;
  textProps?: TextProps;
  mergedTheme: OtpInputTheme;
  focusColor?: string;
  stickOpacity: any;
  hideStick: boolean;
  isFilled: boolean;
  onCellPress: (index: number) => void;
  getFocusStickStyle: (isCurrentCell: boolean, stickOpacity: any) => any;
}

export const OtpCell: React.FC<OtpCellProps> = memo(
  ({
    index,
    cellValue,
    cellStyle,
    textStyle,
    isCurrentCell,
    secureTextEntry,
    secureTextChar,
    placeholder,
    disabled,
    textProps,
    mergedTheme,
    stickOpacity,
    hideStick,
    isFilled,
    getFocusStickStyle,
    onCellPress,
  }) => {
    const shouldShowPlaceholder =
      !cellValue && placeholder && !(isCurrentCell && !hideStick);

    const shouldShowStick = isCurrentCell && !hideStick && !isFilled;

    const placeholderText = placeholder
      ? placeholder[index] || placeholder[0] || ''
      : '';

    const displayText = secureTextEntry ? secureTextChar : cellValue;

    return (
      <Pressable
        key={index}
        style={cellStyle}
        disabled={disabled}
        focusable={false}
        testID={`otp-cell-${index}`}
        onPress={() => onCellPress(index)}
      >
        {cellValue ? (
          <Text style={textStyle} {...textProps}>
            {displayText}
          </Text>
        ) : shouldShowPlaceholder ? (
          <Text style={mergedTheme.placeholderTextStyle} {...textProps}>
            {placeholderText}
          </Text>
        ) : null}

        {shouldShowStick && (
          <Animated.View
            style={getFocusStickStyle(isCurrentCell, stickOpacity)}
          />
        )}
      </Pressable>
    );
  }
);
