import { useEffect, useRef } from 'react';
import { Animated } from 'react-native';

interface UseOtpAnimationProps {
  hideStick: boolean;
  isFocused: boolean;
  focusStickBlinkingDuration: number;
  currentIndex: number;
  numberOfDigits: number;
  value: string;
}

export const useOtpAnimation = ({
  hideStick,
  isFocused,
  focusStickBlinkingDuration,
  currentIndex,
  numberOfDigits,
  value,
}: UseOtpAnimationProps) => {
  const stickOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const shouldHideStick =
      hideStick || !isFocused || value.length >= numberOfDigits;

    if (!shouldHideStick) {
      const blinkAnimation = Animated.loop(
        Animated.sequence([
          Animated.timing(stickOpacity, {
            toValue: 0,
            duration: focusStickBlinkingDuration / 2,
            useNativeDriver: true,
          }),
          Animated.timing(stickOpacity, {
            toValue: 1,
            duration: focusStickBlinkingDuration / 2,
            useNativeDriver: true,
          }),
        ])
      );
      blinkAnimation.start();
      return () => blinkAnimation.stop();
    } else {
      stickOpacity.setValue(0);
    }
    return undefined;
  }, [
    hideStick,
    isFocused,
    focusStickBlinkingDuration,
    stickOpacity,
    currentIndex,
    numberOfDigits,
    value,
  ]);

  return { stickOpacity };
};
