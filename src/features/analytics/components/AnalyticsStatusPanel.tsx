import { observer } from 'mobx-react-lite';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import { borderRadius, colors, spacing, typography } from '@/shared/theme';

import { useStores } from '@/stores/useStores';

export const AnalyticsStatusPanel = observer(() => {
  const { t } = useTranslation();
  const { analyticsStore } = useStores();
  const lastEvent = analyticsStore.lastEvent;

  return (
    <View style={styles.panel}>
      <Text style={styles.title}>{t('analytics.title')}</Text>
      <View style={styles.stats}>
        <Metric
          label={t('analytics.pending')}
          value={analyticsStore.pendingCount}
        />
        <Metric
          label={t('analytics.success')}
          value={analyticsStore.successCount}
        />
        <Metric
          label={t('analytics.failed')}
          value={analyticsStore.failedCount}
        />
      </View>
      <Text style={styles.lastEvent} numberOfLines={2}>
        {lastEvent
          ? `${lastEvent.status} · ${lastEvent.payload.items.length} items · ${lastEvent.payload.options.length} options`
          : t('analytics.noEvents')}
      </Text>
    </View>
  );
});

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <View style={styles.metric}>
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: colors.ink,
    borderRadius: borderRadius.md,
    gap: spacing.md,
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
    padding: spacing.lg,
  },
  title: {
    color: colors.white,
    ...typography.cardTitle,
  },
  stats: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  metric: {
    backgroundColor: colors.inkSurface,
    borderRadius: borderRadius.sm,
    flex: 1,
    padding: spacing.sm,
  },
  metricValue: {
    color: colors.white,
    ...typography.metricValue,
  },
  metricLabel: {
    color: colors.inkLabel,
    ...typography.tinyStrong,
    marginTop: 2,
  },
  lastEvent: {
    color: colors.brandGold,
    ...typography.captionStrong,
  },
});
