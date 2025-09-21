import { forwardRef, useCallback, useMemo } from 'react';
import { TextInput, View } from 'react-native';

import { useOtpAnimation } from './hooks/useOtpAnimation';
import { useOtpInput } from './hooks/useOtpInput';
import { useOtpStyles } from './styles/useOtpStyles';

import { OtpCell } from './components/OtpCell';

import { styles } from './styles';
import { getDefaultTextInputProps } from './theme';
import type { OtpInputProps, OtpInputRef } from './types';

const OtpInput = forwardRef<OtpInputRef, OtpInputProps>((props, ref) => {
  const {
    numberOfDigits = 6,
    focusColor,
    hideStick = false,
    focusStickBlinkingDuration = 500,
    placeholder = '-',
    type = 'numeric',
    secureTextEntry = false,
    secureTextChar = '•',
    disabled = false,
    textInputProps = {},
    textProps = {},
    theme,
  } = props;

  const {
    textInputRef,
    value,
    isFocused,
    currentIndex,
    handleTextChange,
    handleFocus,
    handleBlur,
    handleCellPress,
  } = useOtpInput(props, ref);

  const { stickOpacity } = useOtpAnimation({
    hideStick,
    isFocused,
    focusStickBlinkingDuration,
    currentIndex,
    numberOfDigits,
    value,
  });

  const { mergedTheme, getCellStyles, getFocusStickStyle } = useOtpStyles({
    theme,
    focusColor: focusColor as string,
    value,
    currentIndex,
    isFocused,
    disabled,
  });

  const defaultTextInputProps = useMemo(
    () => getDefaultTextInputProps(type),
    [type]
  );

  const renderCell = useCallback(
    (index: number) => {
      const { cellStyle, textStyle, cellValue, isCurrentCell } =
        getCellStyles(index);

      return (
        <OtpCell
          key={index}
          index={index}
          cellValue={cellValue}
          cellStyle={cellStyle}
          textStyle={textStyle}
          isCurrentCell={isCurrentCell}
          secureTextEntry={secureTextEntry}
          secureTextChar={secureTextChar}
          placeholder={placeholder}
          disabled={disabled}
          textProps={textProps}
          mergedTheme={mergedTheme}
          focusColor={focusColor as string}
          stickOpacity={stickOpacity}
          hideStick={hideStick}
          isFilled={value.length >= numberOfDigits}
          onCellPress={handleCellPress}
          getFocusStickStyle={getFocusStickStyle}
        />
      );
    },
    [
      getCellStyles,
      secureTextEntry,
      secureTextChar,
      placeholder,
      disabled,
      textProps,
      mergedTheme,
      focusColor,
      stickOpacity,
      hideStick,
      value.length,
      numberOfDigits,
      handleCellPress,
      getFocusStickStyle,
    ]
  );

  const cells = useMemo(
    () =>
      Array.from({ length: numberOfDigits }, (_, index) => renderCell(index)),
    [numberOfDigits, renderCell]
  );

  return (
    <View style={mergedTheme.containerStyle}>
      <TextInput
        ref={textInputRef}
        value={value}
        onChangeText={handleTextChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        style={[styles.hiddenInput, textInputProps.style]}
        maxLength={numberOfDigits}
        editable={!disabled}
        testID="otp-text-input"
        selection={{ start: value.length, end: value.length }}
        pointerEvents="none"
        {...defaultTextInputProps}
        {...textInputProps}
      />

      {cells}
    </View>
  );
});

export default OtpInput;
