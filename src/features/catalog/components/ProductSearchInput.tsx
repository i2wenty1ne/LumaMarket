import { observer } from 'mobx-react-lite';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, TextInput, View } from 'react-native';

import { borderRadius, colors, spacing, typography } from '@/shared/theme';

import { useStores } from '@/stores/useStores';

export const ProductSearchInput = observer(() => {
  const { t } = useTranslation();
  const { catalogStore } = useStores();

  return (
    <View style={styles.wrap}>
      <TextInput
        autoCapitalize="none"
        autoCorrect={false}
        clearButtonMode="while-editing"
        onChangeText={catalogStore.setSearchQuery}
        placeholder={t('catalog.searchPlaceholder')}
        placeholderTextColor={colors.textMuted}
        style={styles.input}
        value={catalogStore.searchQuery}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  input: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    borderWidth: StyleSheet.hairlineWidth,
    color: colors.text,
    ...typography.body,
    minHeight: 46,
    paddingHorizontal: spacing.lg,
  },
});
