import { observer } from 'mobx-react-lite';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { borderRadius, colors, spacing, typography } from '@/shared/theme';

import { useStores } from '@/stores/useStores';

export const OrderOptionsList = observer(() => {
  const { t } = useTranslation();
  const { orderOptionsStore } = useStores();

  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{t('orderOptions.title')}</Text>
      <View style={styles.options}>
        {orderOptionsStore.options.map(option => {
          const isSelected = orderOptionsStore.selectedOptionIds.has(option.id);

          return (
            <Pressable
              key={option.id}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: isSelected }}
              onPress={() => orderOptionsStore.toggleOption(option.id)}
              style={[styles.option, isSelected && styles.selectedOption]}
            >
              <View style={[styles.checkbox, isSelected && styles.checkedBox]}>
                {isSelected && <Text style={styles.check}>✓</Text>}
              </View>
              <Text style={styles.optionText}>{t(option.titleKey)}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  title: {
    color: colors.text,
    ...typography.sectionTitle,
  },
  options: {
    gap: spacing.sm,
  },
  option: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    gap: spacing.md,
    minHeight: 48,
    paddingHorizontal: spacing.md,
  },
  selectedOption: {
    borderColor: colors.primary,
  },
  checkbox: {
    alignItems: 'center',
    borderColor: colors.border,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    height: 22,
    justifyContent: 'center',
    width: 22,
  },
  checkedBox: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  check: {
    color: colors.white,
    ...typography.optionCheck,
  },
  optionText: {
    color: colors.text,
    flex: 1,
    ...typography.smallButton,
  },
});
