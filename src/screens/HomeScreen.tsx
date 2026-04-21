import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
  RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { CompositeNavigationProp } from '@react-navigation/native';

import { COLORS, SPACING, RADIUS, SHADOW } from '../constants/theme';
import { EVENTS, MEMBERS, POSTS } from '../data/mockData';
import SectionHeader from '../components/SectionHeader';
import type { HomeStackParamList, RootTabParamList } from '../types';

type HomeNavProp = CompositeNavigationProp<
  NativeStackNavigationProp<HomeStackParamList, 'Home'>,
  BottomTabNavigationProp<RootTabParamList>
>;

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<HomeNavProp>();
  const [refreshing, setRefreshing] = useState(false);
  const featuredEvent = EVENTS[0];

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1200);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={COLORS.primary}
            colors={[COLORS.primary]}
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <Image
            source={require('../../assets/flushlogo.jpg')}
            style={styles.logo}
            resizeMode="contain"
          />
          <TouchableOpacity style={styles.notifBtn} activeOpacity={0.7}>
            <Ionicons name="notifications-outline" size={22} color={COLORS.text} />
            <View style={styles.notifDot} />
          </TouchableOpacity>
        </View>

        {/* Gold divider */}
        <View style={styles.goldDivider} />

        {/* Featured Event Card */}
        <View style={styles.sectionPad}>
          <Text style={styles.eyebrow}>FEATURED EVENT</Text>
        </View>
        <TouchableOpacity
          style={[styles.featuredCard, SHADOW.lg]}
          activeOpacity={0.92}
          onPress={() => navigation.navigate('EventsTab')}
        >
          <Image source={{ uri: featuredEvent.image }} style={styles.featuredImage} />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.5)', 'rgba(0,0,0,0.92)']}
            style={styles.featuredGradient}
          >
            <View style={styles.featuredContent}>
              <View style={styles.featuredBadge}>
                <Text style={styles.featuredBadgeText}>UPCOMING</Text>
              </View>
              <Text style={styles.featuredTitle}>{featuredEvent.title}</Text>
              <Text style={styles.featuredSubtitle}>{featuredEvent.subtitle}</Text>
              <View style={styles.featuredMeta}>
                <View style={styles.featuredMetaItem}>
                  <Ionicons name="location-outline" size={13} color={COLORS.primary} />
                  <Text style={styles.featuredMetaText}>{featuredEvent.course}</Text>
                </View>
                <View style={styles.featuredMetaItem}>
                  <Ionicons name="calendar-outline" size={13} color={COLORS.primary} />
                  <Text style={styles.featuredMetaText}>{featuredEvent.date}</Text>
                </View>
              </View>
              <View style={styles.featuredFooter}>
                <View style={styles.spotsRow}>
                  <View style={styles.spotsIndicator}>
                    <View
                      style={[
                        styles.spotsBar,
                        {
                          width: `${((featuredEvent.totalSpots - featuredEvent.spotsLeft) / featuredEvent.totalSpots) * 100}%`,
                        },
                      ]}
                    />
                  </View>
                  <Text style={styles.spotsText}>
                    {featuredEvent.spotsLeft} spots left
                  </Text>
                </View>
                <View style={styles.featuredCTA}>
                  <Text style={styles.featuredCTAText}>RSVP</Text>
                  <Ionicons name="arrow-forward" size={13} color={COLORS.background} />
                </View>
              </View>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        {/* Top Members Horizontal Scroll */}
        <View style={{ marginTop: SPACING.xl }}>
          <SectionHeader
            title="Top Members This Month"
            subtitle="APR 2025 RANKINGS"
            onSeeAll={() => navigation.navigate('LeaderboardTab')}
          />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.membersScroll}
          >
            {MEMBERS.slice(0, 6).map((member, index) => (
              <TouchableOpacity
                key={member.id}
                style={styles.memberChip}
                activeOpacity={0.8}
                onPress={() => navigation.navigate('MembersTab')}
              >
                <View style={styles.memberRankBadge}>
                  <Text style={styles.memberRankText}>{index + 1}</Text>
                </View>
                <Image source={{ uri: member.avatar }} style={styles.memberAvatar} />
                <Text style={styles.memberChipName} numberOfLines={1}>
                  {member.name.split(' ')[0]}
                </Text>
                <View style={styles.memberHcpBadge}>
                  <Text style={styles.memberHcpText}>+{member.handicap}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Quick Actions */}
        <View style={[styles.sectionPad, { marginTop: SPACING.xl }]}>
          <View style={styles.quickActions}>
            <QuickActionBtn
              icon="calendar"
              label="Events"
              onPress={() => navigation.navigate('EventsTab')}
            />
            <QuickActionBtn
              icon="trophy"
              label="Leaderboard"
              onPress={() => navigation.navigate('LeaderboardTab')}
            />
            <QuickActionBtn
              icon="people"
              label="Members"
              onPress={() => navigation.navigate('MembersTab')}
            />
          </View>
        </View>

        {/* Recent Posts */}
        <View style={{ marginTop: SPACING.xl }}>
          <SectionHeader
            title="Club Feed"
            subtitle="RECENT ACTIVITY"
            onSeeAll={() => navigation.navigate('Feed')}
          />
          {POSTS.slice(0, 3).map((post) => (
            <TouchableOpacity
              key={post.id}
              style={[styles.postPreview, SHADOW.sm]}
              activeOpacity={0.88}
              onPress={() => navigation.navigate('Feed')}
            >
              <Image source={{ uri: post.image }} style={styles.postThumb} />
              <View style={styles.postInfo}>
                <View style={styles.postAuthorRow}>
                  <Image source={{ uri: post.author.avatar }} style={styles.postAuthorAvatar} />
                  <Text style={styles.postAuthorName}>{post.author.name}</Text>
                  <Text style={styles.postTime}>{post.timeAgo}</Text>
                </View>
                <Text style={styles.postCaption} numberOfLines={2}>
                  {post.caption}
                </Text>
                <View style={styles.postStats}>
                  <View style={styles.postStatItem}>
                    <Ionicons name="heart-outline" size={14} color={COLORS.textMuted} />
                    <Text style={styles.postStatText}>{post.likes}</Text>
                  </View>
                  <View style={styles.postStatItem}>
                    <Ionicons name="chatbubble-outline" size={14} color={COLORS.textMuted} />
                    <Text style={styles.postStatText}>{post.comments}</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

function QuickActionBtn({
  icon,
  label,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.quickBtn} activeOpacity={0.75} onPress={onPress}>
      <LinearGradient
        colors={[COLORS.surfaceElevated, COLORS.card]}
        style={styles.quickBtnInner}
      >
        <View style={styles.quickIconWrap}>
          <Ionicons name={icon} size={22} color={COLORS.primary} />
        </View>
        <Text style={styles.quickBtnLabel}>{label}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.base,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.base,
  },
  logo: {
    height: 52,
    width: 180,
  },
  notifBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
  },
  notifDot: {
    position: 'absolute',
    top: 9,
    right: 9,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
    borderWidth: 1.5,
    borderColor: COLORS.background,
  },
  goldDivider: {
    height: 1.5,
    backgroundColor: COLORS.primary,
    marginHorizontal: SPACING.base,
    marginBottom: SPACING.xl,
    opacity: 0.4,
  },
  sectionPad: {
    paddingHorizontal: SPACING.base,
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 2.5,
    marginBottom: SPACING.sm,
  },
  featuredCard: {
    marginHorizontal: SPACING.base,
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    height: 320,
  },
  featuredImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  featuredGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '75%',
    justifyContent: 'flex-end',
    padding: SPACING.base,
  },
  featuredContent: {
    gap: 6,
  },
  featuredBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
    marginBottom: 2,
  },
  featuredBadgeText: {
    fontSize: 9,
    fontWeight: '800',
    color: COLORS.background,
    letterSpacing: 1.5,
  },
  featuredTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: 0.2,
  },
  featuredSubtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '400',
  },
  featuredMeta: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginTop: 2,
  },
  featuredMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  featuredMetaText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '400',
  },
  featuredFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  spotsRow: {
    flex: 1,
    gap: 6,
  },
  spotsIndicator: {
    height: 3,
    backgroundColor: COLORS.surfaceElevated,
    borderRadius: 2,
    overflow: 'hidden',
    width: 120,
  },
  spotsBar: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 2,
  },
  spotsText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  featuredCTA: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADIUS.full,
  },
  featuredCTAText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.background,
    letterSpacing: 1,
  },
  membersScroll: {
    paddingHorizontal: SPACING.base,
    gap: SPACING.md,
  },
  memberChip: {
    alignItems: 'center',
    width: 72,
    gap: 5,
  },
  memberRankBadge: {
    position: 'absolute',
    top: -2,
    right: 4,
    zIndex: 1,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  memberRankText: {
    fontSize: 9,
    fontWeight: '800',
    color: COLORS.background,
  },
  memberAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: COLORS.cardBorder,
  },
  memberChipName: {
    fontSize: 12,
    color: COLORS.text,
    fontWeight: '500',
    textAlign: 'center',
  },
  memberHcpBadge: {
    backgroundColor: COLORS.surfaceElevated,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: RADIUS.full,
  },
  memberHcpText: {
    fontSize: 10,
    color: COLORS.primary,
    fontWeight: '700',
  },
  quickActions: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  quickBtn: {
    flex: 1,
    borderRadius: RADIUS.md,
    overflow: 'hidden',
  },
  quickBtnInner: {
    padding: SPACING.md,
    alignItems: 'center',
    gap: 6,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.cardBorder,
    borderRadius: RADIUS.md,
  },
  quickIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quickBtnLabel: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  postPreview: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    overflow: 'hidden',
    marginHorizontal: SPACING.base,
    marginBottom: SPACING.sm,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.cardBorder,
  },
  postThumb: {
    width: 80,
    height: 80,
  },
  postInfo: {
    flex: 1,
    padding: SPACING.sm,
    gap: 4,
  },
  postAuthorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  postAuthorAvatar: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  postAuthorName: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.text,
  },
  postTime: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  postCaption: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 16,
  },
  postStats: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  postStatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  postStatText: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
});
