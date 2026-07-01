import { observer } from 'mobx-react-lite';
import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
} from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  type SharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  PRODUCT_CATEGORIES,
  type ProductCategoryFilterId,
} from '@/features/catalog/model/product';

import { borderRadius, colors, spacing, typography } from '@/shared/theme';

import { useStores } from '@/stores/useStores';

const HEADER_TOP_PADDING = spacing.lg;
const SUBTITLE_TOP = 56;

const SEARCH_EXPANDED_TOP = 88;
const SEARCH_COLLAPSED_TOP = 48;
const SEARCH_EXPANDED_HEIGHT = 46;
const SEARCH_COLLAPSED_HEIGHT = 38;

const CATEGORIES_EXPANDED_TOP = 146;
const CATEGORIES_COLLAPSED_TOP = 94;
const CATEGORIES_HEIGHT = 40;

const HEADER_BOTTOM_GUTTER = 14;

export const EXPANDED_CATALOG_HEADER_HEIGHT =
  CATEGORIES_EXPANDED_TOP + CATEGORIES_HEIGHT + HEADER_BOTTOM_GUTTER;
export const COLLAPSED_CATALOG_HEADER_HEIGHT =
  CATEGORIES_COLLAPSED_TOP + CATEGORIES_HEIGHT + HEADER_BOTTOM_GUTTER;
const COLLAPSE_DISTANCE =
  EXPANDED_CATALOG_HEADER_HEIGHT - COLLAPSED_CATALOG_HEADER_HEIGHT;

export function getExpandedCatalogHeaderHeight(safeAreaTop: number) {
  return safeAreaTop + EXPANDED_CATALOG_HEADER_HEIGHT;
}

export function getCollapsedCatalogHeaderHeight(safeAreaTop: number) {
  return safeAreaTop + COLLAPSED_CATALOG_HEADER_HEIGHT;
}

type CollapsibleCatalogHeaderProps = {
  scrollY: SharedValue<number>;
};

export const CollapsibleCatalogHeader = observer(
  ({ scrollY }: CollapsibleCatalogHeaderProps) => {
    const { t } = useTranslation();
    const insets = useSafeAreaInsets();
    const { catalogStore } = useStores();
    const searchInputRef = React.useRef<TextInput>(null);
    const expandedHeight = getExpandedCatalogHeaderHeight(insets.top);
    const collapsedHeight = getCollapsedCatalogHeaderHeight(insets.top);
    const tabs: { id: ProductCategoryFilterId; title: string }[] =
      React.useMemo(
        () => [
          { id: 'all', title: t('catalog.all') },
          ...PRODUCT_CATEGORIES.map(category => ({
            id: category.id,
            title: t(category.titleKey),
          })),
        ],
        [t],
      );

    const headerStyle = useAnimatedStyle(() => ({
      height: interpolate(
        scrollY.value,
        [0, COLLAPSE_DISTANCE],
        [expandedHeight, collapsedHeight],
        Extrapolation.CLAMP,
      ),
    }));

    const titleStyle = useAnimatedStyle(() => ({
      transform: [
        {
          translateY: interpolate(
            scrollY.value,
            [0, COLLAPSE_DISTANCE],
            [0, -10],
            Extrapolation.CLAMP,
          ),
        },
        {
          scale: interpolate(
            scrollY.value,
            [0, COLLAPSE_DISTANCE],
            [1, 0.78],
            Extrapolation.CLAMP,
          ),
        },
      ],
    }));

    const subtitleStyle = useAnimatedStyle(() => ({
      opacity: interpolate(
        scrollY.value,
        [0, COLLAPSE_DISTANCE * 0.6],
        [1, 0],
        Extrapolation.CLAMP,
      ),
      transform: [
        {
          translateY: interpolate(
            scrollY.value,
            [0, COLLAPSE_DISTANCE],
            [0, -10],
            Extrapolation.CLAMP,
          ),
        },
      ],
    }));

    const searchStyle = useAnimatedStyle(() => ({
      top: interpolate(
        scrollY.value,
        [0, COLLAPSE_DISTANCE],
        [insets.top + SEARCH_EXPANDED_TOP, insets.top + SEARCH_COLLAPSED_TOP],
        Extrapolation.CLAMP,
      ),
      height: interpolate(
        scrollY.value,
        [0, COLLAPSE_DISTANCE],
        [SEARCH_EXPANDED_HEIGHT, SEARCH_COLLAPSED_HEIGHT],
        Extrapolation.CLAMP,
      ),
    }));

    const categoriesStyle = useAnimatedStyle(() => ({
      top: interpolate(
        scrollY.value,
        [0, COLLAPSE_DISTANCE],
        [
          insets.top + CATEGORIES_EXPANDED_TOP,
          insets.top + CATEGORIES_COLLAPSED_TOP,
        ],
        Extrapolation.CLAMP,
      ),
    }));

    return (
      <Animated.View
        style={[
          styles.header,
          {
            paddingTop: insets.top + HEADER_TOP_PADDING,
          },
          headerStyle,
        ]}
      >
        <Animated.View style={[styles.titleBlock, titleStyle]}>
          <Text numberOfLines={1} style={styles.title}>
            {t('catalog.title')}
          </Text>
        </Animated.View>

        <Animated.Text
          numberOfLines={1}
          style={[
            styles.subtitle,
            {
              top: insets.top + SUBTITLE_TOP,
            },
            subtitleStyle,
          ]}
        >
          {t('catalog.subtitle')}
        </Animated.Text>

        <Animated.View style={[styles.searchWrap, searchStyle]}>
          <TextInput
            ref={searchInputRef}
            autoCapitalize="none"
            autoCorrect={false}
            clearButtonMode="while-editing"
            onChangeText={catalogStore.setSearchQuery}
            placeholder={t('catalog.searchPlaceholder')}
            placeholderTextColor={colors.textMuted}
            style={styles.searchInput}
            value={catalogStore.searchQuery}
          />
        </Animated.View>

        <Animated.View style={[styles.categoriesWrap, categoriesStyle]}>
          <ScrollView
            horizontal
            contentContainerStyle={styles.categoriesContent}
            showsHorizontalScrollIndicator={false}
            style={styles.categoriesScroll}
          >
            {tabs.map(tab => {
              const isSelected = catalogStore.selectedCategoryId === tab.id;

              return (
                <Pressable
                  key={tab.id}
                  accessibilityRole="button"
                  onPress={() => catalogStore.selectCategory(tab.id)}
                  style={[styles.tab, isSelected && styles.selectedTab]}
                >
                  <Text
                    numberOfLines={1}
                    style={[
                      styles.tabText,
                      isSelected && styles.selectedTabText,
                    ]}
                  >
                    {tab.title}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </Animated.View>
      </Animated.View>
    );
  },
);

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.background,
    borderBottomColor: colors.border,
    borderBottomWidth: StyleSheet.hairlineWidth,
    left: 0,
    overflow: 'hidden',
    paddingHorizontal: spacing.lg,
    position: 'absolute',
    right: 0,
    top: 0,
    zIndex: 10,
  },
  titleBlock: {
    alignSelf: 'flex-start',
    transformOrigin: 'left center',
  },
  title: {
    color: colors.text,
    ...typography.catalogTitle,
  },
  subtitle: {
    color: colors.textMuted,
    ...typography.body,
    left: spacing.lg,
    position: 'absolute',
  },
  searchButtonWrap: {
    position: 'absolute',
    right: spacing.lg,
  },
  searchInput: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    borderWidth: StyleSheet.hairlineWidth,
    color: colors.text,
    flex: 1,
    ...typography.body,
    paddingHorizontal: spacing.lg,
    paddingVertical: 0,
  },
  searchWrap: {
    left: spacing.lg,
    position: 'absolute',
    right: spacing.lg,
  },
  categoriesWrap: {
    left: 0,
    position: 'absolute',
    right: 0,
  },
  categoriesScroll: {
    flexGrow: 0,
    height: CATEGORIES_HEIGHT,
  },
  categoriesContent: {
    alignItems: 'center',
    gap: spacing.sm,
    height: CATEGORIES_HEIGHT,
    paddingHorizontal: spacing.lg,
  },
  tab: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    borderWidth: StyleSheet.hairlineWidth,
    height: 36,
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
  },
  selectedTab: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  tabText: {
    color: colors.textMuted,
    ...typography.bodySmallStrong,
  },
  selectedTabText: {
    color: colors.white,
  },
});
