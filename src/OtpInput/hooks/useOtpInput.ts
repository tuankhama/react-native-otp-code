import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import type { OtpInputProps, OtpInputRef } from '../types';

export const useOtpInput = (
  props: OtpInputProps,
  ref: React.Ref<OtpInputRef>
) => {
  const {
    numberOfDigits = 6,
    autoFocus = true,
    blurOnFilled = false,
    onTextChange,
    onFilled,
    onFocus,
    onBlur,
    type = 'numeric',
    disabled = false,
  } = props;

  const textInputRef = useRef<any>(null);
  const [value, setValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const validateInput = useCallback(
    (input: string): string => {
      switch (type) {
        case 'numeric':
          return input.replace(/[^0-9]/g, '');
        case 'alpha':
          return input.replace(/[^a-zA-Z]/g, '');
        case 'alphanumeric':
          return input.replace(/[^a-zA-Z0-9]/g, '');
        default:
          return input;
      }
    },
    [type]
  );

  const handleTextChange = useCallback(
    (text: string) => {
      const validatedText = validateInput(text);
      const truncatedText = validatedText.slice(0, numberOfDigits);
      setValue(truncatedText);

      if (numberOfDigits && truncatedText.length <= numberOfDigits) {
        setCurrentIndex(Math.min(truncatedText.length, numberOfDigits - 1));
      }
    },
    [validateInput, numberOfDigits]
  );

  const handleFocus = useCallback(() => {
    setIsFocused(true);
    onFocus?.();
  }, [onFocus]);

  const handleBlur = useCallback(() => {
    setIsFocused(false);
    onBlur?.();
  }, [onBlur]);

  const handleCellPress = useCallback(() => {
    if (disabled) return;

    if (!isFocused) {
      textInputRef.current?.focus();
    }

    if (numberOfDigits && value.length >= numberOfDigits) {
      setCurrentIndex(numberOfDigits - 1);
    } else {
      setCurrentIndex(value.length);
    }
  }, [disabled, isFocused, value.length, numberOfDigits]);

  useEffect(() => {
    if (autoFocus && !disabled) {
      setTimeout(() => {
        textInputRef.current?.focus();
      }, 100);
    }
  }, [autoFocus, disabled]);

  useEffect(() => {
    onTextChange?.(value);

    if (value.length === numberOfDigits) {
      onFilled?.(value);
      if (blurOnFilled) {
        textInputRef.current?.blur();
      }
    }
  }, [value, numberOfDigits, onTextChange, onFilled, blurOnFilled]);

  useImperativeHandle(ref, () => ({
    clear: () => {
      setValue('');
      setCurrentIndex(0);
    },
    focus: () => {
      textInputRef.current?.focus();
    },
    blur: () => {
      textInputRef.current?.blur();
    },
    setValue: (newValue: string) => {
      const validatedValue = validateInput(newValue).slice(0, numberOfDigits);
      setValue(validatedValue);
      if (numberOfDigits) {
        setCurrentIndex(Math.min(validatedValue.length, numberOfDigits - 1));
      }
    },
  }));

  return {
    textInputRef,
    value,
    isFocused,
    currentIndex,
    handleTextChange,
    handleFocus,
    handleBlur,
    handleCellPress,
  };
};
