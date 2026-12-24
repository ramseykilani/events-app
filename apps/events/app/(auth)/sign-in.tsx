import { useRef, useState } from 'react';
import {
  View,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Linking,
  Platform,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { parsePhoneNumber } from 'libphonenumber-js';
import { router } from 'expo-router';
import { getAuthUserMessage } from '@family/infra';
import { supabase } from '@family/infra';
import { showAlert } from '@family/infra';
import { showError } from '@family/infra';
import { useTheme } from '@family/design';
import { PrimaryButton } from '@family/design';

// Extensionless URLs: the .html forms 308-redirect, and a non-browser fetcher
// (e.g. the A2P campaign reviewer's verifier) sees an empty redirect body.
const PRIVACY_POLICY_URL = 'https://events.ramseykilani.ca/privacy';
const TERMS_URL = 'https://events.ramseykilani.ca/terms';

const ORIENTATION_LINE =
  'Found something you want to go to? Add it here and share it with the right people — instead of texting them one by one.';

// A2P 10DLC: this screen is the campaign's registered opt-in CTA evidence —
// the reviewer verifies this exact line at https://app.events.ramseykilani.ca/
// (docs/a2p-registration.md). Removing or rewording it risks re-rejection.
const CONSENT_LINE =
  'By tapping Send code, you agree to receive SMS sign-in codes from Shared Events (one per sign-in). Msg & data rates may apply. Reply STOP to opt out.';

export default function SignInScreen() {
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const submittingRef = useRef(false);
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();

  const normalizePhone = (input: string): string | null => {
    try {
      const parsed = parsePhoneNumber(input, 'US');
      // isPossible() (not isValid()): incomplete stubs like "123" must not
      // reach Twilio, but reserved 555 test numbers are possible-and-invalid
      // and still have to sign in.
      return parsed?.isPossible() ? parsed.format('E.164') : null;
    } catch {
      return null;
    }
  };

  const handleSignIn = async () => {
    const normalized = normalizePhone(phone);
    if (!normalized) {
      showAlert('Invalid phone number', 'Please enter a valid phone number.');
      return;
    }
    // Guard against double-taps that race past the disabled button state and
    // would otherwise send two OTP SMS messages.
    if (submittingRef.current) return;

    submittingRef.current = true;
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOtp({
        phone: normalized,
      });

      if (error) throw error;

      router.replace({
        pathname: '/(auth)/verify',
        params: { phone: normalized, sent: '1' },
      });
    } catch (err: unknown) {
      const friendly = getAuthUserMessage(err);
      if (friendly) {
        showAlert('Could not send code', friendly);
      } else {
        showError('Error', err);
      }
    } finally {
      submittingRef.current = false;
      setLoading(false);
    }
  };

  // Phone-width column on phones, a centered card-width column on wide
  // screens — a full-width form across a desktop window reads as broken.
  const columnWidth = Math.min(windowWidth - 48, 440);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: insets.top + 24,
            paddingBottom: Math.max(insets.bottom, 24),
          },
        ]}
      >
        <View style={[styles.content, { width: columnWidth }]}>
          <View style={styles.brand}>
            <Image
              testID="events-logo"
              source={require('../../assets/favicon.png')}
              style={styles.logo}
              accessible={false}
            />
            <Text
              style={[
                styles.title,
                {
                  color: theme.textPrimary,
                  fontFamily: theme.titleFontFamily,
                  fontWeight: theme.titleFontWeight,
                },
              ]}
              accessibilityRole="header"
            >
              Events
            </Text>
          </View>
          <Text style={[styles.body, { color: theme.textSecondary }]}>
            {ORIENTATION_LINE}
          </Text>
          <Text style={[styles.label, { color: theme.textSecondary }]}>Log in</Text>
          <TextInput
            style={[styles.input, { borderColor: theme.border, color: theme.textPrimary }]}
            placeholder="+1 (555) 123-4567"
            placeholderTextColor={theme.textTertiary}
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            autoComplete="tel"
            editable={!loading}
            accessibilityLabel="Phone number"
          />
          <PrimaryButton label="Send code" onPress={handleSignIn} loading={loading} />
          <Text style={[styles.consent, { color: theme.textTertiary }]}>
            {CONSENT_LINE}
          </Text>
          <View style={styles.legalLinks}>
            <TouchableOpacity
              onPress={() => Linking.openURL(TERMS_URL)}
              activeOpacity={0.6}
              accessibilityRole="link"
              accessibilityLabel="Terms of service"
              style={styles.legalLink}
            >
              <Text style={[styles.legalLinkText, { color: theme.textTertiary }]}>
                Terms
              </Text>
            </TouchableOpacity>
            <Text style={[styles.legalLinkText, { color: theme.textTertiary }]}>·</Text>
            <TouchableOpacity
              onPress={() => Linking.openURL(PRIVACY_POLICY_URL)}
              activeOpacity={0.6}
              accessibilityRole="link"
              accessibilityLabel="Privacy policy"
              style={styles.legalLink}
            >
              <Text style={[styles.legalLinkText, { color: theme.textTertiary }]}>
                Privacy policy
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    // The block is compact (title + one line + form); centering splits the
    // whitespace instead of piling everything against the status bar.
    justifyContent: 'center',
  },
  content: {
    paddingHorizontal: 24,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  logo: {
    width: 48,
    height: 48,
    borderRadius: 12,
    // Let the artwork extend into the title's whitespace, not push the form down.
    marginVertical: -6,
  },
  title: {
    fontSize: 32,
    flexShrink: 1,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 28,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    // One input grammar (audit UX-26): 16px text, radius 12 — every form.
    fontSize: 16,
    marginBottom: 16,
  },
  consent: {
    fontSize: 13,
    lineHeight: 18,
    textAlign: 'center',
    marginTop: 16,
  },
  legalLinks: {
    flexDirection: 'row',
    alignSelf: 'center',
    alignItems: 'center',
    marginTop: 4,
  },
  legalLink: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  legalLinkText: {
    fontSize: 14,
  },
});
