import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS, SPACING, RADIUS, SHADOW } from '../constants/theme';
import { LEADERBOARD } from '../data/mockData';

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'];

export default function LeaderboardScreen() {
  const insets = useSafeAreaInsets();
  const [selectedMonth, setSelectedMonth] = useState('APR');
  const [refreshing, setRefreshing] = useState(false);

  const top3 = LEADERBOARD.slice(0, 3);
  const rest = LEADERBOARD.slice(3);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerEyebrow}>SEASON 2025</Text>
          <Text style={styles.headerTitle}>Leaderboard</Text>
        </View>
      </View>
      <View style={styles.goldDivider} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />
        }
      >
        {/* Month Selector */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.monthScroll}
        >
          {MONTHS.map((m) => (
            <TouchableOpacity
              key={m}
              style={[styles.monthChip, selectedMonth === m && styles.monthChipActive]}
              onPress={() => setSelectedMonth(m)}
              activeOpacity={0.7}
            >
              <Text style={[styles.monthChipText, selectedMonth === m && styles.monthChipTextActive]}>
                {m}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Podium */}
        <View style={styles.podiumSection}>
          <Text style={styles.podiumTitle}>TOP 3 — {selectedMonth} 2025</Text>
          <View style={styles.podium}>
            {/* 2nd place */}
            <PodiumCard entry={top3[1]} position={2} />
            {/* 1st place */}
            <PodiumCard entry={top3[0]} position={1} />
            {/* 3rd place */}
            <PodiumCard entry={top3[2]} position={3} />
          </View>
        </View>

        {/* Rankings List */}
        <View style={styles.listSection}>
          <Text style={styles.listTitle}>FULL RANKINGS</Text>
          {rest.map((entry) => (
            <View key={entry.member.id} style={[styles.rankRow, SHADOW.sm]}>
              <Text style={styles.rankNum}>{entry.rank}</Text>
              <Image source={{ uri: entry.member.avatar }} style={styles.rankAvatar} />
              <View style={styles.rankInfo}>
                <Text style={styles.rankName}>{entry.member.name}</Text>
                <Text style={styles.rankCourse} numberOfLines={1}>
                  {entry.member.favoriteCourse}
                </Text>
              </View>
              <View style={styles.rankStats}>
                <Text style={styles.rankScore}>{entry.avgScore}</Text>
                <Text style={styles.rankScoreLabel}>avg</Text>
              </View>
              <TrendIcon trend={entry.trend} />
              <View style={styles.rankPoints}>
                <Text style={styles.rankPointsValue}>{entry.points}</Text>
                <Text style={styles.rankPointsLabel}>pts</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

function PodiumCard({
  entry,
  position,
}: {
  entry: (typeof LEADERBOARD)[0];
  position: 1 | 2 | 3;
}) {
  const isFirst = position === 1;
  const podiumHeights = { 1: 96, 2: 72, 3: 52 };
  const podiumColors: Record<number, [string, string]> = {
    1: [COLORS.primary, COLORS.goldDim],
    2: ['#94A3B8', '#475569'],
    3: ['#CD7F32', '#7C4A1C'],
  };

  return (
    <View style={[styles.podiumCard, isFirst && styles.podiumCardFirst]}>
      <View style={styles.podiumAvatarWrap}>
        {isFirst && (
          <View style={styles.crownWrap}>
            <Ionicons name="trophy" size={16} color={COLORS.primary} />
          </View>
        )}
        <Image
          source={{ uri: entry.member.avatar }}
          style={[styles.podiumAvatar, isFirst && styles.podiumAvatarFirst]}
        />
        <View
          style={[
            styles.podiumRankBadge,
            { backgroundColor: podiumColors[position][0] },
          ]}
        >
          <Text style={styles.podiumRankText}>{position}</Text>
        </View>
      </View>
      <Text style={[styles.podiumName, isFirst && styles.podiumNameFirst]} numberOfLines={1}>
        {entry.member.name.split(' ')[0]}
      </Text>
      <Text style={styles.podiumScore}>{entry.avgScore}</Text>
      <LinearGradient
        colors={podiumColors[position]}
        style={[styles.podiumBase, { height: podiumHeights[position] }]}
      >
        <Text style={styles.podiumBaseText}>{entry.points} pts</Text>
      </LinearGradient>
    </View>
  );
}

function TrendIcon({ trend }: { trend: 'up' | 'down' | 'same' }) {
  if (trend === 'up') return <Ionicons name="trending-up" size={16} color="#4ADE80" />;
  if (trend === 'down') return <Ionicons name="trending-down" size={16} color="#F87171" />;
  return <Ionicons name="remove" size={16} color={COLORS.textMuted} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: SPACING.base,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.base,
  },
  headerEyebrow: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 2.5,
    marginBottom: 3,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: 0.5,
  },
  goldDivider: {
    height: 1.5,
    backgroundColor: COLORS.primary,
    marginHorizontal: SPACING.base,
    marginBottom: SPACING.md,
    opacity: 0.4,
  },
  monthScroll: {
    paddingHorizontal: SPACING.base,
    gap: SPACING.sm,
    paddingBottom: SPACING.md,
  },
  monthChip: {
    paddingHorizontal: 18,
    paddingVertical: 7,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
  },
  monthChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  monthChipText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textMuted,
    letterSpacing: 1,
  },
  monthChipTextActive: {
    color: COLORS.background,
  },
  podiumSection: {
    paddingHorizontal: SPACING.base,
    marginTop: SPACING.sm,
  },
  podiumTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 2,
    marginBottom: SPACING.base,
  },
  podium: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: SPACING.sm,
  },
  podiumCard: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  podiumCardFirst: {
    marginBottom: 12,
  },
  podiumAvatarWrap: {
    position: 'relative',
    alignItems: 'center',
  },
  crownWrap: {
    position: 'absolute',
    top: -22,
    zIndex: 1,
  },
  podiumAvatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 2,
    borderColor: COLORS.cardBorder,
  },
  podiumAvatarFirst: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 2.5,
    borderColor: COLORS.primary,
  },
  podiumRankBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  podiumRankText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#fff',
  },
  podiumName: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  podiumNameFirst: {
    fontSize: 13,
    color: COLORS.text,
    fontWeight: '700',
  },
  podiumScore: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.primary,
  },
  podiumBase: {
    width: '100%',
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: SPACING.sm,
  },
  podiumBaseText: {
    fontSize: 10,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.7)',
    letterSpacing: 0.5,
  },
  listSection: {
    paddingHorizontal: SPACING.base,
    marginTop: SPACING.xl,
  },
  listTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 2,
    marginBottom: SPACING.md,
  },
  rankRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.cardBorder,
    gap: SPACING.sm,
  },
  rankNum: {
    width: 24,
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textMuted,
    textAlign: 'center',
  },
  rankAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  rankInfo: {
    flex: 1,
    gap: 2,
  },
  rankName: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  rankCourse: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  rankStats: {
    alignItems: 'center',
  },
  rankScore: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.primary,
  },
  rankScoreLabel: {
    fontSize: 9,
    color: COLORS.textMuted,
    letterSpacing: 0.5,
    fontWeight: '600',
  },
  rankPoints: {
    alignItems: 'center',
    minWidth: 42,
  },
  rankPointsValue: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  rankPointsLabel: {
    fontSize: 9,
    color: COLORS.textMuted,
    letterSpacing: 0.5,
    fontWeight: '600',
  },
});
