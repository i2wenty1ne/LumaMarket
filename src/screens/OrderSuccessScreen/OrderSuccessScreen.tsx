import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import type { RootStackParamList } from '@/app/navigation/navigation.types';

import { borderRadius, colors, spacing, typography } from '@/shared/theme';
import { AppScreen } from '@/shared/ui/AppScreen';
import { PrimaryButton } from '@/shared/ui/PrimaryButton';

type Props = NativeStackScreenProps<RootStackParamList, 'OrderSuccess'>;

export function OrderSuccessScreen({ navigation, route }: Props) {
  const { t } = useTranslation();
  const { orderId } = route.params;

  return (
    <AppScreen style={styles.screen}>
      <View style={styles.statusIcon}>
        <Text style={styles.statusIconText}>✓</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{t('success.title')}</Text>
        <Text style={styles.subtitle}>
          {t('success.subtitle', {
            orderId,
          })}
        </Text>
      </View>

      <PrimaryButton
        title={t('success.backToCatalog')}
        onPress={() => navigation.replace('MainTabs', { screen: 'Catalog' })}
      />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: {
    justifyContent: 'space-between',
    padding: spacing.xl,
  },
  statusIcon: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: colors.primary,
    borderRadius: borderRadius.md,
    height: 76,
    justifyContent: 'center',
    marginTop: spacing.xxl,
    width: 76,
  },
  statusIconText: {
    color: colors.white,
    ...typography.successIcon,
  },
  content: {
    gap: spacing.md,
  },
  title: {
    color: colors.text,
    ...typography.successTitle,
    textAlign: 'center',
  },
  subtitle: {
    color: colors.textMuted,
    ...typography.bodyLarge,
    textAlign: 'center',
  },
});
