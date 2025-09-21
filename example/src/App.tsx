import {
  Dimensions,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { OtpInput, createTheme } from 'react-native-otp-code';

const { width } = Dimensions.get('window');

export default function App() {
  // Modern gradient theme
  const modernTheme = createTheme({
    pinCodeContainerStyle: {
      width: 50,
      height: 50,
      borderRadius: 8,
      borderWidth: 2,
      borderColor: '#E8F4FD',
      backgroundColor: '#FFFFFF',
      shadowColor: '#4A90E2',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
    },
    focusedPinCodeContainerStyle: {
      borderColor: '#4A90E2',
      backgroundColor: '#F0F8FF',
      shadowOpacity: 0.2,
      transform: [{ scale: 1.05 }],
    },
    filledPinCodeContainerStyle: {
      borderColor: '#52C41A',
      backgroundColor: '#F6FFED',
    },
    pinCodeTextStyle: {
      fontSize: 16,
      fontWeight: '700',
      color: '#1F2937',
    },
    focusStickStyle: {
      backgroundColor: '#4A90E2',
      width: 3,
      height: 32,
      borderRadius: 2,
    },
  });

  // Banking theme
  const bankingTheme = createTheme({
    pinCodeContainerStyle: {
      width: 50,
      height: 50,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: '#D1D5DB',
      backgroundColor: '#F9FAFB',
    },
    focusedPinCodeContainerStyle: {
      borderColor: '#059669',
      backgroundColor: '#ECFDF5',
      borderWidth: 2,
    },
    filledPinCodeContainerStyle: {
      borderColor: '#059669',
      backgroundColor: '#D1FAE5',
    },
    pinCodeTextStyle: {
      fontSize: 20,
      fontWeight: '600',
      color: '#374151',
    },
    focusStickStyle: {
      backgroundColor: '#059669',
      width: 2,
      height: 28,
    },
  });

  // Gaming theme
  const gamingTheme = createTheme({
    pinCodeContainerStyle: {
      width: 60,
      height: 60,
      borderRadius: 8,
      borderWidth: 3,
      borderColor: '#8B5CF6',
      backgroundColor: '#1E1B4B',
    },
    focusedPinCodeContainerStyle: {
      borderColor: '#A78BFA',
      backgroundColor: '#312E81',
      shadowColor: '#A78BFA',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.8,
      shadowRadius: 10,
      elevation: 8,
    },
    filledPinCodeContainerStyle: {
      borderColor: '#A78BFA',
      backgroundColor: '#312E81',
    },
    pinCodeTextStyle: {
      fontSize: 22,
      fontWeight: '800',
      color: '#A78BFA',
      textShadowColor: '#8B5CF6',
      textShadowOffset: { width: 1, height: 1 },
      textShadowRadius: 3,
    },
    focusStickStyle: {
      backgroundColor: '#A78BFA',
      width: 4,
      height: 30,
      shadowColor: '#A78BFA',
      shadowOpacity: 0.8,
      shadowRadius: 5,
    },
  });

  // Dark theme
  const darkTheme = createTheme({
    pinCodeContainerStyle: {
      width: 60,
      height: 60,
      borderRadius: 10,
      borderWidth: 2,
      borderColor: '#374151',
      backgroundColor: '#111827',
    },
    focusedPinCodeContainerStyle: {
      borderColor: '#3B82F6',
      backgroundColor: '#1F2937',
      borderWidth: 2,
    },
    filledPinCodeContainerStyle: {
      borderColor: '#3B82F6',
      backgroundColor: '#1F2937',
    },
    pinCodeTextStyle: {
      fontSize: 20,
      fontWeight: '700',
      color: '#F3F4F6',
    },
    focusStickStyle: {
      backgroundColor: '#3B82F6',
      width: 3,
      height: 30,
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>🚀 React Native OTP Code</Text>
          <Text style={styles.subtitle}>
            Beautiful, customizable & production-ready
          </Text>
        </View>
        {/* Basic OTP Inputs */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📱 Basic OTP Inputs</Text>

          <View style={styles.demoCard}>
            <Text style={styles.demoTitle}>🔐 Verify OTP (6 digits)</Text>
            <OtpInput
              onFilled={(text) => console.log('filled', text)}
              numberOfDigits={6}
              placeholder="-"
              theme={modernTheme}
            />
          </View>

          <View style={styles.demoCard}>
            <Text style={styles.demoTitle}>
              🛡️ 2FA Authentication (6 digits)
            </Text>
            <OtpInput
              secureTextEntry
              numberOfDigits={6}
              placeholder="•"
              theme={bankingTheme}
            />
          </View>

          <View style={styles.demoCard}>
            <Text style={styles.demoTitle}>Game PIN (4 digits)</Text>
            <OtpInput
              numberOfDigits={4}
              secureTextChar="●"
              placeholder="●"
              theme={gamingTheme}
            />
          </View>
        </View>

        {/* Different Sizes */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📏 Different Sizes</Text>
          <View style={styles.demoCard}>
            <Text style={styles.demoTitle}>Small (40px)</Text>
            <OtpInput
              numberOfDigits={4}
              theme={{
                pinCodeContainerStyle: {
                  width: 40,
                  height: 40,
                  borderRadius: 8,
                },
              }}
            />
          </View>

          <View style={styles.demoCard}>
            <Text style={styles.demoTitle}>Medium (60px)</Text>
            <OtpInput
              numberOfDigits={4}
              theme={{
                pinCodeContainerStyle: {
                  width: 60,
                  height: 60,
                  borderRadius: 12,
                },
              }}
            />
          </View>

          <View style={styles.demoCard}>
            <Text style={styles.demoTitle}>Large (80px)</Text>
            <OtpInput
              numberOfDigits={4}
              theme={{
                pinCodeContainerStyle: {
                  width: 80,
                  height: 80,
                  borderRadius: 16,
                },
                pinCodeTextStyle: {
                  fontSize: 30,
                },
              }}
            />
          </View>
        </View>

        {/* Input Types */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⌨️ Input Types</Text>
          <View style={styles.demoCard}>
            <Text style={styles.demoTitle}>Numeric Only</Text>
            <OtpInput numberOfDigits={6} type="numeric" placeholder="_" />
          </View>

          <View style={styles.demoCard}>
            <Text style={styles.demoTitle}>Alphabetic Only</Text>
            <OtpInput numberOfDigits={4} type="alpha" placeholder="A" />
          </View>

          <View style={styles.demoCard}>
            <Text style={styles.demoTitle}>Alphanumeric</Text>
            <OtpInput numberOfDigits={6} type="alphanumeric" placeholder="X" />
          </View>
        </View>

        {/* Secure Text Entry */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔒 Secure Text Entry</Text>
          <View style={styles.demoCard}>
            <Text style={styles.demoTitle}>Default Secure (•)</Text>
            <OtpInput
              numberOfDigits={4}
              secureTextEntry={true}
              placeholder="•"
            />
          </View>

          <View style={styles.demoCard}>
            <Text style={styles.demoTitle}>Custom Secure (*)</Text>
            <OtpInput
              numberOfDigits={4}
              secureTextEntry={true}
              secureTextChar="*"
              placeholder="*"
            />
          </View>

          <View style={styles.demoCard}>
            <Text style={styles.demoTitle}>Custom Secure (●)</Text>
            <OtpInput
              numberOfDigits={4}
              secureTextEntry={true}
              secureTextChar="●"
              placeholder="●"
            />
          </View>
        </View>

        {/* Different Digit Counts */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔢 Different Digit Counts</Text>
          <View style={styles.demoCard}>
            <Text style={styles.demoTitle}>3 Digits</Text>
            <OtpInput numberOfDigits={3} placeholder="0" />
          </View>

          <View style={styles.demoCard}>
            <Text style={styles.demoTitle}>4 Digits</Text>
            <OtpInput numberOfDigits={4} placeholder="0" />
          </View>

          <View style={styles.demoCard}>
            <Text style={styles.demoTitle}>6 Digits</Text>
            <OtpInput numberOfDigits={6} placeholder="0" />
          </View>

          <View style={styles.demoCard}>
            <Text style={styles.demoTitle}>8 Digits</Text>
            <OtpInput
              theme={{
                pinCodeContainerStyle: {
                  height: 35,
                  width: 35,
                },
              }}
              numberOfDigits={8}
              placeholder="0"
            />
          </View>
        </View>

        {/* Focus & Blur Options */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🎯 Focus & Blur Options</Text>
          <View style={styles.demoCard}>
            <Text style={styles.demoTitle}>Auto Focus</Text>
            <OtpInput numberOfDigits={4} autoFocus={true} placeholder="0" />
          </View>

          <View style={styles.demoCard}>
            <Text style={styles.demoTitle}>Blur on Filled</Text>
            <OtpInput numberOfDigits={4} blurOnFilled={true} placeholder="0" />
          </View>

          <View style={styles.demoCard}>
            <Text style={styles.demoTitle}>No Auto Focus</Text>
            <OtpInput numberOfDigits={4} autoFocus={false} placeholder="0" />
          </View>
        </View>
        {/* Features List */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>✨ Features</Text>
          <View style={styles.featureGrid}>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>📱</Text>
              <Text style={styles.featureLabel}>SMS Autofill</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>⌨️</Text>
              <Text style={styles.featureLabel}>Smart Keyboard</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>🎯</Text>
              <Text style={styles.featureLabel}>Auto Focus</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>🔒</Text>
              <Text style={styles.featureLabel}>Secure Entry</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>🎨</Text>
              <Text style={styles.featureLabel}>Customizable</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>📋</Text>
              <Text style={styles.featureLabel}>Paste Support</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>⚡</Text>
              <Text style={styles.featureLabel}>High Performance</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>🔧</Text>
              <Text style={styles.featureLabel}>TypeScript</Text>
            </View>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Made with ❤️ for React Native developers
          </Text>
          <TouchableOpacity style={styles.installButton}>
            <Text style={styles.installButtonText}>
              npm install react-native-otp-code
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  contentContainer: {
    padding: 10,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    paddingVertical: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 8,
    color: '#1E293B',
  },
  subtitle: {
    fontSize: 16,
    color: '#64748B',
    textAlign: 'center',
  },
  section: {
    marginBottom: 30,
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 20,
    color: '#1E293B',
  },
  demoCard: {
    backgroundColor: '#F8FAFC',
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
  },
  demoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 16,
    textAlign: 'center',
  },
  themeGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  themeGrid2x2: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  themeCard: {
    width: (width - 80) / 2,
    backgroundColor: '#F8FAFC',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 12,
  },
  themeName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
  },
  featureGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  featureItem: {
    flex: 1,
    minWidth: (width - 80) / 2,
    backgroundColor: '#F1F5F9',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  featureIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  featureLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
    textAlign: 'center',
  },
  techGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  techItem: {
    flex: 1,
    minWidth: (width - 80) / 2,
    backgroundColor: '#FEF3C7',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FCD34D',
  },
  techIcon: {
    fontSize: 20,
    marginBottom: 8,
  },
  techLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#92400E',
    textAlign: 'center',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  footerText: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 16,
    textAlign: 'center',
  },
  installButton: {
    backgroundColor: '#1E293B',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  installButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
});
