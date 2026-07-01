import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { observer } from 'mobx-react-lite';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import type { RootStackParamList } from '@/app/navigation/navigation.types';

import type { Locale } from '@/features/catalog/model/product';

import { borderRadius, colors, spacing, typography } from '@/shared/theme';
import { AppScreen } from '@/shared/ui/AppScreen';
import { PrimaryButton } from '@/shared/ui/PrimaryButton';

import { useStores } from '@/stores/useStores';

type Props = NativeStackScreenProps<RootStackParamList, 'Welcome'>;

export const WelcomeScreen = observer(({ navigation }: Props) => {
  const { t } = useTranslation();
  const { localeStore } = useStores();

  const selectLocale = (locale: Locale) => {
    localeStore.setLocale(locale);
  };

  return (
    <AppScreen style={styles.screen}>
      <View style={styles.brandMark}>
        <View style={styles.brandDot} />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{t('common.appName')}</Text>
        <Text style={styles.subtitle}>{t('welcome.subtitle')}</Text>

        <View style={styles.languageBlock}>
          <Text style={styles.languageLabel}>{t('welcome.language')}</Text>
          <View style={styles.segmentedControl}>
            {(['ru', 'en'] as Locale[]).map(locale => {
              const isSelected = localeStore.currentLocale === locale;

              return (
                <Text
                  key={locale}
                  accessibilityRole="button"
                  onPress={() => selectLocale(locale)}
                  style={[
                    styles.languageOption,
                    isSelected && styles.languageOptionSelected,
                  ]}
                >
                  {locale.toUpperCase()}
                </Text>
              );
            })}
          </View>
        </View>
      </View>

      <PrimaryButton
        title={t('welcome.start')}
        onPress={() => navigation.replace('MainTabs', { screen: 'Catalog' })}
      />
    </AppScreen>
  );
});

const styles = StyleSheet.create({
  screen: {
    justifyContent: 'space-between',
    padding: spacing.xl,
  },
  brandMark: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: colors.ink,
    borderRadius: borderRadius.md,
    height: 56,
    justifyContent: 'center',
    width: 56,
  },
  brandDot: {
    backgroundColor: colors.brandGold,
    borderRadius: 10,
    height: 20,
    width: 20,
  },
  content: {
    gap: spacing.xl,
  },
  title: {
    color: colors.text,
    ...typography.display,
  },
  subtitle: {
    color: colors.textMuted,
    ...typography.welcomeBody,
  },
  languageBlock: {
    gap: spacing.sm,
  },
  languageLabel: {
    color: colors.textMuted,
    ...typography.bodySmallStrong,
    textTransform: 'uppercase',
  },
  segmentedControl: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surfaceMuted,
    borderRadius: borderRadius.md,
    flexDirection: 'row',
    padding: spacing.xs,
  },
  languageOption: {
    borderRadius: borderRadius.sm,
    color: colors.textMuted,
    ...typography.smallButton,
    minWidth: 56,
    overflow: 'hidden',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    textAlign: 'center',
  },
  languageOptionSelected: {
    backgroundColor: colors.surface,
    color: colors.primary,
  },
});
