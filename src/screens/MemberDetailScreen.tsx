import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';

import { COLORS, SPACING, RADIUS, SHADOW } from '../constants/theme';
import { MEMBERS } from '../data/mockData';
import type { MembersStackParamList } from '../types';

type Props = NativeStackScreenProps<MembersStackParamList, 'MemberDetail'>;

export default function MemberDetailScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<MembersStackParamList>>();
  const route = useRoute<Props['route']>();
  const member = MEMBERS.find((m) => m.id === route.params.memberId) ?? MEMBERS[0];

  const statItems = [
    { label: 'Rounds', value: member.stats.rounds.toString(), icon: 'golf-outline' as const },
    { label: 'Avg Score', value: member.stats.avgScore.toFixed(1), icon: 'stats-chart-outline' as const },
    { label: 'Birdies/Rnd', value: member.stats.birdies.toFixed(1), icon: 'trending-up-outline' as const },
    { label: 'Eagles', value: member.stats.eagles.toFixed(1), icon: 'trophy-outline' as const },
    { label: 'Tournaments', value: member.stats.tournaments.toString(), icon: 'ribbon-outline' as const },
    { label: 'Best Score', value: member.stats.bestScore.toString(), icon: 'star-outline' as const },
  ];

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Hero Image */}
        <View style={styles.hero}>
          <Image source={{ uri: member.coverImage }} style={styles.coverImage} />
          <LinearGradient
            colors={['rgba(0,0,0,0.3)', 'transparent', COLORS.background]}
            style={StyleSheet.absoluteFill}
          />
          {/* Back button */}
          <TouchableOpacity
            style={[styles.backBtn, { top: insets.top + SPACING.sm }]}
            onPress={() => navigation.goBack()}
            activeOpacity={0.8}
          >
            <Ionicons name="chevron-back" size={22} color={COLORS.text} />
          </TouchableOpacity>
        </View>

        {/* Profile Section */}
        <View style={styles.profileSection}>
          <Image source={{ uri: member.avatar }} style={styles.avatar} />
          <View style={styles.profileInfo}>
            <Text style={styles.memberName}>{member.name}</Text>
            <Text style={styles.memberHandle}>{member.handle}</Text>
            <View style={styles.locationRow}>
              <Ionicons name="location-outline" size={12} color={COLORS.textMuted} />
              <Text style={styles.locationText}>{member.location}</Text>
              <Text style={styles.dotSep}>·</Text>
              <Text style={styles.sinceText}>Member since {member.memberSince}</Text>
            </View>
          </View>
        </View>

        {/* Handicap + Badges */}
        <View style={styles.badgesSection}>
          <View style={styles.hcpCard}>
            <Text style={styles.hcpValue}>{member.handicap}</Text>
            <Text style={styles.hcpLabel}>HANDICAP</Text>
          </View>
          <View style={styles.badgesWrap}>
            {member.badges.map((badge) => (
              <View key={badge} style={styles.badge}>
                <Ionicons name="ribbon-outline" size={10} color={COLORS.primary} />
                <Text style={styles.badgeText}>{badge}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Favorite Course */}
        <View style={[styles.courseCard, SHADOW.sm]}>
          <View style={styles.courseCardLeft}>
            <Ionicons name="golf" size={18} color={COLORS.primary} />
            <View>
              <Text style={styles.courseCardLabel}>FAVORITE COURSE</Text>
              <Text style={styles.courseCardValue}>{member.favoriteCourse}</Text>
            </View>
          </View>
          <Ionicons name="heart" size={18} color={COLORS.goldDim} />
        </View>

        {/* Bio */}
        <View style={styles.bioSection}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.bioText}>{member.bio}</Text>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Season Stats</Text>
          <View style={styles.statsGrid}>
            {statItems.map((stat) => (
              <View key={stat.label} style={[styles.statCard, SHADOW.sm]}>
                <Ionicons name={stat.icon} size={18} color={COLORS.primary} />
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.actionBtn, styles.actionBtnPrimary]}
            activeOpacity={0.8}
            onPress={() => Alert.alert('Connect', `Request sent to ${member.name}!`)}
          >
            <Ionicons name="person-add-outline" size={18} color={COLORS.background} />
            <Text style={styles.actionBtnTextPrimary}>Connect</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionBtn, styles.actionBtnSecondary]}
            activeOpacity={0.8}
            onPress={() => Alert.alert('Message', 'Messaging coming soon.')}
          >
            <Ionicons name="chatbubble-outline" size={18} color={COLORS.text} />
            <Text style={styles.actionBtnTextSecondary}>Message</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  hero: {
    height: 280,
    position: 'relative',
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  backBtn: {
    position: 'absolute',
    left: SPACING.base,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileSection: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.base,
    marginTop: -30,
    gap: SPACING.md,
    alignItems: 'flex-end',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: COLORS.primary,
  },
  profileInfo: {
    flex: 1,
    paddingBottom: 4,
    gap: 3,
  },
  memberName: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: 0.2,
  },
  memberHandle: {
    fontSize: 13,
    color: COLORS.textMuted,
    fontWeight: '400',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationText: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  dotSep: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  sinceText: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  badgesSection: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.base,
    marginTop: SPACING.lg,
    gap: SPACING.md,
    alignItems: 'flex-start',
  },
  hcpCard: {
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  hcpValue: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.background,
  },
  hcpLabel: {
    fontSize: 8,
    fontWeight: '800',
    color: 'rgba(0,0,0,0.6)',
    letterSpacing: 1.2,
  },
  badgesWrap: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.surfaceElevated,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.primaryMuted,
  },
  badgeText: {
    fontSize: 10,
    color: COLORS.primary,
    fontWeight: '600',
  },
  courseCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.card,
    marginHorizontal: SPACING.base,
    marginTop: SPACING.md,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.cardBorder,
  },
  courseCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  courseCardLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.textMuted,
    letterSpacing: 1.5,
  },
  courseCardValue: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  bioSection: {
    paddingHorizontal: SPACING.base,
    marginTop: SPACING.xl,
    gap: SPACING.sm,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  bioText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  statsSection: {
    paddingHorizontal: SPACING.base,
    marginTop: SPACING.xl,
    gap: SPACING.sm,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  statCard: {
    width: '30.5%',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    alignItems: 'center',
    gap: 4,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.cardBorder,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.text,
  },
  statLabel: {
    fontSize: 10,
    color: COLORS.textMuted,
    textAlign: 'center',
    fontWeight: '500',
  },
  actions: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.base,
    marginTop: SPACING.xl,
    gap: SPACING.md,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: RADIUS.md,
  },
  actionBtnPrimary: {
    backgroundColor: COLORS.primary,
  },
  actionBtnSecondary: {
    backgroundColor: COLORS.surfaceElevated,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.cardBorder,
  },
  actionBtnTextPrimary: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.background,
  },
  actionBtnTextSecondary: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
  },
});
