import { useCallback, useMemo } from 'react';
import type { TextStyle, ViewStyle } from 'react-native';

import { createTheme } from '../theme';
import type { OtpInputTheme } from '../types';

interface UseOtpStylesProps {
  theme?: OtpInputTheme;
  focusColor?: string;
  value: string;
  currentIndex: number;
  isFocused: boolean;
  disabled: boolean;
}

export const useOtpStyles = ({
  theme,
  focusColor,
  value,
  currentIndex,
  isFocused,
  disabled,
}: UseOtpStylesProps) => {
  const mergedTheme = useMemo(() => createTheme(theme), [theme]);

  const getCellStyles = (index: number) => {
    const cellValue = value[index] || '';
    const isCurrentCell = index === currentIndex && isFocused;
    const isFilled = cellValue !== '';

    let cellStyle: ViewStyle = { ...mergedTheme.pinCodeContainerStyle };
    let textStyle: TextStyle = { ...mergedTheme.pinCodeTextStyle };

    if (disabled) {
      cellStyle = {
        ...cellStyle,
        ...mergedTheme.disabledPinCodeContainerStyle,
      };
    } else if (isCurrentCell) {
      cellStyle = {
        ...cellStyle,
        ...mergedTheme.focusedPinCodeContainerStyle,
        ...(focusColor && { borderColor: focusColor }),
      };
    } else if (isFilled) {
      cellStyle = { ...cellStyle, ...mergedTheme.filledPinCodeContainerStyle };
    }

    if (focusColor && isCurrentCell) {
      textStyle = { ...textStyle, color: focusColor };
    }

    return { cellStyle, textStyle, cellValue, isCurrentCell };
  };

  const getFocusStickStyle = useCallback(
    (isCurrentCell: boolean, stickOpacity: any) => {
      if (!isCurrentCell) return null;

      return {
        ...mergedTheme.focusStickStyle,
        position: 'absolute' as const,
        opacity: stickOpacity,
        backgroundColor:
          focusColor || mergedTheme.focusStickStyle?.backgroundColor,
      };
    },
    [mergedTheme.focusStickStyle, focusColor]
  );

  return {
    mergedTheme,
    getCellStyles,
    getFocusStickStyle,
  };
};
